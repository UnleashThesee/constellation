// Le Casse — moteur de règles.
// Pur et déterministe : aucune dépendance, aucun aléa, aucune horloge.
// Partagé tel quel par le jeu (navigateur) et par le solveur (Node).

export const DX = [0, 1, 0, -1];
export const DY = [-1, 0, 1, 0];
export const DIR_NAMES = 'NESW';

// Actions du joueur
export const A_WAIT = 4;
export const A_ACT = 5; // 5..8  : agir vers N,E,S,W
export const A_THROW = 9; // 9..12 : lancer vers N,E,S,W
export const N_ACTIONS = 13;
export const ACTION_CODES = 'NESW.nesw^>v<';

// Modes d'un garde
export const M_PATROL = 0;
export const M_INV = 1;
export const M_FIX = 2;
export const M_WAKE = 3;
export const M_KO = 4;
export const M_CHASE = 5;

// Champs d'un garde dans le tableau plat S.g
export const G_P = 0, G_D = 1, G_M = 2, G_RI = 3, G_W = 4, G_TG = 5, G_C = 6, GS = 7;

export const RULES = {
  STONE_R: 6, // portée (en pas) du bruit d'un caillou
  THUD_R: 3, // portée du bruit d'un corps qui tombe
  CRATE_R: 3, // portée du bruit d'une caisse poussée
  THROW_RANGE: 5, // distance max d'un lancer
  LOOK: 2, // tours passés à regarder sur place après un bruit
  LAMP_R2: 5, // rayon² par défaut d'une lampe
  SHOUT_R: 5, // portée du cri d'un garde qui repère le voleur
  SCAN: 4, // tours passés à chercher du regard après une poursuite
  CHASE_SPEED: 2, // pas par tour d'un garde qui poursuit
};

const INF = 32767;

// ---------------------------------------------------------------------------
// Compilation d'un niveau
// ---------------------------------------------------------------------------

function parseRoute(L, str) {
  const out = [];
  for (const tok of String(str || '').trim().split(/\s+/)) {
    if (!tok) continue;
    if (tok[0] === 'w') out.push({ t: 'wait', n: parseInt(tok.slice(1), 10) });
    else if (tok[0] === 'f') out.push({ t: 'face', d: DIR_NAMES.indexOf(tok[1]) });
    else {
      const [x, y] = tok.split(',').map(Number);
      out.push({ t: 'go', i: y * L.w + x });
    }
  }
  return out;
}

