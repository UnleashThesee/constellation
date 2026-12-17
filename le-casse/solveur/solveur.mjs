// Solveur de « Le Casse » — indépendant du jeu : il n'utilise que le moteur de règles.
//   node solveur/solveur.mjs            → les 6 casses (any%, 100 %, par équipement, routes) puis les contrats 1 à 12
//   node solveur/solveur.mjs 3          → seulement le casse 3
//   node solveur/solveur.mjs c 40       → seulement le contrat n° 40
//   node solveur/solveur.mjs assemble   → réunit les résultats des casses calculés un par un, ajoute les contrats
// Écrit solveur/resultats.json et solveur/RESULTATS.md, et rejoue chaque solution pour la contrôler.
//
// Méthode : A* exact tant que la recherche tient dans le plafond d'états (la solution est alors
// prouvée optimale) ; sinon A* pondéré à plusieurs poids, et on garde la meilleure solution trouvée.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { compileLevel, replay, parseActions, KITS } from '../src/engine.js';
import { LEVELS } from '../src/levels.js';
import { genererContrat } from '../src/contrat.js';
import { FAMILLES } from './routes.mjs';
import v8 from 'v8';
import { solve, kindsOf } from './recherche.mjs';

// Garde-fou mémoire : une recherche qui approche de la limite du tas abandonne (on passe alors à l'A* pondéré).
// (Lancer node avec --expose-gc rend la mesure exacte ; sans cela on ne coupe qu'au ras de la limite.)
const TAS = v8.getHeapStatistics().heap_size_limit;
const stop = () => {
  const u = process.memoryUsage().heapUsed;
  if (!global.gc) return u > TAS * 0.9;
  if (u < TAS * 0.68) return false;
  global.gc();
  return process.memoryUsage().heapUsed > TAS * 0.68;
};

const here = path.dirname(fileURLToPath(import.meta.url));
const PLAFOND_EXACT = 2.0e6, PLAFOND_KIT = 9e5, PLAFOND_ROUTE = 7e5, PLAFOND_PONDERE = 3e5;
let ok = true;

export function meilleur(L, opts, plafond = PLAFOND_EXACT, poids = [1.2, 1.5, 2, 3]) {
  const t0 = Date.now();
  const kit = opts.kit || 0;
  opts = { ...opts, stop };
  let r = solve(L, { ...opts, maxStates: plafond });
  let etats = r.explored, res = null;
  if (r.turns > 0) res = { ...r, prouve: true };
  else if (r.aborted) {
    // heuristique « appuis fixes » d'abord (plus directive) ; avec des caisses, on essaie aussi l'admissible
    for (const sansCaisses of L.hasCrates ? [true, false] : [true]) {
      for (const w of poids) {
        const x = solve(L, { ...opts, weight: w, sansCaisses, maxStates: PLAFOND_PONDERE });
        etats += x.explored;
        if (x.turns > 0 && (!res || x.turns < res.turns)) res = { ...x, prouve: false };
      }
    }
  }
  if (!res) return { tours: -1, actions: null, kit, prouve: !r.aborted, etats, ms: Date.now() - t0 };
  // contrôle par rejeu
  const S = replay(L, parseActions(res.code), !!opts.goalAll, kit);
  const valide = S.status === 2 && S.t === res.turns;
  if (!valide) ok = false;
  const k = kindsOf(L, res.actions, kit);
  return { tours: res.turns, actions: res.code, kit, prouve: res.prouve, alertes: res.alerts, sortie: `${L.X[res.exit]},${L.Y[res.exit]}`, sortieCase: res.exit, hauteur: k.haut, outils: [...k].filter((x) => !['move', 'wait', 'open', 'none'].includes(x)), etats, ms: Date.now() - t0, valide };
}

const ligne = (nom, r) => console.log(`  ${nom.padEnd(72)} ${String(r.tours).padStart(4)} ${r.tours > 0 ? (r.prouve ? '(optimal)' : '(meilleur trouvé)') : (r.prouve ? '(impossible)' : '(non trouvé)')}  ${r.actions || ''}  [${r.etats} états, ${r.ms} ms]`);

