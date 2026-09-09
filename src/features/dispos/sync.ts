// Dispos — synchronisation du groupe, sans serveur ni compte.
// Chacun publie SON état (profil + dispos) en message *retenu* sur un canal MQTT
// public, dérivé du code de groupe. Retenu = le broker le garde et le renvoie à
// quiconque se connecte ensuite : celui qui arrive à minuit voit les dispos
// posées à midi, même si tout le monde a fermé l'appli.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { GroupMeta, Member, Outing } from './types';
import { loadCache, saveCache } from './store';

const BROKER = 'wss://broker.emqx.io:8084/mqtt';
const ROOT = 'csl-dispos/v1';
const topicRoot = (room: string) => `${ROOT}/${room}`;

export type SyncStatus = 'idle' | 'connecting' | 'online' | 'offline';

export interface GroupSync {
  members: Record<string, Member>;
  outings: Record<string, Outing>;
  meta: GroupMeta | null;
  status: SyncStatus;
  publishMember: (m: Member) => void;
  publishOuting: (o: Outing) => void;
  publishMeta: (m: GroupMeta) => void;
  forgetMember: (id: string) => void;
}

/** Dernier écrit gagne : deux appareils d'affilée, c'est le plus récent qui compte. */
function newer<T extends { updatedAt: number }>(prev: T | undefined, next: T): boolean {
  return !prev || next.updatedAt >= prev.updatedAt;
}

