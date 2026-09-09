// Dispos — le détail d'un jour : je réponds, je vois qui est chaud, je propose une sortie.
import { useState } from 'react';
import { longDayLabel, tally, untilLabel } from './dates';
import type { Member, Outing, Vote } from './types';
import { Avatar, Sheet, VoteButtons } from './ui';
import { VOTE_STYLE } from './votes';

export function DaySheet({ dayKey, members, me, outings, onVote, onAddOuting, onDeleteOuting, onClose }: {
  dayKey: string;
  members: Member[];
  me: Member;
  outings: Outing[];
  onVote: (day: string, v: Vote | undefined) => void;
  onAddOuting: (day: string, title: string, time: string, place: string) => void;
  onDeleteOuting: (o: Outing) => void;
  onClose: () => void;
}) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [place, setPlace] = useState('');

  const t = tally(members, dayKey);
  const noReply = members.filter(m => !m.days[dayKey]);
  const dayOutings = outings.filter(o => o.date === dayKey);
  const nameOf = (id: string) => members.find(m => m.id === id)?.name ?? 'quelqu\'un';

  const submit = () => {
    const clean = title.trim();
    if (!clean) return;
    onAddOuting(dayKey, clean, time, place.trim());
    setTitle(''); setTime(''); setPlace(''); setAdding(false);
  };

  return (
    <Sheet open onClose={onClose}>
      <div className="mb-3">
        <h3 className="text-lg font-black leading-tight">{longDayLabel(dayKey)}</h3>
        <p className="text-xs text-white/45">{untilLabel(dayKey)}</p>
      </div>

      <VoteButtons value={me.days[dayKey]} onChange={v => onVote(dayKey, v)} />

      <div className="mt-4 flex flex-col gap-2">
        {(['yes', 'maybe', 'no'] as Vote[]).map(v => {
          const list = v === 'yes' ? t.yes : v === 'maybe' ? t.maybe : t.no;
          if (list.length === 0) return null;
          const s = VOTE_STYLE[v];
          return (
            <div key={v} className="flex items-start gap-2 rounded-2xl bg-white/5 p-2.5">
              <span className="mt-0.5 text-sm" style={{ color: s.color }}>{s.emoji}</span>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <span className="text-[11px] uppercase tracking-widest" style={{ color: s.color }}>{s.label} · {list.length}</span>
                <div className="flex flex-wrap gap-1.5">
                  {list.map(m => (
                    <span key={m.id} className="flex items-center gap-1.5 rounded-full bg-black/30 py-0.5 pl-0.5 pr-2 text-xs">
                      <Avatar m={m} size={20} />{m.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
        {noReply.length > 0 && (
          <p className="text-[11px] text-white/35">
            Sans réponse : {noReply.map(m => m.name).join(', ')}
          </p>
        )}
      </div>

      <div className="mt-4 border-t border-white/10 pt-3">
        {dayOutings.map(o => (
          <div key={o.id} className="mb-2 flex items-start gap-2 rounded-2xl border border-fuchsia-400/25 bg-fuchsia-500/10 p-2.5">
            <span>🎉</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{o.title}</p>
              <p className="text-[11px] text-white/50">
                {[o.time, o.place].filter(Boolean).join(' · ')}{o.time || o.place ? ' · ' : ''}proposé par {nameOf(o.by)}
              </p>
            </div>
            {o.by === me.id && (
              <button onClick={() => onDeleteOuting(o)} aria-label="Supprimer la sortie"
                className="rounded-lg px-2 py-1 text-xs text-white/40 transition active:scale-90">✕</button>
            )}
          </div>
        ))}

        {!adding ? (
          <button onClick={() => setAdding(true)}
            className="w-full rounded-2xl border border-dashed border-white/15 py-2.5 text-xs font-semibold text-white/70 transition active:scale-95">
            ➕ Proposer une sortie ce jour-là
          </button>
        ) : (
          <div className="flex flex-col gap-2">
            <input autoFocus value={title} onChange={e => setTitle(e.target.value.slice(0, 60))} placeholder="Quoi ? (ciné, resto, rando…)"
              className="rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm outline-none focus:border-fuchsia-400" />
            <div className="flex gap-2">
              <input value={time} onChange={e => setTime(e.target.value)} type="time"
                className="w-32 rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm outline-none focus:border-fuchsia-400" />
              <input value={place} onChange={e => setPlace(e.target.value.slice(0, 40))} placeholder="Où ?"
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm outline-none focus:border-fuchsia-400" />
            </div>
            <div className="flex gap-2">
              <button onClick={submit} disabled={!title.trim()}
                className="flex-1 rounded-xl bg-fuchsia-500 py-2.5 text-sm font-bold transition active:scale-95 disabled:opacity-40">
                Proposer
              </button>
              <button onClick={() => setAdding(false)} className="rounded-xl border border-white/10 px-4 text-sm transition active:scale-95">Annuler</button>
            </div>
          </div>
        )}
      </div>
    </Sheet>
  );
}
