// Dispos — dates et comptage, en fonctions pures (donc testables).
// Toutes les clés de jour sont locales : 'YYYY-MM-DD' construit à partir de
// l'heure de l'appareil, jamais d'UTC (sinon un soir d'été décale d'un jour).
import type { Member, Vote } from './types';

const pad = (n: number) => String(n).padStart(2, '0');

/** Date → clé locale 'YYYY-MM-DD'. */
export function dayKey(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Clé 'YYYY-MM-DD' → Date locale à midi (à l'abri des changements d'heure). */
export function parseDayKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}

export function todayKey(now: Date = new Date()): string {
  return dayKey(now);
}

/** Décale une clé de `n` jours (n peut être négatif). */
export function addDays(key: string, n: number): string {
  const d = parseDayKey(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

export function isWeekend(key: string): boolean {
  const wd = parseDayKey(key).getDay();
  return wd === 0 || wd === 6;
}

export interface Cell {
  key: string;
  dayNum: number;
  inMonth: boolean;
}

/**
 * Grille du mois affichée : 6 semaines de 7 jours, lundi en premier,
 * complétée par les jours voisins pour ne jamais avoir de trous.
 */
export function monthGrid(year: number, month: number): Cell[] {
  const first = new Date(year, month, 1, 12);
  const offset = (first.getDay() + 6) % 7; // lundi = 0
  const start = new Date(year, month, 1 - offset, 12);
  const cells: Cell[] = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i, 12);
    cells.push({ key: dayKey(d), dayNum: d.getDate(), inMonth: d.getMonth() === month });
  }
  return cells;
}

/** Mois suivant / précédent, sans déborder sur les mois à 31 jours. */
export function shiftMonth(year: number, month: number, delta: number): { year: number; month: number } {
  const d = new Date(year, month + delta, 1, 12);
  return { year: d.getFullYear(), month: d.getMonth() };
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function monthLabel(year: number, month: number): string {
  return cap(new Date(year, month, 1, 12).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }));
}

/** « samedi 12 septembre » */
export function longDayLabel(key: string): string {
  return cap(parseDayKey(key).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }));
}

/** « sam. 12 sept. » */
export function shortDayLabel(key: string): string {
  return cap(parseDayKey(key).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' }));
}

/** « dans 3 jours », « demain », « aujourd'hui ». */
export function untilLabel(key: string, fromKey: string = todayKey()): string {
  const diff = Math.round((parseDayKey(key).getTime() - parseDayKey(fromKey).getTime()) / 86400000);
  if (diff === 0) return "aujourd'hui";
  if (diff === 1) return 'demain';
  if (diff === 2) return 'après-demain';
  if (diff < 0) return `il y a ${-diff} j`;
  if (diff < 14) return `dans ${diff} jours`;
  return `dans ${Math.round(diff / 7)} semaines`;
}

export interface DayTally {
  key: string;
  yes: Member[];
  maybe: Member[];
  no: Member[];
  /** Un « oui » vaut 2, un « peut-être » vaut 1 : de quoi trier les meilleures dates. */
  score: number;
}

export function tally(members: Member[], key: string): DayTally {
  const t: DayTally = { key, yes: [], maybe: [], no: [], score: 0 };
  for (const m of members) {
    const v: Vote | undefined = m.days[key];
    if (v === 'yes') t.yes.push(m);
    else if (v === 'maybe') t.maybe.push(m);
    else if (v === 'no') t.no.push(m);
  }
  t.score = t.yes.length * 2 + t.maybe.length;
  return t;
}

/**
 * Les dates où le plus de monde est chaud, à partir d'aujourd'hui.
 * On ignore les jours sans aucun « oui » : proposer une date où personne
 * n'est dispo n'aide personne.
 */
export function bestDays(
  members: Member[],
  opts: { from?: string; horizon?: number; limit?: number } = {},
): DayTally[] {
  const from = opts.from ?? todayKey();
  const horizon = opts.horizon ?? 60;
  const limit = opts.limit ?? 6;
  const out: DayTally[] = [];
  for (let i = 0; i < horizon; i++) {
    const t = tally(members, addDays(from, i));
    if (t.yes.length > 0) out.push(t);
  }
  out.sort((a, b) => b.score - a.score || (a.key < b.key ? -1 : 1));
  return out.slice(0, limit);
}