function casse(def) {
  const L = compileLevel(def);
  const res = { id: def.id, nom: def.nom, taille: `${L.w}×${L.h}`, kits: [], routes: [] };
  console.log(`\nCasse ${def.id} — ${def.nom} (${res.taille})`);
  // par équipement ; le record du jeu ne distingue pas l'équipement : on retient le meilleur des cinq
  KITS.forEach((kit, k) => {
    const any = meilleur(L, { goalAll: false, kit: k }, k ? PLAFOND_KIT : PLAFOND_EXACT); ligne(`any%  — ${kit.nom}`, any);
    const cent = meilleur(L, { goalAll: true, kit: k }, k ? PLAFOND_KIT : PLAFOND_EXACT); ligne(`100 % — ${kit.nom}`, cent);
    res.kits.push({ kit: k, nom: kit.nom, any, cent });
  });
  const mieux = (cat) => res.kits.map((x) => x[cat]).filter((r) => r.tours > 0).sort((a, b) => a.tours - b.tours || a.kit - b.kit)[0] || { tours: -1 };
  res.any = res.kits[0].any; res.cent = res.kits[0].cent; // mains nues
  res.anyToutKit = mieux('any'); res.centToutKit = mieux('cent');
  if (res.any.tours < 0 || res.cent.tours < 0) ok = false;
  for (const f of FAMILLES) {
    if (f.si && !f.si(L)) { res.routes.push({ cle: f.cle, nom: f.nom, tours: -1, actions: null, kit: f.kit || 0, prouve: true, etats: 0, ms: 0 }); console.log(`  route « ${f.nom} » : sans objet ici`); continue; }
    const opts = { goalAll: false, kit: f.kit || 0, ...f.opts(L) };
    if (f.autreSortie) opts.exits = new Set(L.exits.filter((e) => e !== res.any.sortieCase));
    const r = meilleur(L, opts, PLAFOND_ROUTE, [1.5, 2.5]);
    ligne('route « ' + f.nom + ' »', r);
    res.routes.push({ cle: f.cle, nom: f.nom, ...r });
  }
  // au moins trois routes réalisables et réellement distinctes (suites d'actions différentes)
  const distinctes = new Set(res.routes.filter((r) => r.tours > 0).map((r) => r.actions));
  res.routesDistinctes = distinctes.size;
  console.log(`  → ${distinctes.size} routes distinctes`);
  if (distinctes.size < 3) { ok = false; console.log('  ✗ moins de trois routes distinctes'); }
  consolider(L, res);
  return res;
}

// Une recherche contrainte (route) ou menée avec un autre équipement tombe parfois sur plus court que la
// recherche libre quand celle-ci n'a pas pu être prouvée : on recoupe tout, chaque candidat étant rejoué
// avec l'équipement visé. Un score ainsi amélioré n'est plus « prouvé ».
function consolider(L, res) {
  const essayer = (cible, cat, cand) => {
    if (!cand || !cand.actions || cand.tours <= 0) return;
    const but = res.kits[cible][cat];
    if (but.tours > 0 && (but.prouve || cand.tours >= but.tours)) return;
    let S;
    try { S = replay(L, parseActions(cand.actions), cat === 'cent', cible); } catch (e) { return; } // action impossible avec cet équipement
    if (S.status !== 2 || S.t !== cand.tours) return;
    const k = kindsOf(L, parseActions(cand.actions), cible);
    console.log(`  recoupement : ${cat === 'cent' ? '100 %' : 'any%'} ${res.kits[cible].nom} ${but.tours} → ${cand.tours}`);
    res.kits[cible][cat] = { ...cand, kit: cible, prouve: false, alertes: S.al, sortie: `${L.X[S.p]},${L.Y[S.p]}`, sortieCase: S.p, hauteur: k.haut, outils: [...k].filter((x) => !['move', 'wait', 'open', 'none'].includes(x)), valide: true, cle: undefined, nom: undefined };
  };
  for (let passe = 0; passe < 2; passe++) {
    res.kits.forEach((kc, cible) => {
      for (const r of res.routes) if ((r.kit || 0) === 0 || r.kit === cible) essayer(cible, 'any', r);
      for (const autre of res.kits) { essayer(cible, 'any', autre.any); essayer(cible, 'cent', autre.cent); }
    });
  }
  const mieux = (cat) => res.kits.map((x) => x[cat]).filter((r) => r.tours > 0).sort((a, b) => a.tours - b.tours || a.kit - b.kit)[0] || { tours: -1 };
  res.any = res.kits[0].any; res.cent = res.kits[0].cent;
  res.anyToutKit = mieux('any'); res.centToutKit = mieux('cent');
}

function contrat(n) {
  const def = genererContrat(n, solve);
  if (!def) { ok = false; console.log(`Contrat ${n} : aucun plan valide`); return { n, nom: null }; }
  const L = compileLevel(def);
  const res = { n, nom: def.nom, lieu: def.lieu, gabarit: def.gabarit, graine: def.graine, taille: `${L.w}×${L.h}`, map: def.map };
  console.log(`\nContrat n° ${n} — ${def.nom} (gabarit ${def.gabarit}, ${res.taille})`);
  res.any = meilleur(L, { goalAll: false }, 6e5, [1.5, 2.5]); ligne('any%', res.any);
  res.cent = meilleur(L, { goalAll: true }, 6e5, [1.5, 2.5]); ligne('100 %', res.cent);
  if (res.any.tours < 0 || res.cent.tours < 0) ok = false;
  return res;
}

