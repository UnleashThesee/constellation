// Contrats : des casses générés. Le numéro du contrat suffit à le retrouver à l'identique.
// Un plan n'est retenu que si le solveur lui trouve une solution any% et une solution 100 %.
import { genererNiveau } from './generateur.js';
import { compileLevel } from './engine.js';

// Les six gabarits : chacun ajoute une mécanique au précédent (comme les six casses).
export const PROFILS = {
  1: { cols: 3, rows: 2, w: [3, 5], h: [3, 4], gardes: 2, bonus: 1, sorties: 2, eclaire: 0.6, boucles: 0.6 },
  2: { cols: 3, rows: 2, w: [3, 5], h: [3, 4], gardes: 2, bonus: 2, sorties: 2, eclaire: 0.7, boucles: 0.6, lampes: 1 },
  3: { cols: 3, rows: 3, w: [3, 5], h: [2, 3], gardes: 3, bonus: 2, sorties: 2, eclaire: 0.6, boucles: 0.5, lampes: 1, cailloux: 2, meubles: 2 },
  4: { cols: 4, rows: 2, w: [3, 4], h: [3, 4], gardes: 3, bonus: 2, sorties: 3, eclaire: 0.6, boucles: 0.5, lampes: 1, cailloux: 2, fioles: 1, meubles: 1 },
  5: { cols: 4, rows: 3, w: [3, 4], h: [2, 3], gardes: 3, bonus: 2, sorties: 3, eclaire: 0.6, boucles: 0.5, lampes: 1, cailloux: 2, fioles: 1, cles: 1, meubles: 1 },
  6: { cols: 4, rows: 3, w: [3, 4], h: [2, 3], gardes: 4, bonus: 3, sorties: 3, eclaire: 0.65, boucles: 0.5, lampes: 1, cailloux: 2, fioles: 1, cles: 1, caisses: 2, meubles: 1 },
};

export const NB_GABARITS = 6;
export const gabaritDe = (n) => ((n - 1) % NB_GABARITS) + 1;

const LIEUX = [
  ['L\'étude du notaire', 'coffret', 'bourse'], ['La villa des Glycines', 'tableau', 'bague'], ['Le cabinet du collectionneur', 'statuette', 'parchemin'],
  ['L\'hôtel des ventes', 'tableau', 'bourse'], ['La maison du joaillier', 'bague', 'bourse'], ['Le presbytère', 'grimoire', 'parchemin'],
  ['Le cercle des négociants', 'lingots', 'bourse'], ['L\'observatoire', 'orbe', 'parchemin'], ['La réserve du musée', 'statuette', 'tableau'],
  ['Le pavillon de chasse', 'tresor', 'bourse'], ['Le bureau des douanes', 'lingots', 'coffret'], ['L\'atelier de l\'horloger', 'coffret', 'bague'],
];
const QUARTIERS = ['Quai des Brumes', 'Rue du Guet', 'Passage des Lanternes', 'Place aux Herbes', 'Impasse du Puits', 'Cours des Tanneurs', 'Ruelle de l\'Écu', 'Faubourg Saint-Loup', 'Rue de la Monnaie', 'Montée des Carmes'];

// `solve` est la recherche du dossier solveur/ (passée en paramètre pour garder ce module léger).
export function genererContrat(n, solve) {
  const gab = gabaritDe(n);
  const lieu = LIEUX[(n * 7 + 3) % LIEUX.length], quartier = QUARTIERS[(n * 3 + 1) % QUARTIERS.length];
  for (let k = 0; k < 60; k++) {
    const graine = n * 1000 + k;
    let def, L;
    try { def = genererNiveau(graine, PROFILS[gab]); L = compileLevel(def); } catch (e) { continue; }
    if (L.loot.length < 2 || L.exits.length < 2) continue;
    const a = solve(L, { goalAll: false, weight: 2, maxStates: 60000 });
    if (a.turns < 16) continue; // introuvable, ou trop court pour être intéressant
    const c = solve(L, { goalAll: true, weight: 2, maxStates: 60000 });
    if (c.turns < 0) continue;
    def.id = 'c' + n; def.contrat = n; def.gabarit = gab; def.graine = graine;
    def.nom = lieu[0]; def.lieu = quartier;
    def.butin = { main: lieu[1], bonus: lieu[2] };
    return def;
  }
  return null;
}
