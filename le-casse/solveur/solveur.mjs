// Solveur de « Le Casse » — indépendant du jeu : il n'utilise que le moteur de règles.
//   node solveur/solveur.mjs            → les 6 casses (any%, 100 %, routes) puis les contrats 1 à 12
//   node solveur/solveur.mjs 3          → seulement le casse 3
//   node solveur/solveur.mjs c 40       → seulement le contrat n° 40
// Écrit solveur/resultats.json et solveur/RESULTATS.md, et rejoue chaque solution pour la contrôler.
//
// Méthode : A* exact tant que la recherche tient dans le plafond d'états (la solution est alors
// prouvée optimale) ; sinon A* pondéré à plusieurs poids, et on garde la meilleure solution trouvée.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { compileLevel, replay, parseActions } from '../src/engine.js';
import { LEVELS } from '../src/levels.js';
import { genererContrat } from '../src/contrat.js';
import { routesDe } from './routes.mjs';
import { solve, kindsOf } from './recherche.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const PLAFOND_EXACT = 2.2e6, PLAFOND_PONDERE = 5e5;
let ok = true;

export function meilleur(L, opts, plafond = PLAFOND_EXACT) {
  const t0 = Date.now();
  let r = solve(L, { ...opts, maxStates: plafond });
  let etats = r.explored, res = null;
  if (r.turns > 0) res = { ...r, prouve: true };
  else if (r.aborted) {
    for (const w of [1.15, 1.3, 1.5, 2, 3]) {
      const x = solve(L, { ...opts, weight: w, maxStates: PLAFOND_PONDERE });
      etats += x.explored;
      if (x.turns > 0 && (!res || x.turns < res.turns)) res = { ...x, prouve: false };
    }
  }
  if (!res) return { tours: -1, actions: null, prouve: !r.aborted, etats, ms: Date.now() - t0 };
  // contrôle par rejeu
  const S = replay(L, parseActions(res.code), !!opts.goalAll);
  const valide = S.status === 2 && S.t === res.turns;
  if (!valide) ok = false;
  return { tours: res.turns, actions: res.code, prouve: res.prouve, alertes: res.alerts, sortie: `${L.X[res.exit]},${L.Y[res.exit]}`, sortieCase: res.exit, outils: [...kindsOf(L, res.actions)].filter((k) => !['move', 'wait', 'open', 'none'].includes(k)), etats, ms: Date.now() - t0, valide };
}

const ligne = (nom, r) => console.log(`  ${nom.padEnd(64)} ${String(r.tours).padStart(4)} ${r.tours > 0 ? (r.prouve ? '(optimal)' : '(meilleur trouvé)') : (r.prouve ? '(impossible)' : '(non trouvé)')}  ${r.actions || ''}  [${r.etats} états, ${r.ms} ms]`);

function casse(def) {
  const L = compileLevel(def);
  const res = { id: def.id, nom: def.nom, taille: `${L.w}×${L.h}`, routes: [] };
  console.log(`\nCasse ${def.id} — ${def.nom} (${res.taille})`);
  res.any = meilleur(L, { goalAll: false }); ligne('any%', res.any);
  res.cent = meilleur(L, { goalAll: true }); ligne('100 %', res.cent);
  if (res.any.tours < 0 || res.cent.tours < 0) ok = false;
  for (const rt of routesDe(def.id)) {
    const opts = { goalAll: false, ...rt.opts };
    if (rt.autreSortie) opts.exits = new Set(L.exits.filter((e) => e !== res.any.sortieCase));
    const r = meilleur(L, opts, 1.2e6);
    ligne('route « ' + rt.nom + ' »', r);
    res.routes.push({ cle: rt.cle, nom: rt.nom, ...r });
  }
  // au moins trois routes réalisables et réellement distinctes (suites d'actions différentes)
  const distinctes = new Set(res.routes.filter((r) => r.tours > 0).map((r) => r.actions));
  res.routesDistinctes = distinctes.size;
  if (distinctes.size < 3) { ok = false; console.log('  ✗ moins de trois routes distinctes'); }
  return res;
}

