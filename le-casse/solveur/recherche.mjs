// Recherche A* exacte sur les états du moteur (chaque action coûte 1 tour).
// L'heuristique (distance de marche restante en ignorant gardes et portes) est admissible :
// la première solution trouvée est donc optimale pour les contraintes données.

import {
  step, initState, stateKey, N_ACTIONS, GS, G_M, G_P, M_KO, A_WAIT, A_ACT, A_THROW, ACTION_CODES,
} from '../src/engine.js';

const INF = 1e9;

// Nature d'une action dans un état donné (pour les contraintes de route).
export function actionKind(L, S, a) {
  if (a === A_WAIT) return 'wait';
  if (a >= A_THROW) return 'throw';
  if (a >= A_ACT) {
    const q = L.nb[S.p * 4 + a - A_ACT];
    if (q < 0) return 'none';
    for (let o = 0; o < S.g.length; o += GS) if (S.g[o + G_P] === q) return S.g[o + G_M] !== M_KO ? 'steal' : 'pull';
    return S.cr.includes(q) ? 'pull' : 'close';
  }
  const q = L.nb[S.p * 4 + a];
  if (q < 0) return 'none';
  for (let o = 0; o < S.g.length; o += GS) if (S.g[o + G_M] !== M_KO && S.g[o + G_P] === q) return S.ko > 0 ? 'ko' : 'steal';
  const di = L.doorAt[q];
  if (di >= 0 && S.doors[di] !== 1) return S.doors[di] === 2 ? 'unlock' : 'open';
  const li = L.lampObjAt[q];
  if (li >= 0 && (!L.lamps[li].wall || L.lamps[li].src === S.p)) return 'lamp';
  if (S.cr.includes(q)) return 'push';
  return 'move';
}

function staticDist(L, from) {
  const f = new Int32Array(L.n).fill(INF);
  const q = [from];
  f[from] = 0;
  for (let h = 0; h < q.length; h++) {
    const c = q[h];
    for (let d = 0; d < 4; d++) {
      const nx = L.nb[c * 4 + d];
      if (nx < 0 || f[nx] !== INF || L.solid[nx]) continue;
      f[nx] = f[c] + 1; q.push(nx);
    }
  }
  return f;
}

// Heuristique : plus court trajet à pied passant par tout le butin requis puis une sortie.
function makeHeuristic(L, goalAll, exits) {
  const need = goalAll ? L.allMask : L.mainMask;
  const idx = [];
  for (let k = 0; k < L.loot.length; k++) if ((need >> k) & 1) idx.push(k);
  // points d'accès de chaque butin : la case elle-même, ou ses voisines s'il est sur un socle (+1 action)
  const access = idx.map((k) => {
    const lt = L.loot[k];
    if (!lt.solid) return { tiles: [lt.i], extra: 0 };
    const tiles = [];
    for (let d = 0; d < 4; d++) { const q = L.nb[lt.i * 4 + d]; if (q >= 0 && !L.solid[q]) tiles.push(q); }
    return { tiles, extra: 1 };
  });
  const dists = access.map((ac) => ac.tiles.map((t) => staticDist(L, t)));
  const distTo = (j, t) => { let m = INF; for (const f of dists[j]) if (f[t] < m) m = f[t]; return m + access[j].extra; };
  const exitD = new Int32Array(L.n).fill(INF);
  for (const e of L.exits) { if (exits && !exits.has(e)) continue; const f = staticDist(L, e); for (let t = 0; t < L.n; t++) if (f[t] < exitD[t]) exitD[t] = f[t]; }
  const m = idx.length;
  // rest[mask][j] : coût minimal en partant du butin j (déjà pris), avec `mask` restant à prendre, jusqu'à une sortie
  const rest = Array.from({ length: 1 << m }, () => new Int32Array(m).fill(INF));
  const fromLoot = (j, t2) => { let best = INF; for (const t of access[j].tiles) { const v = t2(t); if (v < best) best = v; } return best; };
  for (let mask = 0; mask < 1 << m; mask++) {
    for (let j = 0; j < m; j++) {
      if ((mask >> j) & 1) continue;
      if (mask === 0) { rest[mask][j] = fromLoot(j, (t) => exitD[t]); continue; }
      let best = INF;
      for (let k = 0; k < m; k++) {
        if (!((mask >> k) & 1)) continue;
        const v = fromLoot(j, (t) => distTo(k, t)) + rest[mask & ~(1 << k)][k];
        if (v < best) best = v;
      }
      rest[mask][j] = best;
    }
  }
  const cache = new Map();
  return (S) => {
    let mask = 0;
    for (let j = 0; j < m; j++) if (!((S.loot >> idx[j]) & 1)) mask |= 1 << j;
    const key = S.p * 64 + mask;
    let v = cache.get(key);
    if (v !== undefined) return v;
    if (mask === 0) v = exitD[S.p];
    else {
      v = INF;
      for (let k = 0; k < m; k++) {
        if (!((mask >> k) & 1)) continue;
        const c = distTo(k, S.p) + rest[mask & ~(1 << k)][k];
        if (c < v) v = c;
      }
    }
    cache.set(key, v);
    return v;
  };
}

