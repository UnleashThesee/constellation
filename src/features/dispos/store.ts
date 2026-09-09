// Dispos — mémoire locale : identité, code de groupe, et copie hors-ligne du groupe.
// Tout est dans localStorage : l'app s'ouvre pleine même sans réseau, et le
// réseau ne sert qu'à échanger avec les autres.
import type { GroupMeta, Member, Outing } from './types';

const K = (room: string, part: string) => `dispos:${room}:${part}`;

function read<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; }
  catch { return fallback; }
}
function write(key: string, value: unknown): void {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* quota plein : tant pis */ }
}

export const COLORS = ['#f472b6', '#22d3ee', '#fbbf24', '#a78bfa', '#34d399', '#fb7185', '#60a5fa', '#f97316'];
export const EMOJIS = ['🦊', '🐙', '🐳', '🦉', '🐝', '🦋', '🌵', '🍀', '🔥', '⭐', '🌙', '🍕', '🎸', '🛶', '🏔️', '👻'];

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

/** Identifiant d'appareil, anonyme et stable : c'est « le compte », sans mot de passe. */
export function userId(): string {
  try {
    let id = localStorage.getItem('dispos:uid');
    if (!id) {
      id = crypto.randomUUID?.() ?? `u-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem('dispos:uid', id);
    }
    return id;
  } catch {
    return `u-${Math.random().toString(36).slice(2)}`;
  }
}

/** Code de groupe : lisible, sans caractères qu'on confond (0/O, 1/l). */
export function newRoomCode(): string {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = '';
  const bytes = new Uint8Array(7);
  crypto.getRandomValues(bytes);
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return out;
}

export function normalizeRoom(raw: string): string {
  return raw.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 32);
}

/** Le code vient du lien : /dispos/lespotes ou /dispos?g=lespotes. */
export function roomFromUrl(pathname: string, search: string): string {
  const fromPath = pathname.replace(/^\/+dispos\/?/, '').split('/')[0];
  if (fromPath) return normalizeRoom(decodeURIComponent(fromPath));
  const g = new URLSearchParams(search).get('g');
  return g ? normalizeRoom(g) : '';
}

export function shareUrl(room: string): string {
  const origin = typeof location !== 'undefined' ? location.origin : '';
  return `${origin}/dispos/${room}`;
}

/** Dernier groupe ouvert : on y revient tout seul au prochain lancement. */
export function loadLastRoom(): string { try { return localStorage.getItem('dispos:last') ?? ''; } catch { return ''; } }
export function saveLastRoom(room: string): void { try { localStorage.setItem('dispos:last', room); } catch { /* ignore */ } }

/** Mon profil dans CE groupe (on peut être « Léa 🦊 » ici et autre chose ailleurs). */
export function loadMe(room: string): Member | null {
  return read<Member | null>(K(room, 'me'), null);
}
export function saveMe(room: string, me: Member): void { write(K(room, 'me'), me); }

export function blankMe(id: string): Member {
  return { id, name: '', avatar: '', emoji: pick(EMOJIS), color: pick(COLORS), days: {}, updatedAt: 0 };
}

export interface GroupCache {
  members: Record<string, Member>;
  outings: Record<string, Outing>;
  meta: GroupMeta | null;
}
const EMPTY_CACHE: GroupCache = { members: {}, outings: {}, meta: null };

export function loadCache(room: string): GroupCache {
  const c = read<GroupCache>(K(room, 'cache'), EMPTY_CACHE);
  return { members: c.members ?? {}, outings: c.outings ?? {}, meta: c.meta ?? null };
}
export function saveCache(room: string, cache: GroupCache): void { write(K(room, 'cache'), cache); }

export function newOutingId(): string {
  return `o-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