export function compileLevel(def) {
  const rows = def.map;
  const h = rows.length;
  const w = Math.max(...rows.map((r) => r.length));
  const n = w * h;
  const L = {
    def, id: def.id, w, h, n,
    X: new Int16Array(n), Y: new Int16Array(n),
    ch: new Array(n).fill(' '),
    inside: new Uint8Array(n), // 1 = case de l'intérieur du bâtiment (sol ou objet), 0 = mur/vide
    opaque: new Uint8Array(n), // bloque vue, lumière et son (statique)
    solid: new Uint8Array(n), // bloque le déplacement (statique)
    doors: [], doorAt: new Int16Array(n).fill(-1),
    lamps: [], lampObjAt: new Int16Array(n).fill(-1),
    loot: [], lootAt: new Int16Array(n).fill(-1),
    items: [], itemAt: new Int16Array(n).fill(-1),
    crates: [], guards: [], exits: [], isExit: new Uint8Array(n), start: -1, stones0: [],
    losCache: new Map(), dfCache: new Map(), sndCache: new Map(),
    nb: new Int16Array(n * 4).fill(-1),
  };
  const torches = [];
  const guardChars = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      L.X[i] = x; L.Y[i] = y;
      for (let d = 0; d < 4; d++) {
        const nx = x + DX[d], ny = y + DY[d];
        if (nx >= 0 && ny >= 0 && nx < w && ny < h) L.nb[i * 4 + d] = ny * w + nx;
      }
      const c = rows[y][x] || ' ';
      L.ch[i] = c;
      switch (c) {
        case ' ': case '#': L.opaque[i] = L.solid[i] = 1; break;
        case 'B': L.opaque[i] = L.solid[i] = 1; L.inside[i] = 1; break; // meuble haut
        case 'T': case '=': L.solid[i] = 1; L.inside[i] = 1; break; // meuble bas / grille
        case '.': L.inside[i] = 1; break;
        case '+': case '/': case 'L':
          L.inside[i] = 1;
          L.doorAt[i] = L.doors.length;
          L.doors.push({ i, init: c === '+' ? 0 : c === '/' ? 1 : 2 });
          break;
        case 'S': L.inside[i] = 1; L.start = i; L.isExit[i] = 1; L.exits.push(i); break;
        case 'X': L.inside[i] = 1; L.isExit[i] = 1; L.exits.push(i); break;
        case '*': case '$': case 'M': case '%': {
          L.inside[i] = 1;
          const solid = c === 'M' || c === '%';
          if (solid) L.solid[i] = 1;
          L.lootAt[i] = L.loot.length;
          L.loot.push({ i, main: c === '*' || c === 'M', solid });
          break;
        }
        case 'o': L.inside[i] = 1; L.stones0.push(i); break;
        case 'k': case 'p':
          L.inside[i] = 1;
          L.itemAt[i] = L.items.length;
          L.items.push({ i, kind: c === 'k' ? 'key' : 'potion' });
          break;
        case 'l': // lustre : lumière fixe, hors de portée
          L.inside[i] = 1;
          L.lamps.push({ at: i, src: i, wall: false, fixed: true, dir: -1, init: 1, r2: RULES.LAMP_R2 });
          break;
        case 'C': L.inside[i] = 1; L.crates.push(i); break;
        case '!': case 'i':
          L.inside[i] = 1; L.solid[i] = 1;
          L.lampObjAt[i] = L.lamps.length;
          L.lamps.push({ at: i, src: i, wall: false, dir: -1, init: c === '!' ? 1 : 0, r2: RULES.LAMP_R2 });
          break;
        case 't': case 'u': L.opaque[i] = L.solid[i] = 1; torches.push(i); break;
        default:
          if (c >= '1' && c <= '9') { L.inside[i] = 1; guardChars.push([c, i]); } else throw new Error(`Caractère inconnu « ${c} » en ${x},${y}`);
      }
    }
  }
  // Torches murales : la lumière part de la case de sol devant le mur.
  for (const i of torches) {
    const key = `${L.X[i]},${L.Y[i]}`;
    let dir = -1;
    const forced = def.torch && def.torch[key];
    if (forced) dir = DIR_NAMES.indexOf(forced);
    else for (const d of [2, 1, 3, 0]) { const q = L.nb[i * 4 + d]; if (q >= 0 && !L.opaque[q]) { dir = d; break; } }
    if (dir < 0) throw new Error(`Torche sans sol voisin en ${key}`);
    L.lampObjAt[i] = L.lamps.length;
    L.lamps.push({ at: i, src: L.nb[i * 4 + dir], wall: true, dir, init: L.ch[i] === 't' ? 1 : 0, r2: RULES.LAMP_R2 });
  }
  for (const lamp of L.lamps) {
    const o = def.lamps && def.lamps[`${L.X[lamp.at]},${L.Y[lamp.at]}`];
    if (o && o.r2) lamp.r2 = o.r2;
  }
  L.lamps.sort((a, b) => a.at - b.at);
  L.lamps.forEach((lamp, li) => { if (!lamp.fixed) L.lampObjAt[lamp.at] = li; });
  guardChars.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  for (const [c, i] of guardChars) {
    const gd = (def.guards && def.guards[c]) || {};
    const route = parseRoute(L, gd.route);
    const back = route.map((_, ri) => {
      for (let k = 0; k < route.length; k++) {
        const j = (ri - k + route.length) % route.length;
        if (route[j].t === 'go') return j;
      }
      return ri;
    });
    L.guards.push({ p: i, d: DIR_NAMES.indexOf(gd.d || 'S'), route, back, key: !!gd.key, name: c });
  }
  if (L.start < 0) throw new Error('Niveau sans départ (S)');
  L.mainMask = 0; L.allMask = 0;
  L.loot.forEach((lt, k) => { L.allMask |= 1 << k; if (lt.main) L.mainMask |= 1 << k; });
  L.hasCrates = L.crates.length > 0;
  return L;
}

export function initState(L) {
  const g = [];
  for (const gd of L.guards) g.push(gd.p, gd.d, M_PATROL, 0, 0, 0, 0);
  let lamps = 0;
  L.lamps.forEach((lamp, li) => { if (lamp.init) lamps |= 1 << li; });
  return {
    t: 0, p: L.start, st: L.def.stones || 0, k: L.def.keys || 0, ko: L.def.potions || 0,
    loot: 0, items: 0, gk: 0, sf: L.stones0.slice(), al: 0,
    doors: L.doors.map((d) => d.init), lamps, cr: L.crates.slice(), g,
    status: 0, // 0 en cours, 1 repéré, 2 réussi
    by: -1, // garde qui a repéré le joueur
  };
}

export function cloneState(S) {
  return {
    t: S.t, p: S.p, st: S.st, k: S.k, ko: S.ko, loot: S.loot, items: S.items, gk: S.gk, sf: S.sf.slice(), al: S.al,
    doors: S.doors.slice(), lamps: S.lamps, cr: S.cr.slice(), g: S.g.slice(),
    status: S.status, by: S.by,
  };
}

// Clé compacte de l'état (hors compteur de tours) — sert au solveur.
export function stateKey(S) {
  let s = String.fromCharCode(S.p + 1, S.st + 1, S.k + 1, S.ko + 1, S.loot + 1, S.items + 1, S.gk + 1, S.lamps + 1);
  for (let i = 0; i < S.doors.length; i++) s += String.fromCharCode(S.doors[i] + 1);
  if (S.cr.length) {
    const c = S.cr.slice().sort((a, b) => a - b);
    for (let i = 0; i < c.length; i++) s += String.fromCharCode(c[i] + 1);
  }
  for (let i = 0; i < S.g.length; i++) s += String.fromCharCode(S.g[i] + 1);
  for (let i = 0; i < S.sf.length; i++) s += String.fromCharCode(S.sf[i] + 1);
  return s;
}

// ---------------------------------------------------------------------------
// Géométrie : opacité, ligne de vue, lumière
// ---------------------------------------------------------------------------

function crateAt(S, t) {
  const c = S.cr;
  for (let i = 0; i < c.length; i++) if (c[i] === t) return i;
  return -1;
}