// opts :
//   goalAll      : true = 100 %, false = any%
//   forbid       : liste de natures d'action interdites ('ko','throw','lamp','push','close','open','unlock','wait')
//   require      : liste de natures d'action à utiliser au moins une fois
//   forbidTiles  : Set de cases où le joueur n'a pas le droit de se tenir
//   requireTiles : liste de Set de cases ; le joueur doit passer par au moins une case de chaque Set
//   forbidBump   : Set de cases que le joueur n'a pas le droit de toucher (action dirigée vers elles)
//   requireBump  : liste de Set de cases ; le joueur doit toucher au moins une case de chaque Set
//   ghost        : true = ne jamais être repéré
//   alert        : true = être repéré au moins une fois
//   exits        : Set de cases de sortie autorisées pour finir
//   weight       : poids de l'heuristique (1 = exact ; > 1 = plus rapide, non garanti optimal)
//   maxStates    : plafond d'états explorés
export function solve(L, opts = {}) {
  const goalAll = !!opts.goalAll;
  const forbid = new Set(opts.forbid || []);
  const require = opts.require || [];
  const forbidTiles = opts.forbidTiles || null;
  const requireTiles = opts.requireTiles || [];
  const forbidBump = opts.forbidBump || null;
  const requireBump = opts.requireBump || [];
  const maxStates = opts.maxStates || 30e6;
  const needKinds = forbid.size > 0 || require.length > 0;
  const nReq = require.length;
  const nRT = requireTiles.length;
  const ghost = !!opts.ghost, exits = opts.exits || null;
  const bitAlert = opts.alert ? 1 << (nReq + nRT + requireBump.length) : 0;
  const fullFlags = ((1 << (nReq + nRT + requireBump.length)) - 1) | bitAlert;
  const h0 = makeHeuristic(L, goalAll, opts.exits || null);
  // weight > 1 : recherche gloutonne (solution non garantie optimale, mais trouvée bien plus vite)
  const weight = opts.weight || 1;
  const h = weight === 1 ? h0 : (S) => { const v = h0(S); return v >= INF ? INF : Math.ceil(v * weight); };

  let cap = 1 << 16;
  let parent = new Int32Array(cap);
  let via = new Uint8Array(cap);
  let gOf = new Uint16Array(cap);
  const grow = () => {
    cap *= 2;
    const p2 = new Int32Array(cap); p2.set(parent); parent = p2;
    const v2 = new Uint8Array(cap); v2.set(via); via = v2;
    const g2 = new Uint16Array(cap); g2.set(gOf); gOf = g2;
  };
  const seen = new Map();
  const nodes = []; // état en attente d'expansion (libéré ensuite)
  const flagsOf = [];
  const buckets = [];
  let count = 0, cur = 0;

  const push = (S, flags, par, a, g) => {
    const key = stateKey(S) + String.fromCharCode(flags + 1);
    let id = seen.get(key);
    if (id !== undefined) {
      // déjà vu : on ne garde que le chemin strictement plus court (l'ancienne entrée devient caduque)
      if (g >= gOf[id] || nodes[id] === null) return;
    } else {
      if (h(S) >= INF) return;
      id = count++;
      if (id >= cap) grow();
      seen.set(key, id);
      flagsOf[id] = flags;
    }
    parent[id] = par; via[id] = a; gOf[id] = g;
    nodes[id] = S;
    const f = g + h(S);
    (buckets[f] || (buckets[f] = [])).push(id);
    if (f < cur) cur = f; // heuristique pondérée : un état peut retomber dans un seau déjà passé
  };

  const S0 = initState(L);
  let fl0 = 0;
  requireTiles.forEach((set, k) => { if (set.has(S0.p)) fl0 |= 1 << (nReq + k); });
  push(S0, fl0, -1, 0, 0);

  let expanded = 0;
  for (cur = 0; cur < buckets.length;) {
    const f = cur;
    const b = buckets[f];
    if (!b || !b.length) { cur++; continue; }
    // LIFO dans un même f : on creuse d'abord les états les plus avancés
    {
      const id = b.pop();
      const S = nodes[id];
      if (S === null || S.t + h(S) !== f) continue; // entrée caduque
      nodes[id] = null;
      const flags = flagsOf[id];
      expanded++;
      for (let a = 0; a < N_ACTIONS; a++) {
        let kind = null;
        if (needKinds) {
          kind = actionKind(L, S, a);
          if (forbid.has(kind)) continue;
        }
        // case visée par une action « de contact » (tout sauf marcher, attendre, lancer)
        let target = -1;
        if (forbidBump || requireBump.length) {
          const k2 = kind || actionKind(L, S, a);
          if (k2 !== 'move' && k2 !== 'wait' && k2 !== 'throw' && k2 !== 'none') target = L.nb[S.p * 4 + (a < 4 ? a : a - A_ACT)];
          if (target >= 0 && forbidBump && forbidBump.has(target)) continue;
        }
        const N = step(L, S, a, goalAll, null);
        if (!N || N.status === 1) continue;
        if (ghost && N.al > 0) continue;
        if (forbidTiles && forbidTiles.has(N.p)) continue;
        let fl = flags;
        if (bitAlert && N.al > 0) fl |= bitAlert;
        if (nReq && kind) { const k = require.indexOf(kind); if (k >= 0) fl |= 1 << k; }
        for (let k = 0; k < nRT; k++) if (requireTiles[k].has(N.p)) fl |= 1 << (nReq + k);
        if (target >= 0) for (let k = 0; k < requireBump.length; k++) if (requireBump[k].has(target)) fl |= 1 << (nReq + nRT + k);
        if (N.status === 2) {
          if (fl !== fullFlags || (exits && !exits.has(N.p))) continue;
          const acts = [a];
          for (let c = id; parent[c] >= 0; c = parent[c]) acts.push(via[c]);
          acts.reverse();
          return { turns: acts.length, actions: acts, code: acts.map((x) => ACTION_CODES[x]).join(''), explored: count, expanded, exact: weight === 1, alerts: N.al, exit: N.p };
        }
        push(N, fl, id, a, N.t);
      }
      if (count > maxStates) return { turns: -1, explored: count, expanded, aborted: true };
    }
  }
  return { turns: -1, explored: count, expanded };
}

// Natures d'action utilisées par une solution (pour décrire une route).
export function kindsOf(L, actions) {
  const out = new Set();
  let S = initState(L);
  for (const a of actions) {
    out.add(actionKind(L, S, a));
    S = step(L, S, a, false, null);
    if (!S || S.status !== 0) break;
  }
  return out;
}
