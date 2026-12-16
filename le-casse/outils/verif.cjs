// Vérification de bout en bout dans un vrai navigateur, ouvert en file:// (comme un double-clic) :
//  - la page se charge sans erreur ;
//  - les solutions du solveur (any%, 100 %, routes prévues) sont rejouées AU CLAVIER dans le jeu ;
//  - les niveaux se débloquent un à un, les records sont enregistrés dans localStorage.
// Usage : node outils/verif.cjs [dossier de captures]
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const racine = path.dirname(__dirname);
const res = JSON.parse(fs.readFileSync(path.join(racine, 'solveur', 'resultats.json'), 'utf8'));
const captures = process.argv[2];
const FLECHE = { N: 'ArrowUp', E: 'ArrowRight', S: 'ArrowDown', W: 'ArrowLeft' };

(async () => {
  const nav = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await nav.newPage({ viewport: captures ? { width: 1280, height: 720 } : { width: 800, height: 450 } });
  const erreurs = [];
  page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
  page.on('pageerror', (e) => erreurs.push('exception : ' + e.message));
  page.on('requestfailed', (r) => erreurs.push('requête échouée : ' + r.url()));
  const url = 'file://' + path.join(racine, 'index.html');
  await page.goto(url);
  await page.waitForFunction(() => window.LeCasse, null, { timeout: 20000 });
  const etat = () => page.evaluate(() => window.LeCasse.etat());
  let ko = 0;
  const verifie = (cond, msg) => { console.log((cond ? '  ✓ ' : '  ✗ ') + msg); if (!cond) ko++; };

  async function jouer(code) {
    for (const c of code) {
      if (c === '.') await page.keyboard.press('Space');
      else if ('NESW'.includes(c)) await page.keyboard.press(FLECHE[c]);
      else if ('nesw'.includes(c)) await page.keyboard.press('Shift+' + FLECHE[c.toUpperCase()]);
      else { await page.keyboard.press('KeyF'); await page.keyboard.press(FLECHE['NESW'['^>v<'.indexOf(c)]]); }
    }
    return etat();
  }
  async function categorie(cat) { if ((await etat()).cat !== cat) await page.keyboard.press('Tab'); }

  let e = await etat();
  console.log('Ouverture en file://');
  verifie(e.mode === 'menu' && e.debloque === 1, 'menu affiché, seul le premier casse est débloqué');
  verifie(erreurs.length === 0, 'aucune erreur à l\'ouverture' + (erreurs.length ? ' : ' + erreurs.join(' | ') : ''));
  await page.waitForTimeout(600);
  if (captures) await page.screenshot({ path: path.join(captures, 'menu.png') });
  await page.keyboard.press('Enter');

  for (const r of res) {
    console.log(`Casse ${r.id} — ${r.nom}`);
    e = await etat();
    verifie(e.mode === 'jeu' && e.niveau === r.id, 'niveau ouvert');
    await page.waitForTimeout(500);
    if (captures) await page.screenshot({ path: path.join(captures, `niveau${r.id}.png`) });
    // routes prévues (any%)
    await categorie('any');
    for (const rt of r.routes) {
      await page.keyboard.press('KeyR');
      e = await jouer(rt.actions);
      verifie(e.statut === 2 && e.tours === rt.tours, `route « ${rt.nom} » : ${e.tours} tours`);
    }
    // 100 %
    await categorie('cent');
    e = await jouer(r.cent.actions);
    verifie(e.statut === 2 && e.tours === r.cent.tours, `100 % : ${e.tours} tours`);
    // any% (meilleur score du solveur), puis Entrée pour passer au suivant
    await categorie('any');
    e = await jouer(r.any.actions);
    verifie(e.statut === 2 && e.tours === r.any.tours, `any% : ${e.tours} tours`);
    verifie(e.debloque === Math.max(r.id + 1, e.debloque), `casse ${r.id + 1 <= res.length ? r.id + 1 : '—'} débloqué`);
    if (captures && r.id === 1) { await page.waitForTimeout(900); await page.screenshot({ path: path.join(captures, 'victoire.png') }); }
    if (r.id < res.length) await page.keyboard.press('Enter');
  }

  console.log('Sauvegarde');
  const sauve = await page.evaluate(() => JSON.parse(window.localStorage.getItem('le-casse.v1')));
  for (const r of res) {
    const n = sauve.niveaux[r.id];
    verifie(n && n.any.best === r.any.tours && n.cent.best === r.cent.tours, `casse ${r.id} : records any% ${n && n.any.best} / 100 % ${n && n.cent.best} enregistrés`);
  }
  // un échec : on se fait repérer exprès, puis R
  await page.evaluate(() => window.LeCasse.ouvrir(1));
  // plus courte suite d'actions qui mène à se faire repérer (cherchée avec le moteur de règles)
  const E = await import('../src/engine.js');
  const { LEVELS } = await import('../src/levels.js');
  const L1 = E.compileLevel(LEVELS[0]);
  let perdant = null;
  {
    const vus = new Set(); let file = [[E.initState(L1), '']];
    while (file.length && perdant === null) {
      const suite = [];
      for (const [S, code] of file) {
        for (let a = 0; a < 5 && perdant === null; a++) {
          const N = E.step(L1, S, a, false, null);
          if (!N) continue;
          if (N.status === 1) { perdant = code + E.ACTION_CODES[a]; break; }
          const k = E.stateKey(N);
          if (N.status === 0 && !vus.has(k)) { vus.add(k); suite.push([N, code + E.ACTION_CODES[a]]); }
        }
        if (perdant !== null) break;
      }
      file = suite;
    }
  }
  const pris = perdant ? await jouer(perdant) : null;
  verifie(!!pris && pris.statut === 1 && pris.mode === 'pris', `se faire repérer termine l'essai (${perdant})`);
  if (captures) { await page.waitForTimeout(700); await page.screenshot({ path: path.join(captures, 'repere.png') }); }
  await page.keyboard.press('KeyR');
  e = await etat();
  verifie(e.statut === 0 && e.tours === 0, 'R recommence le niveau');
  // rechargement : la progression est conservée
  await page.reload();
  await page.waitForFunction(() => window.LeCasse, null, { timeout: 20000 });
  e = await etat();
  verifie(e.debloque >= res.length, 'progression conservée après rechargement');
  await page.waitForTimeout(500);
  if (captures) await page.screenshot({ path: path.join(captures, 'menu_fin.png') });
  verifie(erreurs.length === 0, 'aucune erreur console pendant toute la session' + (erreurs.length ? ' : ' + erreurs.slice(0, 5).join(' | ') : ''));
  await nav.close();
  console.log(ko ? `\n✗ ${ko} vérification(s) en échec` : '\nTout est vérifié.');
  process.exit(ko ? 1 : 0);
})();
