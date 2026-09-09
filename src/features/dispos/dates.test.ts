import { describe, it, expect } from 'vitest';
import {
  addDays, bestDays, dayKey, isWeekend, longDayLabel, monthGrid, monthLabel,
  parseDayKey, shiftMonth, tally, untilLabel,
} from './dates';
import type { Member } from './types';

const member = (id: string, days: Member['days']): Member =>
  ({ id, name: id, avatar: '', emoji: '🙂', color: '#fff', days, updatedAt: 0 });

describe('clés de jour', () => {
  it('utilise la date locale, pas UTC', () => {
    // 23 h locales : en UTC on serait déjà le lendemain sur la moitié de l'Europe.
    expect(dayKey(new Date(2026, 8, 12, 23, 30))).toBe('2026-09-12');
    expect(dayKey(new Date(2026, 0, 1, 0, 5))).toBe('2026-01-01');
  });

  it('fait l\'aller-retour clé → date → clé', () => {
    expect(dayKey(parseDayKey('2026-02-28'))).toBe('2026-02-28');
  });

  it('décale les jours en franchissant les mois et les années', () => {
    expect(addDays('2026-09-30', 1)).toBe('2026-10-01');
    expect(addDays('2026-01-01', -1)).toBe('2025-12-31');
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29'); // année bissextile
  });

  it('reconnaît le week-end', () => {
    expect(isWeekend('2026-09-12')).toBe(true);  // samedi
    expect(isWeekend('2026-09-13')).toBe(true);  // dimanche
    expect(isWeekend('2026-09-14')).toBe(false); // lundi
  });
});

describe('grille du mois', () => {
  it('rend 6 semaines pleines qui commencent un lundi', () => {
    const cells = monthGrid(2026, 8); // septembre 2026
    expect(cells).toHaveLength(42);
    expect(parseDayKey(cells[0].key).getDay()).toBe(1);
    expect(parseDayKey(cells[41].key).getDay()).toBe(0);
  });

  it('marque les jours du mois et ceux des mois voisins', () => {
    const cells = monthGrid(2026, 8);
    expect(cells.filter(c => c.inMonth)).toHaveLength(30);
    expect(cells.find(c => c.key === '2026-09-01')?.inMonth).toBe(true);
    expect(cells.find(c => c.key === '2026-08-31')?.inMonth).toBe(false);
  });

  it('suit les jours sans trou ni doublon', () => {
    const cells = monthGrid(2026, 1); // février
    const keys = cells.map(c => c.key);
    expect(new Set(keys).size).toBe(42);
    for (let i = 1; i < keys.length; i++) expect(keys[i]).toBe(addDays(keys[i - 1], 1));
  });

  it('change de mois sans déborder depuis un mois à 31 jours', () => {
    expect(shiftMonth(2026, 0, 1)).toEqual({ year: 2026, month: 1 }); // 31 janv. → févr.
    expect(shiftMonth(2026, 11, 1)).toEqual({ year: 2027, month: 0 });
    expect(shiftMonth(2026, 0, -1)).toEqual({ year: 2025, month: 11 });
  });
});

describe('libellés', () => {
  it('écrit les dates en français, première lettre en capitale', () => {
    expect(monthLabel(2026, 8)).toBe('Septembre 2026');
    expect(longDayLabel('2026-09-12')).toBe('Samedi 12 septembre');
  });

  it('dit dans combien de temps c\'est', () => {
    expect(untilLabel('2026-09-12', '2026-09-12')).toBe("aujourd'hui");
    expect(untilLabel('2026-09-13', '2026-09-12')).toBe('demain');
    expect(untilLabel('2026-09-17', '2026-09-12')).toBe('dans 5 jours');
    expect(untilLabel('2026-09-11', '2026-09-12')).toBe('il y a 1 j');
  });
});

describe('comptage des dispos', () => {
  const groupe = [
    member('a', { '2026-09-12': 'yes', '2026-09-13': 'no' }),
    member('b', { '2026-09-12': 'yes', '2026-09-13': 'yes' }),
    member('c', { '2026-09-12': 'maybe' }),
  ];

  it('répartit oui / peut-être / non et ignore ceux qui n\'ont pas répondu', () => {
    const t = tally(groupe, '2026-09-12');
    expect(t.yes.map(m => m.id)).toEqual(['a', 'b']);
    expect(t.maybe.map(m => m.id)).toEqual(['c']);
    expect(t.no).toEqual([]);
    expect(t.score).toBe(5);

    const vide = tally(groupe, '2026-09-20');
    expect(vide.score).toBe(0);
  });

  it('classe les meilleures dates et écarte celles sans aucun oui', () => {
    const best = bestDays(groupe, { from: '2026-09-10', horizon: 10 });
    expect(best.map(t => t.key)).toEqual(['2026-09-12', '2026-09-13']);
    expect(best[0].score).toBe(5);
  });

  it('ne regarde pas dans le passé et respecte la limite', () => {
    const best = bestDays(groupe, { from: '2026-09-13', horizon: 10, limit: 1 });
    expect(best.map(t => t.key)).toEqual(['2026-09-13']);
  });
});
