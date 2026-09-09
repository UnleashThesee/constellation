// Dispos — « à venir » : les dates où ça matche, et les sorties déjà proposées.
import { bestDays, shortDayLabel, tally, todayKey, untilLabel } from './dates';
import type { Member, Outing, Vote } from './types';
import { AvatarRow } from './ui';
import { VOTE_STYLE } from './votes';

export function BestDays({ members, onPickDay }: { members: Member[]; onPickDay: (key: string) => void }) {
  const best = bestDays(members, { horizon: 90, limit: 5 });
  if (best.length === 0) {
    return (
      <p className="rounded-2xl bg-white/5 p-4 text-center text-xs text-white/45">
        Personne n'a encore posé de dispo. Touche un jour du calendrier pour ouvrir le bal.
      </p>
    );
  }
  return (
    <div className="flex flex-col gap-1.5">
      {best.map((t, i) => (
        <button key={t.key} onClick={() => onPickDay(t.key)}
          className="flex items-center gap-3 rounded-2xl bg-white/5 p-2.5 text-left transition active:scale-[0.98]">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-black"
            style={{ background: i === 0 ? '#34d399' : 'rgba(255,255,255,.1)', color: i === 0 ? '#0b0713' : '#fff' }}>
            {i + 1}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold">{shortDayLabel(t.key)}</span>
            <span className="block text-[11px] text-white/45">
              {untilLabel(t.key)} · {t.yes.length} dispo{t.yes.length > 1 ? 's' : ''}
              {t.maybe.length > 0 && ` · ${t.maybe.length} peut-être`}
            </span>
          </span>
          <AvatarRow members={[...t.yes, ...t.maybe]} size={22} max={4} />
        </button>
      ))}
    </div>
  );
}

export function OutingList({ outings, members, me, onPickDay, onJoin }: {
  outings: Outing[];
  members: Member[];
  me: Member;
  onPickDay: (key: string) => void;
  onJoin: (day: string, v: Vote) => void;
}) {
  const today = todayKey();
  const soon = outings.filter(o => !o.deleted && o.date >= today).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  if (soon.length === 0) {
    return (
      <p className="rounded-2xl bg-white/5 p-4 text-center text-xs text-white/45">
        Aucune sortie proposée. Ouvre un jour et lance une idée : ciné, apéro, rando…
      </p>
    );
  }
  return (
    <div className="flex flex-col gap-2">
      {soon.map(o => {
        const t = tally(members, o.date);
        const mine = me.days[o.date];
        return (
          <div key={o.id} className="rounded-2xl border border-fuchsia-400/25 bg-fuchsia-500/10 p-3">
            <button onClick={() => onPickDay(o.date)} className="block w-full text-left">
              <p className="text-sm font-black">🎉 {o.title}</p>
              <p className="mt-0.5 text-[11px] text-white/55">
                {shortDayLabel(o.date)} · {untilLabel(o.date)}{o.time ? ` · ${o.time}` : ''}{o.place ? ` · ${o.place}` : ''}
              </p>
            </button>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <AvatarRow members={[...t.yes, ...t.maybe]} size={22} max={5} />
                <span className="text-[11px] text-white/45">{t.yes.length} dispo{t.yes.length > 1 ? 's' : ''}</span>
              </span>
              <button onClick={() => onJoin(o.date, 'yes')} disabled={mine === 'yes'}
                className="rounded-xl px-3 py-1.5 text-xs font-bold transition active:scale-95"
                style={{
                  background: mine === 'yes' ? 'rgba(52,211,153,.2)' : VOTE_STYLE.yes.color,
                  color: mine === 'yes' ? '#34d399' : '#0b0713',
                }}>
                {mine === 'yes' ? '✅ Je viens' : 'Je viens'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
