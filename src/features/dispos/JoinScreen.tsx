// Dispos — entrée dans l'app : créer/rejoindre un groupe, puis se présenter.
import { useRef, useState } from 'react';
import type { Member } from './types';
import { COLORS, EMOJIS, newRoomCode, normalizeRoom } from './store';
import { fileToAvatar } from './avatar';
import { Avatar } from './ui';

/** Écran d'accueil quand aucun code de groupe n'est dans le lien. */
export function LandingScreen({ onOpen }: { onOpen: (room: string) => void }) {
  const [code, setCode] = useState('');
  const clean = normalizeRoom(code);
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-6 p-6">
      <div>
        <div className="text-5xl">🗓️</div>
        <h1 className="mt-3 text-3xl font-black leading-tight">Dispos</h1>
        <p className="mt-2 text-sm text-white/60">
          Un calendrier partagé pour savoir <b className="text-white/85">qui est chaud, et quand</b>.
          Pas de compte, pas de mot de passe : un lien, un prénom, une bouille.
        </p>
      </div>

      <button onClick={() => onOpen(newRoomCode())}
        className="rounded-2xl bg-fuchsia-500 py-4 text-base font-black text-white shadow-lg shadow-fuchsia-500/30 transition active:scale-95">
        ✨ Créer un groupe
      </button>

      <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-white/30">
        <span className="h-px flex-1 bg-white/10" />ou<span className="h-px flex-1 bg-white/10" />
      </div>

      <form onSubmit={e => { e.preventDefault(); if (clean) onOpen(clean); }} className="flex gap-2">
        <input value={code} onChange={e => setCode(e.target.value)} placeholder="Code du groupe"
          autoCapitalize="none" autoCorrect="off" spellCheck={false}
          className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm outline-none focus:border-fuchsia-400" />
        <button type="submit" disabled={!clean}
          className="rounded-2xl bg-white/10 px-5 text-sm font-bold transition active:scale-95 disabled:opacity-40">
          Rejoindre
        </button>
      </form>
      <p className="text-center text-[11px] text-white/35">
        Tout le monde qui a le lien voit le calendrier. Choisis un code que tes potes ne devineront pas par hasard.
      </p>
    </div>
  );
}

/** Formulaire de profil : prénom, tête, couleur. Sert à l'arrivée et aux retouches. */
export function ProfileForm({ draft, setDraft, onSubmit, submitLabel }: {
  draft: Member;
  setDraft: (m: Member) => void;
  onSubmit: () => void;
  submitLabel: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const pickPhoto = async (file?: File) => {
    if (!file) return;
    setBusy(true); setError('');
    try { setDraft({ ...draft, avatar: await fileToAvatar(file) }); }
    catch (e) { setError(e instanceof Error ? e.message : "Photo impossible à lire."); }
    finally { setBusy(false); }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Avatar m={draft} size={72} ring={draft.color} />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value.slice(0, 24) })}
            placeholder="Ton prénom" maxLength={24}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-base outline-none focus:border-fuchsia-400" />
          <div className="flex gap-2">
            <button onClick={() => fileRef.current?.click()} disabled={busy}
              className="flex-1 rounded-xl border border-white/10 py-2 text-xs font-semibold transition active:scale-95 disabled:opacity-50">
              {busy ? '…' : '📷 Ma photo'}
            </button>
            {draft.avatar && (
              <button onClick={() => setDraft({ ...draft, avatar: '' })}
                className="rounded-xl border border-white/10 px-3 text-xs transition active:scale-95">Retirer</button>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden"
            onChange={e => { pickPhoto(e.target.files?.[0]); e.target.value = ''; }} />
        </div>
      </div>
      {error && <p className="text-xs text-rose-300">{error}</p>}

      {!draft.avatar && (
        <div>
          <p className="mb-1.5 text-[11px] uppercase tracking-widest text-white/40">Ou un avatar</p>
          <div className="grid grid-cols-8 gap-1.5">
            {EMOJIS.map(e => (
              <button key={e} onClick={() => setDraft({ ...draft, emoji: e })}
                className={`aspect-square rounded-xl text-lg transition active:scale-90 ${draft.emoji === e ? 'bg-white/20 ring-2 ring-fuchsia-400' : 'bg-white/5'}`}>
                {e}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="mb-1.5 text-[11px] uppercase tracking-widest text-white/40">Ta couleur</p>
        <div className="flex flex-wrap gap-2">
          {COLORS.map(c => (
            <button key={c} onClick={() => setDraft({ ...draft, color: c })} aria-label={`couleur ${c}`}
              className={`h-8 w-8 rounded-full transition active:scale-90 ${draft.color === c ? 'ring-2 ring-white' : ''}`}
              style={{ background: c }} />
          ))}
        </div>
      </div>

      <button onClick={onSubmit} disabled={!draft.name.trim()}
        className="rounded-2xl bg-fuchsia-500 py-3.5 text-base font-black text-white transition active:scale-95 disabled:opacity-40">
        {submitLabel}
      </button>
    </div>
  );
}

/** Première visite dans un groupe : on se présente avant de voir le calendrier. */
export function ProfileScreen({ draft, setDraft, onSubmit, room }: {
  draft: Member; setDraft: (m: Member) => void; onSubmit: () => void; room: string;
}) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-5 p-6">
      <div>
        <h1 className="text-2xl font-black">Qui es-tu ?</h1>
        <p className="mt-1 text-sm text-white/55">
          Tu rejoins le groupe <b className="text-white/85">{room}</b>. Ta tête apparaîtra sur les jours où tu es dispo.
        </p>
      </div>
      <ProfileForm draft={draft} setDraft={setDraft} onSubmit={onSubmit} submitLabel="Entrer dans le groupe" />
    </div>
  );
}
