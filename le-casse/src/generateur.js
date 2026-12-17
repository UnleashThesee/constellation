// Le Casse — générateur de lieux. Déterministe : une graine donne toujours le même casse.
// Il ne garantit rien tout seul : chaque plan est ensuite validé par le solveur (voir contrat.js).

export function alea(seed) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DIRS = 'NESW';
const DXY = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const versDir = (dx, dy) => (Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? 1 : 3) : dy >= 0 ? 2 : 0);
const SOLS = '.,SXo$*kpfgl';

// Formes de bâtiment : renvoie la grille des cellules bâties (true) d'une trame cols × rows.
function forme(nom, C, Rw, R) {
  const m = Array.from({ length: Rw }, () => new Array(C).fill(true));
  const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const haut = R() < 0.5, gauche = R() < 0.5;
  switch (nom) {
    case 'L': {
      const a = Math.max(1, ri(1, C - 2)), b = ri(1, Math.max(1, Rw - 1));
      for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) m[haut ? j : Rw - 1 - j][gauche ? i : C - 1 - i] = false;
      break;
    }
    case 'U': {
      const p = ri(1, Math.max(1, Rw - 2));
      for (let j = 0; j < p; j++) for (let i = 1; i < C - 1; i++) m[haut ? j : Rw - 1 - j][i] = false;
      break;
    }
    case 'cour':
      for (let j = 1; j < Rw - 1; j++) for (let i = 1; i < C - 1; i++) m[j][i] = false;
      break;
    case 'deux': {
      const c = ri(1, C - 2), pont = R() < 0.4 ? ri(0, Rw - 1) : -1;
      for (let j = 0; j < Rw; j++) if (j !== pont) m[j][c] = false;
      break;
    }
    case 'T':
      for (let j = Math.ceil(Rw / 2); j < Rw; j++) { m[haut ? Rw - 1 - j : j][0] = false; m[haut ? Rw - 1 - j : j][C - 1] = false; }
      break;
    case 'escalier':
      m[0][gauche ? 0 : C - 1] = false; m[Rw - 1][gauche ? C - 1 : 0] = false;
      break;
    case 'croix':
      m[0][0] = m[0][C - 1] = m[Rw - 1][0] = m[Rw - 1][C - 1] = false;
      break;
    default:
  }
  return m;
}