/** Un groupe = une salle : le hook est monté une fois par code, jamais recyclé. */
export function useGroupSync(room: string, meId: string): GroupSync {
  // On démarre sur la copie locale : l'écran est plein avant même d'être connecté.
  const [cached] = useState(() => loadCache(room));
  const [members, setMembers] = useState<Record<string, Member>>(cached.members);
  const [outings, setOutings] = useState<Record<string, Outing>>(cached.outings);
  const [meta, setMeta] = useState<GroupMeta | null>(cached.meta);
  const [status, setStatus] = useState<SyncStatus>('connecting');
  const clientRef = useRef<any>(null);
  /** Mon dernier état publié : republié à chaque (re)connexion, au cas où le broker aurait oublié. */
  const mineRef = useRef<Member | null>(null);
  /** Ce que je connais des sorties : de quoi renflouer un voisin qui arrive. */
  const outingsRef = useRef<Record<string, Outing>>(cached.outings);
  const lastAnswer = useRef(0);

  // Copie locale tenue à jour (et donc consultable hors-ligne).
  useEffect(() => {
    outingsRef.current = outings;
    saveCache(room, { members, outings, meta });
  }, [room, members, outings, meta]);

  /** Réponse à un « bonjour » : tout ce que je sais, republié en retenu. */
  const answerHello = useCallback((client: any, r: string) => {
    const now = Date.now();
    if (now - lastAnswer.current < 8000) return; // pas de tempête quand cinq personnes arrivent ensemble
    lastAnswer.current = now;
    // Petit délai aléatoire : les réponses ne partent pas toutes dans la même milliseconde.
    setTimeout(() => {
      if (!client?.connected) return;
      const mine = mineRef.current;
      if (mine) client.publish(`${topicRoot(r)}/m/${mine.id}`, JSON.stringify(mine), { qos: 0, retain: true });
      for (const o of Object.values(outingsRef.current)) {
        client.publish(`${topicRoot(r)}/o/${o.id}`, JSON.stringify(o), { qos: 0, retain: true });
      }
    }, 200 + Math.random() * 1200);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let client: any;

    (async () => {
      try {
        const mqtt = (await import('mqtt')).default as any;
        if (cancelled) return;
        client = mqtt.connect(BROKER, {
          clientId: `dispos_${meId.slice(0, 8)}_${Math.random().toString(16).slice(2, 6)}`,
          reconnectPeriod: 5000,
          connectTimeout: 8000,
          clean: true,
        });
        clientRef.current = client;

        client.on('connect', () => {
          if (cancelled) return;
          setStatus('online');
          client.subscribe(`${topicRoot(room)}/#`, { qos: 0 });
          // Le broker peut avoir été redémarré : on remet notre état au propre…
          const mine = mineRef.current;
          if (mine) client.publish(`${topicRoot(room)}/m/${mine.id}`, JSON.stringify(mine), { qos: 0, retain: true });
          // …et on dit bonjour : ceux qui sont là renvoient ce qu'ils savent, ce
          // qui remet le groupe d'aplomb même si les messages retenus ont sauté.
          client.publish(`${topicRoot(room)}/hello`, JSON.stringify({ id: meId, ts: Date.now() }), { qos: 0 });
        });
        client.on('reconnect', () => { if (!cancelled) setStatus('connecting'); });
        client.on('close', () => { if (!cancelled) setStatus('offline'); });
        client.on('error', () => { if (!cancelled) setStatus('offline'); });

        client.on('message', (topic: string, payload: Uint8Array) => {
          if (cancelled) return;
          const suffix = topic.slice(topicRoot(room).length + 1);
          const raw = new TextDecoder().decode(payload);
          if (!raw) {
            // Payload vide = message retenu effacé (quelqu'un a quitté le groupe).
            const id = suffix.slice(2);
            if (suffix.startsWith('m/')) setMembers(p => { if (!p[id]) return p; const n = { ...p }; delete n[id]; return n; });
            return;
          }
          try {
            const data = JSON.parse(raw);
            if (suffix === 'hello') {
              if (data?.id !== meId) answerHello(client, room);
            } else if (suffix === 'meta') {
              setMeta(p => (newer(p ?? undefined, data) ? data : p));
            } else if (suffix.startsWith('m/') && typeof data?.id === 'string') {
              setMembers(p => (newer(p[data.id], data) ? { ...p, [data.id]: sanitizeMember(data) } : p));
            } else if (suffix.startsWith('o/') && typeof data?.id === 'string') {
              setOutings(p => (newer(p[data.id], data) ? { ...p, [data.id]: data } : p));
            }
          } catch { /* message d'un autre âge : on ignore */ }
        });
      } catch {
        if (!cancelled) setStatus('offline');
      }
    })();

    return () => {
      cancelled = true;
      try { client?.end(true); } catch { /* ignore */ }
      clientRef.current = null;
    };
  }, [room, meId, answerHello]);

  const publish = useCallback((suffix: string, body: unknown) => {
    const c = clientRef.current;
    if (!room || !c?.connected) return;
    try { c.publish(`${topicRoot(room)}/${suffix}`, JSON.stringify(body), { qos: 0, retain: true }); }
    catch { /* best-effort : la copie locale, elle, est déjà écrite */ }
  }, [room]);

  // Mon profil vit dans l'écran (et dans localStorage) : ici on ne fait que
  // l'envoyer, et le garder sous la main pour le republier à la reconnexion.
  const publishMember = useCallback((m: Member) => {
    mineRef.current = m;
    publish(`m/${m.id}`, m);
  }, [publish]);

  const publishOuting = useCallback((o: Outing) => {
    setOutings(p => ({ ...p, [o.id]: o }));
    publish(`o/${o.id}`, o);
  }, [publish]);

  const publishMeta = useCallback((m: GroupMeta) => {
    setMeta(m);
    publish('meta', m);
  }, [publish]);

  const forgetMember = useCallback((id: string) => {
    setMembers(p => { const n = { ...p }; delete n[id]; return n; });
    const c = clientRef.current;
    if (room && c?.connected) {
      try { c.publish(`${topicRoot(room)}/m/${id}`, '', { qos: 0, retain: true }); } catch { /* ignore */ }
    }
  }, [room]);

  return { members, outings, meta, status, publishMember, publishOuting, publishMeta, forgetMember };
}

/** Le canal est public : on borne ce qui arrive avant de l'afficher. */
function sanitizeMember(d: any): Member {
  const days: Record<string, 'yes' | 'maybe' | 'no'> = {};
  if (d.days && typeof d.days === 'object') {
    for (const [k, v] of Object.entries(d.days)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && (v === 'yes' || v === 'maybe' || v === 'no')) days[k] = v;
    }
  }
  const avatar = typeof d.avatar === 'string' && d.avatar.startsWith('data:image/') ? d.avatar : '';
  return {
    id: String(d.id),
    name: typeof d.name === 'string' ? d.name.slice(0, 24) : '?',
    avatar,
    emoji: typeof d.emoji === 'string' ? d.emoji.slice(0, 4) : '🙂',
    color: typeof d.color === 'string' && /^#[0-9a-f]{3,8}$/i.test(d.color) ? d.color : '#a78bfa',
    days,
    updatedAt: typeof d.updatedAt === 'number' ? d.updatedAt : 0,
  };
}