function dynOpaque(L, S, t) {
  const di = L.doorAt[t];
  if (di >= 0 && S.doors[di] !== 1) return true;
  return S.cr.length > 0 && crateAt(S, t) >= 0;
}

function buildLos(L, a, b) {
  const ax = L.X[a], ay = L.Y[a], bx = L.X[b], by = L.Y[b];
  const dx = bx - ax, dy = by - ay;
  const sx = Math.sign(dx), sy = Math.sign(dy);
  const adx = Math.abs(dx), ady = Math.abs(dy);
  let x = ax, y = ay, i = 0, j = 0;
  const s = [], p = [];
  const dyn = (t) => L.doorAt[t] >= 0 || L.hasCrates;
  while (x !== bx || y !== by) {
    let cmp;
    if (adx === 0) cmp = 1; else if (ady === 0) cmp = -1; else cmp = (2 * i + 1) * ady - (2 * j + 1) * adx;
    if (cmp < 0) { x += sx; i++; } else if (cmp > 0) { y += sy; j++; } else {
      // passage exact par un coin : bloqué seulement si les deux cases du coin sont opaques
      const t1 = y * L.w + (x + sx), t2 = (y + sy) * L.w + x;
      const o1 = L.opaque[t1], o2 = L.opaque[t2];
      if (o1 && o2) return null;
      if (o1) { if (dyn(t2)) s.push(t2); } else if (o2) { if (dyn(t1)) s.push(t1); } else if (dyn(t1) && dyn(t2)) p.push(t1, t2);
      x += sx; y += sy; i++; j++;
    }
    if (x !== bx || y !== by) {
      const t = y * L.w + x;
      if (L.opaque[t]) return null;
      if (dyn(t)) s.push(t);
    }
  }
  return { s, p };
}

export function los(L, S, a, b) {
  if (a === b) return true;
  const k = a * L.n + b;
  let e = L.losCache.get(k);
  if (e === undefined) { e = buildLos(L, a, b); L.losCache.set(k, e); }
  if (e === null) return false;
  const s = e.s, p = e.p;
  for (let i = 0; i < s.length; i++) if (dynOpaque(L, S, s[i])) return false;
  for (let i = 0; i < p.length; i += 2) if (dynOpaque(L, S, p[i]) && dynOpaque(L, S, p[i + 1])) return false;
  return true;
}

export function isLit(L, S, t) {
  const tx = L.X[t], ty = L.Y[t];
  for (let li = 0; li < L.lamps.length; li++) {
    if (!((S.lamps >> li) & 1)) continue;
    const lamp = L.lamps[li];
    const dx = L.X[lamp.src] - tx, dy = L.Y[lamp.src] - ty;
    if (dx * dx + dy * dy <= lamp.r2 && los(L, S, lamp.src, t)) return true;
  }
  const g = S.g;
  for (let o = 0; o < g.length; o += GS) {
    if (g[o + G_M] === M_KO) continue;
    const gp = g[o + G_P];
    const dx = L.X[gp] - tx, dy = L.Y[gp] - ty;
    if (dx >= -1 && dx <= 1 && dy >= -1 && dy <= 1 && los(L, S, gp, t)) return true;
  }
  return false;
}

export function inCone(L, gp, gd, t) {
  const vx = L.X[t] - L.X[gp], vy = L.Y[t] - L.Y[gp];
  const f = vx * DX[gd] + vy * DY[gd];
  if (f < 1) return false;
  const l = Math.abs(vx * DY[gd] - vy * DX[gd]);
  return l <= f;
}

function guardSees(L, S, o, t) {
  const gp = S.g[o + G_P];
  return inCone(L, gp, S.g[o + G_D], t) && los(L, S, gp, t);
}

// Un garde qui voit le voleur ne met pas fin à la partie : il donne l'alerte et le poursuit.
function alert(L, S, gi, ev) {
  const g = S.g, o = gi * GS;
  g[o + G_M] = M_CHASE; g[o + G_TG] = S.p; g[o + G_C] = 0; g[o + G_W] = 0;
  S.al++;
  // son cri attire les collègues à portée de voix
  const f = soundReach(L, S, g[o + G_P], RULES.SHOUT_R);
  const heard = [];
  for (let oj = 0, j = 0; oj < g.length; oj += GS, j++) {
    if (j === gi || g[oj + G_M] === M_KO || g[oj + G_M] === M_CHASE) continue;
    if (f[g[oj + G_P]] <= RULES.SHOUT_R) { g[oj + G_M] = M_INV; g[oj + G_TG] = S.p; g[oj + G_C] = 0; heard.push(j); }
  }
  if (ev) ev.push({ type: 'spot', gi, heard });
}

// Met à jour ce que chaque garde voit du voleur. Renvoie le masque des gardes qui le voient.
function spot(L, S, ev) {
  const g = S.g;
  let lit = -1, mask = 0;
  for (let o = 0, gi = 0; o < g.length; o += GS, gi++) {
    if (g[o + G_M] === M_KO) continue;
    let sees = g[o + G_P] === S.p;
    if (!sees && guardSees(L, S, o, S.p)) {
      if (lit < 0) lit = isLit(L, S, S.p) ? 1 : 0;
      sees = lit === 1;
    }
    if (!sees) continue;
    mask |= 1 << gi;
    if (g[o + G_M] !== M_CHASE) alert(L, S, gi, ev);
    g[o + G_TG] = S.p; g[o + G_C] = 0;
  }
  return mask;
}

