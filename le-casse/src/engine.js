// Le Casse — moteur de règles.
// Pur et déterministe : aucune dépendance, aucun aléa, aucune horloge.
// Partagé tel quel par le jeu (navigateur) et par le solveur (Node).

export const DX = [0, 1, 0, -1];
export const DY = [-1, 0, 1, 0];
export const DIR_NAMES = 'NESW';

// Actions du joueur
export const A_WAIT = 4;
export const A_ACT = 5; // 5..8   : agir / sauter vers N,E,S,W
export const A_THROW = 9; // 9..12  : lancer un caillou
export const A_SMOKE = 13; // 13..16 : lancer un fumigène
export const A_HOOK = 17; // 17..20 : lancer le grappin
export const N_ACTIONS = 21;
export const ACTION_CODES = 'NESW.nesw^>v<12345678';
// Longueur du motif rythmique (en temps) ; un tour = un temps.
export const MESURE = 16;

// Équipement choisi avant le casse
export const KITS = [
  { nom: 'Mains nues', st: 0, gr: 0, sb: 0, ko: 0 },
  { nom: 'Cailloux', st: 2, gr: 0, sb: 0, ko: 0 },
  { nom: 'Grappin', st: 0, gr: 1, sb: 0, ko: 0 }, // grimper de deux niveaux à volonté ; RULES.HOOK_N lancers
  { nom: 'Fumigènes', st: 0, gr: 0, sb: 2, ko: 0 },
  { nom: 'Fiole', st: 0, gr: 0, sb: 0, ko: 1 },
];

// Modes d'un garde
export const M_PATROL = 0;
export const M_INV = 1;
export const M_FIX = 2;
export const M_WAKE = 3;
export const M_KO = 4;
export const M_CHASE = 5;
export const M_SHUT = 6;

// Champs d'un garde dans le tableau plat S.g
// G_W : compteur d'attente (ronde) ou cap de fuite du voleur (poursuite ; 4 = inconnu)
export const G_P = 0, G_D = 1, G_M = 2, G_RI = 3, G_W = 4, G_TG = 5, G_C = 6, GS = 7;

export const RULES = {
  STONE_R: 6, // portée (en pas) du bruit d'un caillou
  THUD_R: 3, // portée du bruit d'un corps qui tombe
  CRATE_R: 3, // portée du bruit d'une caisse poussée
  LAND_R: 3, // portée du bruit d'une réception après une chute de 2 niveaux
  THROW_RANGE: 5, // distance max d'un lancer
  LOOK: 3, // tours passés à regarder sur place après un bruit
  LAMP_R2: 5, // rayon² par défaut d'une lampe
  SHOUT_R: 5, // portée du cri d'un garde qui repère le voleur
  SCAN: 4, // tours passés à chercher du regard après une poursuite
  CHASE_SPEED: 2, // pas par tour d'un garde qui poursuit
  SEARCH: 3, // cases fouillées dans la direction de fuite
  SMOKE_T: 5, // durée d'un nuage de fumée
  STEP_R: 2, // portée du bruit d'un pas sur un sol bruyant (parquet qui grince, gravier)
  MASK: 3, // sur un coup de la musique, les bruits du voleur portent d'autant moins loin
  SILENCE: 2, // dans un silence de la musique, ils portent d'autant plus loin (même un pas ordinaire)
  HOOK_R: 5, // portée du grappin
  HOOK_N: 3, // lancers de grappin par casse (grimper de deux niveaux ne s'use pas)
  PULL_R: 3, // bruit du grappin qui mord (sur un mur, ou un butin arraché de son socle)
};