// P : { cols, rows, w:[min,max], h:[min,max], marge, maxW, maxH, formes:[...], gardes, dehors, bonus, perche,
//       sorties, eclaire, boucles, lampes, lampadaires, fenetres, portes, cles, cailloux, fioles, fumigenes,
//       grappins, caisses, meubles, verdure, deco }
export function genererNiveau(seed, P) {
  const R = alea(seed);
  const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(R() * arr.length)];
  const melange = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  const C = P.cols, Rw = P.rows, mg = P.marge ?? 3;

  // --- trame ------------------------------------------------------------------------
  let ws, hs, W, H;
  for (let essai = 0; ; essai++) {
    ws = Array.from({ length: C }, () => ri(P.w[0], P.w[1]));
    hs = Array.from({ length: Rw }, () => ri(P.h[0], P.h[1]));
    W = 2 * mg + 1 + ws.reduce((a, b) => a + b + 1, 0); H = 2 * mg + 1 + hs.reduce((a, b) => a + b + 1, 0);
    if ((W <= (P.maxW || 34) && H <= (P.maxH || 24)) || essai > 40) break;
  }
  const xs = [], ys = [];
  { let x = mg + 1; for (const w of ws) { xs.push(x); x += w + 1; } let y = mg + 1; for (const h of hs) { ys.push(y); y += h + 1; } }
  const g = Array.from({ length: H }, () => new Array(W).fill(','));
  const bati = forme(pick(P.formes || ['plein']), C, Rw, R);
  const rooms = [], grille = Array.from({ length: Rw }, () => new Array(C).fill(null));
  for (let j = 0; j < Rw; j++) for (let i = 0; i < C; i++) {
    if (!bati[j][i]) continue;
    const r = { id: rooms.length, i, j, x0: xs[i], y0: ys[j], x1: xs[i] + ws[i] - 1, y1: ys[j] + hs[j] - 1, w: ws[i], h: hs[j], adj: [], eclaire: false, ext: [] };
    rooms.push(r); grille[j][i] = r;
  }
  for (const r of rooms) for (let y = r.y0 - 1; y <= r.y1 + 1; y++) for (let x = r.x0 - 1; x <= r.x1 + 1; x++) g[y][x] = '#';
  for (const r of rooms) for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) g[y][x] = '.';
  const piece = (i, j) => (i >= 0 && j >= 0 && i < C && j < Rw ? grille[j][i] : null);

  // --- liaisons intérieures : arbre couvrant par bâtiment + boucles ---------------------
  const aretes = [];
  for (const r of rooms) {
    const e = piece(r.i + 1, r.j), s = piece(r.i, r.j + 1);
    if (e) { const tiles = []; for (let y = r.y0; y <= r.y1; y++) tiles.push([r.x1 + 1, y]); aretes.push({ a: r.id, b: e.id, tiles }); }
    if (s) { const tiles = []; for (let x = r.x0; x <= r.x1; x++) tiles.push([x, r.y1 + 1]); aretes.push({ a: r.id, b: s.id, tiles }); }
  }
  const pere = rooms.map((_, k) => k);
  const racine = (k) => { while (pere[k] !== k) k = pere[k] = pere[pere[k]]; return k; };
  for (const e of melange(aretes)) {
    const ra = racine(e.a), rb = racine(e.b);
    if (ra !== rb) { pere[ra] = rb; e.pris = true; e.arbre = true; } else if (R() < (P.boucles ?? 0.5)) e.pris = true;
  }
  for (const e of aretes) {
    if (!e.pris) continue;
    const t = R();
    if (!e.arbre && t < 0.4) e.type = 'fenetre';
    else e.type = t < 0.1 ? 'ouvert' : t < 0.28 ? 'trou' : t < 0.5 ? 'entrouverte' : 'porte';
    e.pos = pick(e.tiles);
    if (e.type === 'ouvert') { for (const [x, y] of e.tiles) g[y][x] = '.'; } else g[e.pos[1]][e.pos[0]] = { trou: '.', entrouverte: '/', porte: '+', fenetre: 'W' }[e.type];
    if (e.type !== 'fenetre') { rooms[e.a].adj.push({ r: e.b, e }); rooms[e.b].adj.push({ r: e.a, e }); }
  }
  const batiments = [...new Set(rooms.map((r) => racine(r.id)))];

  // --- façades : murs donnant dehors ------------------------------------------------------
  for (const r of rooms) {
    if (!piece(r.i, r.j - 1)) { const t = []; for (let x = r.x0; x <= r.x1; x++) t.push([x, r.y0 - 1]); r.ext.push({ d: 0, tiles: t }); }
    if (!piece(r.i + 1, r.j)) { const t = []; for (let y = r.y0; y <= r.y1; y++) t.push([r.x1 + 1, y]); r.ext.push({ d: 1, tiles: t }); }
    if (!piece(r.i, r.j + 1)) { const t = []; for (let x = r.x0; x <= r.x1; x++) t.push([x, r.y1 + 1]); r.ext.push({ d: 2, tiles: t }); }
    if (!piece(r.i - 1, r.j)) { const t = []; for (let y = r.y0; y <= r.y1; y++) t.push([r.x0 - 1, y]); r.ext.push({ d: 3, tiles: t }); }
  }

  // --- départ et sorties, sur le bord de la carte ------------------------------------------
  const bord = (cote, k) => (cote === 0 ? [k, 0] : cote === 1 ? [W - 1, k] : cote === 2 ? [k, H - 1] : [0, k]);
  const coteS = P.depart ?? ri(0, 3);
  const longueur = (cote) => (cote % 2 === 0 ? W : H);
  const S = bord(coteS, ri(2, longueur(coteS) - 3));
  g[S[1]][S[0]] = 'S';
  {
    const cand = [];
    for (let cote = 0; cote < 4; cote++) for (let k = 1; k < longueur(cote) - 1; k++) { const [x, y] = bord(cote, k); const d = Math.abs(x - S[0]) + Math.abs(y - S[1]); if (d >= 8) cand.push({ x, y, cote, cle: d + R() * 14 }); }
    cand.sort((a, b) => b.cle - a.cle);
    const pris = [];
    for (const c of cand) {
      if (pris.length >= (P.sorties || 2) - 1) break;
      if (pris.some((q) => Math.abs(q.x - c.x) + Math.abs(q.y - c.y) < 10)) continue;
      pris.push(c); g[c.y][c.x] = 'X';
    }
  }

  // --- portes d'entrée et fenêtres -----------------------------------------------------------
  const facades = [];
  for (const r of rooms) for (const f of r.ext) facades.push({ r, f, cle: 0 });
  const vers = (f) => { const [x, y] = f.tiles[f.tiles.length >> 1]; return Math.abs(x - S[0]) + Math.abs(y - S[1]); };
  for (const b of batiments) {
    const fs = facades.filter((q) => racine(q.r.id) === b);
    for (const q of fs) q.cle = vers(q.f) + R() * 6;
    fs.sort((a, b2) => a.cle - b2.cle);
    const q = fs[Math.min(fs.length - 1, ri(0, 1))];
    const [x, y] = pick(q.f.tiles);
    g[y][x] = '+'; q.r.entree = [x, y]; q.f.porte = true;
  }
  {
    const libresF = () => melange(facades.filter((q) => !q.f.porte && !q.f.fen));
    let n = P.portes || 0;
    for (const q of libresF()) { if (n <= 0) break; const [x, y] = pick(q.f.tiles); g[y][x] = R() < 0.5 ? '+' : '/'; q.f.porte = true; q.r.porteExt = [x, y]; n--; }
    n = P.fenetres ?? 3;
    for (const q of libresF()) { if (n <= 0) break; const [x, y] = pick(q.f.tiles); g[y][x] = 'W'; q.f.fen = true; q.r.fenetre = [x, y]; n--; }
  }

  // --- distances (en cases, au sol, portes et fenêtres franchies) ----------------------------
  const marche = (x, y) => { const c = g[y] && g[y][x]; return c !== undefined && c !== '#' && c !== 'B' && c !== '&' && c !== 'A' && c !== 'M' && c !== '%' && c !== '!' && c !== 'i' && c !== 't' && c !== 'u'; };
  const champ = (x0, y0, fenetres) => {
    const d = Array.from({ length: H }, () => new Array(W).fill(-1));
    const q = [[x0, y0]];
    d[y0][x0] = 0;
    for (let k = 0; k < q.length; k++) {
      const [x, y] = q[k];
      for (const [dx, dy] of DXY) {
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H || d[yy][xx] >= 0 || !marche(xx, yy)) continue;
        const c = g[yy][xx];
        if (!fenetres && (c === 'W' || c === 'T' || c === '=' || c === 'C')) continue;
        d[yy][xx] = d[y][x] + 1; q.push([xx, yy]);
      }
    }
    return d;
  };
  const centre = (r) => [Math.floor((r.x0 + r.x1) / 2), Math.floor((r.y0 + r.y1) / 2)];
  const dS = champ(S[0], S[1], false);
  for (const r of rooms) { const [cx, cy] = centre(r); r.dist = dS[cy][cx] < 0 ? 99 : dS[cy][cx]; }

  // --- cases libres ---------------------------------------------------------------------------
  const ouverture = (x, y) => { const c = g[y] && g[y][x]; return c === '+' || c === '/' || c === 'L' || c === 'W'; };
  const dansPiece = (r, x, y) => x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1;
  const libres = (r, mode) => {
    const out = [];
    for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) {
      if (g[y][x] !== '.') continue;
      const bordP = x === r.x0 || x === r.x1 || y === r.y0 || y === r.y1;
      if (mode === 'coeur' && bordP) continue;
      if (mode === 'mur' && !bordP) continue;
      if (mode === 'coin' && !((x === r.x0 || x === r.x1) && (y === r.y0 || y === r.y1))) continue;
      if (mode !== undefined) {
        // jamais devant une ouverture, ni dans un passage sans mur
        let ok = true;
        for (const [dx, dy] of DXY) { const xx = x + dx, yy = y + dy; if (ouverture(xx, yy) || (!dansPiece(r, xx, yy) && g[yy][xx] !== '#' && g[yy][xx] !== 't' && g[yy][xx] !== 'u')) ok = false; }
        if (!ok) continue;
      }
      out.push([x, y]);
    }
    return out;
  };
  // Tout le sol accessible aux gardes doit le rester quand on pose un obstacle.
  const compte = () => {
    const d = champ(S[0], S[1], false);
    let n = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[y][x] >= 0) n++;
    return n;
  };
  const obstacle = (x, y, c) => {
    const avant = g[y][x];
    const n0 = compte();
    g[y][x] = c;
    if (compte() === n0 - 1) return true;
    g[y][x] = avant;
    return false;
  };
  const poser = (r, c, mode) => { const l = libres(r, mode); if (!l.length) return null; const t = pick(l); g[t[1]][t[0]] = c; return t; };
  const poserObstacle = (r, c, mode) => { for (const t of melange(libres(r, mode))) if (obstacle(t[0], t[1], c)) return t; return null; };
  const couvre = (r, x, y) => { let m = 0; for (const [cx, cy] of [[r.x0, r.y0], [r.x1, r.y0], [r.x0, r.y1], [r.x1, r.y1]]) m = Math.max(m, (cx - x) ** 2 + (cy - y) ** 2); return m; };

  // --- butin -----------------------------------------------------------------------------------
  const note = (r) => r.dist + (r.entree ? -30 : 0) + (r.porteExt ? -12 : 0) + Math.min(r.adj.length, 2) * 3;
  for (const r of rooms) r.note = note(r) + R() * 4;
  const coffre = rooms.slice().sort((a, b) => b.note - a.note)[0];
  const lamps = {}, torch = {};
  {
    const [cx, cy] = centre(coffre);
    g[cy][cx] = coffre.w >= 3 && coffre.h >= 3 ? 'M' : '*';
    coffre.butin = [cx, cy];
  }
  const autres = rooms.filter((r) => r !== coffre);
  const sallesBonus = melange(autres.slice()).slice(0, (P.bonus ?? 2) + (P.perche || 0));
  sallesBonus.forEach((r, k) => {
    r.bonus = true;
    if (k < (P.perche || 0)) {
      const c = poserObstacle(r, '&', R() < 0.6 ? 'mur' : 'coeur');
      if (c) {
        // toujours un meuble bas à côté : on peut y monter sans rien apporter
        for (const [dx, dy] of melange(DXY.slice())) { const x = c[0] + dx, y = c[1] + dy; if (dansPiece(r, x, y) && g[y][x] === '.' && obstacle(x, y, 'T')) break; }
        return;
      }
    }
    if (R() < 0.35 && poserObstacle(r, '%', 'coeur')) return;
    poser(r, '$', 'calme') || poser(r, '$');
  });

  // --- serrures et clés ---------------------------------------------------------------------------
  let nbVerrous = 0;
  if (P.cles) {
    for (const a of coffre.adj) {
      const e = a.e;
      if (e.type === 'ouvert') continue;
      e.verrou = true; g[e.pos[1]][e.pos[0]] = 'L';
    }
    nbVerrous = coffre.adj.some((a) => a.e.verrou) ? 1 : 0;
  }

  // --- lumières -------------------------------------------------------------------------------------
  const eclairer = (r) => {
    const t = R();
    if (P.lampes && t < 0.4) {
      const l = libres(r, 'coin');
      for (const c of melange(l)) if (obstacle(c[0], c[1], '!')) { lamps[c.join(',')] = { r2: Math.min(couvre(r, c[0], c[1]), pick([5, 8, 10, 13])) }; r.eclaire = true; return; }
    }
    if (P.lampes && t < 0.75) {
      const ok = [];
      for (let x = r.x0; x <= r.x1; x++) if (g[r.y0 - 1][x] === '#' && g[r.y0][x] === '.') ok.push(x);
      if (ok.length) {
        ok.sort((a, b) => Math.abs(a - (r.x0 + r.x1) / 2) - Math.abs(b - (r.x0 + r.x1) / 2));
        const x = ok[0];
        g[r.y0 - 1][x] = 't'; torch[`${x},${r.y0 - 1}`] = 'S';
        lamps[`${x},${r.y0 - 1}`] = { r2: Math.min(couvre(r, x, r.y0), pick([5, 8, 10])) };
        r.eclaire = true; return;
      }
    }
    const [cx, cy] = centre(r);
    let best = null;
    for (const [x, y] of libres(r)) { const d = (x - cx) ** 2 + (y - cy) ** 2; if (!best || d < best.d) best = { x, y, d }; }
    if (best) { g[best.y][best.x] = 'l'; lamps[`${best.x},${best.y}`] = { r2: Math.min(couvre(r, best.x, best.y), pick([2, 4, 5, 8])) }; r.eclaire = true; }
  };
  eclairer(coffre);
  for (const r of autres) if (R() < (P.eclaire ?? 0.5)) eclairer(r);

  // --- mobilier : marches, perchoirs et couverts -------------------------------------------------------
  const nbMeubles = P.meubles ?? 3;
  {
    const cand = melange(rooms.filter((r) => r.w >= 3 && r.h >= 3));
    let n = nbMeubles;
    for (const r of cand) {
      if (n <= 0) break;
      const t = R();
      if (t < 0.4) {
        // une table (une ou deux cases) contre un mur ou au milieu
        const c = poserObstacle(r, 'T', R() < 0.55 ? 'mur' : 'coeur');
        if (c && R() < 0.5) { const [dx, dy] = pick(DXY); const x = c[0] + dx, y = c[1] + dy; if (dansPiece(r, x, y) && g[y][x] === '.' && libres(r, 'calme').some((q) => q[0] === x && q[1] === y)) obstacle(x, y, 'T'); }
        if (c) n--;
      } else if (t < 0.75) {
        // un meuble haut, parfois avec une table pour y monter
        const c = poserObstacle(r, 'B', R() < 0.6 ? 'mur' : 'coeur');
        if (c) {
          n--;
          if (R() < 0.6) for (const [dx, dy] of melange(DXY.slice())) { const x = c[0] + dx, y = c[1] + dy; if (dansPiece(r, x, y) && g[y][x] === '.' && libres(r, 'calme').some((q) => q[0] === x && q[1] === y) && obstacle(x, y, R() < 0.5 ? 'T' : 'B')) break; }
        }
      } else if (poserObstacle(r, 'T', 'coeur')) n--;
    }
  }

  // --- gardes ---------------------------------------------------------------------------------------------
  const guards = {};
  let ng = 0;
  const reserve = new Set();
  const ajouterGarde = (x, y, d, route, key) => { ng++; g[y][x] = String(ng); guards[ng] = key ? { d: DIRS[d], route, key: true } : { d: DIRS[d], route }; };
  const sentinelle = (r) => {
    const l = libres(r, 'calme');
    const loin = (k) => (l.length ? l : libres(r)).filter(([x, y]) => !r.butin || Math.abs(x - r.butin[0]) + Math.abs(y - r.butin[1]) >= k);
    const pos = loin(2).length ? loin(2) : loin(1);
    if (!pos.length) return;
    const [x, y] = pick(pos);
    const ouv = r.adj.map((a) => a.e.pos);
    const d1 = ouv.length ? versDir(ouv[0][0] - x, ouv[0][1] - y) : ri(0, 3);
    const autre = ouv.find((o) => versDir(o[0] - x, o[1] - y) !== d1);
    const d2 = autre ? versDir(autre[0] - x, autre[1] - y) : (d1 + 1 + ri(0, 1) * 2) & 3;
    ajouterGarde(x, y, d1, `${x},${y} f${DIRS[d1]} w${ri(3, 5)} f${DIRS[d2]} w${ri(2, 4)}`);
  };
  const rondier = (key) => {
    const cand = autres.filter((r) => libres(r).length > 0);
    if (!cand.length) return;
    let cur = pick(cand), prev = null;
    const chemin = [cur];
    const n = ri(2, 3);
    for (let k = 0; k < n; k++) {
      const suiv = cur.adj.filter((a) => !a.e.verrou && rooms[a.r] !== prev && !chemin.includes(rooms[a.r]));
      if (!suiv.length) break;
      prev = cur; cur = rooms[pick(suiv).r]; chemin.push(cur);
    }
    const pts = [];
    for (const r of chemin) { const l = libres(r); if (!l.length) continue; const [cx, cy] = centre(r); l.sort((a, b) => (Math.abs(a[0] - cx) + Math.abs(a[1] - cy)) - (Math.abs(b[0] - cx) + Math.abs(b[1] - cy)) || a[1] - b[1] || a[0] - b[0]); pts.push(l[Math.min(l.length - 1, ri(0, 2))]); }
    if (pts.length === 1) { const l = libres(chemin[0]).filter((t) => t !== pts[0]); if (l.length) pts.push(l.sort((a, b) => (Math.abs(b[0] - pts[0][0]) + Math.abs(b[1] - pts[0][1])) - (Math.abs(a[0] - pts[0][0]) + Math.abs(a[1] - pts[0][1])) || a[1] - b[1] || a[0] - b[0])[0]); }
    if (!pts.length) return;
    const d = pts[1] ? versDir(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]) : 2;
    for (const p of pts) reserve.add(p.join(','));
    ajouterGarde(pts[0][0], pts[0][1], d, pts.map((p) => p.join(',')).join(' '), key);
  };
  // ronde extérieure : le tour du pâté de maisons, ou un va-et-vient le long d'un ou deux côtés
  const exterieur = () => {
    const a = Math.max(1, mg - 2), coins = [[a, a], [W - 1 - a, a], [W - 1 - a, H - 1 - a], [a, H - 1 - a]];
    // on démarre loin du voleur
    let k0 = 0, best = -1;
    coins.forEach(([x, y], k) => { const d = Math.abs(x - S[0]) + Math.abs(y - S[1]) + R() * 4; if (d > best) { best = d; k0 = k; } });
    const sens = R() < 0.5 ? 1 : 3, nb = pick([2, 3, 4, 4]);
    const pts = [];
    for (let k = 0; k < nb; k++) pts.push(coins[(k0 + k * sens) % 4]);
    for (const p of pts) reserve.add(p.join(','));
    const d = versDir(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
    ajouterGarde(pts[0][0], pts[0][1], d, pts.map((p) => p.join(',')).join(' '));
  };
  const nGardes = P.gardes ?? 2;
  if (nGardes > 0) sentinelle(coffre);
  let porteCle = P.cles && nbVerrous > 0 && !P.cleAuSol;
  for (let k = ng; k < nGardes; k++) { rondier(porteCle); porteCle = false; }
  for (let k = 0; k < (P.dehors || 0); k++) exterieur();

  // --- dehors : lampadaires, verdure, marches ------------------------------------------------------------------
  const dehors = [];
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (g[y][x] === ',' && !reserve.has(`${x},${y}`)) dehors.push([x, y]);
  const presMur = (x, y) => DXY.some(([dx, dy]) => g[y + dy] && g[y + dy][x + dx] === '#');
  const presOuv = (x, y) => DXY.some(([dx, dy]) => ouverture(x + dx, y + dy)) || Math.abs(x - S[0]) + Math.abs(y - S[1]) <= 1;
  {
    // un lampadaire près de chaque entrée
    let n = P.lampadaires ?? 1;
    for (const r of melange(rooms.filter((q) => q.entree || q.porteExt))) {
      if (n <= 0) break;
      const [ex, ey] = r.entree || r.porteExt;
      const cand = dehors.filter(([x, y]) => g[y][x] === ',' && Math.abs(x - ex) + Math.abs(y - ey) === 2 && !presOuv(x, y) && Math.abs(x - ex) === 1);
      for (const c of melange(cand)) if (obstacle(c[0], c[1], '!')) { lamps[c.join(',')] = { r2: pick([5, 8]) }; n--; break; }
    }
    // marches dehors : tonneaux ou muret contre une façade
    n = P.marches ?? 1;
    for (const c of melange(dehors.filter(([x, y]) => g[y][x] === ',' && presMur(x, y) && !presOuv(x, y)))) { if (n <= 0) break; if (obstacle(c[0], c[1], 'T')) n--; }
    // verdure : arbres et haies
    n = Math.round((P.verdure ?? 0.035) * dehors.length);
    for (const c of melange(dehors.filter(([x, y]) => g[y][x] === ',' && !presOuv(x, y) && !presMur(x, y)))) { if (n <= 0) break; if (obstacle(c[0], c[1], R() < 0.55 ? 'A' : '=')) n--; }
  }

  // --- objets -----------------------------------------------------------------------------------------------------
  const ici = (filtre) => melange(rooms.filter(filtre));
  const auSolDehors = (c) => { const l = dehors.filter(([x, y]) => g[y][x] === ','); if (!l.length) return false; const t = pick(l); g[t[1]][t[0]] = c; return true; };
  if (P.cles && nbVerrous && !porteCleDonnee()) for (const r of ici((q) => q !== coffre)) if (poser(r, 'k', 'calme') || poser(r, 'k')) break;
  function porteCleDonnee() { return Object.values(guards).some((q) => q.key); }
  for (let k = 0; k < (P.cailloux || 0); k++) { if (R() < 0.5 && auSolDehors('o')) continue; for (const r of ici((q) => q !== coffre)) if (poser(r, 'o')) break; }
  for (let k = 0; k < (P.fioles || 0); k++) for (const r of ici((q) => q !== coffre)) if (poser(r, 'p', 'calme') || poser(r, 'p')) break;
  for (let k = 0; k < (P.fumigenes || 0); k++) for (const r of ici((q) => q !== coffre)) if (poser(r, 'f', 'calme') || poser(r, 'f')) break;
  for (let k = 0; k < (P.grappins || 0); k++) for (const r of ici((q) => q !== coffre)) if (poser(r, 'g', 'calme') || poser(r, 'g')) break;
  for (let k = 0; k < (P.caisses || 0); k++) {
    if (R() < 0.4) { const l = dehors.filter(([x, y]) => g[y][x] === ',' && !presOuv(x, y)); let fait = false; for (const c of melange(l)) if (obstacle(c[0], c[1], 'C')) { fait = true; break; } if (fait) continue; }
    for (const r of ici((q) => q.w >= 3 && q.h >= 3)) if (poserObstacle(r, 'C', 'coeur')) break;
  }

  // --- décor ----------------------------------------------------------------------------------------------------------
  const deco = P.deco ? JSON.parse(JSON.stringify(P.deco)) : { sol: pick(['bois', 'parquet', 'dalle', 'marbre', 'brique']), mur: pick(['creme', 'brique', 'pierre', 'boiserie']) };
  deco.zones = deco.zones || [];
  const tapis = melange(['tapisR', 'tapisV', 'tapisB']);
  const sols = ['bois', 'parquet', 'dalle', 'marbre', 'brique'].filter((s) => s !== deco.sol);
  deco.zones.push([`${coffre.x0},${coffre.y0},${coffre.x1},${coffre.y1}`, tapis[0]]);
  for (const r of rooms) {
    if (r === coffre) continue;
    const t = R();
    if (t < 0.22) deco.zones.push([`${r.x0},${r.y0},${r.x1},${r.y1}`, tapis[1 + (r.id % 2)]]);
    else if (t < 0.6) deco.zones.push([`${r.x0},${r.y0},${r.x1},${r.y1}`, sols[r.id % sols.length]]);
  }
  const def = { graine: seed, map: g.map((row) => row.join('')), guards, lamps, torch, deco };
  rythmer(def, seed, P, rooms);
  return def;
}

