// Routes de référence, exprimées comme des contraintes pour le solveur (voir recherche.mjs).
// Les mêmes familles servent pour tous les casses : seules celles qui sont réalisables comptent.
import { KITS } from '../src/engine.js';

export const FAMILLES = [
  { cle: 'portes', nom: 'Par les portes — sans jamais quitter le sol', opts: (L) => ({ maxH: 0 }) },
  { cle: 'fenetres', nom: 'Par les fenêtres — en enjambant au moins un rebord, sans monter plus haut', si: (L) => L.ch.includes('W'), opts: (L) => ({ maxH: 1, requireTiles: [tuiles(L, (t) => L.ch[t] === 'W')] }) },
  { cle: 'toits', nom: 'Par les hauteurs — en passant sur un mur ou un meuble haut', opts: (L) => ({ requireTiles: [tuiles(L, (t) => L.H[t] === 2)] }) },
  { cle: 'fantome', nom: 'Fantôme — sans jamais être repéré', opts: () => ({ ghost: true }) },
  { cle: 'culot', nom: 'Culot — se faire voir et semer les gardes', opts: () => ({ alert: true }) },
  { cle: 'chute', nom: 'Chute libre — assommer un garde en lui tombant dessus', opts: () => ({ require: ['takedown'] }) },
  { cle: 'cailloux', nom: 'Diversion — un caillou bien lancé', kit: 1, opts: () => ({ require: ['throw'] }) },
  { cle: 'caisse', nom: 'Déménageur — en poussant une caisse', si: (L) => L.hasCrates, opts: () => ({ require: ['push'] }) },
  { cle: 'grappin', nom: 'Monte-en-l\'air — grimper d\'un coup au grappin', kit: 2, opts: () => ({ require: ['hook'] }) },
  { cle: 'tyrolienne', nom: 'Tyrolienne — se hisser de loin au grappin', kit: 2, opts: () => ({ require: ['zip'] }) },
  { cle: 'arrache', nom: 'Pêcheur — arracher le butin de loin au grappin', kit: 2, si: (L) => L.loot.some((l) => l.solid), opts: () => ({ require: ['grab'] }) },
  { cle: 'fumee', nom: 'Écran de fumée — un fumigène', kit: 3, opts: () => ({ require: ['smoke'] }) },
  { cle: 'fiole', nom: 'Marchand de sable — la fiole', kit: 4, opts: () => ({ require: ['ko'] }) },
  { cle: 'sortie', nom: 'Autre issue — ressortir ailleurs', autreSortie: true, si: (L) => L.exits.length > 1, opts: () => ({}) },
];

export function tuiles(L, f) {
  const s = new Set();
  for (let t = 0; t < L.n; t++) if (f(t)) s.add(t);
  return s;
}

export const nomKit = (k) => KITS[k].nom;