const INF = 32767;
// Hauteurs en dixièmes de niveau : œil d'un garde / lampe, plafonnier ; corps = 10·h + 7
const ZS = [15, 26];
const Z_DOOR = 22, Z_CRATE = 10;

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
    inside: new Uint8Array(n), // 1 = case du monde (tout sauf le vide)
    ext: new Uint8Array(n), // 1 = dehors
    H: new Uint8Array(n), // hauteur d'appui : 0 sol, 1 meuble bas / fenêtre, 2 mur / étagère, 9 vide
    stand: new Uint8Array(n), // le voleur peut s'y tenir
    gsolid: new Uint8Array(n), // un garde ne peut pas y entrer
    oh: new Uint8Array(n), // hauteur d'obstacle pour la vue (dixièmes)
    noisy: new Uint8Array(n), // sol bruyant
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
  const sol = (i) => { L.stand[i] = 1; };
  const bloc = (i, H, stand, oh) => { L.H[i] = H; L.stand[i] = stand; L.gsolid[i] = 1; L.oh[i] = oh; };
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
      if (c !== ' ') L.inside[i] = 1;
      switch (c) {
        case ' ': bloc(i, 9, 0, 90); break;
        case '#': bloc(i, 2, 1, 20); break;
        case 'B': bloc(i, 2, 1, 20); break; // meuble haut
        case '&': // meuble haut, butin bonus posé dessus
          bloc(i, 2, 1, 20);
          L.lootAt[i] = L.loot.length;
          L.loot.push({ i, main: false, solid: false, perche: true });
          break;
        case 'T': case '=': bloc(i, 1, 1, 10); break; // meuble bas, muret, haie
        case 'A': bloc(i, 2, 0, 20); break; // arbre
        case 'W': bloc(i, 1, 1, 10); break; // fenêtre
        case '.': sol(i); break;
        case ',': sol(i); L.ext[i] = 1; break;
        case ';': sol(i); L.noisy[i] = 1; break; // parquet qui grince
        case ':': sol(i); L.ext[i] = 1; L.noisy[i] = 1; break; // gravier
        case '+': case '/': case 'L':
          sol(i);
          L.doorAt[i] = L.doors.length;
          L.doors.push({ i, init: c === '+' ? 0 : c === '/' ? 1 : 2 });
          break;
        case 'S': sol(i); L.start = i; L.isExit[i] = 1; L.exits.push(i); break;
        case 'X': sol(i); L.isExit[i] = 1; L.exits.push(i); break;
        case '*': case '$':
          sol(i);
          L.lootAt[i] = L.loot.length;
          L.loot.push({ i, main: c === '*', solid: false });
          break;
        case 'M': case '%': // butin sur un socle
          bloc(i, 1, 0, 10);
          L.lootAt[i] = L.loot.length;
          L.loot.push({ i, main: c === 'M', solid: true });
          break;
        case 'o': sol(i); L.stones0.push(i); break;
        case 'k': case 'p': case 'f': case 'g':
          sol(i);
          L.itemAt[i] = L.items.length;
          L.items.push({ i, kind: { k: 'key', p: 'potion', f: 'smoke', g: 'hook' }[c] });
          break;
        case 'l': // plafonnier : lumière fixe, hors de portée
          sol(i);
          L.lamps.push({ at: i, src: i, wall: false, fixed: true, dir: -1, init: 1, r2: RULES.LAMP_R2, z: 1 });
          break;
        case 'C': sol(i); L.crates.push(i); break;
        case '!': case 'i': // lampe sur pied
          bloc(i, 1, 0, 0);
          L.lamps.push({ at: i, src: i, wall: false, fixed: false, dir: -1, init: c === '!' ? 1 : 0, r2: RULES.LAMP_R2, z: 0 });
          break;
        case 't': case 'u': bloc(i, 2, 1, 20); torches.push(i); break;
        default:
          if (c >= '1' && c <= '9') { sol(i); guardChars.push([c, i]); } else throw new Error(`Caractère inconnu « ${c} » en ${x},${y}`);
      }
    }
  }
  // Dehors : tout ce qui touche le sol extérieur sans franchir mur, porte ni fenêtre.
  {
    const q = [];
    for (let i = 0; i < n; i++) if (L.ext[i]) q.push(i);
    for (let k = 0; k < q.length; k++) {
      for (let d = 0; d < 4; d++) {
        const t = L.nb[q[k] * 4 + d];
        if (t < 0 || L.ext[t] || L.H[t] >= 2 || L.doorAt[t] >= 0 || L.ch[t] === 'W') continue;
        L.ext[t] = 1; q.push(t);
      }
    }
  }
  // Torches murales : la lumière part de la case de sol devant le mur.
  for (const i of torches) {
    const key = `${L.X[i]},${L.Y[i]}`;
    let dir = -1;
    const forced = def.torch && def.torch[key];
    if (forced) dir = DIR_NAMES.indexOf(forced);
    else {
      let best = -1;
      for (const d of [2, 1, 3, 0]) {
        const q = L.nb[i * 4 + d];
        if (q < 0 || L.H[q] !== 0 || !L.stand[q] || L.doorAt[q] >= 0) continue;
        const note = L.ext[q] ? 1 : 2;
        if (note > best) { best = note; dir = d; }
      }
    }
    if (dir < 0) throw new Error(`Torche sans sol voisin en ${key}`);
    L.lamps.push({ at: i, src: L.nb[i * 4 + dir], wall: true, fixed: false, dir, init: L.ch[i] === 't' ? 1 : 0, r2: RULES.LAMP_R2, z: 0 });
  }
  for (const lamp of L.lamps) {
    const o = def.lamps && def.lamps[`${L.X[lamp.at]},${L.Y[lamp.at]}`];
    if (o && o.r2) lamp.r2 = o.r2;
    // lumière qui bat la mesure : allumée seulement sur les temps marqués « 1 »
    const pu = def.pulses && def.pulses[`${L.X[lamp.at]},${L.Y[lamp.at]}`];
    if (pu) {
      if (pu.length !== MESURE || /[^01]/.test(pu)) throw new Error(`Motif de lumière invalide : ${pu}`);
      lamp.pulse = Uint8Array.from(pu, (c) => (c === '1' ? 1 : 0));
    }
  }
  // Motif rythmique : « X » coup (les bruits du voleur sont couverts), « . » temps ordinaire, « _ » silence.
  L.motif = def.rythme || 'X...X...X...X...';
  if (L.motif.length !== MESURE || /[^X._]/.test(L.motif)) throw new Error(`Motif rythmique invalide : ${L.motif}`);
  L.tempo = def.tempo || 96;
  L.lamps.sort((a, b) => a.at - b.at);
  if (L.lamps.length > 30) throw new Error('Trop de lampes');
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

export function initState(L, kit = 0) {
  const K = KITS[kit] || KITS[0];
  const def = L.def;
  const g = [];
  for (const gd of L.guards) g.push(gd.p, gd.d, M_PATROL, 0, 0, 0, 0);
  let lamps = 0;
  L.lamps.forEach((lamp, li) => { if (lamp.init) lamps |= 1 << li; });
  return {
    t: 0, p: L.start,
    st: (def.stones || 0) + K.st, k: def.keys || 0, ko: (def.potions || 0) + K.ko,
    gr: def.hook || K.gr ? 1 : 0, gz: def.hook || K.gr ? RULES.HOOK_N : 0, sb: (def.smoke || 0) + K.sb,
    loot: 0, items: 0, gk: 0, sf: L.stones0.slice(), sm: [], al: 0, alarm: 0,
    doors: L.doors.map((d) => d.init), lamps, cr: L.crates.slice(), g,
    status: 0, // 0 en cours, 1 attrapé, 2 réussi
    by: -1, // garde qui a attrapé le voleur
  };
}

export function cloneState(S) {
  return {
    t: S.t, p: S.p, st: S.st, k: S.k, ko: S.ko, gr: S.gr, gz: S.gz, sb: S.sb,
    loot: S.loot, items: S.items, gk: S.gk, sf: S.sf.slice(), sm: S.sm.slice(), al: S.al, alarm: S.alarm,
    doors: S.doors.slice(), lamps: S.lamps, cr: S.cr.slice(), g: S.g.slice(),
    status: S.status, by: S.by,
  };
}