// --- la musique et ce qui en dépend --------------------------------------------------------------------------------
// Tirage séparé (le plan ne change pas) : motif rythmique, tempo, sols bruyants, lumières qui battent la mesure.
//   P.silences : nombre de temps de silence dans le motif de 16 temps ; P.gravier : allées de gravier autour du bâtiment ;
//   P.grince : part des salles au parquet qui grince ; P.pulses : nombre de plafonniers qui battent la mesure.
export function rythmer(def, seed, P, rooms) {
  const R = alea(seed * 7 + 991);
  const pick = (a) => a[Math.floor(R() * a.length)];
  const melange = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  // motif : 4 mesures de 4 temps ; un coup sur chaque premier temps, d'autres coups çà et là, des silences en fin de phrase
  const m = '................'.split('');
  for (let k = 0; k < 4; k++) { m[k * 4] = 'X'; if (R() < 0.55) m[k * 4 + 2] = 'X'; }
  if (R() < 0.5) m[pick([3, 7, 11])] = 'X';
  const ns = P.silences === undefined ? 2 : P.silences;
  const blocs = ns <= 0 ? [] : ns === 1 ? [[15]] : ns === 2 ? [[14, 15]] : ns === 3 ? [[13, 14, 15]] : [[6, 7], [14, 15]];
  for (const b of blocs) for (const k of b) m[k] = '_';
  def.rythme = m.join('');
  def.tempo = 84 + 4 * Math.floor(R() * 6);
  const g = def.map.map((r) => r.split(''));
  const H = g.length, W = g[0].length;
  const at = (x, y) => (y >= 0 && y < H && x >= 0 && x < W ? g[y][x] : ' ');
  // gravier : une bande d'un pas le long de deux ou trois façades
  if (P.gravier) {
    const bati = (c) => '#BTW+/Lt&'.includes(c) || c === '.' || c === 'M' || c === '%';
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (g[y][x] === '#') { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const cotes = melange([0, 1, 2, 3]).slice(0, 2 + (R() < 0.5 ? 1 : 0));
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (g[y][x] !== ',') continue;
        let pres = false;
        for (let dy = -1; dy <= 1 && !pres; dy++) for (let dx = -1; dx <= 1; dx++) if (bati(at(x + dx, y + dy))) { pres = true; break; }
        if (!pres) continue;
        const cote = y < y0 ? 0 : x > x1 ? 1 : y > y1 ? 2 : x < x0 ? 3 : -1;
        if (cotes.includes(cote)) g[y][x] = ':';
      }
    }
  }
  // parquet qui grince : quelques salles entières
  if (P.grince && rooms) {
    for (const r of melange(rooms)) {
      if (R() >= P.grince) continue;
      for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) if (at(x, y) === '.') g[y][x] = ';';
    }
  }
  def.map = g.map((r) => r.join(''));
  // plafonniers qui battent la mesure
  def.pulses = {};
  if (P.pulses) {
    const pl = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (g[y][x] === 'l') pl.push([x, y]);
    for (const [x, y] of melange(pl).slice(0, P.pulses)) {
      const type = Math.floor(R() * 3), ph = pick([0, 2]);
      let pu = '';
      for (let b = 0; b < 16; b++) {
        if (type === 0) pu += (b + ph) % 4 < 2 ? '1' : '0'; // deux temps allumé, deux temps éteint
        else if (type === 1) pu += (((b >> 2) + (ph >> 1)) & 1) === 0 ? '1' : '0'; // une mesure sur deux
        else pu += def.rythme[b] === 'X' ? '0' : '1'; // s'éteint sur les coups
      }
      def.pulses[`${x},${y}`] = pu;
    }
  }
  return def;
}
