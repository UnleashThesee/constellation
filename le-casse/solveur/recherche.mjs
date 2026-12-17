// Recherche A* exacte sur les états du moteur (chaque action coûte 1 tour).
// L'heuristique (nombre minimal de déplacements restants, en ignorant gardes et portes et en
// supposant tous les appuis disponibles) est admissible : la première solution trouvée est donc
// optimale pour les contraintes données.

import { step, initState, stateKey, kindOf, effH, N_ACTIONS, ACTION_CODES, KITS, RULES } from '../src/engine.js';

const INF = 1e9;

// Graphe optimiste des déplacements du voleur : rev[t] = cases d'où l'on peut arriver en t en une action.
// Cases où une caisse peut se retrouver un jour (en la poussant depuis sa place de départ, sans tenir
// compte des gardes ni des portes fermées) : ce sont les seules cases de sol où l'on peut prendre de la hauteur.
function casesCaisses(L) {
  const ok = new Uint8Array(L.n);
  if (!L.hasCrates) return ok;
  const libre = (t) => t >= 0 && L.stand[t] && L.H[t] === 0;
  const q = L.crates.map((c) => (typeof c === 'number' ? c : c.i));
  for (const c of q) ok[c] = 1;
  for (let h = 0; h < q.length; h++) {
    const c = q[h];
    for (let d = 0; d < 4; d++) {
      const dst = L.nb[c * 4 + d], der = L.nb[c * 4 + ((d + 2) & 3)];
      if (!libre(dst) || !libre(der) || ok[dst]) continue;
      ok[dst] = 1; q.push(dst);
    }
  }
  return ok;
}

// maxH : hauteur maximale autorisée ; interdit : cases interdites (ou null).
function graphe(L, hook, maxH = 9, interdit = null, sansCaisses = false) {
  const rev = Array.from({ length: L.n }, () => []);
  const cc = maxH >= 1 && !sansCaisses ? casesCaisses(L) : new Uint8Array(L.n);
  if (sansCaisses && maxH >= 1) for (const c of L.crates) cc[c] = 1; // seulement là où elles sont posées au départ
  const ok = (p) => L.stand[p] && L.H[p] <= maxH && !(interdit && interdit.has(p));
  for (let p = 0; p < L.n; p++) {
    if (!ok(p)) continue;
    const hp = L.H[p];
    // hauteur la plus favorable d'où l'on peut partir de p (debout sur une caisse)
    const haut = hp === 0 && cc[p] ? 1 : hp;
    const monte = hook ? 2 : 1;
    for (let d = 0; d < 4; d++) {
      const q = L.nb[p * 4 + d];
      if (q < 0) continue;
      if (ok(q) && L.H[q] - haut <= monte) rev[q].push(p);
      // saut de deux cases par-dessus une case plus basse
      if (haut >= 1 && L.H[q] < haut) {
        const r = L.nb[q * 4 + d];
        if (r >= 0 && ok(r) && L.H[r] <= haut) rev[r].push(p);
      }
      // grappin : jusqu'à la première case haute de la ligne (portes supposées ouvertes)
      if (hook) {
        let c = p;
        for (let i = 1; i <= RULES.HOOK_R; i++) {
          c = L.nb[c * 4 + d];
          if (c < 0) break;
          if (L.H[c] >= 2) { if (i >= 2 && L.H[c] === 2 && ok(c)) rev[c].push(p); break; }
        }
      }
    }
  }
  return rev;
}

function distVers(L, rev, cible) {
  const f = new Int32Array(L.n).fill(INF);
  const q = [cible];
  f[cible] = 0;
  for (let h = 0; h < q.length; h++) {
    const c = q[h];
    for (const p of rev[c]) if (f[p] === INF) { f[p] = f[c] + 1; q.push(p); }
  }
  return f;
}