// Le voleur est-il vu en ce moment ? (affichage)
export function seenNow(L, S) {
  const g = S.g;
  for (let o = 0; o < g.length; o += GS) {
    if (g[o + G_M] === M_KO) continue;
    if (g[o + G_P] === S.p || (guardSees(L, S, o, S.p) && isLit(L, S, S.p))) return true;
  }
  return false;
}

// Grilles complètes pour l'affichage.
export function lightGrid(L, S) {
  const out = new Uint8Array(L.n);
  for (let t = 0; t < L.n; t++) if (L.inside[t] && isLit(L, S, t)) out[t] = 1;
  return out;
}

// bit 0 : dans le champ d'un garde ; bit 1 : et éclairée (le joueur y serait repéré)
export function visionGrid(L, S, light) {
  const out = new Uint8Array(L.n);
  const g = S.g;
  for (let o = 0; o < g.length; o += GS) {
    if (g[o + G_M] === M_KO) continue;
    for (let t = 0; t < L.n; t++) {
      if (!L.inside[t] || L.opaque[t] || (out[t] & 1)) continue;
      if (guardSees(L, S, o, t)) out[t] = light[t] ? 3 : 1;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Déplacement des gardes : champs de distance
// ---------------------------------------------------------------------------

function passSig(L, S) {
  let s = '';
  for (let i = 0; i < S.doors.length; i++) if (S.doors[i] === 2) s += 'L' + i;
  if (S.cr.length) s += 'C' + S.cr.slice().sort((a, b) => a - b).join(',');
  return s;
}

function guardPassable(L, S, t) {
  if (L.solid[t]) return false;
  const di = L.doorAt[t];
  if (di >= 0 && S.doors[di] === 2) return false;
  return !(S.cr.length > 0 && crateAt(S, t) >= 0);
}

function distField(L, S, sig, key, seeds) {
  let m = L.dfCache.get(sig);
  if (!m) { m = new Map(); L.dfCache.set(sig, m); }
  let f = m.get(key);
  if (f) return f;
  f = new Int16Array(L.n).fill(INF);
  const q = [];
  for (const s of seeds) if (f[s] === INF) { f[s] = 0; q.push(s); }
  for (let h = 0; h < q.length; h++) {
    const c = q[h];
    for (let d = 0; d < 4; d++) {
      const nx = L.nb[c * 4 + d];
      if (nx < 0 || f[nx] !== INF || !guardPassable(L, S, nx)) continue;
      f[nx] = f[c] + 1; q.push(nx);
    }
  }
  m.set(key, f);
  return f;
}

// Distance de propagation du son : traverse tout sauf les murs et les portes fermées.
function soundReach(L, S, src, r) {
  let ds = '';
  for (let i = 0; i < S.doors.length; i++) ds += S.doors[i] === 1 ? '1' : '0';
  const key = src + ':' + r + ':' + ds;
  let f = L.sndCache.get(key);
  if (f) return f;
  f = new Int16Array(L.n).fill(INF);
  const q = [src];
  f[src] = 0;
  for (let h = 0; h < q.length; h++) {
    const c = q[h];
    if (f[c] >= r) continue;
    for (let d = 0; d < 4; d++) {
      const nx = L.nb[c * 4 + d];
      if (nx < 0 || f[nx] !== INF || L.opaque[nx]) continue;
      const di = L.doorAt[nx];
      if (di >= 0 && S.doors[di] !== 1) continue;
      f[nx] = f[c] + 1; q.push(nx);
    }
  }
  L.sndCache.set(key, f);
  return f;
}
export { soundReach };

function lampActionTiles(L, lamp) {
  if (lamp.wall) return [lamp.src];
  const out = [];
  for (let d = 0; d < 4; d++) { const q = L.nb[lamp.at * 4 + d]; if (q >= 0 && !L.solid[q]) out.push(q); }
  return out;
}

function neighborsOf(L, t) {
  const out = [];
  for (let d = 0; d < 4; d++) { const q = L.nb[t * 4 + d]; if (q >= 0 && !L.solid[q]) out.push(q); }
  return out;
}

function dirTo(L, a, b) {
  for (let d = 0; d < 4; d++) if (L.nb[a * 4 + d] === b) return d;
  return -1;
}

// ---------------------------------------------------------------------------
// Un tour de jeu
// ---------------------------------------------------------------------------

function activeGuardAt(S, t) {
  const g = S.g;
  for (let o = 0, gi = 0; o < g.length; o += GS, gi++) if (g[o + G_M] !== M_KO && g[o + G_P] === t) return gi;
  return -1;
}

function koGuardAt(S, t) {
  const g = S.g;
  for (let o = 0, gi = 0; o < g.length; o += GS, gi++) if (g[o + G_M] === M_KO && g[o + G_P] === t) return gi;
  return -1;
}

// Faire les poches d'un garde qui ne regarde pas dans notre direction.
function steal(L, S, gi, dir, ev) {
  const o = gi * GS;
  if (!L.guards[gi].key || ((S.gk >> gi) & 1) || S.g[o + G_M] === M_CHASE) return false;
  if (inCone(L, S.g[o + G_P], S.g[o + G_D], S.p)) return false;
  S.gk |= 1 << gi; S.k++;
  if (ev) ev.push({ type: 'steal', gi, at: S.g[o + G_P], dir });
  return true;
}

function freeForBody(L, S, t) {
  if (t < 0 || L.solid[t] || t === S.p) return false;
  const di = L.doorAt[t];
  if (di >= 0 && S.doors[di] !== 1) return false;
  return crateAt(S, t) < 0 && !anyGuardAt(S, t);
}

function addStone(S, t) {
  let i = 0;
  while (i < S.sf.length && S.sf[i] < t) i++;
  S.sf.splice(i, 0, t);
}

function anyGuardAt(S, t) {
  const g = S.g;
  for (let o = 0; o < g.length; o += GS) if (g[o + G_P] === t) return true;
  return false;
}

function walkableForPlayer(L, S, t) {
  if (L.solid[t]) return false;
  const di = L.doorAt[t];
  if (di >= 0 && S.doors[di] !== 1) return false;
  return crateAt(S, t) < 0;
}

function toPatrol(L, S, gi) {
  const o = gi * GS;
  S.g[o + G_M] = M_PATROL;
  S.g[o + G_C] = 0; S.g[o + G_TG] = 0; S.g[o + G_W] = 0;
  const gd = L.guards[gi];
  if (gd.route.length) S.g[o + G_RI] = gd.back[S.g[o + G_RI]];
}

// Applique l'action `a` à l'état S (non modifié). Renvoie le nouvel état,
// ou null si l'action est impossible (aucun tour n'est alors dépensé).
// `ev`, s'il est fourni, reçoit la liste des événements du tour (affichage, sons).
export function step(L, S0, a, goalAll, ev) {
  if (S0.status !== 0) return null;
  const S = cloneState(S0);
  let noiseT = -1, noiseR = 0;

  if (a < 4) {
    const q = L.nb[S.p * 4 + a];
    if (q < 0) return null;
    const gi = activeGuardAt(S, q);
    const di = L.doorAt[q];
    const li = L.lampObjAt[q];
    const ci = S.cr.length ? crateAt(S, q) : -1;
    const lo = L.lootAt[q];
    if (gi >= 0) {
      if (S.ko > 0) {
        // endormir (il faut une fiole)
        S.ko--;
        const o = gi * GS;
        S.g[o + G_M] = M_KO; S.g[o + G_C] = 0; S.g[o + G_TG] = 0;
        let gotKey = false;
        if (L.guards[gi].key && !((S.gk >> gi) & 1)) { S.gk |= 1 << gi; S.k++; gotKey = true; }
        noiseT = q; noiseR = RULES.THUD_R;
        if (ev) ev.push({ type: 'ko', gi, at: q, dir: a, key: gotKey });
      } else if (!steal(L, S, gi, a, ev)) { if (ev) ev.push({ type: 'nope', why: 'guard', at: q, dir: a }); return null; }
    } else if (di >= 0 && S.doors[di] !== 1) {
      if (S.doors[di] === 2) {
        if (S.k <= 0) { if (ev) ev.push({ type: 'nope', why: 'locked', at: q, dir: a }); return null; }
        S.k--;
        if (ev) ev.push({ type: 'unlock', di, at: q, dir: a });
      }
      S.doors[di] = 1;
      if (ev) ev.push({ type: 'door', di, open: true, by: 'p', dir: a });
    } else if (li >= 0 && (!L.lamps[li].wall || L.lamps[li].src === S.p)) {
      S.lamps ^= 1 << li;
      if (ev) ev.push({ type: 'lamp', li, on: !!((S.lamps >> li) & 1), by: 'p', dir: a });
    } else if (ci >= 0) {
      const dst = L.nb[q * 4 + a];
      if (dst < 0 || L.solid[dst] || crateAt(S, dst) >= 0 || anyGuardAt(S, dst)) { if (ev) ev.push({ type: 'nope', why: 'stuck', at: q, dir: a }); return null; }
      const dd = L.doorAt[dst];
      if (dd >= 0 && S.doors[dd] !== 1) { if (ev) ev.push({ type: 'nope', why: 'stuck', at: q, dir: a }); return null; }
      S.cr[ci] = dst;
      const from = S.p;
      S.p = q;
      noiseT = dst; noiseR = RULES.CRATE_R;
      if (ev) ev.push({ type: 'push', ci, from: q, to: dst, dir: a }, { type: 'move', from, to: q, dir: a });
      pickup(L, S, ev);
    } else if (lo >= 0 && L.loot[lo].solid) {
      if ((S.loot >> lo) & 1) return null;
      S.loot |= 1 << lo;
      if (ev) ev.push({ type: 'loot', lo, main: L.loot[lo].main, at: q, dir: a });
    } else if (walkableForPlayer(L, S, q)) {
      // un garde endormi se pousse devant soi (sinon on l'enjambe)
      const bi = koGuardAt(S, q);
      if (bi >= 0) {
        const dst = L.nb[q * 4 + a];
        if (freeForBody(L, S, dst)) { S.g[bi * GS + G_P] = dst; if (ev) ev.push({ type: 'body', gi: bi, from: q, to: dst }); }
      }
      const from = S.p;
      S.p = q;
      if (ev) ev.push({ type: 'move', from, to: q, dir: a });
      pickup(L, S, ev);
    } else {
      return null;
    }
  } else if (a === A_WAIT) {
    if (ev) ev.push({ type: 'wait' });
  } else if (a < A_THROW) {
    const d = a - A_ACT;
    const q = L.nb[S.p * 4 + d];
    if (q < 0) return null;
    const di = L.doorAt[q];
    const gi = activeGuardAt(S, q);
    const ci = crateAt(S, q);
    const bi = koGuardAt(S, q);
    if (gi >= 0) {
      if (!steal(L, S, gi, d, ev)) return null;
    } else if (ci >= 0 || bi >= 0) {
      // tirer vers soi une caisse ou un garde endormi, en reculant d'une case
      const back = L.nb[S.p * 4 + ((d + 2) & 3)];
      if (back < 0 || !walkableForPlayer(L, S, back) || activeGuardAt(S, back) >= 0) return null;
      const from = S.p;
      S.p = back;
      if (ci >= 0) { S.cr[ci] = from; noiseT = from; noiseR = RULES.CRATE_R; if (ev) ev.push({ type: 'push', ci, from: q, to: from, dir: (d + 2) & 3 }); } else { S.g[bi * GS + G_P] = from; if (ev) ev.push({ type: 'body', gi: bi, from: q, to: from }); }
      if (ev) ev.push({ type: 'move', from, to: back, dir: d, back: true });
      pickup(L, S, ev);
    } else if (di >= 0 && S.doors[di] === 1 && !anyGuardAt(S, q)) {
      S.doors[di] = 0;
      if (ev) ev.push({ type: 'door', di, open: false, by: 'p', dir: d });
    } else return null;
  } else {
    const d = a - A_THROW;
    if (S.st <= 0) return null;
    let cur = S.p, hit = -1;
    for (let i = 0; i < RULES.THROW_RANGE; i++) {
      const nx = L.nb[cur * 4 + d];
      if (nx < 0) break;
      if (!walkableForPlayer(L, S, nx) || anyGuardAt(S, nx)) { hit = nx; break; }
      cur = nx;
    }
    S.st--;
    addStone(S, cur); // le caillou reste par terre : on peut le reprendre
    noiseT = cur; noiseR = RULES.STONE_R;
    if (ev) ev.push({ type: 'throw', from: S.p, to: cur, dir: d });
    // un caillou qui frappe une lampe allumée l'éteint
    if (hit >= 0) {
      const li = L.lampObjAt[hit];
      if (li >= 0 && ((S.lamps >> li) & 1) && (!L.lamps[li].wall || L.lamps[li].src === cur)) {
        S.lamps &= ~(1 << li);
        if (ev) ev.push({ type: 'lamp', li, on: false, by: 'p', far: true });
      }
    }
  }

  S.t++;

  // Sortie ?
  if (L.isExit[S.p] && (S.loot & L.mainMask) === L.mainMask && L.mainMask && (!goalAll || S.loot === L.allMask)) {
    S.status = 2;
    if (ev) ev.push({ type: 'win' });
    return S;
  }

  // Les gardes voient-ils le voleur après son action ?
  const vu = spot(L, S, ev);

  // Bruit
  const g = S.g;
  const ng = g.length / GS;
  if (noiseT >= 0) {
    const f = soundReach(L, S, noiseT, noiseR);
    const heard = [];
    for (let gi = 0; gi < ng; gi++) {
      const o = gi * GS;
      if (g[o + G_M] === M_KO) continue;
      if (g[o + G_M] === M_CHASE && ((vu >> gi) & 1)) continue; // il a le voleur sous les yeux
      if (f[g[o + G_P]] <= noiseR) { g[o + G_M] = M_INV; g[o + G_TG] = noiseT; g[o + G_C] = 0; heard.push(gi); }
    }
    if (ev) ev.push({ type: 'noise', at: noiseT, r: noiseR, heard });
  }

  // Tour des gardes
  const sig = passSig(L, S);
  let woken = 0;
  for (let gi = 0; gi < ng; gi++) {
    const o = gi * GS;
    if (g[o + G_M] === M_KO || ((woken >> gi) & 1)) continue;
    const from = g[o + G_P], fromD = g[o + G_D];
    let via = -1;
    if (g[o + G_M] === M_CHASE) {
      // un garde qui poursuit court : deux pas par tour (ouvrir une porte lui coûte son élan)
      chaseAct(L, S, sig, gi, ev);
      for (let k = 1; k < RULES.CHASE_SPEED && S.status !== 1 && g[o + G_M] === M_CHASE && g[o + G_C] === 0 && g[o + G_P] !== from; k++) {
        const mid = g[o + G_P];
        chaseAct(L, S, sig, gi, ev);
        if (g[o + G_P] !== mid) via = mid; else break;
      }
    } else {
      if (g[o + G_M] === M_PATROL || g[o + G_M] === M_INV) perceive(L, S, sig, gi, ev);
      woken |= act(L, S, sig, gi, ev);
    }
    if (ev && (g[o + G_P] !== from || g[o + G_D] !== fromD)) ev.push({ type: 'gmove', gi, from, to: g[o + G_P], d: g[o + G_D], via });
    if (S.status === 1) return S;
  }

  spot(L, S, ev);
  return S;
}

function pickup(L, S, ev) {
  const lo = L.lootAt[S.p];
  if (lo >= 0 && !L.loot[lo].solid && !((S.loot >> lo) & 1)) {
    S.loot |= 1 << lo;
    if (ev) ev.push({ type: 'loot', lo, main: L.loot[lo].main, at: S.p });
  }
  while (S.sf.length) {
    const k = S.sf.indexOf(S.p);
    if (k < 0) break;
    S.sf.splice(k, 1); S.st++;
    if (ev) ev.push({ type: 'item', kind: 'stone', at: S.p });
  }
  const it = L.itemAt[S.p];
  if (it >= 0 && !((S.items >> it) & 1)) {
    S.items |= 1 << it;
    const kind = L.items[it].kind;
    if (kind === 'key') S.k++; else S.ko++;
    if (ev) ev.push({ type: 'item', it, kind: L.items[it].kind, at: S.p });
  }
}

// Un garde en patrouille (ou en train d'enquêter) remarque ce qui a changé.
function perceive(L, S, sig, gi, ev) {
  const g = S.g, o = gi * GS, gp = g[o + G_P];
  const ng = g.length / GS;
  for (let j = 0; j < ng; j++) {
    const oj = j * GS;
    if (j === gi || g[oj + G_M] !== M_KO) continue;
    const bp = g[oj + G_P];
    if (!guardSees(L, S, o, bp) || !isLit(L, S, bp)) continue;
    const f = distField(L, S, sig, 2000 + bp, neighborsOf(L, bp));
    if (f[gp] === INF) continue;
    g[o + G_M] = M_WAKE; g[o + G_TG] = j; g[o + G_C] = 0;
    if (ev) ev.push({ type: 'notice', gi, what: 'body', at: bp });
    return;
  }
  for (let li = 0; li < L.lamps.length; li++) {
    const lamp = L.lamps[li];
    if (((S.lamps >> li) & 1) === lamp.init) continue;
    if (!guardSees(L, S, o, lamp.src)) continue;
    const f = distField(L, S, sig, 1000 + li, lampActionTiles(L, lamp));
    if (f[gp] === INF) continue;
    g[o + G_M] = M_FIX; g[o + G_TG] = li; g[o + G_C] = 0;
    if (ev) ev.push({ type: 'notice', gi, what: 'lamp', at: lamp.at });
    return;
  }
}

// Avance d'un pas vers le champ de distance f. Renvoie true si le tour a été dépensé.
function moveToward(L, S, gi, f, ev) {
  const g = S.g, o = gi * GS, gp = g[o + G_P];
  const d0 = f[gp];
  if (d0 === INF || d0 === 0) return false;
  const cd = g[o + G_D];
  let dir = -1;
  const q0 = L.nb[gp * 4 + cd];
  if (q0 >= 0 && f[q0] === d0 - 1) dir = cd;
  else for (let d = 0; d < 4; d++) { const q = L.nb[gp * 4 + d]; if (q >= 0 && f[q] === d0 - 1) { dir = d; break; } }
  if (dir < 0) return false;
  const q = L.nb[gp * 4 + dir];
  g[o + G_D] = dir;
  if (!guardPassable(L, S, q)) return false; // la cible elle-même est encombrée : on est arrivé
  const di = L.doorAt[q];
  if (di >= 0 && S.doors[di] === 0) {
    S.doors[di] = 1;
    if (ev) ev.push({ type: 'door', di, open: true, by: gi, dir });
    return true;
  }
  if (q === S.p) { if (g[o + G_M] !== M_CHASE) alert(L, S, gi, ev); return true; } // il bute sur le voleur
  g[o + G_P] = q;
  return true;
}

function patrolAct(L, S, sig, gi, ev) {
  const g = S.g, o = gi * GS;
  const route = L.guards[gi].route;
  const len = route.length;
  for (let k = 0; k <= len; k++) {
    if (!len) return;
    const ri = g[o + G_RI];
    const st = route[ri];
    if (st.t === 'go') {
      if (g[o + G_P] === st.i) { g[o + G_RI] = (ri + 1) % len; continue; }
      moveToward(L, S, gi, distField(L, S, sig, st.i, [st.i]), ev);
      return;
    }
    if (st.t === 'face') {
      g[o + G_RI] = (ri + 1) % len;
      if (g[o + G_D] === st.d) continue;
      g[o + G_D] = st.d;
      return;
    }
    // wait
    g[o + G_W]++;
    if (g[o + G_W] >= st.n) { g[o + G_W] = 0; g[o + G_RI] = (ri + 1) % len; }
    return;
  }
}

// Poursuite : le garde fonce vers le dernier endroit où il a vu le voleur.
function chaseAct(L, S, sig, gi, ev) {
  const g = S.g, o = gi * GS, gp = g[o + G_P];
  // le voleur est à portée de main : il l'attrape
  for (let d = 0; d < 4; d++) {
    if (L.nb[gp * 4 + d] === S.p) { g[o + G_D] = d; S.status = 1; S.by = gi; if (ev) ev.push({ type: 'caught', gi }); return; }
  }
  const tg = g[o + G_TG];
  if (gp !== tg && moveToward(L, S, gi, distField(L, S, sig, tg, [tg]), ev)) return;
  // arrivé (ou bloqué) : il cherche du regard, puis abandonne
  g[o + G_C]++;
  if (g[o + G_C] > RULES.SCAN) { toPatrol(L, S, gi); return; }
  g[o + G_D] = (g[o + G_D] + 1) & 3;
}

// Renvoie un masque de gardes réveillés pendant cette action.
function act(L, S, sig, gi, ev) {
  const g = S.g, o = gi * GS;
  const mode = g[o + G_M];
  if (mode === M_PATROL) { patrolAct(L, S, sig, gi, ev); return 0; }
  if (mode === M_INV) {
    const tg = g[o + G_TG];
    if (g[o + G_P] !== tg && moveToward(L, S, gi, distField(L, S, sig, tg, [tg]), ev)) return 0;
    g[o + G_C]++;
    if (g[o + G_C] >= RULES.LOOK) toPatrol(L, S, gi);
    return 0;
  }
  if (mode === M_FIX) {
    const li = g[o + G_TG];
    const lamp = L.lamps[li];
    if (((S.lamps >> li) & 1) === lamp.init) { toPatrol(L, S, gi); patrolAct(L, S, sig, gi, ev); return 0; }
    const f = distField(L, S, sig, 1000 + li, lampActionTiles(L, lamp));
    if (f[g[o + G_P]] === 0) {
      const d = dirTo(L, g[o + G_P], lamp.at);
      if (d >= 0) g[o + G_D] = d;
      S.lamps ^= 1 << li;
      if (ev) ev.push({ type: 'lamp', li, on: !!((S.lamps >> li) & 1), by: gi });
      toPatrol(L, S, gi);
      return 0;
    }
    if (!moveToward(L, S, gi, f, ev)) toPatrol(L, S, gi);
    return 0;
  }
  if (mode === M_WAKE) {
    const j = g[o + G_TG], oj = j * GS;
    if (g[oj + G_M] !== M_KO) { toPatrol(L, S, gi); patrolAct(L, S, sig, gi, ev); return 0; }
    const bp = g[oj + G_P];
    const f = distField(L, S, sig, 2000 + bp, neighborsOf(L, bp));
    if (f[g[o + G_P]] === 0) {
      const d = dirTo(L, g[o + G_P], bp);
      if (d >= 0) g[o + G_D] = d;
      toPatrol(L, S, j);
      if (ev) ev.push({ type: 'wake', gi: j, by: gi });
      toPatrol(L, S, gi);
      return 1 << j;
    }
    if (!moveToward(L, S, gi, f, ev)) toPatrol(L, S, gi);
    return 0;
  }
  return 0;
}

// ---------------------------------------------------------------------------
// Utilitaires
// ---------------------------------------------------------------------------

export function parseActions(str) {
  const out = [];
  for (const c of str) { const a = ACTION_CODES.indexOf(c); if (a >= 0) out.push(a); }
  return out;
}

export function formatActions(arr) {
  return arr.map((a) => ACTION_CODES[a]).join('');
}

// Rejoue une suite d'actions ; renvoie l'état final (ou lève une erreur si une action est impossible).
export function replay(L, actions, goalAll) {
  let S = initState(L);
  for (let i = 0; i < actions.length; i++) {
    const N = step(L, S, actions[i], goalAll, null);
    if (!N) throw new Error(`Action ${i} (${ACTION_CODES[actions[i]]}) impossible`);
    S = N;
    if (S.status !== 0) break;
  }
  return S;
}

// Rendu texte d'un état (débogage / solveur).
export function render(L, S) {
  const light = lightGrid(L, S);
  const out = [];
  for (let y = 0; y < L.h; y++) {
    let row = '';
    for (let x = 0; x < L.w; x++) {
      const t = y * L.w + x;
      let c = L.ch[t];
      if (c >= '1' && c <= '9') c = '.';
      if (c === 'S' || c === 'X') c = 'x';
      if (c === 'C') c = '.';
      if (c === 'o') c = '.';
      if (c === 'k' || c === 'p') c = (S.items >> L.itemAt[t]) & 1 ? '.' : c;
      if (S.sf.indexOf(t) >= 0) c = 'o';
      if (c === 'l') c = '.';
      if (L.lootAt[t] >= 0 && ((S.loot >> L.lootAt[t]) & 1)) c = L.loot[L.lootAt[t]].solid ? '_' : '.';
      if (L.doorAt[t] >= 0) c = '+/L'[S.doors[L.doorAt[t]]];
      if (L.lampObjAt[t] >= 0) { const li = L.lampObjAt[t]; const on = (S.lamps >> li) & 1; c = L.lamps[li].wall ? (on ? 't' : 'u') : (on ? '!' : 'i'); }
      if (c === '.' && !light[t]) c = ':';
      if (crateAt(S, t) >= 0) c = 'C';
      for (let o = 0, gi = 0; o < S.g.length; o += GS, gi++) if (S.g[o + G_P] === t) c = S.g[o + G_M] === M_KO ? 'z' : S.g[o + G_M] === M_CHASE ? 'AEVW'[S.g[o + G_D]] : '^>v<'[S.g[o + G_D]];
      if (S.p === t) c = '@';
      row += c;
    }
    out.push(row);
  }
  return out.join('\n');
}