// Clé compacte de l'état (hors compteur d'alertes ; du compteur de tours, seule la place dans la mesure compte) — sert au solveur.
export function stateKey(S) {
  let s = String.fromCharCode(
    (S.t % MESURE) + 1, S.p + 1, S.st + 1, S.k + 1, S.ko + 1, S.loot + 1, S.items + 1, S.gk + 1,
    (S.lamps & 0x7fff) + 1, (S.lamps >>> 15) + 1, S.gr * 2 + S.alarm + 1, S.sb + 1, S.gz + 1,
  );
  for (let i = 0; i < S.doors.length; i++) s += String.fromCharCode(S.doors[i] + 1);
  if (S.cr.length) {
    const c = S.cr.slice().sort((a, b) => a - b);
    for (let i = 0; i < c.length; i++) s += String.fromCharCode(c[i] + 1);
  }
  for (let i = 0; i < S.g.length; i++) s += String.fromCharCode(S.g[i] + 1);
  if (S.sf.length || S.sm.length) {
    s += '\0';
    for (let i = 0; i < S.sf.length; i++) s += String.fromCharCode(S.sf[i] + 1);
    s += '\0';
    for (let i = 0; i < S.sm.length; i++) s += String.fromCharCode(S.sm[i] + 1);
  }
  return s;
}

// ---------------------------------------------------------------------------
// Géométrie : hauteurs, ligne de vue, lumière, fumée
// ---------------------------------------------------------------------------

function crateAt(S, t) {
  const c = S.cr;
  for (let i = 0; i < c.length; i++) if (c[i] === t) return i;
  return -1;
}

// Hauteur à laquelle on se tient sur une case (une caisse fait une marche).
export function effH(L, S, t) {
  const hh = L.H[t];
  if (hh) return hh;
  return S.cr.length > 0 && crateAt(S, t) >= 0 ? 1 : 0;
}

const isOpen = (v) => (v & 1) === 1;

// Nature du temps n° b de la musique (le tour joué au temps b est celui qui part de S.t = b).
export function temps(L, b) { return L.motif[((b % MESURE) + MESURE) % MESURE]; }

// Une lampe éclaire-t-elle dans l'état S ? (les lumières qui battent la mesure suivent le dernier temps joué)
export function lampeOn(L, S, li) {
  if (!((S.lamps >> li) & 1)) return false;
  const pu = L.lamps[li].pulse;
  return !pu || pu[(S.t + MESURE - 1) % MESURE] === 1;
}

export function inSmoke(L, S, t) {
  const sm = S.sm;
  for (let i = 0; i < sm.length; i += 2) {
    const c = sm[i];
    const dx = L.X[c] - L.X[t], dy = L.Y[c] - L.Y[t];
    if (dx >= -1 && dx <= 1 && dy >= -1 && dy <= 1) return true;
  }
  return false;
}

// Prépare la ligne de vue a → b : la ligne part de la hauteur ZS[zi] et vise un
// corps posé à la hauteur hb. Une case traversée bloque si son obstacle monte au
// moins jusqu'à la ligne. Renvoie null si un obstacle fixe bloque.
function compileLos(L, a, zi, b, hb) {
  const ax = L.X[a], ay = L.Y[a], bx = L.X[b], by = L.Y[b];
  const dx = bx - ax, dy = by - ay;
  const sx = Math.sign(dx), sy = Math.sign(dy);
  const adx = Math.abs(dx), ady = Math.abs(dy);
  const den = dx * dx + dy * dy;
  const za = ZS[zi], dz = hb * 10 + 7 - za;
  // 0 : ne bloque jamais ; 1 : bloque toujours ; 2 : porte ; 4 : caisse éventuelle
  const cls = (x, y) => {
    const t = y * L.w + x;
    const zz = za * den + dz * ((x - ax) * dx + (y - ay) * dy);
    if (L.oh[t] * den >= zz) return 1;
    let m = 0;
    if (L.doorAt[t] >= 0 && Z_DOOR * den >= zz) m |= 2;
    if (L.hasCrates && L.H[t] === 0 && L.stand[t] && Z_CRATE * den >= zz) m |= 4;
    return m;
  };
  let x = ax, y = ay, i = 0, j = 0;
  const s = [], p = [], ts = [], tp = [];
  while (x !== bx || y !== by) {
    let cmp;
    if (adx === 0) cmp = 1; else if (ady === 0) cmp = -1; else cmp = (2 * i + 1) * ady - (2 * j + 1) * adx;
    if (cmp < 0) { x += sx; i++; } else if (cmp > 0) { y += sy; j++; } else {
      // passage exact par un coin : bloqué seulement si les deux cases du coin bloquent
      const c1 = cls(x + sx, y), c2 = cls(x, y + sy);
      const t1 = y * L.w + (x + sx), t2 = (y + sy) * L.w + x;
      if (c1 === 1 && c2 === 1) return null;
      if (c1 && c2) p.push(t1, c1, t2, c2);
      tp.push(t1, t2);
      x += sx; y += sy; i++; j++;
    }
    if (x !== bx || y !== by) {
      const c = cls(x, y);
      if (c === 1) return null;
      const t = y * L.w + x;
      if (c) s.push(t, c);
      ts.push(t);
    }
  }
  return { s, p, ts, tp };
}

function dynBlock(L, S, t, m) {
  if (m === 1) return true;
  if ((m & 2) && !isOpen(S.doors[L.doorAt[t]])) return true;
  return (m & 4) !== 0 && crateAt(S, t) >= 0;
}

// Ligne de vue de a (hauteur ZS[zi]) vers un corps posé en b à la hauteur hb.
export function los(L, S, a, zi, b, hb, fumee) {
  if (a === b) return true;
  const k = ((a * L.n + b) * 2 + zi) * 3 + hb;
  let e = L.losCache.get(k);
  if (e === undefined) { e = compileLos(L, a, zi, b, hb); L.losCache.set(k, e); }
  if (e === null) return false;
  const s = e.s, p = e.p;
  for (let i = 0; i < s.length; i += 2) if (dynBlock(L, S, s[i], s[i + 1])) return false;
  for (let i = 0; i < p.length; i += 4) if (dynBlock(L, S, p[i], p[i + 1]) && dynBlock(L, S, p[i + 2], p[i + 3])) return false;
  if (fumee && S.sm.length) {
    const ts = e.ts, tp = e.tp;
    for (let i = 0; i < ts.length; i++) if (inSmoke(L, S, ts[i])) return false;
    for (let i = 0; i < tp.length; i += 2) if (inSmoke(L, S, tp[i]) && inSmoke(L, S, tp[i + 1])) return false;
  }
  return true;
}

