// Vérification de bout en bout dans un vrai navigateur, ouvert en file:// (comme un double-clic) :
//  - la page se charge sans erreur ;
//  - les solutions du solveur (any%, 100 %, routes) sont rejouées AU CLAVIER dans le jeu ;
//  - les niveaux se débloquent un à un, les records sont enregistrés dans localStorage ;
//  - les contrats générés dans le navigateur sont identiques à ceux du solveur, et ses solutions y passent.
// Usage : node outils/verif.cjs [dossier de captures]
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const racine = path.dirname(__dirname);
const tout = JSON.parse(fs.readFileSync(path.join(racine, 'solveur', 'resultats.json'), 'utf8'));
const res = tout.casses;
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
    let faites = 0;
    for (const rt of r.routes) {
      if (rt.tours < 0) continue;
      faites++;
      await page.keyboard.press('KeyR');
      e = await jouer(rt.actions);
      verifie(e.statut === 2 && e.tours === rt.tours, `route « ${rt.nom} » : ${e.tours} tours`);
    }
    verifie(faites >= 3 && r.routesDistinctes >= 3, `${faites} routes rejouées, dont ${r.routesDistinctes} suites d'actions distinctes`);
    // 100 %
    await categorie('cent');
    e = await jouer(r.cent.actions);
    verifie(e.statut === 2 && e.tours === r.cent.tours, `100 % : ${e.tours} tours`);
    // any% (meilleur score du solveur), puis Entrée pour passer au suivant
    await categorie('any');
    e = await jouer(r.any.actions);
    verifie(e.statut === 2 && e.tours === r.any.tours, `any% : ${e.tours} tours`);
    if (r.any.alertes > 0) verifie(e.alertes === r.any.alertes, `être repéré n'arrête pas la partie (${e.alertes} alerte(s) pendant ce any%)`);
    verifie(e.debloque === Math.max(r.id + 1, e.debloque), `casse ${r.id + 1 <= res.length ? r.id + 1 : '—'} débloqué`);
    if (captures && r.id === 1) { await page.waitForTimeout(900); await page.screenshot({ path: path.join(captures, 'victoire.png') }); }
    if (r.id < res.length) await page.keyboard.press('Enter');
  }

  console.log('Sauvegarde');
  let sauve = await page.evaluate(() => JSON.parse(window.localStorage.getItem('le-casse.v2')));
  for (const r of res) {
    const n = sauve.niveaux[r.id];
    verifie(n && n.any.best === r.any.tours && n.cent.best === r.cent.tours, `casse ${r.id} : records any% ${n && n.any.best} / 100 % ${n && n.cent.best} enregistrés`);
  }
  // contrats : d'abord au clavier depuis le menu, puis un par un
  console.log('Contrats');
  await page.keyboard.press('Escape');
  for (let k = 0; k < 8; k++) await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.LeCasse.etat().mode === 'jeu', null, { timeout: 60000 });
  e = await etat();
  verifie(e.niveau === 'c1', 'le menu ouvre le contrat n° 1');
  await page.keyboard.press('Escape');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.LeCasse.etat().mode === 'jeu', null, { timeout: 60000 });
  e = await etat();
  verifie(e.niveau === 'c2', '→ dans le menu passe au contrat n° 2');
  for (const c of tout.contrats) {
    await page.evaluate((n) => window.LeCasse.contrat(n), c.n);
    await page.waitForFunction((id) => { const x = window.LeCasse.etat(); return x.mode === 'jeu' && x.niveau === id; }, 'c' + c.n, { timeout: 60000 });
    e = await etat();
    verifie(JSON.stringify(e.plan) === JSON.stringify(c.map), `contrat n° ${c.n} : même plan dans le navigateur que dans le solveur`);
    if (captures && c.n <= 2) { await page.waitForTimeout(600); await page.screenshot({ path: path.join(captures, `contrat${c.n}.png`) }); }
    await categorie('cent');
    e = await jouer(c.cent.actions);
    verifie(e.statut === 2 && e.tours === c.cent.tours, `contrat n° ${c.n} — 100 % : ${e.tours} tours`);
    await categorie('any');
    e = await jouer(c.any.actions);
    verifie(e.statut === 2 && e.tours === c.any.tours, `contrat n° ${c.n} — any% : ${e.tours} tours`);
  }
  sauve = await page.evaluate(() => JSON.parse(window.localStorage.getItem('le-casse.v2')));
  verifie(tout.contrats.every((c) => sauve.niveaux['c' + c.n] && sauve.niveaux['c' + c.n].any.best === c.any.tours), 'records des contrats enregistrés à part');
  verifie(res.every((r) => sauve.niveaux[r.id].any.best === r.any.tours), 'les contrats ne touchent pas aux records des six casses');
  // un échec : on se fait attraper exprès, puis R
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
  verifie(!!pris && pris.statut === 1 && pris.mode === 'pris', `se faire attraper termine l'essai (${perdant})`);
  if (captures) { await page.waitForTimeout(700); await page.screenshot({ path: path.join(captures, 'attrape.png') }); }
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
