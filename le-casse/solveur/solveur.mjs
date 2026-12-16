// Solveur de « Le Casse » — indépendant du jeu : il n'utilise que le moteur de règles.
//   node solveur/solveur.mjs            → résout les 6 niveaux (any%, 100 %, routes prévues)
//   node solveur/solveur.mjs 3          → seulement le niveau 3
// Écrit solveur/resultats.json et solveur/RESULTATS.md, puis rejoue chaque solution pour la contrôler.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { compileLevel, replay, parseActions } from '../src/engine.js';
import { LEVELS } from '../src/levels.js';
import { ROUTES, zone } from './routes.mjs';
import { solve } from './recherche.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const only = process.argv[2] ? parseInt(process.argv[2], 10) : 0;
const out = [];
let ok = true;

function check(L, r, goalAll) {
  if (r.turns < 0) return false;
  const S = replay(L, parseActions(r.code), goalAll);
  return S.status === 2 && S.t === r.turns;
}

for (const def of LEVELS) {
  if (only && def.id !== only) continue;
  const L = compileLevel(def);
  const res = { id: def.id, nom: def.nom, taille: `${L.w}×${L.h}`, routes: [] };
  for (const [cat, goalAll] of [['any', false], ['cent', true]]) {
    const t0 = Date.now();
    const r = solve(L, { goalAll });
    const valide = check(L, r, goalAll);
    if (!valide) ok = false;
    res[cat] = { tours: r.turns, actions: r.code || null, etats: r.explored, ms: Date.now() - t0, valide };
    console.log(`Niveau ${def.id} ${cat === 'any' ? 'any% ' : '100 %'} : ${String(r.turns).padStart(3)} tours  ${r.code}  [${r.explored} états]${valide ? '' : '  ✗ ÉCHEC'}`);
  }
  for (const rt of ROUTES[def.id] || []) {
    const r = solve(L, {
      goalAll: false, forbid: rt.forbid, require: rt.require,
      forbidTiles: rt.forbidZone ? zone(L, rt.forbidZone) : null,
      requireTiles: (rt.requireZone || []).map((z) => zone(L, z)),
      forbidBump: rt.forbidBump ? zone(L, rt.forbidBump) : null,
      requireBump: (rt.requireBump || []).map((z) => zone(L, z)),
    });
    const valide = check(L, r, false);
    if (!valide) ok = false;
    res.routes.push({ nom: rt.nom, tours: r.turns, actions: r.code || null, valide });
    console.log(`   route « ${rt.nom} » : ${r.turns} tours  ${r.code}${valide ? '' : '  ✗ ÉCHEC'}`);
  }
  out.push(res);
}

if (!only) {
  fs.writeFileSync(path.join(here, 'resultats.json'), JSON.stringify(out, null, 1));
  const sum = (k) => out.reduce((a, r) => a + r[k].tours, 0);
  let md = '# Résultats du solveur\n\nCodes d\'actions : `NESW` se déplacer / pousser / interagir, `.` attendre, `nesw` agir, `^>v<` lancer.\n\n';
  md += '| Niveau | any% | 100 % |\n|---|---|---|\n';
  for (const r of out) md += `| ${r.id}. ${r.nom} | ${r.any.tours} | ${r.cent.tours} |\n`;
  md += `| **Total** | **${sum('any')}** | **${sum('cent')}** |\n`;
  for (const r of out) {
    md += `\n## ${r.id}. ${r.nom} (${r.taille})\n\n- any% — **${r.any.tours}** : \`${r.any.actions}\`\n- 100 % — **${r.cent.tours}** : \`${r.cent.actions}\`\n`;
    for (const rt of r.routes) md += `- route « ${rt.nom} » — ${rt.tours} : \`${rt.actions}\`\n`;
  }
  fs.writeFileSync(path.join(here, 'RESULTATS.md'), md);
  console.log(`\nTotal any% ${sum('any')} — total 100 % ${sum('cent')}`);
}
console.log(ok ? '\nTout est résolu et vérifié par rejeu.' : '\n✗ Au moins une recherche a échoué.');
process.exit(ok ? 0 : 1);