function litAt(L, S, t, hb) {
  const tx = L.X[t], ty = L.Y[t];
  for (let li = 0; li < L.lamps.length; li++) {
    if (!lampeOn(L, S, li)) continue;
    const lamp = L.lamps[li];
    const dx = L.X[lamp.src] - tx, dy = L.Y[lamp.src] - ty;
    if (dx * dx + dy * dy <= lamp.r2 && los(L, S, lamp.src, lamp.z, t, hb, false)) return true;
  }
  const g = S.g;
  for (let o = 0; o < g.length; o += GS) {
    if (g[o + G_M] === M_KO) continue;
    const gp = g[o + G_P];
    const dx = L.X[gp] - tx, dy = L.Y[gp] - ty;
    if (dx >= -1 && dx <= 1 && dy >= -1 && dy <= 1 && los(L, S, gp, 0, t, hb, false)) return true;
  }
  return false;
}

const hb2 = (hh) => (hh > 2 ? 2 : hh);

// La case t est-elle éclairée (à la hauteur où l'on s'y tient) ?
export function isLit(L, S, t) {
  return litAt(L, S, t, hb2(effH(L, S, t)));
}

export function inCone(L, gp, gd, t) {
  const vx = L.X[t] - L.X[gp], vy = L.Y[t] - L.Y[gp];
  const f = vx * DX[gd] + vy * DY[gd];
  if (f < 1) return false;
  const l = Math.abs(vx * DY[gd] - vy * DX[gd]);
  return l <= f;
}

function guardSees(L, S, o, t, hb) {
  const gp = S.g[o + G_P];
  if (!inCone(L, gp, S.g[o + G_D], t)) return false;
  if (S.sm.length && (inSmoke(L, S, gp) || inSmoke(L, S, t))) return false;
  return los(L, S, gp, 0, t, hb, true);
}

