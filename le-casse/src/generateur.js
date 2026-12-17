// Le Casse — générateur de bâtiments. Déterministe : une graine donne toujours le même casse.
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

// P : { cols, rows, w:[min,max], h:[min,max], maxW, maxH, gardes, bonus, sorties, eclaire, boucles,
//       lampes, cailloux, fioles, cles, caisses, meubles }
export function genererNiveau(seed, P) {
  const R = alea(seed);
  const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(R() * arr.length)];
  const melange = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };

  // --- trame de pièces ---------------------------------------------------------
  let ws, hs, W, H;
  for (let essai = 0; ; essai++) {
    ws = Array.from({ length: P.cols }, () => ri(P.w[0], P.w[1]));
    hs = Array.from({ length: P.rows }, () => ri(P.h[0], P.h[1]));
    W = 1 + ws.reduce((a, b) => a + b + 1, 0); H = 1 + hs.reduce((a, b) => a + b + 1, 0);
    if ((W <= (P.maxW || 23) && H <= (P.maxH || 13)) || essai > 40) break;
  }
  const xs = [], ys = [];
  { let x = 1; for (const w of ws) { xs.push(x); x += w + 1; } let y = 1; for (const h of hs) { ys.push(y); y += h + 1; } }
  const g = Array.from({ length: H }, () => new Array(W).fill('#'));
  const rooms = [];
  for (let j = 0; j < P.rows; j++) for (let i = 0; i < P.cols; i++) {
    const r = { id: rooms.length, i, j, x0: xs[i], y0: ys[j], x1: xs[i] + ws[i] - 1, y1: ys[j] + hs[j] - 1, adj: [], eclaire: false };
    r.w = ws[i]; r.h = hs[j];
    rooms.push(r);
    for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) g[y][x] = '.';
  }
  const piece = (i, j) => rooms[j * P.cols + i];

  // --- liaisons : arbre couvrant + boucles --------------------------------------
  const aretes = [];
  for (const r of rooms) {
    if (r.i + 1 < P.cols) { const tiles = []; for (let y = r.y0; y <= r.y1; y++) tiles.push([r.x1 + 1, y]); aretes.push({ a: r.id, b: piece(r.i + 1, r.j).id, tiles }); }
    if (r.j + 1 < P.rows) { const tiles = []; for (let x = r.x0; x <= r.x1; x++) tiles.push([x, r.y1 + 1]); aretes.push({ a: r.id, b: piece(r.i, r.j + 1).id, tiles }); }
  }
  const pere = rooms.map((_, k) => k);
  const racine = (k) => { while (pere[k] !== k) k = pere[k] = pere[pere[k]]; return k; };
  for (const e of melange(aretes)) {
    const ra = racine(e.a), rb = racine(e.b);
    if (ra !== rb) { pere[ra] = rb; e.pris = true; } else if (R() < (P.boucles ?? 0.5)) e.pris = true;
  }
  for (const e of aretes) {
    if (!e.pris) continue;
    const t = R();
    e.type = t < 0.12 ? 'ouvert' : t < 0.3 ? 'trou' : t < 0.5 ? 'entrouverte' : 'porte';
    e.pos = pick(e.tiles);
    if (e.type === 'ouvert') for (const [x, y] of e.tiles) g[y][x] = '.';
    else g[e.pos[1]][e.pos[0]] = e.type === 'trou' ? '.' : e.type === 'entrouverte' ? '/' : '+';
    rooms[e.a].adj.push({ r: e.b, e }); rooms[e.b].adj.push({ r: e.a, e });
  }

  // --- entrée et sorties ----------------------------------------------------------
  const depart = pick(rooms.filter((r) => r.j === P.rows - 1));
  const sx = ri(depart.x0, depart.x1);
  g[H - 1][sx] = 'S';
  const distDe = (r0, sansVerrou) => {
    const d = rooms.map(() => -1), q = [r0.id], par = rooms.map(() => null);
    d[r0.id] = 0;
    for (let k = 0; k < q.length; k++) for (const { r, e } of rooms[q[k]].adj) { if (d[r] >= 0 || (sansVerrou && e.verrou)) continue; d[r] = d[q[k]] + 1; par[r] = { de: q[k], e }; q.push(r); }
    return { d, par };
  };
  const D0 = distDe(depart);
  {
    const cand = [];
    for (const r of rooms) {
      if (r === depart) continue;
      if (r.j === 0) cand.push({ r, x: ri(r.x0, r.x1), y: 0 });
      if (r.i === 0) cand.push({ r, x: 0, y: ri(r.y0, r.y1) });
      if (r.i === P.cols - 1) cand.push({ r, x: W - 1, y: ri(r.y0, r.y1) });
      if (r.j === P.rows - 1) cand.push({ r, x: ri(r.x0, r.x1), y: H - 1 });
    }
    // clé de tri tirée une fois par candidat : un comparateur aléatoire dépendrait du moteur JavaScript
    for (const c of melange(cand)) c.cle = D0.d[c.r.id] + R() * 0.9;
    cand.sort((a, b) => b.cle - a.cle);
    const vus = new Set([depart.id]);
    let n = (P.sorties || 2) - 1;
    for (const c of cand) { if (n <= 0) break; if (vus.has(c.r.id)) continue; vus.add(c.r.id); g[c.y][c.x] = 'X'; c.r.sortie = true; n--; }
  }

  // --- cases libres -----------------------------------------------------------------
  const estSol = (x, y) => g[y] && g[y][x] === '.';
  const ouverture = (x, y) => { const c = g[y] && g[y][x]; return c !== undefined && c !== '#' && c !== '.' ? true : false; };
  const dansPiece = (r, x, y) => x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1;
  const libres = (r, mode) => {
    const out = [];
    for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) {
      if (g[y][x] !== '.') continue;
      if (mode === 'coeur' && !(x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1)) continue;
      if (mode === 'coin') {
        if (!((x === r.x0 || x === r.x1) && (y === r.y0 || y === r.y1))) continue;
        let ok = true;
        for (const [dx, dy] of DXY) { const xx = x + dx, yy = y + dy; if (!dansPiece(r, xx, yy) && g[yy][xx] !== '#') ok = false; }
        if (!ok) continue;
      }
      if (mode === 'calme') { let ok = true; for (const [dx, dy] of DXY) if (ouverture(x + dx, y + dy) || (!dansPiece(r, x + dx, y + dy) && g[y + dy][x + dx] === '.')) ok = false; if (!ok) continue; }
      out.push([x, y]);
    }
    return out;
  };
  const poser = (r, c, mode) => { const l = libres(r, mode); if (!l.length) return null; const t = pick(l); g[t[1]][t[0]] = c; return t; };
  const centre = (r) => [Math.floor((r.x0 + r.x1) / 2), Math.floor((r.y0 + r.y1) / 2)];
  const couvre = (r, x, y) => { let m = 0; for (const [cx, cy] of [[r.x0, r.y0], [r.x1, r.y0], [r.x0, r.y1], [r.x1, r.y1]]) m = Math.max(m, (cx - x) ** 2 + (cy - y) ** 2); return m; };

  // --- butin ----------------------------------------------------------------------
  const autres = rooms.filter((r) => r !== depart);
  const coffre = autres.slice().sort((a, b) => (D0.d[b.id] * 10 + Math.min(b.adj.length, 2) * 6 + (b.sortie ? -8 : 0)) - (D0.d[a.id] * 10 + Math.min(a.adj.length, 2) * 6 + (a.sortie ? -8 : 0)))[0];
  const lamps = {};
  {
    let [cx, cy] = centre(coffre);
    if (R() < 0.5) { const l = libres(coffre, 'calme'); if (l.length) [cx, cy] = pick(l); }
    const socle = cx > coffre.x0 && cx < coffre.x1 && cy > coffre.y0 && cy < coffre.y1 && R() < 0.6;
    g[cy][cx] = socle ? 'M' : '*';
    coffre.butin = [cx, cy];
  }
  const sallesBonus = melange(autres.filter((r) => r !== coffre)).slice(0, P.bonus || 2);
  for (const r of sallesBonus) { r.bonus = true; poser(r, '$', 'calme') || poser(r, '$'); }

  // --- portes verrouillées et clés ---------------------------------------------------
  let nbVerrous = 0;
  if (P.cles) {
    const cand = coffre.adj.filter((a) => a.e.type === 'porte' || a.e.type === 'entrouverte');
    if (cand.length) { const e = pick(cand).e; e.verrou = true; g[e.pos[1]][e.pos[0]] = 'L'; nbVerrous++; }
    const autresPortes = aretes.filter((e) => e.pris && !e.verrou && e.type === 'porte' && e.a !== depart.id && e.b !== depart.id);
    if (autresPortes.length && R() < 0.6) { const e = pick(autresPortes); e.verrou = true; g[e.pos[1]][e.pos[0]] = 'L'; nbVerrous++; }
  }
  const acces = distDe(depart, true).d;

  // --- lumières ----------------------------------------------------------------------
  const eclairer = (r, force) => {
    const t = R();
    if (P.lampes && t < 0.45) {
      const c = poser(r, '!', 'coin');
      if (c) { lamps[c.join(',')] = { r2: Math.min(couvre(r, c[0], c[1]), pick([5, 8, 10, 13])) }; r.eclaire = true; return; }
    }
    if (P.lampes && t < 0.75) {
      const xsOk = [];
      for (let x = r.x0; x <= r.x1; x++) if (g[r.y0 - 1][x] === '#' && g[r.y0][x] === '.') xsOk.push(x);
      if (xsOk.length) {
        xsOk.sort((a, b) => Math.abs(a - (r.x0 + r.x1) / 2) - Math.abs(b - (r.x0 + r.x1) / 2));
        const x = xsOk[0];
        g[r.y0 - 1][x] = 't';
        lamps[`${x},${r.y0 - 1}`] = { r2: Math.min(couvre(r, x, r.y0), pick([5, 8, 10])) };
        r.eclaire = true; return;
      }
    }
    const [cx, cy] = centre(r);
    let best = null;
    for (const [x, y] of libres(r)) { const d = (x - cx) ** 2 + (y - cy) ** 2; if (!best || d < best.d) best = { x, y, d }; }
    if (best) { g[best.y][best.x] = 'l'; lamps[`${best.x},${best.y}`] = { r2: Math.min(couvre(r, best.x, best.y), pick([2, 4, 5, 8])) }; r.eclaire = true; }
  };
  eclairer(coffre, true);
  for (const r of autres) if (r !== coffre && R() < (P.eclaire ?? 0.5)) eclairer(r);

  // --- gardes --------------------------------------------------------------------------
  const guards = {};
  let ng = 0;
  const ajouterGarde = (x, y, d, route, key) => { ng++; g[y][x] = String(ng); guards[ng] = key ? { d: DIRS[d], route, key: true } : { d: DIRS[d], route }; };
  const sentinelle = (r) => {
    const l = libres(r, 'calme');
    const pos = (l.length ? l : libres(r)).filter(([x, y]) => !r.butin || Math.abs(x - r.butin[0]) + Math.abs(y - r.butin[1]) >= 1);
    if (!pos.length) return;
    const [x, y] = pick(pos);
    const ouv = r.adj.map((a) => a.e.pos);
    const versDepart = D0.par[r.id] ? D0.par[r.id].e.pos : ouv[0] || [x, y + 1];
    const d1 = versDir(versDepart[0] - x, versDepart[1] - y);
    const autre = ouv.find((o) => versDir(o[0] - x, o[1] - y) !== d1);
    const d2 = autre ? versDir(autre[0] - x, autre[1] - y) : (d1 + 1 + ri(0, 1) * 2) & 3;
    ajouterGarde(x, y, d1, `${x},${y} f${DIRS[d1]} w${ri(3, 5)} f${DIRS[d2]} w${ri(2, 4)}`);
  };
  const rondier = (key) => {
    const cand = autres.filter((r) => libres(r).length > 0);
    if (!cand.length) return;
    let cur = pick(cand.filter((r) => r !== coffre).length ? cand.filter((r) => r !== coffre) : cand), prev = null;
    const chemin = [cur];
    const n = ri(2, 3);
    for (let k = 0; k < n; k++) {
      const suiv = cur.adj.filter((a) => !a.e.verrou && rooms[a.r] !== depart && rooms[a.r] !== prev && !chemin.includes(rooms[a.r]));
      if (!suiv.length) break;
      prev = cur; cur = rooms[pick(suiv).r]; chemin.push(cur);
    }
    const pts = [];
    for (const r of chemin) { const l = libres(r); if (!l.length) continue; const [cx, cy] = centre(r); l.sort((a, b) => (Math.abs(a[0] - cx) + Math.abs(a[1] - cy)) - (Math.abs(b[0] - cx) + Math.abs(b[1] - cy))); pts.push(l[Math.min(l.length - 1, ri(0, 2))]); }
    if (pts.length === 1) { const l = libres(chemin[0]).filter((t) => t !== pts[0]); if (l.length) pts.push(l.sort((a, b) => (Math.abs(b[0] - pts[0][0]) + Math.abs(b[1] - pts[0][1])) - (Math.abs(a[0] - pts[0][0]) + Math.abs(a[1] - pts[0][1])))[0]); }
    if (!pts.length) return;
    const d = pts[1] ? versDir(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]) : 2;
    ajouterGarde(pts[0][0], pts[0][1], d, pts.map((p) => p.join(',')).join(' '), key);
  };
  const nGardes = P.gardes || 2;
  sentinelle(coffre);
  if (nGardes >= 4 && sallesBonus.length) sentinelle(sallesBonus[0]);
  let porteCle = P.cles && nbVerrous > 0 && R() < 0.7;
  for (let k = ng; k < nGardes; k++) { rondier(porteCle); porteCle = false; }

  // --- objets --------------------------------------------------------------------------
  const ici = (filtre) => melange(rooms.filter(filtre));
  if (P.cles) for (let k = 0; k < nbVerrous; k++) { const rs = ici((r) => acces[r.id] >= 0 && r !== depart && r !== coffre); for (const r of rs.length ? rs : [depart]) if (poser(r, 'k')) break; }
  for (let k = 0; k < (P.cailloux || 0); k++) for (const r of ici((r) => r !== coffre)) if (poser(r, 'o')) break;
  for (let k = 0; k < (P.fioles || 0); k++) for (const r of ici((r) => r !== coffre && r !== depart)) if (poser(r, 'p')) break;
  for (let k = 0; k < (P.caisses || 0); k++) for (const r of ici((r) => r.w >= 3 && r.h >= 3)) if (poser(r, 'C', 'coeur')) break;
  for (let k = 0; k < (P.meubles || 0); k++) for (const r of ici((r) => r !== depart && r.w >= 3 && r.h >= 3)) if (poser(r, 'B', 'coeur')) break;

  // --- décor ---------------------------------------------------------------------------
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
  return { graine: seed, map: g.map((row) => row.join('')), guards, lamps, deco };
}
