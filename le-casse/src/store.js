// Sauvegarde locale : records, historique des essais, niveaux débloqués.
const CLE = 'le-casse.v4';
const vide = () => ({ v: 4, debloque: 1, cat: 'any', dernier: 0, contrat: 1, kit: 0, muet: false, tempo: 0, q: 3, qmax: 5, qauto: true, niveaux: {} });

export class Store {
  constructor() {
    this.d = vide();
    try {
      const raw = window.localStorage.getItem(CLE);
      if (raw) { const o = JSON.parse(raw); if (o && o.v === 4) this.d = Object.assign(vide(), o); }
    } catch (e) { /* stockage indisponible : on joue sans sauvegarde */ }
  }
  save() { try { window.localStorage.setItem(CLE, JSON.stringify(this.d)); } catch (e) { /* ignoré */ } }
  fiche(id, cat) {
    const n = (this.d.niveaux[id] = this.d.niveaux[id] || {});
    return (n[cat] = n[cat] || { best: null, code: '', kit: 0, n: 0, hist: [] });
  }
  // res : 'ok' | 'pris' | 'abandon'
  // al : nombre d'alertes données pendant l'essai ; kit : équipement emporté
  essai(id, cat, res, tours, code, al = 0, kit = 0) {
    const f = this.fiche(id, cat);
    f.n++;
    f.hist.push({ n: f.n, r: res, t: tours, al, k: kit });
    if (f.hist.length > 60) f.hist.splice(0, f.hist.length - 60);
    let record = false;
    if (res === 'ok') {
      if (f.best === null || tours < f.best) { f.best = tours; f.code = code; f.kit = kit; record = true; }
      if (typeof id === 'number' && id + 1 > this.d.debloque) this.d.debloque = id + 1;
    }
    this.save();
    return record;
  }
  best(id, cat) { const n = this.d.niveaux[id]; return n && n[cat] ? n[cat].best : null; }
  total(cat, nb) {
    let s = 0, k = 0;
    for (let id = 1; id <= nb; id++) { const b = this.best(id, cat); if (b !== null) { s += b; k++; } }
    return { somme: s, faits: k, complet: k === nb };
  }
}
