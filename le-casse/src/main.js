// Le Casse — boucle de jeu en cadence (un tour = un temps de musique), entrées clavier, scores.
import { LEVELS } from './levels.js';
import {
  compileLevel, initState, step, temps, A_WAIT, A_ACT, A_THROW, A_SMOKE, A_HOOK, ACTION_CODES, KITS,
  GS, G_M, M_INV, M_FIX, M_WAKE, M_CHASE, M_SHUT,
} from './engine.js';
import { Vue, Q_MAX } from './render.js';
import { Sons } from './audio.js';
import { Store } from './store.js';
import { UI } from './ui.js';
import { genererContrat, gabaritDe } from './contrat.js';
import { solve } from '../solveur/recherche.mjs';
import atlasUrl from '../assets/atlas.png';

// directions à l'écran (haut, droite, bas, gauche) : touches physiques, donc ZQSD sur un clavier français
const DIRS = { ArrowUp: 0, KeyW: 0, ArrowRight: 1, KeyD: 1, ArrowDown: 2, KeyS: 2, ArrowLeft: 3, KeyA: 3 };
// un équipement s'ouvre quand le casse de ce numéro est débloqué
export const SEUIL_KIT = [1, 2, 4, 5, 6];
const BPM_MIN = 56, BPM_MAX = 160, BPM_PAS = 8;
const AMORCE = 0.06; // s entre le premier appui et le temps n° 0
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

