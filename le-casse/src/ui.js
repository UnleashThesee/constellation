// Interface : compteur de tours, records, historique, menu. Aucune règle n'y est expliquée.
import { ATLAS } from './atlas.gen.js';
import { KITS } from './engine.js';

const $ = (id) => document.getElementById(id);
const CAT = { any: 'any%', cent: '100 %' };
const IC_KIT = ['voleur', 'caillou', 'grappin', 'bombe', 'fiole'];
const IC_VISE = { 1: 'caillou', 2: 'bombe', 3: 'grappin' }; // m.vise : 1 caillou (F), 2 fumée (G), 3 grappin (H)
const PISTE_NB = 10; // temps affichés : celui qui vient d'être joué + les 9 suivants
const PISTE_SORTE = { X: 'x', '.': 'o', _: 'v' };
const JUGE = { parfait: 'parfait', juste: 'juste', 'tôt': 'tot', tard: 'tard' };

export function icone(nom, cls = '') {
  const f = ATLAS.frames[nom];
  const x = -(f[0] * ATLAS.cell + 1) * 2, y = -(f[1] * ATLAS.cell + 1) * 2;
  return `<i class="ic ${cls}" style="background-position:${x}px ${y}px"></i>`;
}

export class UI {
  constructor(atlasUrl, niveaux, store) {
    this.niveaux = niveaux; this.store = store;
    const st = document.createElement('style');
    st.textContent = `.ic{background-image:url(${atlasUrl});background-size:${ATLAS.w * 2}px ${ATLAS.h * 2}px}`;
    document.head.appendChild(st);
    $('touches').innerHTML = [
      ['Flèches / ZQSD', 'se déplacer'], ['Maj + direction', 'agir · sauter'], ['Espace', 'attendre'], ['F / G / H puis direction', 'lancer'],
      ['A / E', 'tourner la vue'], ['V', 'zoom'], ['P', 'pause'], ['− / +', 'tempo'], ['R', 'recommencer'], ['Tab', 'any% ↔ 100 %'], ['Échap', 'menu'], ['M', 'son'], ['O', 'qualité'],
    ].map(([k, v]) => `<span><kbd>${k}</kbd> ${v}</span>`).join('');
    this.initPiste();
  }

  // --- piste de rythme ------------------------------------------------------
  // Des marqueurs (un par temps) arrivent des deux côtés vers le cœur. Tout est recalculé à chaque image
  // à partir de l'horloge : aucune animation CSS à relancer, seulement des transform / opacity.
  initPiste() {
    const p = $('piste');
    p.innerHTML = '<div class="voie"></div><div class="eclat"></div><div class="coeur"><i></i></div>'
      + '<div class="juge"><b></b><small></small></div><div class="tempo"><span class="bpm"></span><span class="arret">pause</span></div>';
    this.pi = {
      el: p, voie: p.querySelector('.voie'), coeur: p.querySelector('.coeur'), eclat: p.querySelector('.eclat'),
      juge: p.querySelector('.juge'), mot: p.querySelector('.juge b'), serie: p.querySelector('.juge small'),
      bpm: p.querySelector('.bpm'), marques: [], motif: '................', P: 60 / 96,
      t0: 0, b: 0, pause: false, enCours: false, gel: null, dernier: null, anim: null, cache: '',
    };
    // NB temps visibles (b-1 … b+8), deux marqueurs par temps (gauche, droite)
    for (let i = 0; i < 2 * PISTE_NB; i++) {
      const d = document.createElement('i');
      d.className = 'mq';
      d.style.opacity = '0';
      this.pi.voie.appendChild(d);
      this.pi.marques.push({ el: d, sorte: '', tr: '', op: '0' });
    }
  }

