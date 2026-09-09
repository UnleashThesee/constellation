// Dispos — calendrier de disponibilités partagé par lien.
// Le lien porte le code du groupe ; l'appareil garde le profil ; le canal MQTT
// retenu porte l'état de chacun. Aucun serveur à nous, aucun compte à créer.
import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { GroupMeta, Member, Outing, Vote } from './types';
import {
  blankMe, loadLastRoom, loadMe, newOutingId, roomFromUrl, saveLastRoom, saveMe, shareUrl, userId,
} from './store';
import { useGroupSync } from './sync';
import { LandingScreen, ProfileForm, ProfileScreen } from './JoinScreen';
import { MonthCalendar } from './Calendar';
import { DaySheet } from './DaySheet';
import { BestDays, OutingList } from './Upcoming';
import { Avatar, Sheet, StatusDot } from './ui';

const ME_ID = userId();

export function DisposApp() {
  const location = useLocation();
  const navigate = useNavigate();
  const room = roomFromUrl(location.pathname, location.search);

  // Sans code dans le lien, on retourne dans le dernier groupe ouvert.
  useEffect(() => {
    if (room) { saveLastRoom(room); return; }
    const last = loadLastRoom();
    if (last) navigate(`/dispos/${last}`, { replace: true });
  }, [room, navigate]);

  if (!room) return <Shell><LandingScreen onOpen={r => navigate(`/dispos/${r}`)} /></Shell>;
  // Changer de groupe repart d'une ardoise propre : profil, cache et connexion.
  return <GroupApp key={room} room={room} />;
}

function GroupApp({ room }: { room: string }) {
  const navigate = useNavigate();
  const [me, setMe] = useState<Member | null>(() => loadMe(room));
  const [draft, setDraft] = useState<Member>(() => loadMe(room) ?? blankMe(ME_ID));
  const sync = useGroupSync(room, ME_ID);

  // Écrire d'abord en local : l'appli répond même sans réseau.
  const commitMe = (next: Member) => {
    const stamped = { ...next, updatedAt: Date.now() };
    setMe(stamped);
    saveMe(room, stamped);
  };
  // …puis publier : à chaque changement, et à chaque (re)connexion, pour que le
  // broker garde bien notre état retenu même après un redémarrage de son côté.
  const publishMember = sync.publishMember;
  useEffect(() => {
    if (me && sync.status === 'online') publishMember(me);
  }, [me, sync.status, publishMember]);

  const members = useMemo(() => {
    const all = { ...sync.members };
    if (me) all[me.id] = me;
    return Object.values(all).sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  }, [sync.members, me]);

  const outings = useMemo(
    () => Object.values(sync.outings).filter(o => !o.deleted),
    [sync.outings],
  );

  const [now] = useState(() => new Date());
  const [{ year, month }, setMonth] = useState({ year: now.getFullYear(), month: now.getMonth() });
  const [day, setDay] = useState<string | null>(null);
  const [panel, setPanel] = useState<'none' | 'profile' | 'group'>('none');
  const [flash, setFlash] = useState('');

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(''), 2200);
    return () => clearTimeout(t);
  }, [flash]);

  if (!me) {
    return (
      <Shell>
        <ProfileScreen room={room} draft={draft} setDraft={setDraft}
          onSubmit={() => commitMe({ ...draft, id: ME_ID, name: draft.name.trim() })} />
      </Shell>
    );
  }

  const setVote = (key: string, v: Vote | undefined) => {
    const days = { ...me.days };
    if (v) days[key] = v; else delete days[key];
    commitMe({ ...me, days });
  };

  const addOuting = (date: string, title: string, time: string, place: string) => {
    const o: Outing = { id: newOutingId(), date, title, time, place, by: me.id, updatedAt: Date.now() };
    sync.publishOuting(o);
    if (!me.days[date]) setVote(date, 'yes'); // qui propose est partant
  };

  const share = async () => {
    const url = shareUrl(room);
    const shareData = { title: 'Dispos', text: 'Mets tes dispos 👉', url };
    try {
      if (navigator.share) { await navigator.share(shareData); return; }
      await navigator.clipboard.writeText(url);
      setFlash('Lien copié !');
    } catch { setFlash(url); }
  };

  const groupName = sync.meta?.name?.trim() || room;
  const myCount = Object.values(me.days).filter(v => v === 'yes').length;

  return (
    <Shell>
      <div className="mx-auto max-w-md p-4 pb-24">
        <header className="mb-4 flex items-start justify-between gap-2">
          <button onClick={() => setPanel('group')} className="min-w-0 text-left">
            <h1 className="truncate text-xl font-black leading-tight">{groupName}</h1>
            <StatusDot status={sync.status} />
          </button>
          <div className="flex shrink-0 items-center gap-2">
            <button onClick={share} className="rounded-full bg-fuchsia-500 px-3 py-2 text-xs font-bold transition active:scale-95">🔗 Inviter</button>
            <button onClick={() => { setDraft(me); setPanel('profile'); }} aria-label="Mon profil" className="transition active:scale-90">
              <Avatar m={me} size={36} ring={me.color} />
            </button>
          </div>
        </header>

        {members.length > 0 && (
          <div className="mb-4 flex gap-3 overflow-x-auto pb-1">
            {members.map(m => {
              const n = Object.values(m.days).filter(v => v === 'yes').length;
              return (
                <span key={m.id} className="flex w-14 shrink-0 flex-col items-center gap-1">
                  <Avatar m={m} size={40} ring={m.id === me.id ? m.color : undefined} />
                  <span className="w-full truncate text-center text-[10px] text-white/60">{m.name}</span>
                  <span className="text-[9px] text-emerald-300/70">{n} j</span>
                </span>
              );
            })}
          </div>
        )}

        <MonthCalendar year={year} month={month} onMonth={(y, m) => setMonth({ year: y, month: m })}
          members={members} myVotes={me.days} outings={outings} onPickDay={setDay} />

        <h2 className="mb-2 mt-6 text-[11px] uppercase tracking-widest text-white/40">Les meilleures dates</h2>
        <BestDays members={members} onPickDay={setDay} />

        <h2 className="mb-2 mt-6 text-[11px] uppercase tracking-widest text-white/40">Sorties à venir</h2>
        <OutingList outings={outings} members={members} me={me} onPickDay={setDay} onJoin={setVote} />

        <p className="mt-8 text-center text-[10px] leading-relaxed text-white/25">
          {myCount} jour{myCount > 1 ? 's' : ''} dispo de ton côté · groupe « {room} »<br />
          Tout est public pour qui a le lien. Rien n'est stocké sur un serveur à nous.
        </p>
      </div>

      {day && (
        <DaySheet dayKey={day} members={members} me={me} outings={outings}
          onVote={setVote} onAddOuting={addOuting}
          onDeleteOuting={o => sync.publishOuting({ ...o, deleted: true, updatedAt: Date.now() })}
          onClose={() => setDay(null)} />
      )}

      <Sheet open={panel === 'profile'} onClose={() => setPanel('none')}>
        <h3 className="mb-3 text-lg font-black">Mon profil</h3>
        <ProfileForm draft={draft} setDraft={setDraft} submitLabel="Enregistrer"
          onSubmit={() => { commitMe({ ...me, name: draft.name.trim(), avatar: draft.avatar, emoji: draft.emoji, color: draft.color }); setPanel('none'); }} />
      </Sheet>

      <Sheet open={panel === 'group'} onClose={() => setPanel('none')}>
        <GroupPanel room={room} meta={sync.meta} onRename={n => sync.publishMeta(n)}
          onLeave={() => { sync.forgetMember(me.id); setMe(null); navigate('/dispos'); }}
          onShare={share} />
      </Sheet>

      {flash && (
        <div className="fixed inset-x-0 bottom-6 z-50 mx-auto w-fit max-w-[90vw] truncate rounded-full bg-white px-4 py-2 text-xs font-bold text-black shadow-xl">
          {flash}
        </div>
      )}
    </Shell>
  );
}

