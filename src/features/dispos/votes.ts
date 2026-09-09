// Dispos — comment on montre les trois réponses possibles, partout pareil.
import type { Vote } from './types';

export const VOTE_STYLE: Record<Vote, { label: string; emoji: string; color: string }> = {
  yes: { label: 'Dispo', emoji: '✅', color: '#34d399' },
  maybe: { label: 'Peut-être', emoji: '🤔', color: '#fbbf24' },
  no: { label: 'Pas dispo', emoji: '⛔', color: '#fb7185' },
};