  piste(o) {
    const pi = this.pi;
    if (!o) { pi.el.className = ''; pi.cache = ''; return; }
    if (typeof o.motif === 'string' && o.motif.length) pi.motif = o.motif;
    if (o.bpm > 0) pi.P = 60 / o.bpm;
    pi.el.className = 'vu' + (pi.enCours ? '' : ' repos') + (pi.pause ? ' pause' : '');
    pi.cache = '';
    if (o.bpm > 0) this.tempo(o.bpm, pi.pause);
  }

  cadence(c) {
    const pi = this.pi;
    if (c.pause !== undefined) {
      const p = !!c.pause;
      // en pause, la piste se fige là où elle était (position comptée en temps) : un recalage
      // de t0 / P pendant la pause ne la fait pas bouger
      if (p && !pi.pause) pi.gel = pi.dernier === null ? null : (pi.dernier - pi.t0) / pi.P;
      if (!p) pi.gel = null;
      pi.pause = p;
    }
    if (c.t0 !== undefined) pi.t0 = c.t0;
    if (c.P > 0) pi.P = c.P;
    if (c.b !== undefined) pi.b = c.b;
    if (c.enCours !== undefined) pi.enCours = !!c.enCours;
    if (pi.el.classList.contains('vu')) pi.el.className = 'vu' + (pi.enCours ? '' : ' repos') + (pi.pause ? ' pause' : '');
    pi.cache = '';
  }

  frame(maintenant) {
    const pi = this.pi;
    if (!pi || !pi.el.classList.contains('vu')) return;
    const { P, motif } = pi, M = motif.length;
    pi.dernier = maintenant;
    // pos : position de l'instant présent, comptée en temps (le temps k sonne quand pos = k)
    if (pi.pause && pi.gel === null) pi.gel = (maintenant - pi.t0) / P;
    const pos = pi.pause ? pi.gel : (maintenant - pi.t0) / P;
    // piste immobile (avant le premier pas, après la fin) : le motif posé tel quel
    const fixe = !pi.enCours;
    const cle = fixe ? `f${pi.b}|${P}|${motif}` : pi.pause ? `p${pos}|${pi.b}|${P}|${motif}` : '';
    if (cle && cle === pi.cache) return;
    pi.cache = cle;
    if (!pi.demi) pi.demi = pi.voie.clientWidth / 2 || 280; // mesuré une fois (remis à zéro au redimensionnement)
    const demi = pi.demi;
    const pas = (demi - 18) / (PISTE_NB - 1.5); // pixels par temps
    for (let i = 0; i < PISTE_NB; i++) {
      const k = pi.b - 1 + i;
      const sorte = k < 0 ? '' : PISTE_SORTE[motif[((k % M) + M) % M]] || 'o';
      const dt = fixe ? (i === 0 ? -1e9 : i * P) : (k - pos) * P; // secondes avant le temps k
      let x, s = 1, op;
      if (!sorte) op = 0;
      else if (dt >= 0) { x = (dt / P) * pas; op = 1; }
      else { x = 0; const u = -dt / 0.28; op = u >= 1 ? 0 : 1 - u; s = 1 + Math.min(1, u) * 0.9; } // il se fond dans le cœur
      for (let c = 0; c < 2; c++) {
        const m = pi.marques[2 * i + c];
        if (m.sorte !== sorte) { m.sorte = sorte; m.el.className = 'mq ' + sorte; }
        const o = op <= 0 ? '0' : op.toFixed(3);
        if (o !== m.op) { m.op = o; m.el.style.opacity = o; }
        if (op <= 0) continue;
        const tr = `translate3d(${((c ? 1 : -1) * x).toFixed(1)}px,0,0) scale(${s.toFixed(3)})`;
        if (tr !== m.tr) { m.tr = tr; m.el.style.transform = tr; }
      }
    }
    // le cœur bat sur le dernier temps écoulé
    let pouls = 0, ecl = 0, ph = 1, fort = 0;
    if (!fixe) {
      const k = Math.floor(pos + 1e-6);
      if (k >= 0) {
        ph = (pos - k) * P;
        const ch = motif[k % M];
        fort = ch === 'X' ? 1 : ch === '_' ? 0 : 0.45;
        pouls = fort * Math.exp(-ph * 7);
        ecl = ph < 0.3 ? fort * (1 - ph / 0.3) : 0;
      }
    }
    const sp = pouls.toFixed(2), se = ecl.toFixed(2);
    if (sp !== pi.sp) { pi.sp = sp; pi.coeur.style.transform = `translate(-50%,-50%) scale(${(1 + 0.32 * pouls).toFixed(3)})`; pi.coeur.style.setProperty('--p', sp); }
    if (se !== pi.se) { pi.se = se; pi.eclat.style.opacity = se; }
    pi.eclat.style.transform = `translate(-50%,-50%) scale(${(0.8 + Math.min(1, ph / 0.3) * (0.9 + fort)).toFixed(3)})`;
  }

