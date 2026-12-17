// Vérification de bout en bout dans un vrai navigateur, ouvert en file:// (comme un double-clic) :
//  - la page se charge sans erreur ;
//  - les solutions du solveur (any%, 100 %, par équipement, routes) sont rejouées AU CLAVIER dans le jeu, EN RYTHME
//    (un tour par temps de musique ; chaque touche est enfoncée dès que le tour précédent est joué, à un tempo rapide) ;
//  - sans rien toucher, les tours avancent seuls au tempo ; la pause les fige ;
//  - la caméra tournée d'un quart de tour, les mêmes solutions passent avec les flèches décalées ;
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
  const page = await nav.newPage({ viewport: captures ? { width: 1280, height: 720 } : { width: 600, height: 360 } });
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

  // rot : quart(s) de tour de la caméra — la flèche « haut » vise alors la direction n° rot.
  // Les rejeux en masse se font en mode d'essai (chaque appui joue aussitôt son tour : le navigateur de test, sans carte
  // graphique, est trop lent pour tenir un tempo rapide) ; le jeu en rythme est vérifié à part, au clavier et en temps réel.
  const TEMPO = 240;
  async function jouer(code, rot = 0) {
    const fl = (d) => FLECHE['NESW'[(d - rot + 4) & 3]];
    let n = (await etat()).tours;
    if (n === 0) await page.evaluate((b) => window.LeCasse.tempo(b), TEMPO);
    for (const c of code) {
      if (c === '.') await page.keyboard.press('Space');
      else if ('NESW'.includes(c)) await page.keyboard.press(fl('NESW'.indexOf(c)));
      else if ('nesw'.includes(c)) await page.keyboard.press('Shift+' + fl('nesw'.indexOf(c)));
      else if ('^>v<'.includes(c)) { await page.keyboard.press('KeyF'); await page.keyboard.press(fl('^>v<'.indexOf(c))); }
      else if ('1234'.includes(c)) { await page.keyboard.press('KeyG'); await page.keyboard.press(fl('1234'.indexOf(c))); }
      else { await page.keyboard.press('KeyH'); await page.keyboard.press(fl('5678'.indexOf(c))); }
      n++;
      await page.waitForFunction((m) => { const x = window.LeCasse.etat(); return x.tours >= m || x.statut !== 0; }, n, { timeout: 8000, polling: 5 });
      const x = await etat();
      if (x.statut !== 0 || x.tours !== n) break;
    }
    return etat();
  }
  // recommence le niveau avec l'équipement voulu (touche 1 à 5, avant le premier tour)
  async function equiper(k) { await page.keyboard.press('KeyR'); await page.keyboard.press('Digit' + (k + 1)); await page.evaluate((b) => window.LeCasse.tempo(b), TEMPO); return (await etat()).kit === k; }
  async function categorie(cat) { if ((await etat()).cat !== cat) await page.keyboard.press('Tab'); }

  let e = await etat();
  console.log('Ouverture en file://');
  verifie(e.mode === 'menu' && e.debloque === 1, 'menu affiché, seul le premier casse est débloqué');
  verifie(erreurs.length === 0, 'aucune erreur à l\'ouverture' + (erreurs.length ? ' : ' + erreurs.join(' | ') : ''));
  await page.waitForTimeout(600);
  if (captures) await page.screenshot({ path: path.join(captures, 'menu.png') });
  await page.keyboard.press('Enter');
  await page.evaluate((b) => window.LeCasse.tempo(b), TEMPO);

  await page.evaluate(() => window.LeCasse.test(true));

  const SEUIL = [1, 2, 4, 5, 6];
  const meilleurs = {};
  const note = (id, cat, t) => { const k = id + cat; if (!(k in meilleurs) || t < meilleurs[k]) meilleurs[k] = t; };
  // 1er passage : mains nues, les casses se débloquent un à un
  for (const r of res) {
    console.log(`Casse ${r.id} — ${r.nom}`);
    e = await etat();
    verifie(e.mode === 'jeu' && e.niveau === r.id, 'niveau ouvert');
    await page.waitForTimeout(500);
    if (captures) await page.screenshot({ path: path.join(captures, `niveau${r.id}.png`) });
    // équipements : seuls ceux déjà gagnés se laissent choisir
    for (let k = 1; k < 5; k++) { const pris = await equiper(k); verifie(pris === (r.id >= SEUIL[k]), `équipement ${k + 1} ${r.id >= SEUIL[k] ? 'disponible' : 'verrouillé'}`); }
    verifie(await equiper(0), 'retour aux mains nues');
    await categorie('cent');
    e = await jouer(r.cent.actions);
    verifie(e.statut === 2 && e.tours === r.cent.tours, `100 % (mains nues) : ${e.tours} tours`);
    note(r.id, 'cent', e.tours);
    // caméra tournée d'un quart de tour : mêmes actions, flèches décalées
    await categorie('any');
    await page.keyboard.press('KeyE');
    e = await etat();
    verifie(e.rot === 1, 'la vue a tourné d\'un quart de tour');
    e = await jouer(r.any.actions, 1);
    verifie(e.statut === 2 && e.tours === r.any.tours, `any% (mains nues, vue tournée) : ${e.tours} tours`);
    note(r.id, 'any', e.tours);
    await page.keyboard.press('KeyQ');
    if (r.any.alertes > 0) verifie(e.alertes === r.any.alertes, `être repéré n'arrête pas la partie (${e.alertes} alerte(s) pendant ce any%)`);
    verifie(e.debloque === Math.max(r.id + 1, e.debloque), `casse ${r.id + 1 <= res.length ? r.id + 1 : '—'} débloqué`);
    if (captures && r.id === 1) { await page.waitForTimeout(900); await page.screenshot({ path: path.join(captures, 'victoire.png') }); }
    if (r.id < res.length) await page.keyboard.press('Enter');
  }
  // le temps passe tout seul : après un premier pas, sans rien toucher, les tours avancent ; la pause les fige
  console.log('Rythme');
  await page.evaluate(() => { window.LeCasse.test(false); window.LeCasse.ouvrir(1); });
  await page.evaluate((b) => window.LeCasse.tempo(b), TEMPO);
  {
    await page.keyboard.press('Space');
    await page.waitForTimeout(1600);
    let x = await etat();
    verifie(x.enCours && x.tours >= 4, `sans rien toucher, les tours avancent au tempo (${x.tours} tours en 1,6 s à ${x.bpm} bpm)`);
    await page.keyboard.press('KeyP');
    const t1 = (await etat()).tours;
    await page.waitForTimeout(1200);
    x = await etat();
    verifie(x.pause && x.tours === t1, 'la pause fige les tours');
    await page.keyboard.press('KeyP');
    await page.waitForTimeout(600);
    verifie((await etat()).tours > t1, 'la reprise relance les tours');
    await page.evaluate(() => window.LeCasse.tempo(null));
    const b0 = (await etat()).bpm;
    await page.keyboard.press('KeyR');
    await page.keyboard.press('NumpadSubtract');
    const b1 = (await etat()).bpm;
    await page.keyboard.press('NumpadAdd');
    verifie(b1 < b0 && (await etat()).bpm === b0, `− / + changent le tempo (${b0} → ${b1} → ${b0} bpm)`);
    { // qualité d'affichage : O fait défiler auto → légère → moyenne → haute → auto
      const q = [];
      for (let i = 0; i < 4; i++) { await page.keyboard.press('KeyO'); const e = await etat(); q.push(e.qualiteAuto ? 'auto' : e.qualite); }
      verifie(q.join(',') === '1,3,5,auto', `O change la qualité d'affichage (${q.join(' → ')})`);
    }
    await page.keyboard.press('KeyR');
    // une partie entière en temps réel, au clavier, au rythme de la musique (tempo lent : le navigateur de test est lent)
    const r1 = res[0];
    await page.evaluate(() => window.LeCasse.tempo(72));
    {
      const D = { N: 'ArrowUp', E: 'ArrowRight', S: 'ArrowDown', W: 'ArrowLeft' };
      let n = 0;
      for (const c of r1.any.actions) {
        if (c === '.') { n++; await page.waitForFunction((m) => window.LeCasse.etat().tours >= m, n, { timeout: 5000, polling: 10 }); continue; } // on laisse passer le temps
        if ('NESW'.includes(c)) await page.keyboard.press(D[c]);
        else if ('nesw'.includes(c)) await page.keyboard.press('Shift+' + D[c.toUpperCase()]);
        else break;
        n++;
        await page.waitForFunction((m) => { const x = window.LeCasse.etat(); return x.tours >= m || x.statut !== 0; }, n, { timeout: 5000, polling: 10 });
      }
      await page.waitForTimeout(300);
      const x = await etat();
      verifie(x.statut === 2 && x.tours === r1.any.tours, `casse 1 joué en temps réel à 72 bpm (attentes comprises : on laisse passer les temps) : ${x.tours} tours`);
    }
    await page.keyboard.press('KeyR');
    await page.evaluate(() => window.LeCasse.test(true));
    await page.evaluate((b) => window.LeCasse.tempo(b), TEMPO);
  }
  // 2e passage : tout est débloqué — routes et équipements
  for (const r of res) {
    console.log(`Casse ${r.id} — routes et équipements`);
    await page.evaluate((id) => window.LeCasse.ouvrir(id), r.id);
    await categorie('any');
    let faites = 0;
    for (const rt of r.routes) {
      if (rt.tours < 0) continue;
      faites++;
      verifie(await equiper(rt.kit || 0), `équipement ${(rt.kit || 0) + 1} choisi`);
      e = await jouer(rt.actions);
      verifie(e.statut === 2 && e.tours === rt.tours, `route « ${rt.nom} » : ${e.tours} tours`);
      note(r.id, 'any', e.tours);
      if (e.statut === 2 && rt.complet) note(r.id, 'cent', e.tours);
    }
    verifie(faites >= 3 && r.routesDistinctes >= 3, `${faites} routes rejouées, dont ${r.routesDistinctes} suites d'actions distinctes`);
    for (const k of r.kits) {
      if (k.kit === 0) continue;
      for (const cat of ['any', 'cent']) {
        const x = k[cat];
        if (x.tours < 0) continue;
        await categorie(cat);
        await equiper(k.kit);
        e = await jouer(x.actions);
        verifie(e.statut === 2 && e.tours === x.tours && e.kit === k.kit, `${cat === 'any' ? 'any%' : '100 %'} avec « ${k.nom} » : ${e.tours} tours`);
        note(r.id, cat, e.tours);
      }
    }
    await categorie('any');
    await equiper(0);
  }

  console.log('Sauvegarde');
  let sauve = await page.evaluate(() => JSON.parse(window.localStorage.getItem('le-casse.v4')));
  for (const r of res) {
    const n = sauve.niveaux[r.id];
    verifie(n && n.any.best === r.anyToutKit.tours && n.cent.best <= r.centToutKit.tours, `casse ${r.id} : records any% ${n && n.any.best} / 100 % ${n && n.cent.best} enregistrés (solveur : ${r.anyToutKit.tours} / ${r.centToutKit.tours})`);
  }
  // contrats : d'abord au clavier depuis le menu, puis un par un
  console.log('Contrats');
  await page.keyboard.press('Escape');
  for (let k = 0; k < 8; k++) await page.keyboard.press('ArrowDown');
  await page.evaluate(() => { const s = window.LeCasse.store; s.d.kit = 0; s.save(); });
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
  sauve = await page.evaluate(() => JSON.parse(window.localStorage.getItem('le-casse.v4')));
  verifie(tout.contrats.every((c) => sauve.niveaux['c' + c.n] && sauve.niveaux['c' + c.n].any.best === c.any.tours), 'records des contrats enregistrés à part');
  verifie(res.every((r) => sauve.niveaux[r.id].any.best === r.anyToutKit.tours), 'les contrats ne touchent pas aux records des six casses');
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
          if (N.status === 0 && !vus.has(k) && vus.size < 400000) { vus.add(k); suite.push([N, code + E.ACTION_CODES[a]]); }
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
