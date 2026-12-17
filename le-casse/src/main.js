// Le Casse — boucle de jeu, entrées clavier, scores.
import { LEVELS } from './levels.js';
import { compileLevel, initState, step, A_WAIT, A_ACT, A_THROW, ACTION_CODES } from './engine.js';
import { Vue } from './render.js';
import { Sons } from './audio.js';
import { Store } from './store.js';
import { UI } from './ui.js';
import { genererContrat, gabaritDe } from './contrat.js';
import { solve } from '../solveur/recherche.mjs';
import atlasUrl from '../assets/atlas.png';

const DUR = 150; // durée d'animation d'un tour (ms)
const DIRS = { ArrowUp: 0, KeyW: 0, ArrowRight: 1, KeyD: 1, ArrowDown: 2, KeyS: 2, ArrowLeft: 3, KeyA: 3 };

function demarrer(img) {
  const store = new Store();
  const ui = new UI(atlasUrl, LEVELS, store);
  let vue;
  try { vue = new Vue(document.getElementById('scene'), img); } catch (e) { ui.erreur('WebGL est indisponible dans ce navigateur.'); return; }
  const sons = new Sons();
  sons.muet = !!store.d.muet;
  const compiles = LEVELS.map((d) => compileLevel(d));
  const NB = LEVELS.length; // la ligne n° NB du menu est celle des contrats
  const m = { mode: 'menu', idx: Math.min(store.d.dernier || 0, NB), sel: 0, cat: store.d.cat === 'cent' ? 'cent' : 'any', contrat: Math.max(1, store.d.contrat || 1), def: null, L: null, S: null, code: '', vise: false, dernierCoup: 0 };
  m.sel = m.idx;
  const contrats = new Map();
  const contratOuvert = (n) => gabaritDe(n) <= store.d.debloque;

  function ouvrir(i) {
    if (i >= NB) { ouvrirContrat(m.contrat); return; }
    m.idx = i; m.def = LEVELS[i]; m.L = compiles[i];
    store.d.dernier = i; store.save();
    vue.charger(m.L);
    m.mode = 'jeu';
    neuf();
  }
  function ouvrirContrat(n) {
    if (!contratOuvert(n)) return;
    const pret = () => {
      const L = contrats.get(n);
      if (!L) { ui.erreur('Ce contrat est introuvable.'); m.mode = 'menu'; return; }
      m.idx = NB; m.contrat = n; m.def = L.def; m.L = L;
      store.d.dernier = NB; store.d.contrat = n; store.save();
      vue.charger(L);
      m.mode = 'jeu';
      neuf();
    };
    if (contrats.has(n)) { pret(); return; }
    m.mode = 'attente';
    ui.attente(n);
    setTimeout(() => { const def = genererContrat(n, solve); contrats.set(n, def ? compileLevel(def) : null); pret(); }, 40);
  }
  const rafraichirMenu = () => ui.menu(m.sel, m.cat, (i) => { sons.reveil(); m.sel = i; ouvrir(i); }, m.contrat, contratOuvert(m.contrat));
  function neuf() {
    m.S = initState(m.L); m.code = ''; m.vise = false; m.mode = 'jeu';
    vue.poser(m.S);
    ui.cacher(); ui.hud(m);
  }
  function recommencer() {
    if (m.S && m.S.status === 0 && m.S.t > 0) store.essai(m.def.id, m.cat, 'abandon', m.S.t, m.code);
    neuf();
  }
  function menu() {
    if (m.S && m.S.status === 0 && m.S.t > 0) { store.essai(m.def.id, m.cat, 'abandon', m.S.t, m.code); m.S = initState(m.L); vue.poser(m.S); ui.hud(m); }
    m.mode = 'menu'; m.sel = m.idx; m.vise = false;
    ui.cacher();
    rafraichirMenu();
  }
  function categorie() {
    m.cat = m.cat === 'any' ? 'cent' : 'any';
    store.d.cat = m.cat; store.save();
    if (m.mode === 'menu') rafraichirMenu(); else if (m.mode !== 'attente') recommencer();
  }

  function bruitages(ev) {
    for (const e of ev) {
      switch (e.type) {
        case 'move': sons.marche(); break;
        case 'door': sons.jouer(e.open ? (e.by === 'p' ? 'porte_o' : 'porte_g') : 'porte_f', e.by === 'p' ? 0.8 : 0.5); break;
        case 'unlock': sons.jouer('verrou', 0.9); break;
        case 'lamp': sons.jouer('lampe', e.by === 'p' ? 0.9 : 0.5); break;
        case 'loot': sons.jouer(e.main ? 'butin' : 'butin2', 0.9); break;
        case 'item': sons.jouer('objet', 0.9); break;
        case 'throw': sons.jouer('lancer', 0.8); sons.jouer('caillou', 1, DUR * 1.3); break;
        case 'ko': sons.jouer('coup', 0.9); sons.jouer('chute', 0.9, 120); break;
        case 'push': sons.jouer('caisse', 0.8); break;
        case 'body': sons.jouer('caisse', 0.35, 0, 0.7); break;
        case 'steal': sons.jouer('objet', 0.9, 60); break;
        case 'spot': sons.alarme(); break;
        case 'noise': if (e.heard.length) sons.doute(); break;
        case 'notice': sons.eveil(); break;
        case 'wake': sons.eveil(); break;
        case 'nope': sons.jouer('refus', 0.6); break;
        default: break;
      }
    }
  }

  function agir(a) {
    if (m.mode !== 'jeu' || m.S.status !== 0) return;
    const ev = [];
    const N = step(m.L, m.S, a, m.cat === 'cent', ev);
    m.vise = false; vue.viser(false);
    if (!N) { if (!ev.length) ev.push({ type: 'nope', dir: a < 4 ? a : a >= A_THROW ? a - A_THROW : a >= A_ACT ? a - A_ACT : 2 }); if (a === A_WAIT) return; bruitages(ev); vue.jouer(m.S, ev, DUR); ui.hud(m); return; }
    m.S = N; m.code += ACTION_CODES[a];
    bruitages(ev);
    vue.jouer(N, ev, DUR);
    if (N.status === 2) {
      const ancien = store.best(m.def.id, m.cat);
      const record = store.essai(m.def.id, m.cat, 'ok', N.t, m.code, N.al);
      // un sans-faute complet en any% vaut aussi pour le 100 %
      if (m.cat === 'any' && N.loot === m.L.allMask) store.essai(m.def.id, 'cent', 'ok', N.t, m.code, N.al);
      m.mode = 'gagne';
      sons.victoire();
      ui.hud(m);
      ui.victoire(m, record, ancien, m.idx === NB - 1 || (m.idx === NB && !contratOuvert(m.contrat + 1)));
    } else if (N.status === 1) {
      store.essai(m.def.id, m.cat, 'pris', N.t, m.code, N.al);
      m.mode = 'pris';
      sons.repere();
      ui.hud(m);
      ui.bandeau('Attrapé !', '<kbd>R</kbd> recommencer');
    } else ui.hud(m);
  }

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const c = e.code;
    sons.reveil();
    if (c === 'Tab') { e.preventDefault(); if (!e.repeat) categorie(); return; }
    if (c === 'KeyM' && !e.repeat) { sons.muet = !sons.muet; store.d.muet = sons.muet; store.save(); return; }
    if (m.mode === 'attente') { e.preventDefault(); return; }
    if (m.mode === 'menu') {
      if (c === 'ArrowDown' || c === 'KeyS' || c === 'ArrowUp' || c === 'KeyW') {
        e.preventDefault();
        // on saute les casses encore verrouillés ; la dernière ligne est celle des contrats
        const lignes = [];
        for (let i = 0; i < NB; i++) if (LEVELS[i].id <= store.d.debloque) lignes.push(i);
        lignes.push(NB);
        const k = Math.max(0, lignes.indexOf(m.sel));
        m.sel = lignes[Math.max(0, Math.min(lignes.length - 1, k + (c === 'ArrowDown' || c === 'KeyS' ? 1 : -1)))];
        sons.menu();
        rafraichirMenu();
      } else if ((c === 'ArrowLeft' || c === 'KeyA' || c === 'ArrowRight' || c === 'KeyD') && m.sel === NB) {
        e.preventDefault();
        m.contrat = Math.max(1, Math.min(9999, m.contrat + (c === 'ArrowRight' || c === 'KeyD' ? 1 : -1) * (e.shiftKey ? 6 : 1)));
        store.d.contrat = m.contrat; store.save();
        sons.menu();
        rafraichirMenu();
      } else if ((c === 'Enter' || c === 'NumpadEnter' || c === 'Space') && !e.repeat) { e.preventDefault(); ouvrir(m.sel); }
      else if (/^Digit[1-9]$/.test(c)) { const i = parseInt(c.slice(5), 10) - 1; if (i < NB && LEVELS[i].id <= store.d.debloque) ouvrir(i); }
      else if (c === 'Escape' && m.L) { neuf(); }
      return;
    }
    if (c === 'Escape') { e.preventDefault(); if (m.vise) { m.vise = false; vue.viser(false); ui.hud(m); } else menu(); return; }
    if (c === 'KeyR') { if (!e.repeat) recommencer(); return; }
    if ((c === 'Enter' || c === 'NumpadEnter') && m.mode === 'gagne') {
      if (e.repeat) return;
      if (m.idx < NB - 1) ouvrir(m.idx + 1); else if (m.idx === NB && contratOuvert(m.contrat + 1)) ouvrirContrat(m.contrat + 1);
      return;
    }
    if (m.mode !== 'jeu') return;
    const now = performance.now();
    if (e.repeat && now - m.dernierCoup < 95) { e.preventDefault(); return; }
    if (c in DIRS) {
      e.preventDefault();
      m.dernierCoup = now;
      const d = DIRS[c];
      agir(m.vise ? A_THROW + d : e.shiftKey ? A_ACT + d : d);
    } else if (c === 'Space' || c === 'Period' || c === 'Numpad5') {
      e.preventDefault(); m.dernierCoup = now; agir(A_WAIT);
    } else if (c === 'KeyF' && !e.repeat) {
      if (m.vise) { m.vise = false; } else if (m.S.st > 0) m.vise = true; else sons.jouer('refus', 0.6);
      vue.viser(m.vise); ui.hud(m);
    }
  });
  window.addEventListener('resize', () => vue.resize());
  window.addEventListener('pointerdown', () => sons.reveil());

  // Accès pour les tests automatiques (rejoue des suites d'actions au clavier, lit l'état).
  window.LeCasse = {
    etat: () => ({ mode: m.mode, niveau: m.def ? m.def.id : 0, cat: m.cat, tours: m.S ? m.S.t : 0, statut: m.S ? m.S.status : 0, alertes: m.S ? m.S.al : 0, code: m.code, debloque: store.d.debloque, plan: m.def ? m.def.map : null }),
    ouvrir: (id) => ouvrir(id - 1),
    contrat: (n) => ouvrirContrat(n),
    store,
  };

  rafraichirMenu();
  // un décor derrière le menu
  { const i = Math.min(m.idx, NB - 1, Math.max(0, store.d.debloque - 1)); m.idx = i; m.def = LEVELS[i]; m.L = compiles[i]; } vue.charger(m.L); m.S = initState(m.L); vue.poser(m.S); ui.hud(m);
  const boucle = (t) => { vue.frame(t); requestAnimationFrame(boucle); };
  requestAnimationFrame(boucle);
}

const img = new Image();
img.onload = () => demarrer(img);
img.src = atlasUrl;
