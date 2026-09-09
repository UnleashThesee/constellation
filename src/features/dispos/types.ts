// Dispos — types partagés du calendrier de disponibilités.

/** Ce que quelqu'un dit d'une date. L'absence de vote = « pas répondu ». */
export type Vote = 'yes' | 'maybe' | 'no';

/** Une personne du groupe. Publiée telle quelle (message retenu) par son appareil. */
export interface Member {
  id: string;
  name: string;
  /** Photo carrée compressée en data-URL, ou '' si la personne préfère un emoji. */
  avatar: string;
  emoji: string;
  color: string;
  /** { '2026-09-12': 'yes', … } — uniquement les jours répondus. */
  days: Record<string, Vote>;
  updatedAt: number;
}

/** Une sortie proposée par quelqu'un, sur une date du calendrier. */
export interface Outing {
  id: string;
  date: string;      // 'YYYY-MM-DD'
  title: string;
  time: string;      // 'HH:MM' ou ''
  place: string;
  by: string;        // id du proposeur
  deleted?: boolean; // pierre tombale (les messages retenus ne s'oublient pas tout seuls)
  updatedAt: number;
}

/** Réglages du groupe, partagés par tout le monde. */
export interface GroupMeta {
  name: string;
  updatedAt: number;
}
