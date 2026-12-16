// Outil de mise au point : node solveur/essai.mjs <n° niveau> [code d'actions à rejouer]
import { compileLevel, initState, step, render, parseActions, ACTION_CODES } from '../src/engine.js';
import { LEVELS } from '../src/levels.js';
import { ROUTES, zone } from './routes.mjs';
import { solve } from './recherche.mjs';

const n = parseInt(process.argv[2] || '1', 10);
const def = LEVELS[n - 1];
const L = compileLevel(def);
const code = process.argv[3];
if (code && code !== '-') {
  let S = initState(L);
  console.log(render(L, S), '\n');
  for (const a of parseActions(code)) {
    const ev = [];
    const N = step(L, S, a, process.argv[4] === '100', ev);
    console.log('> ' + ACTION_CODES[a], N ? '' : 'IMPOSSIBLE', ev.filter((e) => !['move', 'gmove', 'wait'].includes(e.type)).map((e) => JSON.stringify(e)).join(' '));
    if (N) { S = N; console.log(render(L, S), ' t=' + S.t, ['', 'REPÉRÉ', 'RÉUSSI'][S.status], '\n'); }
  }
} else {
  console.log(render(L, initState(L)), `\n${L.w}x${L.h}`);
  const run = (label, opts) => {
    const t0 = Date.now();
    const r = solve(L, opts);
    console.log(label.padEnd(34), String(r.turns).padStart(4), (r.code || (r.aborted ? 'ABANDON' : 'IMPOSSIBLE')).padEnd(60), `${r.explored} états, ${Date.now() - t0} ms`);
    return r;
  };
  run('any%', { goalAll: false });
  run('100 %', { goalAll: true });
  for (const rt of ROUTES[n] || []) {
    const opts = { goalAll: !!rt.goalAll, forbid: rt.forbid, require: rt.require,
      forbidTiles: rt.forbidZone ? zone(L, rt.forbidZone) : null,
      requireTiles: (rt.requireZone || []).map((z) => zone(L, z)), forbidBump: rt.forbidBump ? zone(L, rt.forbidBump) : null, requireBump: (rt.requireBump || []).map((z) => zone(L, z)) };
    run('route : ' + rt.nom, opts);
  }
}