function GroupPanel({ room, meta, onRename, onLeave, onShare }: {
  room: string;
  meta: GroupMeta | null;
  onRename: (m: GroupMeta) => void;
  onLeave: () => void;
  onShare: () => void;
}) {
  const [name, setName] = useState(meta?.name ?? '');
  const [confirm, setConfirm] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-black">Le groupe</h3>
      <div>
        <label className="mb-1.5 block text-[11px] uppercase tracking-widest text-white/40">Nom du groupe</label>
        <div className="flex gap-2">
          <input value={name} onChange={e => setName(e.target.value.slice(0, 32))} placeholder={room}
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm outline-none focus:border-fuchsia-400" />
          <button onClick={() => onRename({ name: name.trim(), updatedAt: Date.now() })}
            className="rounded-xl bg-white/10 px-4 text-sm font-bold transition active:scale-95">OK</button>
        </div>
      </div>
      <div>
        <p className="mb-1.5 text-[11px] uppercase tracking-widest text-white/40">Le lien à partager</p>
        <button onClick={onShare} className="w-full truncate rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-left text-xs text-white/70 transition active:scale-95">
          {shareUrl(room)}
        </button>
        <p className="mt-1 text-[11px] text-white/35">Qui l'ouvre entre dans le groupe. Le code sert de mot de passe : garde-le entre vous.</p>
      </div>
      {!confirm ? (
        <button onClick={() => setConfirm(true)} className="rounded-xl border border-rose-400/30 py-2.5 text-xs font-semibold text-rose-300 transition active:scale-95">
          Quitter le groupe
        </button>
      ) : (
        <div className="flex gap-2">
          <button onClick={onLeave} className="flex-1 rounded-xl bg-rose-500 py-2.5 text-xs font-bold transition active:scale-95">
            Confirmer : effacer mes dispos
          </button>
          <button onClick={() => setConfirm(false)} className="rounded-xl border border-white/10 px-4 text-xs transition active:scale-95">Annuler</button>
        </div>
      )}
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh w-full bg-[#0e0618] text-white" style={{ colorScheme: 'dark' }}>
      {children}
    </div>
  );
}
