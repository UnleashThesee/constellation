// Dispos — briques d'interface partagées par les écrans.
import { useEffect, type ReactNode } from 'react';
import type { Member, Vote } from './types';
import { VOTE_STYLE } from './votes';

export function Avatar({ m, size = 32, ring, dim }: { m: Member; size?: number; ring?: string; dim?: boolean }) {
  const style: React.CSSProperties = {
    width: size, height: size, background: m.avatar ? '#000' : m.color,
    fontSize: Math.round(size * 0.52), boxShadow: ring ? `0 0 0 2px ${ring}` : undefined,
    opacity: dim ? 0.45 : 1,
  };
  return (
    <span title={m.name} style={style} className="inline-grid shrink-0 place-items-center overflow-hidden rounded-full leading-none">
      {m.avatar
        ? <img src={m.avatar} alt={m.name} className="h-full w-full object-cover" />
        : <span aria-hidden>{m.emoji}</span>}
    </span>
  );
}

/** Une rangée de têtes, tronquée par « +N » quand le groupe est nombreux. */
export function AvatarRow({ members, size = 22, max = 4 }: { members: Member[]; size?: number; max?: number }) {
  const shown = members.slice(0, max);
  const rest = members.length - shown.length;
  return (
    <span className="flex items-center" style={{ gap: 2 }}>
      {shown.map(m => <Avatar key={m.id} m={m} size={size} />)}
      {rest > 0 && (
        <span className="grid place-items-center rounded-full bg-white/15 font-bold text-white/80"
          style={{ width: size, height: size, fontSize: Math.round(size * 0.42) }}>+{rest}</span>
      )}
    </span>
  );
}

export function VoteButtons({ value, onChange }: { value?: Vote; onChange: (v: Vote | undefined) => void }) {
  const votes: Vote[] = ['yes', 'maybe', 'no'];
  return (
    <div className="grid grid-cols-3 gap-2">
      {votes.map(v => {
        const s = VOTE_STYLE[v];
        const on = value === v;
        return (
          <button key={v} onClick={() => onChange(on ? undefined : v)}
            className="rounded-2xl border py-3 text-sm font-bold transition active:scale-95"
            style={{
              borderColor: on ? s.color : 'rgba(255,255,255,.12)',
              background: on ? s.color : 'rgba(255,255,255,.05)',
              color: on ? '#0b0713' : '#fff',
            }}>
            <span className="block text-lg leading-none">{s.emoji}</span>
            <span className="mt-1 block text-xs">{s.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Panneau qui monte du bas : sur téléphone, c'est le geste attendu. */
export function Sheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
      <button aria-label="Fermer" onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative max-h-[85vh] w-full overflow-y-auto rounded-t-3xl border border-white/10 bg-[#150d24] p-4 pb-8 shadow-2xl sm:max-w-md sm:rounded-3xl sm:pb-4">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20 sm:hidden" />
        {children}
      </div>
    </div>
  );
}

export function StatusDot({ status }: { status: 'idle' | 'connecting' | 'online' | 'offline' }) {
  const color = status === 'online' ? '#34d399' : status === 'connecting' ? '#fbbf24' : '#9ca3af';
  const text = status === 'online' ? 'synchronisé' : status === 'connecting' ? 'connexion…' : 'hors-ligne';
  return (
    <span className="flex items-center gap-1.5 text-[11px] text-white/55">
      <span className="h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
      {text}
    </span>
  );
}