// Heuristique : plus court trajet passant par tout le butin requis puis une sortie.
function makeHeuristic(L, goalAll, exits, hook, maxH = 9, interdit = null, sansCaisses = false) {
  const rev = graphe(L, hook, maxH, interdit, sansCaisses);
  const need = goalAll ? L.allMask : L.mainMask;
  const idx = [];
  for (let k = 0; k < L.loot.length; k++) if ((need >> k) & 1) idx.push(k);
  // points d'accès de chaque butin : la case elle-même, ou ses voisines s'il est sur un socle (+1 action)
  const access = idx.map((k) => {
    const lt = L.loot[k];
    if (!lt.solid) return { tiles: [lt.i], extra: 0 };
    const tiles = [];
    for (let d = 0; d < 4; d++) { const q = L.nb[lt.i * 4 + d]; if (q >= 0 && L.stand[q] && L.H[q] <= Math.min(1, maxH) && !(interdit && interdit.has(q))) tiles.push(q); }
    // au grappin, on l'arrache de loin, depuis toute case alignée (rien de haut entre les deux)
    if (hook) {
      for (let d = 0; d < 4; d++) {
        let c = lt.i;
        for (let i = 1; i <= RULES.HOOK_R; i++) {
          c = L.nb[c * 4 + d];
          if (c < 0) break;
          if (i >= 2 && L.stand[c] && L.H[c] <= maxH && !(interdit && interdit.has(c)) && !tiles.includes(c)) tiles.push(c);
          if (L.H[c] >= 2) break;
        }
      }
    }
    return { tiles, extra: 1 };
  });
  const dists = access.map((ac) => ac.tiles.map((t) => distVers(L, rev, t)));
  const distTo = (j, t) => { let m = INF; for (const f of dists[j]) if (f[t] < m) m = f[t]; return m + access[j].extra; };
  const exitD = new Int32Array(L.n).fill(INF);
  for (const e of L.exits) { if (exits && !exits.has(e)) continue; const f = distVers(L, rev, e); for (let t = 0; t < L.n; t++) if (f[t] < exitD[t]) exitD[t] = f[t]; }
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
    const key = S.p * 256 + mask;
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
//   kit          : équipement de départ (indice dans KITS ; 0 = mains nues)
//   forbid       : natures d'action interdites (voir kindOf dans le moteur : 'move','climb','drop','hook','leap','zip',
//                  'takedown','ko','steal','unlock','push','body','take','grab','open','close','lamp','throw','smoke','wait')
//   require      : natures d'action à utiliser au moins une fois
//   maxH         : hauteur maximale à laquelle le voleur a le droit de se tenir
//   forbidTiles  : Set de cases où le voleur n'a pas le droit de se tenir
//   requireTiles : liste de Set de cases ; le voleur doit passer par au moins une case de chaque Set
//   ghost        : true = ne jamais être repéré
//   alert        : true = être repéré au moins une fois
//   exits        : Set de cases de sortie autorisées pour finir
//   weight       : poids de l'heuristique (1 = exact ; > 1 = plus rapide, non garanti optimal)
//   sansCaisses  : l'heuristique ne compte que sur les appuis fixes (plus directive, mais plus admissible :
//                  à réserver aux recherches pondérées ; peut manquer une solution qui exige de déplacer une caisse)
//   maxStates    : plafond d'états explorés
//   stop         : fonction appelée de temps en temps ; si elle renvoie true, la recherche abandonne
export function solve(L, opts = {}) {
  const goalAll = !!opts.goalAll;
  const kit = opts.kit || 0;
  const forbid = new Set(opts.forbid || []);
  const require = opts.require || [];
  const forbidTiles = opts.forbidTiles || null;
  const requireTiles = opts.requireTiles || [];
  const maxH = opts.maxH === undefined ? 9 : opts.maxH;
  const maxStates = opts.maxStates || 30e6;
  const stop = opts.stop || null; // garde-fou facultatif (mémoire…) : () => true pour abandonner
  const needKinds = forbid.size > 0 || require.length > 0;
  const nReq = require.length;
  const nRT = requireTiles.length;
  const ghost = !!opts.ghost, exits = opts.exits || null;
  const bitAlert = opts.alert ? 1 << (nReq + nRT) : 0;
  const fullFlags = ((1 << (nReq + nRT)) - 1) | bitAlert;
  const hook = !!(KITS[kit].gr || L.def.hook || L.items.some((it) => it.kind === 'hook'));
  const h0 = makeHeuristic(L, goalAll, exits, hook, maxH, forbidTiles, !!opts.sansCaisses);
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

  const S0 = initState(L, kit);
  let fl0 = 0;
  requireTiles.forEach((set, k) => { if (set.has(S0.p)) fl0 |= 1 << (nReq + k); });
  push(S0, fl0, -1, 0, 0);

  let expanded = 0;
  const ev = [];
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
        let N, kind = null;
        if (needKinds) {
          ev.length = 0;
          N = step(L, S, a, goalAll, ev);
          if (!N) continue;
          kind = kindOf(ev);
          if (forbid.has(kind)) continue;
        } else N = step(L, S, a, goalAll, null);
        if (!N || N.status === 1) continue;
        if (ghost && N.al > 0) continue;
        if (forbidTiles && forbidTiles.has(N.p)) continue;
        if (maxH < 9 && effH(L, N, N.p) > maxH) continue;
        let fl = flags;
        if (bitAlert && N.al > 0) fl |= bitAlert;
        if (nReq && kind) { const k = require.indexOf(kind); if (k >= 0) fl |= 1 << k; }
        for (let k = 0; k < nRT; k++) if (requireTiles[k].has(N.p)) fl |= 1 << (nReq + k);
        if (N.status === 2) {
          if (fl !== fullFlags || (exits && !exits.has(N.p))) continue;
          const acts = [a];
          for (let c = id; parent[c] >= 0; c = parent[c]) acts.push(via[c]);
          acts.reverse();
          return { turns: acts.length, actions: acts, code: acts.map((x) => ACTION_CODES[x]).join(''), explored: count, expanded, exact: weight === 1, alerts: N.al, exit: N.p, kit };
        }
        push(N, fl, id, a, N.t);
      }
      if (count > maxStates) return { turns: -1, explored: count, expanded, aborted: true };
      if (stop && (expanded & 2047) === 2047 && stop()) return { turns: -1, explored: count, expanded, aborted: true, coupe: true };
    }
  }
  return { turns: -1, explored: count, expanded };
}

// Natures d'action utilisées par une solution, et hauteur maximale atteinte (pour décrire une route).
export function kindsOf(L, actions, kit = 0) {
  const out = new Set();
  let S = initState(L, kit), haut = 0;
  for (const a of actions) {
    const ev = [];
    S = step(L, S, a, false, ev);
    if (!S) break;
    out.add(kindOf(ev));
    haut = Math.max(haut, effH(L, S, S.p));
    if (S.status !== 0) break;
  }
  out.haut = haut;
  return out;
}