// Un garde qui voit le voleur ne met pas fin à la partie : il donne l'alerte et le poursuit.
function alert(L, S, gi, ev) {
  const g = S.g, o = gi * GS;
  g[o + G_M] = M_CHASE; g[o + G_TG] = S.p; g[o + G_C] = 0; g[o + G_W] = 4;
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
function spot(L, S, ev, hd) {
  const g = S.g;
  const hp = hb2(effH(L, S, S.p));
  let lit = -1, mask = 0;
  for (let o = 0, gi = 0; o < g.length; o += GS, gi++) {
    if (g[o + G_M] === M_KO) continue;
    if (!guardSees(L, S, o, S.p, hp)) continue;
    if (lit < 0) lit = litAt(L, S, S.p, hp) ? 1 : 0;
    if (lit !== 1) break;
    mask |= 1 << gi;
    if (g[o + G_M] !== M_CHASE) alert(L, S, gi, ev);
    g[o + G_TG] = S.p; g[o + G_C] = 0; g[o + G_W] = hd;
  }
  return mask;
}

// Le voleur est-il vu en ce moment ? (affichage)
export function seenNow(L, S) {
  const g = S.g;
  const hp = hb2(effH(L, S, S.p));
  for (let o = 0; o < g.length; o += GS) {
    if (g[o + G_M] === M_KO) continue;
    if (guardSees(L, S, o, S.p, hp) && litAt(L, S, S.p, hp)) return true;
  }
  return false;
}

// Grilles complètes pour l'affichage.
export function lightGrid(L, S) {
  const out = new Uint8Array(L.n);
  for (let t = 0; t < L.n; t++) if (L.inside[t] && isLit(L, S, t)) out[t] = 1;
  return out;
}

// bit 0 : dans le champ d'un garde ; bit 1 : et éclairée (le voleur y serait repéré)
export function visionGrid(L, S, light) {
  const out = new Uint8Array(L.n);
  const g = S.g;
  for (let o = 0; o < g.length; o += GS) {
    if (g[o + G_M] === M_KO) continue;
    for (let t = 0; t < L.n; t++) {
      if (!L.inside[t] || (out[t] & 1)) continue;
      if (guardSees(L, S, o, t, hb2(effH(L, S, t)))) out[t] = light[t] ? 3 : 1;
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
  if (L.gsolid[t]) return false;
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

// Propagation du son : il passe par-dessus les obstacles bas et par les fenêtres,
// mais ni à travers les murs et les meubles hauts, ni par les portes fermées.
export function soundReach(L, S, src, r) {
  let ds = '';
  for (let i = 0; i < S.doors.length; i++) ds += isOpen(S.doors[i]) ? '1' : '0';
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
      if (nx < 0 || f[nx] !== INF || L.H[nx] >= 2) continue;
      const di = L.doorAt[nx];
      if (di >= 0 && !isOpen(S.doors[di])) continue;
      f[nx] = f[c] + 1; q.push(nx);
    }
  }
  L.sndCache.set(key, f);
  return f;
}

function neighborsOf(L, t) {
  const out = [];
  for (let d = 0; d < 4; d++) { const q = L.nb[t * 4 + d]; if (q >= 0 && !L.gsolid[q]) out.push(q); }
  return out;
}

function lampActionTiles(L, lamp) {
  return lamp.wall ? [lamp.src] : neighborsOf(L, lamp.at);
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

function anyGuardAt(S, t) {
  const g = S.g;
  for (let o = 0; o < g.length; o += GS) if (g[o + G_P] === t) return true;
  return false;
}

function closedDoorAt(L, S, t) {
  const di = L.doorAt[t];
  return di >= 0 && !isOpen(S.doors[di]);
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

function knock(L, S, gi) {
  const o = gi * GS;
  S.g[o + G_M] = M_KO; S.g[o + G_C] = 0; S.g[o + G_TG] = 0; S.g[o + G_W] = 0;
  if (L.guards[gi].key && !((S.gk >> gi) & 1)) { S.gk |= 1 << gi; S.k++; return true; }
  return false;
}

function freeForBody(L, S, t) {
  if (t < 0 || L.gsolid[t] || t === S.p) return false;
  if (closedDoorAt(L, S, t)) return false;
  return crateAt(S, t) < 0 && !anyGuardAt(S, t);
}

function addStone(S, t) {
  let i = 0;
  while (i < S.sf.length && S.sf[i] < t) i++;
  S.sf.splice(i, 0, t);
}

function toPatrol(L, S, gi) {
  const o = gi * GS;
  S.g[o + G_M] = M_PATROL;
  S.g[o + G_C] = 0; S.g[o + G_TG] = 0; S.g[o + G_W] = 0;
  const gd = L.guards[gi];
  if (gd.route.length) S.g[o + G_RI] = gd.back[S.g[o + G_RI]];
}

// Résultat de l'action en cours (le moteur n'est jamais réentrant).
let nzT = -1, nzR = 0, cap = 4;

// Déplace le voleur ; une chute de deux niveaux s'entend.
function bouge(L, S, to, dir, kind, via, hp, ev) {
  const from = S.p;
  const h1 = effH(L, S, to);
  S.p = to; cap = dir;
  if (hp - h1 >= 2) { nzT = to; nzR = RULES.LAND_R; }
  if (ev) ev.push({ type: 'move', from, to, dir, kind, via, h0: hp, h1 });
  pickup(L, S, ev);
}

// Tomber de haut sur un garde l'assomme.
function plonge(L, S, gi, to, dir, via, hp, ev) {
  const from = S.p;
  const key = knock(L, S, gi);
  S.p = to; cap = dir;
  nzT = to; nzR = RULES.THUD_R;
  if (ev) ev.push({ type: 'move', from, to, dir, kind: via >= 0 ? 'leap' : 'drop', via, h0: hp, h1: 0 }, { type: 'ko', gi, at: to, dir, key, above: true });
  pickup(L, S, ev);
}

// Applique l'action `a` à l'état S (non modifié). Renvoie le nouvel état,
// ou null si l'action est impossible (aucun tour n'est alors dépensé).
// `ev`, s'il est fourni, reçoit la liste des événements du tour (affichage, sons).
export function step(L, S0, a, goalAll, ev) {
  if (S0.status !== 0) return null;
  const S = cloneState(S0);
  nzT = -1; nzR = 0; cap = 4;
  const hp = effH(L, S, S.p);
  const p0 = S.p;

  if (a < 4) {
    const q = L.nb[S.p * 4 + a];
    if (q < 0) return null;
    const gi = activeGuardAt(S, q);
    const di = L.doorAt[q];
    const li = L.lampObjAt[q];
    const lo = L.lootAt[q];
    if (gi >= 0) {
      if (hp >= 2) plonge(L, S, gi, q, a, -1, hp, ev);
      else if (S.ko > 0) {
        // endormir (il faut une fiole)
        S.ko--;
        const key = knock(L, S, gi);
        nzT = q; nzR = RULES.THUD_R;
        if (ev) ev.push({ type: 'ko', gi, at: q, dir: a, key });
      } else if (!steal(L, S, gi, a, ev)) { if (ev) ev.push({ type: 'nope', why: 'guard', at: q, dir: a }); return null; }
    } else if (di >= 0 && !isOpen(S.doors[di])) {
      if (hp !== 0) return null;
      if (S.doors[di] === 2) {
        if (S.k <= 0) { if (ev) ev.push({ type: 'nope', why: 'locked', at: q, dir: a }); return null; }
        S.k--;
        if (ev) ev.push({ type: 'unlock', di, at: q, dir: a });
      }
      // une porte ouverte par le voleur n'est pas dans son état normal
      S.doors[di] = L.doors[di].init === 1 ? 1 : 3;
      if (ev) ev.push({ type: 'door', di, open: true, by: 'p', dir: a });
    } else if (li >= 0 && hp <= 1 && (!L.lamps[li].wall || L.lamps[li].src === S.p)) {
      S.lamps ^= 1 << li;
      if (ev) ev.push({ type: 'lamp', li, on: !!((S.lamps >> li) & 1), by: 'p', dir: a });
    } else if (hp === 0 && S.cr.length > 0 && crateAt(S, q) >= 0) {
      const ci = crateAt(S, q);
      const dst = L.nb[q * 4 + a];
      if (dst >= 0 && L.stand[dst] && L.H[dst] === 0 && !closedDoorAt(L, S, dst) && crateAt(S, dst) < 0 && !anyGuardAt(S, dst)) {
        S.cr[ci] = dst;
        const from = S.p;
        S.p = q; cap = a;
        nzT = dst; nzR = RULES.CRATE_R;
        if (ev) ev.push({ type: 'push', ci, from: q, to: dst, dir: a }, { type: 'move', from, to: q, dir: a, kind: 'walk', via: -1, h0: 0, h1: 0 });
        pickup(L, S, ev);
      } else bouge(L, S, q, a, 'climb', -1, hp, ev); // coincée : on monte dessus
    } else if (lo >= 0 && L.loot[lo].solid) {
      if (hp > 1 || ((S.loot >> lo) & 1)) return null;
      S.loot |= 1 << lo;
      if (ev) ev.push({ type: 'loot', lo, main: L.loot[lo].main, at: q, dir: a });
    } else {
      if (!L.stand[q] || (di >= 0 && !isOpen(S.doors[di]))) return null;
      const hq = effH(L, S, q);
      const up = hq - hp;
      if (up > 2 || (up === 2 && !S.gr)) return null;
      if (hp === 0 && hq === 0) {
        // un garde endormi se pousse devant soi (sinon on l'enjambe)
        const bi = koGuardAt(S, q);
        if (bi >= 0) {
          const dst = L.nb[q * 4 + a];
          if (freeForBody(L, S, dst)) { S.g[bi * GS + G_P] = dst; if (ev) ev.push({ type: 'body', gi: bi, from: q, to: dst }); }
        }
      }
      bouge(L, S, q, a, up === 2 ? 'hook' : up === 1 ? 'climb' : up < 0 ? 'drop' : 'walk', -1, hp, ev);
    }
  } else if (a === A_WAIT) {
    if (ev) ev.push({ type: 'wait' });
  } else if (a < A_THROW) {
    const d = a - A_ACT;
    const q = L.nb[S.p * 4 + d];
    if (q < 0) return null;
    const gi = activeGuardAt(S, q);
    if (gi >= 0 && hp <= 1) {
      if (!steal(L, S, gi, d, ev)) return null;
    } else if (hp === 0) {
      const di = L.doorAt[q];
      const bi = koGuardAt(S, q);
      if (S.cr.length > 0 && crateAt(S, q) >= 0) {
        bouge(L, S, q, d, 'climb', -1, hp, ev);
      } else if (bi >= 0) {
        // tirer vers soi un garde endormi, en reculant d'une case
        const back = L.nb[S.p * 4 + ((d + 2) & 3)];
        if (back < 0 || !L.stand[back] || effH(L, S, back) !== 0 || closedDoorAt(L, S, back) || activeGuardAt(S, back) >= 0) return null;
        const from = S.p;
        S.p = back; cap = (d + 2) & 3;
        S.g[bi * GS + G_P] = from;
        if (ev) ev.push({ type: 'body', gi: bi, from: q, to: from, pull: true }, { type: 'move', from, to: back, dir: d, kind: 'walk', via: -1, h0: 0, h1: 0, back: true });
        pickup(L, S, ev);
      } else if (di >= 0 && isOpen(S.doors[di]) && !anyGuardAt(S, q)) {
        S.doors[di] = 0;
        if (ev) ev.push({ type: 'door', di, open: false, by: 'p', dir: d });
      } else return null;
    } else {
      // saut : franchir une case plus basse pour retomber deux cases plus loin
      if (gi >= 0 || effH(L, S, q) >= hp) return null;
      if (hp < 2 && closedDoorAt(L, S, q)) return null;
      const r = L.nb[q * 4 + d];
      if (r < 0 || !L.stand[r] || closedDoorAt(L, S, r) || effH(L, S, r) > hp) return null;
      const gr = activeGuardAt(S, r);
      if (gr >= 0) {
        if (hp < 2) return null;
        plonge(L, S, gr, r, d, q, hp, ev);
      } else bouge(L, S, r, d, 'leap', q, hp, ev);
    }
  } else if (a >= A_HOOK) {
    // grappin : il s'accroche à la première case haute de la ligne (mur, meuble haut) et y hisse le voleur,
    // ou arrache au passage un butin posé sur un socle
    const d = a - A_HOOK;
    if (!S.gr || S.gz <= 0) return null;
    let cur = S.p, fait = false;
    for (let i = 1; i <= RULES.HOOK_R && !fait; i++) {
      const nx = L.nb[cur * 4 + d];
      if (nx < 0) return null;
      const lo = L.lootAt[nx];
      if (i >= 2 && lo >= 0 && L.loot[lo].solid && !((S.loot >> lo) & 1)) {
        S.loot |= 1 << lo;
        nzT = nx; nzR = RULES.PULL_R;
        if (ev) ev.push({ type: 'grapple', from: S.p, to: nx, dir: d, grab: true }, { type: 'loot', lo, main: L.loot[lo].main, at: nx, dir: d, far: true });
        fait = true;
      } else if (L.H[nx] >= 2 || closedDoorAt(L, S, nx)) {
        if (i < 2 || L.H[nx] !== 2 || !L.stand[nx]) return null;
        if (ev) ev.push({ type: 'grapple', from: S.p, to: nx, dir: d });
        bouge(L, S, nx, d, 'zip', -1, hp, ev);
        nzT = nx; nzR = RULES.PULL_R;
        fait = true;
      }
      cur = nx;
    }
    if (!fait) return null;
    S.gz--;
  } else {
    const smoke = a >= A_SMOKE;
    const d = a - (smoke ? A_SMOKE : A_THROW);
    if (smoke ? S.sb <= 0 : S.st <= 0) return null;
    let cur = S.p, hit = -1;
    for (let i = 0; i < RULES.THROW_RANGE; i++) {
      const nx = L.nb[cur * 4 + d];
      if (nx < 0) break;
      // le projectile passe au-dessus de tout ce qui ne dépasse pas le lanceur d'au moins deux niveaux
      if (!L.stand[nx] || L.H[nx] >= hp + 2 || (hp === 0 && closedDoorAt(L, S, nx)) || (hp <= 1 && anyGuardAt(S, nx))) { hit = nx; break; }
      cur = nx;
    }
    if (smoke) {
      S.sb--;
      S.sm.push(cur, RULES.SMOKE_T);
      if (ev) ev.push({ type: 'throw', kind: 'smoke', from: S.p, to: cur, dir: d }, { type: 'smoke', at: cur });
    } else {
      S.st--;
      addStone(S, cur); // le caillou reste là où il tombe : on peut le reprendre
      nzT = cur; nzR = RULES.STONE_R;
      if (ev) ev.push({ type: 'throw', kind: 'stone', from: S.p, to: cur, dir: d });
      // un caillou qui frappe une lampe allumée l'éteint
      if (hit >= 0) {
        const li = L.lampObjAt[hit];
        if (li >= 0 && ((S.lamps >> li) & 1) && (!L.lamps[li].wall || L.lamps[li].src === cur)) {
          S.lamps &= ~(1 << li);
          if (ev) ev.push({ type: 'lamp', li, on: false, by: 'p', far: true });
        }
      }
    }
  }

  // La musique : un pas (et tout bruit du voleur) porte moins loin sur un coup, plus loin dans un silence.
  const b = S.t, tps = temps(L, b);
  const mod = tps === 'X' ? -RULES.MASK : tps === '_' ? RULES.SILENCE : 0;
  const bruits = [];
  if (S.p !== p0) {
    const base = L.noisy[S.p] ? RULES.STEP_R : 0;
    if (base + mod > 0 || base > 0) bruits.push({ at: S.p, base, pas: true });
  }
  if (nzT >= 0) bruits.push({ at: nzT, base: nzR, pas: false });
  S.t++;
  const hd = cap;

  // Sortie ?
  if (L.isExit[S.p] && (S.loot & L.mainMask) === L.mainMask && L.mainMask && (!goalAll || S.loot === L.allMask)) {
    S.status = 2;
    if (ev) ev.push({ type: 'win' });
    return S;
  }

  // Les gardes voient-ils le voleur après son action ?
  const vu = spot(L, S, ev, hd);

  // Bruit (le pas d'abord, puis le bruit de l'action : un garde qui entend les deux va vers le second)
  const g = S.g;
  const ng = g.length / GS;
  for (const z of bruits) {
    const r = z.base + mod;
    if (r <= 0) { if (ev) ev.push({ type: 'noise', at: z.at, r: 0, base: z.base, tps, pas: z.pas, heard: [] }); continue; }
    const f = soundReach(L, S, z.at, r);
    const heard = [];
    for (let gi = 0; gi < ng; gi++) {
      const o = gi * GS;
      if (g[o + G_M] === M_KO) continue;
      if (g[o + G_M] === M_CHASE && ((vu >> gi) & 1)) continue; // il a le voleur sous les yeux
      if (f[g[o + G_P]] <= r) { g[o + G_M] = M_INV; g[o + G_TG] = z.at; g[o + G_C] = 0; heard.push(gi); }
    }
    if (ev) ev.push({ type: 'noise', at: z.at, r, base: z.base, tps, pas: z.pas, heard });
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
      // dans un silence, un garde en ronde s'arrête et tend l'oreille
      if (!(tps === '_' && g[o + G_M] === M_PATROL)) woken |= act(L, S, sig, gi, ev);
    }
    if (ev && (g[o + G_P] !== from || g[o + G_D] !== fromD)) ev.push({ type: 'gmove', gi, from, to: g[o + G_P], d: g[o + G_D], via });
    if (S.status === 1) return S;
  }

  spot(L, S, ev, hd);

  // La fumée se dissipe
  if (S.sm.length) {
    const sm = [];
    for (let i = 0; i < S.sm.length; i += 2) if (S.sm[i + 1] > 1) sm.push(S.sm[i], S.sm[i + 1] - 1); else if (ev) ev.push({ type: 'clear', at: S.sm[i] });
    S.sm = sm;
  }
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
    if (kind === 'key') S.k++; else if (kind === 'potion') S.ko++; else if (kind === 'smoke') S.sb++; else { S.gr = 1; S.gz += RULES.HOOK_N; }
    if (ev) ev.push({ type: 'item', it, kind, at: S.p });
  }
}

// Un garde en patrouille (ou en train d'enquêter) remarque ce qui a changé.
function perceive(L, S, sig, gi, ev) {
  const g = S.g, o = gi * GS, gp = g[o + G_P];
  const ng = g.length / GS;
  // un collègue endormi, s'il est éclairé
  for (let j = 0; j < ng; j++) {
    const oj = j * GS;
    if (j === gi || g[oj + G_M] !== M_KO) continue;
    const bp = g[oj + G_P];
    if (!guardSees(L, S, o, bp, 0) || !litAt(L, S, bp, 0)) continue;
    const f = distField(L, S, sig, 2 * L.n + bp, neighborsOf(L, bp));
    if (f[gp] === INF) continue;
    g[o + G_M] = M_WAKE; g[o + G_TG] = j; g[o + G_C] = 0;
    if (ev) ev.push({ type: 'notice', gi, what: 'body', at: bp });
    return;
  }
  // une lampe qui n'est plus dans son état normal
  for (let li = 0; li < L.lamps.length; li++) {
    const lamp = L.lamps[li];
    if (lamp.fixed || ((S.lamps >> li) & 1) === lamp.init) continue;
    if (!guardSees(L, S, o, lamp.src, 1)) continue;
    const f = distField(L, S, sig, L.n + li, lampActionTiles(L, lamp));
    if (f[gp] === INF) continue;
    g[o + G_M] = M_FIX; g[o + G_TG] = li; g[o + G_C] = 0;
    if (ev) ev.push({ type: 'notice', gi, what: 'lamp', at: lamp.at });
    return;
  }
  // une porte que le voleur a laissée ouverte
  for (let di = 0; di < S.doors.length; di++) {
    if (S.doors[di] !== 3) continue;
    const dt = L.doors[di].i;
    if (dt === gp || dt === S.p || !guardSees(L, S, o, dt, 1)) continue;
    if (crateAt(S, dt) >= 0 || anyGuardAt(S, dt)) continue;
    const f = distField(L, S, sig, 3 * L.n + di, neighborsOf(L, dt));
    if (f[gp] === INF) continue;
    g[o + G_M] = M_SHUT; g[o + G_TG] = di; g[o + G_C] = 0;
    if (ev) ev.push({ type: 'notice', gi, what: 'door', at: dt });
    return;
  }
  // le butin principal a disparu : alarme générale
  if (!S.alarm && (S.loot & L.mainMask)) {
    for (let k = 0; k < L.loot.length; k++) {
      const lt = L.loot[k];
      if (!lt.main || !((S.loot >> k) & 1)) continue;
      const hb = lt.solid ? 1 : 0;
      if (!guardSees(L, S, o, lt.i, hb) || !litAt(L, S, lt.i, hb)) continue;
      S.alarm = 1;
      const heard = [];
      for (let j = 0; j < ng; j++) {
        const oj = j * GS;
        if (g[oj + G_M] === M_KO || g[oj + G_M] === M_CHASE) continue;
        g[oj + G_M] = M_INV; g[oj + G_TG] = lt.i; g[oj + G_C] = 0;
        heard.push(j);
      }
      if (ev) ev.push({ type: 'alarm', gi, at: lt.i, heard });
      return;
    }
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
  if (!guardPassable(L, S, q)) return false; // la cible elle-même est inaccessible : on est arrivé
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

// Poursuite : le garde fonce vers le dernier endroit où il a vu le voleur,
// puis continue dans la direction où celui-ci filait, puis cherche du regard.
function chaseAct(L, S, sig, gi, ev) {
  const g = S.g, o = gi * GS, gp = g[o + G_P];
  // le voleur est à portée de main (pas plus haut qu'un meuble bas) : il l'attrape
  if (effH(L, S, S.p) <= 1) {
    for (let d = 0; d < 4; d++) {
      if (L.nb[gp * 4 + d] === S.p) { g[o + G_D] = d; S.status = 1; S.by = gi; if (ev) ev.push({ type: 'caught', gi }); return; }
    }
  }
  const tg = g[o + G_TG];
  if (gp !== tg && moveToward(L, S, gi, distField(L, S, sig, tg, [tg]), ev)) return;
  if (g[o + G_C] === 0 && g[o + G_W] < 4) {
    const hd = g[o + G_W];
    g[o + G_W] = 4;
    let c = tg, best = -1;
    for (let k = 0; k < RULES.SEARCH; k++) {
      c = L.nb[c * 4 + hd];
      if (c < 0 || L.H[c] === 9) break;
      if (guardPassable(L, S, c)) best = c;
    }
    if (best >= 0 && best !== gp) {
      g[o + G_TG] = best;
      if (ev) ev.push({ type: 'search', gi, to: best });
      if (moveToward(L, S, gi, distField(L, S, sig, best, [best]), ev)) return;
    }
  }
  // arrivé (ou bloqué) : il cherche du regard, puis abandonne
  g[o + G_C]++;
  if (g[o + G_C] > RULES.SCAN) { toPatrol(L, S, gi); if (ev) ev.push({ type: 'lost', gi }); return; }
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
    if (g[o + G_C] >= RULES.LOOK) toPatrol(L, S, gi); else g[o + G_D] = (g[o + G_D] + 1) & 3;
    return 0;
  }
  if (mode === M_FIX) {
    const li = g[o + G_TG];
    const lamp = L.lamps[li];
    if (((S.lamps >> li) & 1) === lamp.init) { toPatrol(L, S, gi); patrolAct(L, S, sig, gi, ev); return 0; }
    const f = distField(L, S, sig, L.n + li, lampActionTiles(L, lamp));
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
  if (mode === M_SHUT) {
    const di = g[o + G_TG];
    const dt = L.doors[di].i;
    if (S.doors[di] !== 3 || crateAt(S, dt) >= 0 || koGuardAt(S, dt) >= 0) { toPatrol(L, S, gi); patrolAct(L, S, sig, gi, ev); return 0; }
    const f = distField(L, S, sig, 3 * L.n + di, neighborsOf(L, dt));
    if (f[g[o + G_P]] === 0) {
      const d = dirTo(L, g[o + G_P], dt);
      if (d >= 0) g[o + G_D] = d;
      if (dt === S.p || anyGuardAt(S, dt)) return 0; // quelqu'un dans l'embrasure : il attend
      S.doors[di] = 0;
      if (ev) ev.push({ type: 'door', di, open: false, by: gi });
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
    const f = distField(L, S, sig, 2 * L.n + bp, neighborsOf(L, bp));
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

// Nature d'une action, d'après les événements qu'elle a produits (solveur, statistiques).
export function kindOf(ev) {
  let mv = null, r = null;
  const rang = { takedown: 9, ko: 9, steal: 8, unlock: 7, grab: 7, push: 6, body: 5, take: 4, open: 3, close: 3, lamp: 3, throw: 3, smoke: 3 };
  const pose = (k) => { if (!r || rang[k] > rang[r]) r = k; };
  for (const e of ev) {
    switch (e.type) {
      case 'ko': pose(e.above ? 'takedown' : 'ko'); break;
      case 'steal': pose('steal'); break;
      case 'unlock': pose('unlock'); break;
      case 'push': pose('push'); break;
      case 'body': pose('body'); break;
      case 'loot': if (e.dir !== undefined) pose(e.far ? 'grab' : 'take'); break;
      case 'door': if (e.by === 'p') pose(e.open ? 'open' : 'close'); break;
      case 'lamp': if (e.by === 'p' && !e.far) pose('lamp'); break;
      case 'throw': pose(e.kind === 'smoke' ? 'smoke' : 'throw'); break;
      case 'move': if (!mv) mv = e.kind === 'walk' ? 'move' : e.kind; break;
      default:
    }
  }
  return r || mv || 'wait';
}

export function parseActions(str) {
  const out = [];
  for (const c of str) { const a = ACTION_CODES.indexOf(c); if (a >= 0) out.push(a); }
  return out;
}

export function formatActions(arr) {
  return arr.map((a) => ACTION_CODES[a]).join('');
}

// Rejoue une suite d'actions ; renvoie l'état final (ou lève une erreur si une action est impossible).
export function replay(L, actions, goalAll, kit = 0) {
  let S = initState(L, kit);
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
      if (c >= '1' && c <= '9') c = L.ext[t] ? ',' : '.';
      if (c === 'S' || c === 'X') c = 'x';
      if (c === 'C' || c === 'o' || c === 'l') c = L.ext[t] ? ',' : '.';
      if (c === ';' || c === ':') c = L.ext[t] ? ',' : '.';
      if (L.itemAt[t] >= 0) c = (S.items >> L.itemAt[t]) & 1 ? '.' : c;
      if (S.sf.indexOf(t) >= 0) c = 'o';
      if (L.lootAt[t] >= 0 && ((S.loot >> L.lootAt[t]) & 1)) c = L.loot[L.lootAt[t]].solid ? '_' : L.loot[L.lootAt[t]].perche ? 'B' : '.';
      if (L.doorAt[t] >= 0) c = '+/L/'[S.doors[L.doorAt[t]]];
      if (L.lampObjAt[t] >= 0) { const li = L.lampObjAt[t]; const on = (S.lamps >> li) & 1; c = L.lamps[li].wall ? (on ? 't' : 'u') : (on ? '!' : 'i'); }
      if ((c === '.' || c === ',') && !light[t]) c = c === '.' ? ':' : ';';
      if (inSmoke(L, S, t) && L.H[t] < 2) c = '~';
      if (crateAt(S, t) >= 0) c = 'C';
      for (let o = 0, gi = 0; o < S.g.length; o += GS, gi++) if (S.g[o + G_P] === t) c = S.g[o + G_M] === M_KO ? 'z' : S.g[o + G_M] === M_CHASE ? 'AEVW'[S.g[o + G_D]] : '^>v<'[S.g[o + G_D]];
      if (S.p === t) c = '@';
      row += c;
    }
    out.push(row);
  }
  return out.join('\n');
}