  jugement(mot, serie) {
    const pi = this.pi;
    if (!pi) return;
    pi.mot.textContent = mot;
    pi.serie.textContent = serie >= 4 ? `×${serie}` : '';
    pi.juge.className = 'juge ' + (JUGE[mot] || '');
    if (pi.anim) pi.anim.cancel();
    if (pi.juge.animate) {
      pi.anim = pi.juge.animate([
        { opacity: 0, transform: 'translate(-50%, 6px) scale(.85)' },
        { opacity: 1, transform: 'translate(-50%, -4px) scale(1.05)', offset: 0.18 },
        { opacity: 1, transform: 'translate(-50%, -12px) scale(1)', offset: 0.55 },
        { opacity: 0, transform: 'translate(-50%, -24px) scale(1)' },
      ], { duration: 500, easing: 'ease-out', fill: 'forwards' });
    }
  }

  // message passager au-dessus de la piste (réglages)
  note(texte) {
    let el = $('note');
    if (!el) { el = document.createElement('div'); el.id = 'note'; document.body.appendChild(el); }
    el.textContent = texte; el.className = 'vu';
    clearTimeout(this.noteT);
    this.noteT = setTimeout(() => { el.className = ''; }, 1600);
  }

  tempo(bpm, pause) {
    const pi = this.pi;
    if (!pi) return;
    if (bpm > 0) pi.bpm.textContent = `♩ ${Math.round(bpm)}`;
    pi.el.querySelector('.tempo').className = 'tempo' + (pause ? ' arrete' : '');
  }

  // --- en jeu ---------------------------------------------------------------
  hud(m) {
    const { def, L, S, cat } = m;
    const st = this.store, nb = this.niveaux.length;
    $('titre').textContent = def.contrat ? `Contrat n° ${def.contrat}` : `Casse ${def.id} / ${nb}`;
    $('nom').textContent = def.nom;
    $('lieu').textContent = def.lieu;
    $('tours').textContent = S.t;
    $('cat').textContent = CAT[cat];
    $('cat').className = 'badge ' + cat;
    const b = st.best(def.id, cat);
    $('record').textContent = b === null ? 'record —' : `record ${b}`;
    // objectifs
    let h = '';
    L.loot.forEach((lt, k) => {
      const pris = (S.loot >> k) & 1;
      const compte = lt.main || cat === 'cent';
      h += `<span class="obj ${pris ? 'pris' : ''} ${compte ? '' : 'hors'}">${icone(lt.main ? def.butin.main : def.butin.bonus)}</span>`;
    });
    $('butin').innerHTML = h;
    let s = '';
    if (S.gr > 0) s += `<span class="inv${S.gz > 0 ? '' : ' vide'}">${icone('grappin')}<b>${S.gz}</b></span>`;
    if (S.st > 0) s += `<span class="inv">${icone('caillou')}<b>${S.st}</b></span>`;
    if (S.sb > 0) s += `<span class="inv">${icone('bombe')}<b>${S.sb}</b></span>`;
    if (S.ko > 0) s += `<span class="inv">${icone('fiole')}<b>${S.ko}</b></span>`;
    if (S.k > 0) s += `<span class="inv">${icone('cle')}<b>${S.k}</b></span>`;
    $('sac').innerHTML = s;
    $('vise').style.display = m.vise ? 'block' : 'none';
    if (m.vise) $('vise').innerHTML = `${icone(IC_VISE[m.vise] || 'caillou')} direction ? &nbsp; <kbd>Échap</kbd> annuler`;
    // équipement : on le choisit avant le premier tour
    const choix = S.t === 0 && S.status === 0 && m.kits.filter(Boolean).length > 1;
    let q = '';
    if (choix) {
      q = '<span class="lbl">Équipement</span>';
      KITS.forEach((kit, k) => {
        const ouvert = m.kits[k];
        q += `<span class="kit ${k === m.kit ? 'sel' : ''} ${ouvert ? '' : 'ferme'}"><kbd>${k + 1}</kbd>${ouvert ? `${icone(IC_KIT[k])}${kit.nom}` : '· · ·'}</span>`;
      });
    } // une fois la partie lancée, l'équipement se lit dans le sac (en haut à droite) : rien au-dessus de la piste
    $('kits').innerHTML = q;
    $('kits').className = choix ? 'choix' : '';
    this.panneau(m);
  }