function contrat(n) {
  const def = genererContrat(n, solve);
  if (!def) { ok = false; console.log(`Contrat ${n} : aucun plan valide`); return { n, nom: null }; }
  const L = compileLevel(def);
  const res = { n, nom: def.nom, lieu: def.lieu, gabarit: def.gabarit, graine: def.graine, taille: `${L.w}×${L.h}`, map: def.map };
  console.log(`\nContrat n° ${n} — ${def.nom} (gabarit ${def.gabarit}, ${res.taille})`);
  res.any = meilleur(L, { goalAll: false }, 8e5); ligne('any%', res.any);
  res.cent = meilleur(L, { goalAll: true }, 8e5); ligne('100 %', res.cent);
  if (res.any.tours < 0 || res.cent.tours < 0) ok = false;
  return res;
}

const arg = process.argv[2];
if (arg === 'c') { contrat(parseInt(process.argv[3] || '1', 10)); } else if (arg) { casse(LEVELS[parseInt(arg, 10) - 1]); } else {
  const out = { casses: LEVELS.map(casse), contrats: [] };
  for (let n = 1; n <= 12; n++) out.contrats.push(contrat(n));
  const propre = JSON.parse(JSON.stringify(out, (k, v) => (k === 'sortieCase' ? undefined : v)));
  fs.writeFileSync(path.join(here, 'resultats.json'), JSON.stringify(propre, null, 1));
  const sum = (k) => out.casses.reduce((a, r) => a + r[k].tours, 0);
  const q = (r) => (r.tours > 0 ? `**${r.tours}**${r.prouve ? '' : ' ≤'}` : '—');
  let md = '# Résultats du solveur\n\nCodes d\'actions : `NESW` se déplacer / pousser / interagir, `.` attendre, `nesw` agir (Maj + direction), `^>v<` lancer.\n';
  md += 'Sans marque : optimal prouvé (A* exact). « ≤ » : meilleure solution trouvée, non prouvée optimale.\n\n';
  md += '| Casse | any% | 100 % |\n|---|---|---|\n';
  for (const r of out.casses) md += `| ${r.id}. ${r.nom} | ${q(r.any)} | ${q(r.cent)} |\n`;
  md += `| **Total** | **${sum('any')}** | **${sum('cent')}** |\n`;
  for (const r of out.casses) {
    md += `\n## ${r.id}. ${r.nom} (${r.taille})\n\n- any% — ${q(r.any)} : \`${r.any.actions}\`\n- 100 % — ${q(r.cent)} : \`${r.cent.actions}\`\n`;
    for (const rt of r.routes) md += rt.tours > 0 ? `- route « ${rt.nom} » — ${q(rt)} : \`${rt.actions}\`\n` : `- route « ${rt.nom} » — ${rt.prouve ? 'impossible ici' : 'non trouvée'}\n`;
  }
  md += '\n## Contrats (générés)\n\n| n° | lieu | gabarit | any% | 100 % |\n|---|---|---|---|---|\n';
  for (const c of out.contrats) if (c.nom) md += `| ${c.n} | ${c.nom} | ${c.gabarit} | ${q(c.any)} | ${q(c.cent)} |\n`;
  for (const c of out.contrats) if (c.nom) md += `\n### Contrat n° ${c.n}\n\n- any% — ${q(c.any)} : \`${c.any.actions}\`\n- 100 % — ${q(c.cent)} : \`${c.cent.actions}\`\n`;
  fs.writeFileSync(path.join(here, 'RESULTATS.md'), md);
  console.log(`\nTotal any% ${sum('any')} — total 100 % ${sum('cent')}`);
}
console.log(ok ? '\nTout est résolu et vérifié par rejeu.' : '\n✗ Au moins une recherche a échoué.');
process.exit(ok ? 0 : 1);
