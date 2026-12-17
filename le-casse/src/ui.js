// Interface : compteur de tours, records, historique, menu. Aucune règle n'y est expliquée.
import { ATLAS } from './atlas.gen.js';
import { KITS } from './engine.js';

const $ = (id) => document.getElementById(id);
const CAT = { any: 'any%', cent: '100 %' };
const IC_KIT = ['voleur', 'caillou', 'grappin', 'bombe', 'fiole'];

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
      ['Flèches / ZQSD', 'se déplacer'], ['Maj + direction', 'agir · sauter'], ['Espace', 'attendre'], ['F / G puis direction', 'lancer'],
      ['A / E', 'tourner la vue'], ['V', 'zoom'], ['R', 'recommencer'], ['Tab', 'any% ↔ 100 %'], ['Échap', 'menu'], ['M', 'son'],
    ].map(([k, v]) => `<span><kbd>${k}</kbd> ${v}</span>`).join('');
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
    if (S.gr > 0) s += `<span class="inv">${icone('grappin')}</span>`;
    if (S.st > 0) s += `<span class="inv">${icone('caillou')}<b>${S.st}</b></span>`;
    if (S.sb > 0) s += `<span class="inv">${icone('bombe')}<b>${S.sb}</b></span>`;
    if (S.ko > 0) s += `<span class="inv">${icone('fiole')}<b>${S.ko}</b></span>`;
    if (S.k > 0) s += `<span class="inv">${icone('cle')}<b>${S.k}</b></span>`;
    $('sac').innerHTML = s;
    $('vise').style.display = m.vise ? 'block' : 'none';
    if (m.vise) $('vise').innerHTML = `${icone(m.vise === 2 ? 'bombe' : 'caillou')} direction ? &nbsp; <kbd>Échap</kbd> annuler`;
    // équipement : on le choisit avant le premier tour
    const choix = S.t === 0 && S.status === 0 && m.kits.filter(Boolean).length > 1;
    let q = '';
    if (choix) {
      q = '<span class="lbl">Équipement</span>';
      KITS.forEach((kit, k) => {
        const ouvert = m.kits[k];
        q += `<span class="kit ${k === m.kit ? 'sel' : ''} ${ouvert ? '' : 'ferme'}"><kbd>${k + 1}</kbd>${ouvert ? `${icone(IC_KIT[k])}${kit.nom}` : '· · ·'}</span>`;
      });
    } else if (m.kit > 0) q = `<span class="kit sel seul">${icone(IC_KIT[m.kit])}${KITS[m.kit].nom}</span>`;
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
    let h = `<div class="carte menu"><h1>Le Casse</h1><p class="sous">six casses · des contrats sans fin · au tour par tour</p><table class="niveaux">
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
