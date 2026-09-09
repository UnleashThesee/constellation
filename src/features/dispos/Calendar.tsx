// Dispos — la grille du mois : une case par jour, les têtes de ceux qui sont chauds.
import { monthGrid, monthLabel, shiftMonth, tally, todayKey } from './dates';
import type { Member, Outing, Vote } from './types';
import { AvatarRow } from './ui';
import { VOTE_STYLE } from './votes';

const WEEKDAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

export function MonthCalendar({ year, month, onMonth, members, myVotes, outings, onPickDay }: {
  year: number;
  month: number;
  onMonth: (y: number, m: number) => void;
  members: Member[];
  myVotes: Record<string, Vote>;
  outings: Outing[];
  onPickDay: (key: string) => void;
}) {
  const cells = monthGrid(year, month);
  const today = todayKey();
  const datesWithOuting = new Set(outings.map(o => o.date));

  return (
    <section>
      <header className="mb-2 flex items-center justify-between">
        <button onClick={() => { const s = shiftMonth(year, month, -1); onMonth(s.year, s.month); }}
          aria-label="Mois précédent"
          className="grid h-9 w-9 place-items-center rounded-full bg-white/8 text-lg transition active:scale-90">‹</button>
        <h2 className="text-base font-black">{monthLabel(year, month)}</h2>
        <button onClick={() => { const s = shiftMonth(year, month, 1); onMonth(s.year, s.month); }}
          aria-label="Mois suivant"
          className="grid h-9 w-9 place-items-center rounded-full bg-white/8 text-lg transition active:scale-90">›</button>
      </header>

      <div className="mb-1 grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-widest text-white/35">
        {WEEKDAYS.map((d, i) => <span key={i}>{d}</span>)}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map(c => {
          const t = tally(members, c.key);
          const mine = myVotes[c.key];
          const past = c.key < today;
          const chauds = t.yes.length > 0 ? t.yes : t.maybe;
          return (
            <button key={c.key} onClick={() => onPickDay(c.key)}
              className="relative flex aspect-square flex-col items-center justify-between rounded-xl border px-0.5 py-1 transition active:scale-95"
              style={{
                borderColor: mine ? VOTE_STYLE[mine].color : 'rgba(255,255,255,.07)',
                background: mine
                  ? `${VOTE_STYLE[mine].color}22`
                  : t.yes.length > 0 ? 'rgba(52,211,153,.10)' : 'rgba(255,255,255,.04)',
                opacity: past ? 0.35 : c.inMonth ? 1 : 0.5,
              }}>
              <span className={`text-[11px] font-bold ${c.key === today ? 'text-fuchsia-300' : 'text-white/80'}`}>
                {c.dayNum}
                {c.key === today && <span className="ml-0.5 align-super text-[7px]">•</span>}
              </span>
              {chauds.length > 0
                ? <AvatarRow members={chauds} size={15} max={3} />
                : <span className="h-[15px]" />}
              {datesWithOuting.has(c.key) && (
                <span className="absolute right-1 top-1 text-[9px] leading-none" title="Une sortie est proposée">🎉</span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