  panneau(m) {
    const { def, cat } = m, st = this.store, nb = this.niveaux.length;
    const f = st.fiche(def.id, cat);
    const bA = st.best(def.id, 'any'), bC = st.best(def.id, 'cent');
    const tA = st.total('any', nb), tC = st.total('cent', nb);
    const tot = (t) => (t.faits === 0 ? '—' : t.somme + (t.complet ? '' : ` <small>(${t.faits}/${nb})</small>`));
    let h = `<div class="bloc"><h3>Ce casse</h3>
      <table><tr><th></th><th>en cours</th><th>record</th></tr>
      <tr class="${cat === 'any' ? 'actif' : ''}"><td>any%</td><td>${cat === 'any' ? m.S.t : '·'}</td><td>${bA === null ? '—' : bA}</td></tr>
      <tr class="${cat === 'cent' ? 'actif' : ''}"><td>100 %</td><td>${cat === 'cent' ? m.S.t : '·'}</td><td>${bC === null ? '—' : bC}</td></tr></table></div>
      <div class="bloc"><h3>Total des ${nb} casses</h3>
      <table><tr><th></th><th>record</th></tr><tr><td>any%</td><td>${tot(tA)}</td></tr><tr><td>100 %</td><td>${tot(tC)}</td></tr></table></div>
      <div class="bloc"><h3>Essais — ${CAT[cat]}${f.n ? ` (${f.n})` : ''}</h3><ol class="essais">`;
    const hist = f.hist.slice(-6).reverse();
    if (!hist.length) h += '<li class="rien">aucun essai terminé</li>';
    for (const e of hist) {
      const avec = e.k ? ` <small>${KITS[e.k].nom.toLowerCase()}</small>` : '';
      const txt = e.r === 'ok' ? `réussi en <b>${e.t}</b>${e.al === 0 ? ' <i class="fant" title="sans alerte">◇</i>' : ''}` : e.r === 'pris' ? `attrapé au tour ${e.t}` : `abandon au tour ${e.t}`;
      h += `<li class="${e.r}${e.r === 'ok' && e.t === f.best ? ' top' : ''}"><span>n° ${e.n}</span> ${txt}${avec}</li>`;
    }
    h += '</ol></div>';
    $('panneau').innerHTML = h;
  }

  // --- écrans ---------------------------------------------------------------
  cacher() { $('ecran').className = ''; $('ecran').innerHTML = ''; $('bandeau').className = ''; }

  bandeau(titre, sous) { $('bandeau').innerHTML = `<b>${titre}</b><span>${sous}</span>`; $('bandeau').className = 'vu'; }