function demarrer(img) {
  const store = new Store();
  const ui = new UI(atlasUrl, LEVELS, store);
  let vue;
  try { vue = new Vue(document.getElementById('scene'), img, document.getElementById('bulles')); } catch (e) { ui.erreur('WebGL est indisponible dans ce navigateur.'); return; }
  // qualité d'affichage : le jeu s'ajuste seul à la machine ; O force un palier (auto → légère → moyenne → haute)
  {
    const d = store.d, borne = (x, d0) => (Number.isFinite(+x) ? clamp(+x | 0, 0, Q_MAX) : d0);
    d.q = borne(d.q, 3); d.qmax = borne(d.qmax, Q_MAX);
    // à chaque lancement, le plafond trouvé la dernière fois a droit à un nouvel essai, un palier plus haut
    vue.qualite({ n: d.q, max: d.qauto === false ? Q_MAX : Math.min(Q_MAX, Math.max(d.q, d.qmax) + 1), auto: d.qauto !== false });
    vue.surQualite = (q, max) => { d.q = q; d.qmax = max; store.save(); };
  }
  const PALIERS = [['auto', -1], ['légère', 1], ['moyenne', 3], ['haute', Q_MAX]];
  function changerQualite() {
    const d = store.d;
    const i = d.qauto !== false ? 0 : Math.max(1, PALIERS.findIndex((p) => p[1] === d.q));
    const [nom, n] = PALIERS[(i + 1) % PALIERS.length];
    if (n < 0) { d.qauto = true; vue.qualite({ auto: true, max: Q_MAX }); } else { d.qauto = false; d.q = n; vue.qualite({ auto: false, n }); }
    store.save(); sons.menu();
    ui.note('Qualité : ' + nom);
  }
  const sons = new Sons();
  sons.muet = !!store.d.muet;
  const musique = sons.musique;
  const compiles = LEVELS.map((d) => compileLevel(d));
  const NB = LEVELS.length; // la ligne n° NB du menu est celle des contrats
  const kitOuvert = (k) => k >= 0 && k < KITS.length && store.d.debloque >= SEUIL_KIT[k];
  const m = { mode: 'menu', idx: Math.min(store.d.dernier || 0, NB), sel: 0, cat: store.d.cat === 'cent' ? 'cent' : 'any', contrat: Math.max(1, store.d.contrat || 1), kit: 0, kits: KITS.map((_, k) => kitOuvert(k)), def: null, L: null, S: null, code: '', vise: 0, maj: false, dernierCoup: 0 };
  m.sel = m.idx;
  m.kit = kitOuvert(store.d.kit || 0) ? store.d.kit || 0 : 0;
  const contrats = new Map();
  const contratOuvert = (n) => gabaritDe(n) <= store.d.debloque;

  // Horloge de la partie. Le temps n° b sonne à t0 + b·P ; sa fenêtre est [t0 + b·P − P/2, t0 + b·P + P/2).
  // Le prochain temps à jouer est toujours b = S.t.
  const h = {
    enCours: false, pause: false, pauseDebut: 0, retempo: false,
    t0: 0, bpm: 96, P: 60 / 96, abs: null, // abs : tempo absolu imposé par les tests
    attente: null, // { a, quand } : un seul appui en attente de son temps
    libre: false, // essais automatiques : chaque appui joue aussitôt, sans attente automatique
    serie: 0, bat: 0, // bat : prochain temps dont le battement visuel reste à donner
    essai: 0, // numéro d'essai : la musique garde son thème mais change d'un essai à l'autre
  };
  const bpmVoulu = () => (h.abs !== null ? h.abs : clamp((m.L ? m.L.tempo : 96) + (store.d.tempo || 0), BPM_MIN, BPM_MAX));
  const dureeTour = () => h.P * 750; // ms : animations d'un tour ≈ 0,75 temps
  const prochainBat = (now) => Math.max(0, Math.floor((now - h.t0) / h.P) + 1);

  function ouvrir(i, kit) {
    if (i >= NB) { ouvrirContrat(m.contrat); return; }
    m.idx = i; m.def = LEVELS[i]; m.L = compiles[i];
    store.d.dernier = i; store.save();
    if (kit !== undefined && kitOuvert(kit)) m.kit = kit;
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
    arretHorloge(); ui.piste(null);
    m.mode = 'attente';
    ui.attente(n);
    setTimeout(() => { const def = genererContrat(n, solve); contrats.set(n, def ? compileLevel(def) : null); pret(); }, 40);
  }
  const rafraichirMenu = () => ui.menu(m.sel, m.cat, (i) => { sons.reveil(); m.sel = i; ouvrir(i); }, m.contrat, contratOuvert(m.contrat));

  // --- horloge -----------------------------------------------------------------
  function arretHorloge() {
    h.enCours = false; h.pause = false; h.retempo = false; h.attente = null; h.serie = 0; h.bat = 0;
    musique.arreter(); sons.pauser(false);
  }
  function neuf() {
    m.kits = KITS.map((_, k) => kitOuvert(k));
    if (!m.kits[m.kit]) m.kit = 0;
    m.S = initState(m.L, m.kit); m.code = ''; m.vise = 0; m.mode = 'jeu';
    arretHorloge();
    h.bpm = bpmVoulu(); h.P = 60 / h.bpm; h.t0 = 0;
    vue.duree(dureeTour());
    const def = m.def;
    musique.charger({ graine: def.contrat ? `contrat-${def.graine ?? def.contrat}` : `casse-${def.id}`, variante: ++h.essai, motif: m.L.motif, bpm: h.bpm });
    musique.intensite(0);
    vue.poser(m.S);
    ui.cacher(); ui.hud(m);
    ui.piste({ motif: m.L.motif, bpm: h.bpm });
    ui.cadence({ t0: 0, P: h.P, b: 0, pause: false, enCours: false });
    ui.tempo(h.bpm, false);
    majApercu();
  }
  // Nouveau tempo : en cours de partie, le prochain temps tombe à maintenant + P'/2.
  function regler() {
    const bpm = bpmVoulu();
    if (bpm === h.bpm) return false;
    h.bpm = bpm; h.P = 60 / bpm;
    vue.duree(dureeTour());
    if (h.enCours && !h.pause) {
      const now = sons.horloge();
      h.t0 = now + h.P / 2 - m.S.t * h.P;
      h.bat = prochainBat(now);
      musique.caler(h.t0, bpm);
    } else if (h.enCours) h.retempo = true;
    ui.cadence({ t0: h.t0, P: h.P });
    ui.tempo(bpm, h.pause);
    return true;
  }
  function changerTempo(sens) {
    if (!m.L) return;
    h.abs = null;
    const dec = clamp(m.L.tempo + (store.d.tempo || 0) + sens * BPM_PAS, BPM_MIN, BPM_MAX) - m.L.tempo;
    store.d.tempo = dec; store.save();
    if (regler()) sons.menu(); else sons.jouer('refus', 0.5);
  }
  function basculerPause(force) {
    if (m.mode !== 'jeu') return;
    const p = force !== undefined ? !!force : !h.pause;
    if (p === h.pause) return;
    const now = sons.horloge();
    if (p) {
      h.pause = true; h.pauseDebut = now; h.attente = null;
      if (h.enCours) musique.pause();
      sons.pauser(true);
    } else {
      h.pause = false;
      sons.pauser(false);
      if (h.enCours) {
        h.t0 += now - h.pauseDebut;
        if (h.retempo) h.t0 = now + h.P / 2 - m.S.t * h.P;
        h.retempo = false;
        h.bat = prochainBat(now);
        musique.caler(h.t0, h.bpm);
        musique.reprendre();
      }
    }
    ui.cadence({ pause: h.pause, t0: h.t0, P: h.P });
    ui.tempo(h.bpm, h.pause);
  }
  // Fait avancer l'horloge jusqu'à `now` : battements, appui en attente, attente automatique.
  function avancer(now) {
    if (!h.enCours || h.pause || m.mode !== 'jeu' || h.libre) return;
    const P = h.P;
    let garde = 0;
    while (h.enCours && !h.pause && m.mode === 'jeu' && garde++ < 6) {
      const b = m.S.t;
      let fin = h.t0 + (b + 0.5) * P;
      if (now >= fin + P) {
        // décrochage (onglet gelé, longue image) : on ne rattrape pas plusieurs temps d'un coup, la grille glisse
        h.t0 += now - fin; fin = now;
        musique.caler(h.t0, h.bpm);
        ui.cadence({ t0: h.t0 });
        h.bat = prochainBat(now) - 1;
      }
      if (now < fin - P) break;
      // un appui donné d'avance part pile sur son temps
      if (h.attente) { if (now < fin - P / 2 - 0.012) break; const x = h.attente; h.attente = null; jouerTemps(x.a, x.quand, true); continue; }
      if (now < fin) break;
      jouerTemps(A_WAIT, now, false);
    }
    // battements visuels, alignés sur la musique (même quand le voleur ne fait rien)
    while (h.enCours && h.t0 + h.bat * P <= now) {
      if (now - (h.t0 + h.bat * P) < P) vue.battement(h.bat, temps(m.L, h.bat));
      h.bat++;
    }
  }
  // Joue l'action `a` sur le temps b = S.t. Renvoie vrai si le temps est consommé.
  function jouerTemps(a, quand, joueur) {
    const b = m.S.t;
    if (!agir(a)) return false;
    if (joueur) {
      const ecart = quand - sons.latence() - (h.t0 + b * h.P), r = Math.abs(ecart) / h.P; // on entend le temps un peu après qu'il sonne
      const mot = r < 0.12 ? 'parfait' : r < 0.3 ? 'juste' : ecart < 0 ? 'tôt' : 'tard';
      h.serie = r < 0.3 ? h.serie + 1 : 0;
      ui.jugement(mot, h.serie);
    } else h.serie = 0;
    if (h.enCours) ui.cadence({ b: m.S.t });
    intensite();
    majApercu();
    return true;
  }
  function intensite() {
    const S = m.S;
    let n = S.alarm ? 1 : 0;
    for (let o = 0; o < S.g.length; o += GS) {
      const md = S.g[o + G_M];
      if (md === M_CHASE) { n = 2; break; }
      if (md === M_INV || md === M_FIX || md === M_SHUT || md === M_WAKE) n = 1;
    }
    musique.intensite(n);
  }
  // Appui d'action du joueur : exécuté dans sa fenêtre, mémorisé avant, démarre la partie au premier appui.
  // quand : instant de l'appui sur l'horloge du jeu (une image lente ne décale pas l'appui)
  function presser(a, quand) {
    if (m.mode !== 'jeu' || !m.S || m.S.status !== 0 || h.pause) return;
    const now = sons.horloge();
    if (quand === undefined || quand > now) quand = now;
    if (!h.enCours) {
      if (m.S.t !== 0) return;
      sons.debloquer();
      // action impossible : refus, la partie ne démarre pas
      if (!step(m.L, m.S, a, m.cat === 'cent')) { agir(a); return; }
      h.t0 = now + AMORCE; h.enCours = true; h.bat = 0; h.attente = null; h.serie = 0;
      musique.caler(h.t0, h.bpm);
      musique.demarrer(h.t0);
      ui.cadence({ t0: h.t0, P: h.P, b: 0, pause: false, enCours: true });
      jouerTemps(a, now, true);
      return;
    }
    if (h.libre) { jouerTemps(a, h.t0 + m.S.t * h.P, true); return; } // mode d'essai automatique : pas d'horloge
    avancer(quand); // d'abord les fenêtres écoulées avant l'appui
    if (!h.enCours || h.pause || m.S.status !== 0) return;
    // un appui plus ancien attend encore son temps, dont la fenêtre est ouverte : il part d'abord, l'ordre est gardé
    if (h.attente && quand >= h.t0 + (m.S.t - 0.5) * h.P) {
      const x = h.attente; h.attente = null; jouerTemps(x.a, x.quand, true);
      if (!h.enCours || h.pause || m.S.status !== 0) return;
    }
    if (quand < h.t0 + (m.S.t - 0.5) * h.P) { h.attente = { a, quand }; avancer(now); return; }
    jouerTemps(a, quand, true);
  }

  // --- aperçu des visées et des sauts -------------------------------------------
  function majApercu() {
    if (m.mode !== 'jeu' || !m.S || m.S.status !== 0) { vue.apercu(null); return; }
    const base = m.vise === 1 ? A_THROW : m.vise === 2 ? A_SMOKE : m.vise === 3 ? A_HOOK : m.maj ? A_ACT : -1;
    if (base < 0) { vue.apercu(null); return; }
    const l = [];
    for (let d = 0; d < 4; d++) {
      const ev = [];
      if (!step(m.L, m.S, base + d, m.cat === 'cent', ev)) continue;
      for (const e of ev) {
        if (e.to === m.S.p) break; // rien ne part : pas de marqueur sous le voleur
        if (base === A_THROW || base === A_SMOKE) { if (e.type === 'throw') { l.push({ d, case: e.to, sorte: base === A_THROW ? 'caillou' : 'fumee' }); break; } }
        else if (base === A_HOOK) { if (e.type === 'grapple') { l.push({ d, case: e.to, sorte: e.grab ? 'arrache' : 'grappin' }); break; } }
        else if (e.type === 'move') { if (e.kind === 'leap') l.push({ d, case: e.to, sorte: 'saut' }); break; }
      }
    }
    vue.apercu(l.length ? l : null);
  }
  function viser(v) {
    m.vise = v;
    vue.viser(v); ui.hud(m); majApercu();
  }

  const abandon = () => { if (m.S && m.S.status === 0 && m.S.t > 0) store.essai(m.def.id, m.cat, 'abandon', m.S.t, m.code, m.S.al, m.kit); };
  function recommencer() { abandon(); neuf(); }
  function menu() {
    if (m.S && m.S.status === 0 && m.S.t > 0) { abandon(); m.S = initState(m.L, m.kit); vue.poser(m.S); ui.hud(m); }
    arretHorloge();
    m.mode = 'menu'; m.sel = m.idx; m.vise = 0; m.maj = false;
    vue.apercu(null);
    ui.cacher(); ui.piste(null);
    rafraichirMenu();
  }
  function categorie() {
    if (m.mode !== 'menu' && m.mode !== 'attente') abandon(); // noté dans la catégorie où l'essai a été joué
    m.cat = m.cat === 'any' ? 'cent' : 'any';
    store.d.cat = m.cat; store.save();
    if (m.mode === 'menu') rafraichirMenu(); else if (m.mode !== 'attente') neuf();
  }
  function equiper(k) {
    if (!kitOuvert(k)) { sons.jouer('refus', 0.6); return; }
    m.kit = k; store.d.kit = k; store.save();
    sons.jouer('objet', 0.7);
    neuf();
  }

  function bruitages(ev) {
    const D = dureeTour();
    for (const e of ev) {
      switch (e.type) {
        case 'move':
          if (e.kind === 'walk') sons.marche();
          else if (e.kind === 'climb') { sons.jouer('saut', 0.5); sons.jouer('pas1', 0.5, D); }
          else if (e.kind === 'hook') { sons.jouer('lancer', 0.7); sons.jouer('saut', 0.5, D); sons.jouer('pas2', 0.5, D * 1.9); }
          else if (e.kind === 'zip') { sons.jouer('saut', 0.5, D * 0.3); sons.jouer('pas2', 0.6, D); }
          else if (e.kind === 'leap') { sons.jouer('saut', 0.7); sons.jouer('pas3', 0.7, D * 1.5, 0.8); }
          else { sons.jouer('saut', 0.35); if (e.h0 - e.h1 >= 2) sons.jouer('chute', 0.6, D, 1.2); else sons.jouer('pas2', 0.6, D); }
          break;
        case 'grapple': sons.jouer('lancer', 0.8); sons.jouer('verrou', 0.45, D * 0.3, 1.4); break;
        case 'door': sons.jouer(e.open ? (e.by === 'p' ? 'porte_o' : 'porte_g') : (e.by === 'p' ? 'porte_f' : 'porte_f2'), e.by === 'p' ? 0.8 : 0.5); break;
        case 'unlock': sons.jouer('verrou', 0.9); break;
        case 'lamp': sons.jouer('lampe', e.by === 'p' ? 0.9 : 0.5); break;
        case 'loot': sons.jouer(e.main ? 'butin' : 'butin2', 0.9, e.far ? D * 0.8 : 0); break;
        case 'item': sons.jouer('objet', 0.9); break;
        case 'throw': sons.jouer('lancer', 0.8); if (e.kind === 'stone') sons.jouer('caillou', 1, D * 1.3); break;
        case 'smoke': sons.souffle(0.9, 0.22, D * 1.3); break;
        case 'ko': sons.jouer('coup', 0.9, e.above ? D : 0); sons.jouer('chute', 0.9, e.above ? D + 120 : 120); break;
        case 'push': sons.jouer('caisse', 0.8); break;
        case 'body': sons.jouer('caisse', 0.35, 0, 0.7); break;
        case 'steal': sons.jouer('objet', 0.9, 60); break;
        case 'spot': sons.alarme(); break;
        case 'alarm': sons.sirene(); break;
        case 'search': sons.cherche(); break;
        case 'lost': sons.perdu(); break;
        case 'noise': if (e.heard.length) sons.doute(); break;
        case 'notice': sons.eveil(); break;
        case 'wake': sons.eveil(); break;
        case 'nope': sons.jouer('refus', 0.6); break;
        default: break;
      }
    }
  }

  // Applique une action au moteur. Renvoie vrai si un tour est passé.
  function agir(a) {
    if (m.mode !== 'jeu' || m.S.status !== 0) return false;
    const ev = [];
    const N = step(m.L, m.S, a, m.cat === 'cent', ev);
    const D = dureeTour();
    if (!N) {
      if (a === A_WAIT) return false;
      if (!ev.length) ev.push({ type: 'nope', dir: a < 4 ? a : (a - 1) & 3 });
      bruitages(ev); vue.jouer(m.S, ev, D); ui.hud(m);
      return false;
    }
    m.S = N; m.code += ACTION_CODES[a];
    bruitages(ev);
    vue.jouer(N, ev, D);
    if (N.status !== 0) {
      h.enCours = false; h.attente = null;
      musique.final(N.status === 2);
      ui.cadence({ b: N.t, enCours: false });
      m.vise = 0; vue.viser(false);
      vue.apercu(null);
    }
    if (N.status === 2) {
      const ancien = store.best(m.def.id, m.cat);
      const record = store.essai(m.def.id, m.cat, 'ok', N.t, m.code, N.al, m.kit);
      // un sans-faute complet en any% vaut aussi pour le 100 %
      if (m.cat === 'any' && N.loot === m.L.allMask) store.essai(m.def.id, 'cent', 'ok', N.t, m.code, N.al, m.kit);
      m.mode = 'gagne'; m.vise = 0;
      ui.hud(m);
      ui.victoire(m, record, ancien, m.idx === NB - 1 || (m.idx === NB && !contratOuvert(m.contrat + 1)));
    } else if (N.status === 1) {
      store.essai(m.def.id, m.cat, 'pris', N.t, m.code, N.al, m.kit);
      m.mode = 'pris'; m.vise = 0;
      sons.repere();
      ui.hud(m);
      ui.bandeau('Attrapé !', '<kbd>R</kbd> recommencer');
    } else ui.hud(m);
    return true;
  }

  // instant d'un appui sur l'horloge du jeu, d'après l'horodatage de l'événement
  const instantDe = (e) => {
    const now = sons.horloge(), ret = (performance.now() - e.timeStamp) / 1000;
    return ret > 0 && ret < 1 ? now - ret : now;
  };
  const estMaj = (c) => c === 'ShiftLeft' || c === 'ShiftRight';
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const c = e.code;
    sons.reveil();
    if (c === 'Tab') { e.preventDefault(); if (!e.repeat) categorie(); return; }
    if ((e.key === 'm' || e.key === 'M') && !e.repeat) { sons.muet = !sons.muet; store.d.muet = sons.muet; store.save(); return; }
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
      else if (c === 'Escape' && m.L) { neuf(); }
      return;
    }
    if (c === 'Escape') { e.preventDefault(); if (m.vise) viser(0); else menu(); return; }
    if (c === 'KeyR') { if (!e.repeat) recommencer(); return; }
    // caméra : libre à tout moment, ne coûte rien
    if (c === 'KeyQ' || c === 'KeyE') { e.preventDefault(); if (!e.repeat) vue.tourner(c === 'KeyE' ? 1 : -1); return; }
    if (c === 'KeyV' || c === 'KeyC') { if (!e.repeat) vue.zoomer(0); return; }
    if (c === 'KeyO') { if (!e.repeat) changerQualite(); return; }
    // tempo
    if (e.key === '-' || c === 'NumpadSubtract') { e.preventDefault(); if (!e.repeat) changerTempo(-1); return; }
    if (e.key === '+' || e.key === '=' || c === 'NumpadAdd') { e.preventDefault(); if (!e.repeat) changerTempo(1); return; }
    if ((c === 'Enter' || c === 'NumpadEnter') && m.mode === 'gagne') {
      if (e.repeat) return;
      if (m.idx < NB - 1) ouvrir(m.idx + 1); else if (m.idx === NB && contratOuvert(m.contrat + 1)) ouvrirContrat(m.contrat + 1);
      return;
    }
    if (m.mode !== 'jeu') return;
    if (c === 'KeyP') { e.preventDefault(); if (!e.repeat) basculerPause(); return; }
    if (estMaj(c)) { if (!m.maj) { m.maj = true; majApercu(); } return; }
    if (h.pause) { if (c in DIRS || c === 'Space') e.preventDefault(); return; }
    const now = performance.now();
    if (e.repeat && now - m.dernierCoup < 95) { e.preventDefault(); return; }
    if (c in DIRS) {
      e.preventDefault();
      m.dernierCoup = now;
      const d = (DIRS[c] + vue.rot) & 3;
      const a = m.vise === 3 ? A_HOOK + d : m.vise === 2 ? A_SMOKE + d : m.vise === 1 ? A_THROW + d : e.shiftKey ? A_ACT + d : d;
      if (m.vise) viser(0);
      presser(a, instantDe(e));
    } else if (c === 'Space' || c === 'Period' || c === 'Numpad5') {
      e.preventDefault(); m.dernierCoup = now; presser(A_WAIT, instantDe(e));
    } else if ((c === 'KeyF' || c === 'KeyG' || c === 'KeyH') && !e.repeat) {
      const v = c === 'KeyF' ? 1 : c === 'KeyG' ? 2 : 3;
      const dispo = v === 1 ? m.S.st > 0 : v === 2 ? m.S.sb > 0 : m.S.gr > 0 && m.S.gz > 0;
      if (m.vise === v) viser(0); else if (dispo) viser(v); else { viser(0); sons.jouer('refus', 0.6); }
    } else if (/^(Digit|Numpad)[1-5]$/.test(c) && !e.repeat && m.S.t === 0 && !h.enCours) {
      equiper(parseInt(c.slice(-1), 10) - 1);
    }
  });
  window.addEventListener('keyup', (e) => { if (estMaj(e.code) && m.maj) { m.maj = false; majApercu(); } });
  window.addEventListener('blur', () => { if (m.maj) { m.maj = false; majApercu(); } if (h.enCours && !h.pause) basculerPause(true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && h.enCours && !h.pause) basculerPause(true); });
  window.addEventListener('resize', () => { vue.resize(); if (ui.pi) ui.pi.demi = 0; });
  window.addEventListener('pointerdown', () => sons.reveil());
  window.addEventListener('wheel', (e) => { if (m.mode !== 'menu' && m.mode !== 'attente') vue.zoomer(e.deltaY > 0 ? 1 : -1); }, { passive: true });

  // Accès pour les tests automatiques (rejoue des suites d'actions au clavier, lit l'état).
  window.LeCasse = {
    etat: () => ({ mode: m.mode, niveau: m.def ? m.def.id : 0, cat: m.cat, kit: m.kit, rot: vue.rot, tours: m.S ? m.S.t : 0, statut: m.S ? m.S.status : 0, alertes: m.S ? m.S.al : 0, code: m.code, debloque: store.d.debloque, plan: m.def ? m.def.map : null, bpm: h.bpm, pause: h.pause, enCours: h.enCours, qualite: vue.q, qualiteAuto: vue.qAuto }),
    ouvrir: (id, kit) => ouvrir(id - 1, kit),
    contrat: (n) => ouvrirContrat(n),
    // tempo absolu (tests automatiques) : 20 à 600 bpm ; null rend la main au réglage du joueur
    tempo: (bpm) => { h.abs = bpm == null ? null : clamp(+bpm || 96, 20, 600); regler(); return h.bpm; },
    store, vue, ui,
    // essais automatiques : true = chaque appui joue aussitôt son tour (pas d'attente automatique)
    test(libre) { h.libre = !!libre; return h.libre; },
  };

  rafraichirMenu();
  ui.piste(null);
  // un décor derrière le menu
  { const i = Math.min(m.idx, NB - 1, Math.max(0, store.d.debloque - 1)); m.idx = i; m.def = LEVELS[i]; m.L = compiles[i]; } vue.charger(m.L); m.S = initState(m.L, 0); vue.poser(m.S); ui.hud(m);
  // la logique avance aussi entre deux images (les fenêtres de temps ne dépendent pas de la fluidité)
  setInterval(() => avancer(sons.horloge()), 8);
  const boucle = (t) => { const now = sons.horloge(); avancer(now); ui.frame(now); vue.frame(t); requestAnimationFrame(boucle); };
  requestAnimationFrame(boucle);
}

const img = new Image();
img.onload = () => demarrer(img);
img.src = atlasUrl;