const arg = process.argv[2];
if (arg === 'assemble') {
  // réunit les résultats partiels des six casses (calculés séparément) et ajoute les contrats
  const out = { casses: LEVELS.map((d) => JSON.parse(fs.readFileSync(path.join(here, 'partiel', `casse${d.id}.json`), 'utf8'))), contrats: [] };
  for (const r of out.casses) {
    consolider(compileLevel(LEVELS[r.id - 1]), r);
    if (r.any.tours < 0 || r.cent.tours < 0 || r.routesDistinctes < 3) ok = false;
  }
  for (let n = 1; n <= 12; n++) out.contrats.push(contrat(n));
  ecrire(out);
} else if (arg === 'c') { contrat(parseInt(process.argv[3] || '1', 10)); } else if (arg && arg !== 'tout') {
  const r = casse(LEVELS[parseInt(arg, 10) - 1]);
  // résultat partiel (assemblé ensuite par « node solveur/solveur.mjs assemble »)
  fs.mkdirSync(path.join(here, 'partiel'), { recursive: true });
  fs.writeFileSync(path.join(here, 'partiel', `casse${r.id}.json`), JSON.stringify(r));
} else {
  const out = { casses: LEVELS.map(casse), contrats: [] };
  for (let n = 1; n <= 12; n++) out.contrats.push(contrat(n));
  ecrire(out);
}

export function ecrire(out) {
  const propre = JSON.parse(JSON.stringify(out, (k, v) => (k === 'sortieCase' ? undefined : v)));
  fs.writeFileSync(path.join(here, 'resultats.json'), JSON.stringify(propre, null, 1));
  const sum = (k) => out.casses.reduce((a, r) => a + r[k].tours, 0);
  const q = (r) => (r.tours > 0 ? `**${r.tours}**${r.prouve ? '' : ' ≤'}` : '—');
  let md = '# Résultats du solveur\n\nCodes d\'actions : `NESW` se déplacer (marcher, grimper, descendre, pousser, ouvrir), `.` attendre, `nesw` agir ou sauter (Maj + direction), `^>v<` lancer un caillou, `1234` lancer un fumigène (nord, est, sud, ouest).\n';
  md += 'Sans marque : optimal prouvé (A* exact). « ≤ » : meilleure solution trouvée, non prouvée optimale.\n\n';
  md += '## Meilleurs scores (tous équipements confondus — c\'est ce que le jeu enregistre)\n\n| Casse | any% | avec | 100 % | avec |\n|---|---|---|---|---|\n';
  for (const r of out.casses) md += `| ${r.id}. ${r.nom} | ${q(r.anyToutKit)} | ${KITS[r.anyToutKit.kit || 0].nom} | ${q(r.centToutKit)} | ${KITS[r.centToutKit.kit || 0].nom} |\n`;
  md += `| **Total** | **${sum('anyToutKit')}** | | **${sum('centToutKit')}** | |\n`;
  md += '\n## Mains nues\n\n| Casse | any% | 100 % |\n|---|---|---|\n';
  for (const r of out.casses) md += `| ${r.id}. ${r.nom} | ${q(r.any)} | ${q(r.cent)} |\n`;
  md += `| **Total** | **${sum('any')}** | **${sum('cent')}** |\n`;
  for (const r of out.casses) {
    md += `\n## ${r.id}. ${r.nom} (${r.taille})\n\n| équipement | any% | 100 % |\n|---|---|---|\n`;
    for (const k of r.kits) md += `| ${k.nom} | ${q(k.any)} | ${q(k.cent)} |\n`;
    md += '\n';
    for (const k of r.kits) { if (k.any.tours > 0) md += `- any% (${k.nom}) — ${q(k.any)} : \`${k.any.actions}\`\n`; if (k.cent.tours > 0) md += `- 100 % (${k.nom}) — ${q(k.cent)} : \`${k.cent.actions}\`\n`; }
    md += `\nRoutes (${r.routesDistinctes} distinctes) :\n\n`;
    for (const rt of r.routes) md += rt.tours > 0 ? `- « ${rt.nom} »${rt.kit ? ` [${KITS[rt.kit].nom}]` : ''} — ${q(rt)} : \`${rt.actions}\`\n` : `- « ${rt.nom} » — ${rt.prouve ? 'impossible ici' : 'non trouvée'}\n`;
  }
  md += '\n## Contrats (générés, mains nues)\n\n| n° | lieu | gabarit | any% | 100 % |\n|---|---|---|---|---|\n';
  for (const c of out.contrats) if (c.nom) md += `| ${c.n} | ${c.nom} | ${c.gabarit} | ${q(c.any)} | ${q(c.cent)} |\n`;
  for (const c of out.contrats) if (c.nom) md += `\n### Contrat n° ${c.n}\n\n- any% — ${q(c.any)} : \`${c.any.actions}\`\n- 100 % — ${q(c.cent)} : \`${c.cent.actions}\`\n`;
  fs.writeFileSync(path.join(here, 'RESULTATS.md'), md);
  console.log(`\nMains nues : total any% ${sum('any')} — total 100 % ${sum('cent')}`);
  console.log(`Tous équipements : total any% ${sum('anyToutKit')} — total 100 % ${sum('centToutKit')}`);
}
console.log(ok ? '\nTout est résolu et vérifié par rejeu.' : '\n✗ Au moins une recherche a échoué.');
process.exit(ok ? 0 : 1);