  victoire(m, record, ancien, dernier) {
    const { def, cat, S } = m;
    const suite = dernier ? '' : `<span><kbd>Entrée</kbd> ${def.contrat ? 'contrat' : 'casse'} suivant</span>`;
    $('ecran').innerHTML = `<div class="carte gagne">
      <h2>Casse réussi</h2>
      <p class="lieu">${def.nom}</p>
      <p class="score"><b>${S.t}</b> tours <em class="badge ${cat}">${CAT[cat]}</em>${S.al === 0 ? ' <i class="fant" title="sans alerte">◇</i>' : ''}</p>
      <p class="rec">${record ? (ancien === null ? 'Premier temps enregistré' : `Nouveau record ! (ancien : ${ancien})`) : `Record : ${this.store.best(def.id, cat)}`}</p>
      <p class="aide">${suite}<span><kbd>R</kbd> rejouer</span><span><kbd>Tab</kbd> any% ↔ 100 %</span><span><kbd>Échap</kbd> menu</span></p></div>`;
    $('ecran').className = 'vu leger';
  }

  attente(n) { $('ecran').innerHTML = `<div class="carte"><h2>Contrat n° ${n}</h2><p class="lieu">Repérage des lieux…</p></div>`; $('ecran').className = 'vu'; }

  menu(sel, cat, onPick, contrat = 1, contratOuvert = true) {
    const st = this.store, nb = this.niveaux.length;
    const tA = st.total('any', nb), tC = st.total('cent', nb);
    const tot = (t) => (t.faits === 0 ? '—' : `${t.somme}${t.complet ? '' : ` (${t.faits}/${nb})`}`);
    let h = `<div class="carte menu"><h1>Le Casse</h1><p class="sous">six casses · des contrats sans fin · en cadence</p><table class="niveaux">
      <tr><th></th><th></th><th>any%</th><th>100 %</th></tr>`;
    this.niveaux.forEach((def, i) => {
      const ouvert = def.id <= st.d.debloque;
      const a = st.best(def.id, 'any'), c = st.best(def.id, 'cent');
      h += `<tr data-i="${i}" class="${ouvert ? 'ouvert' : 'ferme'} ${i === sel ? 'sel' : ''}"><td class="num">${def.id}</td>
        <td class="nm">${ouvert ? `${def.nom}<small>${def.lieu}</small>` : '· · ·<small>verrouillé</small>'}</td>
        <td>${a === null ? '—' : a}</td><td>${c === null ? '—' : c}</td></tr>`;
    });
    h += `<tr class="total"><td></td><td class="nm">Total</td><td>${tot(tA)}</td><td>${tot(tC)}</td></tr>`;
    {
      const a = st.best('c' + contrat, 'any'), c = st.best('c' + contrat, 'cent');
      h += `<tr data-i="${nb}" class="contrat ${contratOuvert ? 'ouvert' : 'ferme'} ${sel === nb ? 'sel' : ''}"><td class="num">◆</td>
        <td class="nm">Contrat n° ${contrat}<small>${contratOuvert ? 'un casse tiré au sort' : 'verrouillé'} · <kbd>←</kbd><kbd>→</kbd> changer de numéro</small></td>
        <td>${a === null ? '—' : a}</td><td>${c === null ? '—' : c}</td></tr>`;
    }
    h += `</table>
      <p class="aide"><span><kbd>↑</kbd><kbd>↓</kbd> choisir</span><span><kbd>Entrée</kbd> jouer</span><span><kbd>Tab</kbd> catégorie : <em class="badge ${cat}">${CAT[cat]}</em></span></p></div>`;
    const e = $('ecran');
    e.innerHTML = h;
    e.className = 'vu';
    e.querySelectorAll('tr.ouvert').forEach((tr) => tr.addEventListener('click', () => onPick(parseInt(tr.dataset.i, 10))));
  }

  erreur(msg) { $('ecran').innerHTML = `<div class="carte"><h2>Impossible de démarrer</h2><p>${msg}</p></div>`; $('ecran').className = 'vu'; }
}
