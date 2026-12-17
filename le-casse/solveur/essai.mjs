// Outil de mise au point :
//   node solveur/essai.mjs <n° de casse | cN>                    → plan + recherches (any%, 100 %, routes)
//   node solveur/essai.mjs <n° de casse | cN> <code> [100] [kit] → rejoue une suite d'actions pas à pas
import { compileLevel, initState, step, render, parseActions, ACTION_CODES } from '../src/engine.js';
import { LEVELS } from '../src/levels.js';
import { genererContrat } from '../src/contrat.js';
import { FAMILLES } from './routes.mjs';
import { solve } from './recherche.mjs';

const arg = process.argv[2] || '1';
const def = arg[0] === 'c' ? genererContrat(parseInt(arg.slice(1), 10), solve) : LEVELS[parseInt(arg, 10) - 1];
const L = compileLevel(def);
const code = process.argv[3];
if (code && code !== '-') {
  let S = initState(L, parseInt(process.argv[5] || '0', 10));
  console.log(render(L, S), '\n');
  for (const a of parseActions(code)) {
    const ev = [];
    const N = step(L, S, a, process.argv[4] === '100', ev);
    console.log('> ' + ACTION_CODES[a], N ? '' : 'IMPOSSIBLE', ev.filter((e) => !['move', 'gmove', 'wait'].includes(e.type)).map((e) => JSON.stringify(e)).join(' '));
    if (N) { S = N; console.log(render(L, S), ` t=${S.t} alertes=${S.al}`, ['', 'ATTRAPÉ', 'RÉUSSI'][S.status], '\n'); }
  }
} else {
  console.log(render(L, initState(L)), `\n${L.w}x${L.h}`);
  const run = (label, opts) => {
    const t0 = Date.now();
    const r = solve(L, { maxStates: 1.2e6, ...opts });
    console.log(label.padEnd(40), String(r.turns).padStart(4), (r.code || (r.aborted ? 'ABANDON' : 'IMPOSSIBLE')).padEnd(60), `${r.explored} états, ${Date.now() - t0} ms`);
    return r;
  };
  const A = run('any%', { goalAll: false });
  run('100 %', { goalAll: true });
  for (const f of FAMILLES) run('route : ' + f.cle, { kit: f.kit || 0, ...f.opts(L), exits: f.autreSortie ? new Set(L.exits.filter((e) => e !== A.exit)) : undefined });
}
