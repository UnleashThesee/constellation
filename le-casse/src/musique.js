// Musique procédurale : un tour de jeu = un temps de musique.
// Tout est synthétisé (oscillateurs, enveloppes, filtres, bruit) et déterministe : même graine → même morceau.
// Le motif de 16 temps se lit ainsi : 'X' coup (grosse caisse + caisse claire), '.' temps ordinaire (charleston, cercle),
// '_' silence réel (toutes les couches se taisent pendant ce temps).

const MESURE = 16;
const HORIZON = 0.12; // s planifiées d'avance
const PERIODE = 25; // ms entre deux passages du planificateur
const VOL = 0.4; // niveau de la musique, un peu sous les bruitages
const DEF_MOTIF = 'X...X...X...X...';

const mod = (a, n) => ((a % n) + n) % n;
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

function hacher(s) {
  s = String(s);
  let h = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^ (h >>> 16)) >>> 0;
}
function alea(g) {
  let a = g >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const choisir = (r, l) => l[Math.floor(r() * l.length)];
function tirer(r, poids) { // poids : [[valeur, poids], ...]
  let s = 0; for (const p of poids) s += p[1];
  let x = r() * s;
  for (const p of poids) { x -= p[1]; if (x < 0) return p[0]; }
  return poids[poids.length - 1][0];
}

const GAMMES = { eolien: [0, 2, 3, 5, 7, 8, 10], harmonique: [0, 2, 3, 5, 7, 8, 11], dorien: [0, 2, 3, 5, 7, 9, 10] };
const PROGS = [[0, 5, 2, 6], [0, 3, 4, 0], [0, 5, 3, 4], [0, 6, 5, 4], [0, 3, 6, 2], [0, 1, 4, 0], [0, 5, 1, 4], [0, 3, 0, 4], [0, 2, 3, 4], [0, 6, 3, 4]];
const COMPS = [[[0, 0, 1.5]], [[1, 'sw', 0.45], [3, 0, 0.8]], [[0, 'sw', 0.6], [2, 'sw', 0.6]], [[1, 0, 1], [2, 'sw', 0.45]], [[2, 0, 1.6]]];
const CELLULES = [['rien', 0.3], ['noire', 0.25], ['croches', 0.2], ['contretemps', 0.1], ['blanche', 0.1], ['triolet', 0.05]];

export class Musique {
  constructor(ctx, sortie, opts = {}) {
    this.ctx = null; this.sortie = null;
    this.decal = opts.decal || (() => 0); // horloge du jeu − ctx.currentTime
    this.motif = DEF_MOTIF; this.P = 60 / 96; this.t0 = 0; this.graine = 0; this.variante = 0;
    this.joue = false; this.enPause = false; this.prochain = 0; this.niv = 0;
    this.extinction = [0, 0, 0];
    this.voix = new Set(); this.cache = new Map(); this.minuteur = 0;
    this._theme();
    if (ctx) this.brancher(ctx, sortie);
  }

  // Relie la musique à un contexte audio (peut arriver après construction : le contexte naît au premier geste).
  brancher(ctx, sortie) {
    if (!ctx || this.ctx) return;
    this.ctx = ctx; this.sortie = sortie || ctx.destination;
    const c = ctx;
    this.bus = c.createGain(); this.bus.gain.value = VOL; this.bus.connect(this.sortie);
    this.porte = c.createGain(); this.porte.gain.value = 1; this.porte.connect(this.bus);
    this.couches = [0, 1, 2].map((i) => { const g = c.createGain(); g.gain.value = i === 0 ? 1 : (this.niv >= i ? 0.85 : 0); g.connect(this.porte); return g; });
    // réverbération courte (réponse impulsionnelle synthétique, déterministe)
    const n = Math.floor(c.sampleRate * 1.4), ir = c.createBuffer(2, n, c.sampleRate), r = alea(77);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (r() * 2 - 1) * Math.pow(1 - i / n, 3); }
    this.reverb = c.createConvolver(); this.reverb.buffer = ir;
    const ret = c.createGain(); ret.gain.value = 0.22; this.reverb.connect(ret); ret.connect(this.porte);
    // bruit blanc réutilisé par la batterie
    const nb = c.sampleRate, b = c.createBuffer(1, nb, c.sampleRate), d = b.getChannelData(0), rb = alea(1234);
    for (let i = 0; i < nb; i++) d[i] = rb() * 2 - 1;
    this.bruit = b;
    if (this.joue && !this.enPause) { this._resync(); this._lancer(); }
  }

  // graine : le thème (tonalité, progressions) ; variante : l'arrangement, qui change d'un essai à l'autre
  charger({ graine = 0, variante = 0, motif, bpm } = {}) {
    this.arreter();
    this.graine = graine; this.variante = variante;
    this.motif = typeof motif === 'string' && motif.length === MESURE && !/[^X._]/.test(motif) ? motif : DEF_MOTIF;
    if (bpm > 0) this.P = 60 / bpm;
    this.cache.clear();
    this._theme();
  }

  demarrer(t0) {
    this.t0 = t0 === undefined ? this._maintenantH() : t0;
    this.joue = true; this.enPause = false;
    if (!this.ctx) return;
    this._bus(VOL, 0.01);
    this._resync(); this._lancer();
  }

  caler(t0, bpm) {
    const P = bpm > 0 ? 60 / bpm : this.P;
    if (Math.abs(t0 - this.t0) < 1e-6 && Math.abs(P - this.P) < 1e-9) return;
    this.t0 = t0; this.P = P;
    if (this.ctx && this.joue && !this.enPause) this._resync();
  }

  pause() {
    if (this.enPause) return;
    this.enPause = true; this._couperMinuteur();
    if (!this.ctx) return;
    this._bus(0, 0.04); this._toutCouper(0.04);
  }

  reprendre() {
    if (!this.enPause) return;
    this.enPause = false;
    if (!this.ctx || !this.joue) return;
    this._bus(VOL, 0.02); this._resync(); this._lancer();
  }

  intensite(n) {
    n = Math.max(0, Math.min(2, n | 0));
    const avant = this.niv;
    if (n === avant) return;
    this.niv = n;
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    for (let c = 1; c <= 2; c++) {
      const g = this.couches[c].gain, on = n >= c;
      g.cancelScheduledValues(now); g.setValueAtTime(g.value, now);
      g.setTargetAtTime(on ? 0.85 : 0, now, on ? 0.3 : 0.6);
      if (!on && avant >= c) this.extinction[c] = now + 3;
    }
    // la nappe démarre tout de suite au lieu d'attendre le début de la prochaine phrase
    // (sauf si une nappe joue encore : elle s'éteignait seulement, elle remonte avec la couche)
    if (n >= 1 && avant < 1 && this.joue && !this.enPause && ![...this.voix].some((v) => v.long && v.dst === this.couches[1] && v.fin > now + 0.1)) {
      const bc = Math.floor((now - this._tb(0)) / this.P);
      if (bc >= 0) this._rattraperNappe(bc, now + 0.01);
    }
  }

  final(gagne) {
    this._couperMinuteur(); this.joue = false; this.enPause = false;
    if (!this.ctx) return;
    const c = this.ctx, now = c.currentTime;
    this._toutCouper(0.05);
    const pg = this.porte.gain; pg.cancelScheduledValues(now); pg.setValueAtTime(pg.value, now); pg.linearRampToValueAtTime(1, now + 0.03);
    this._bus(VOL, 0.03);
    const th = this.theme, b0 = th.basse0, P = Math.min(0.45, this.P), t = now + 0.08, dst = this.couches[0];
    if (gagne) {
      this._kick(t, t + 0.5, 0.9, dst);
      this._basse(t, t + P * 0.95, b0 + 5, 0.9, dst);
      this._accord(t, t + P * 0.95, [b0 + 17, b0 + 20, b0 + 24], 0.8, dst);
      this._basse(t + P, t + P * 1.95, b0 + 7, 0.9, dst);
      this._accord(t + P, t + P * 1.95, [b0 + 19, b0 + 23, b0 + 26], 0.8, dst);
      const t2 = t + 2 * P;
      this._kick(t2, t2 + 0.5, 1, dst); this._caisse(t2, t2 + 0.3, 0.7, dst);
      this._basse(t2, t2 + 2.2, b0, 1, dst);
      [0, 4, 7, 12, 16, 19].forEach((o, i) => this._piano(t2 + i * P * 0.25, t2 + 2.4, b0 + 24 + o, 0.85, dst));
      this._cymbale(t2, t2 + 2.4, 0.5, dst);
    } else {
      this._kick(t, t + 0.6, 1, dst); this._caisse(t, t + 0.3, 1, dst);
      this._accord(t, t + 0.9, [b0 + 12, b0 + 15, b0 + 18, b0 + 23], 1, dst);
      [0, -1, -2, -5].forEach((o, i) => this._basse(t + 0.2 + i * P * 0.5, t + 0.2 + (i + 1) * P * 0.5 - 0.01, b0 + o, 0.9, dst));
      const t2 = t + 0.2 + 2 * P;
      this._kick(t2, t2 + 0.6, 0.8, dst);
      this._basse(t2, t2 + 1.8, b0 - 6, 1, dst);
      this._nappe(t2, t2 + 1.8, [b0 + 12, b0 + 18, b0 + 25], 1, dst, 0.4);
    }
  }

  arreter() {
    const etait = this.joue || this.enPause;
    this._couperMinuteur(); this.joue = false; this.enPause = false;
    if (!this.ctx || (!etait && this.voix.size === 0)) return; // coupe aussi une conclusion en cours
    this._toutCouper(0.04);
    // coupe aussi la queue de réverbération, puis rouvre pour la suite
    const now = this.ctx.currentTime, g = this.bus.gain;
    g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); g.linearRampToValueAtTime(0, now + 0.05); g.setValueAtTime(0, now + 1.6); g.linearRampToValueAtTime(VOL, now + 1.65);
  }

  // Appelé quand le contexte change d'état (reprise après suspension) : on recale ce qui était planifié.
  recaler() { if (this.ctx && this.joue && !this.enPause) this._resync(); }

  // ---------- horloge et planification ----------
  _maintenantH() { return this.ctx ? this.ctx.currentTime + this.decal() : 0; }
  _tb(b) { return this.t0 - this.decal() + b * this.P; } // instant audio du temps n° b
  _lancer() {
    if (this.minuteur || typeof setInterval !== 'function') return;
    this.minuteur = setInterval(() => this._tick(), PERIODE);
  }
  _couperMinuteur() { if (this.minuteur) { clearInterval(this.minuteur); this.minuteur = 0; } }
  _bus(v, dur) {
    const now = this.ctx.currentTime, g = this.bus.gain;
    g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); g.linearRampToValueAtTime(v, now + dur);
  }
  _tick() {
    if (!this.ctx || !this.joue || this.enPause) return;
    this._planifierJusqua(this.ctx.currentTime + HORIZON);
  }
  _planifierJusqua(lim) {
    const now = this.ctx.currentTime, tb0 = this._tb(0), P = this.P;
    if (tb0 + (this.prochain + 0.5) * P < now) { // trop de retard (onglet en arrière-plan…) : on saute au présent
      const bc = Math.floor((now - tb0) / P);
      this._porteA(bc, now);
      this.prochain = bc + 1;
    }
    let garde = 0;
    while (tb0 + this.prochain * P < lim && garde++ < 256) { this._planifier(this.prochain); this.prochain++; }
  }
  _porteA(b, t) { // met la porte dans l'état du temps b, à l'instant t
    const g = this.porte.gain;
    g.cancelScheduledValues(t); g.setValueAtTime(b >= 0 && this.motif[mod(b, MESURE)] === '_' ? 0 : 1, t);
  }
  _resync() {
    const now = this.ctx.currentTime;
    this._toutCouper(0.08, true);
    const bc = Math.floor((now - this._tb(0)) / this.P);
    this._porteA(bc, now);
    if (bc >= 0) {
      this._planifier(bc, now + 0.004);
      if (this._actif(1, now)) this._rattraperNappe(bc, now + 0.004);
      this.prochain = bc + 1;
    } else this.prochain = 0;
    this._planifierJusqua(now + HORIZON);
  }
  _actif(c, now) { return c === 0 || this.niv >= c || now < this.extinction[c]; }
  // nombre de temps avant le prochain silence, à partir du temps k (inclus) ; 99 s'il n'y en a pas
  _avantSilence(k) {
    for (let i = 0; i < MESURE; i++) if (this.motif[mod(k + i, MESURE)] === '_') return i;
    return 99;
  }
  _planifier(b, apres) {
    const k = mod(b, MESURE), tp = this.motif[k], tb = this._tb(b), P = this.P;
    if (apres === undefined) { // porte : se ferme au début d'un silence, se rouvre à la fin
      const prec = this.motif[mod(b - 1, MESURE)], g = this.porte.gain;
      if (tp === '_' && prec !== '_') { g.setValueAtTime(1, Math.max(0, tb - 0.008)); g.linearRampToValueAtTime(0, tb); }
      else if (tp !== '_' && prec === '_') { g.setValueAtTime(0, Math.max(0, tb - 0.003)); g.linearRampToValueAtTime(1, tb); }
    }
    if (tp === '_') return;
    const borne = tb + Math.min(8, this._avantSilence(k)) * P, now = this.ctx.currentTime;
    const evs = this._partition(b)[k];
    for (const e of evs) {
      if (!this._actif(e.c, now)) continue;
      if (apres !== undefined && e.i === 'nappe') continue;
      const t = tb + e.o * P;
      if (apres !== undefined && t < apres) continue;
      if (t < now - 0.002) continue;
      this._jouer(e, t, Math.min(t + e.d * P, borne));
    }
  }
  _rattraperNappe(bc, t) { // relance la nappe de la phrase en cours à partir de l'instant t
    const k = mod(bc, MESURE);
    if (this.motif[k] === '_') return;
    const part = this._partition(bc), base = bc - k;
    for (let ks = k; ks >= 0 && ks > k - 4; ks--) {
      for (const e of part[ks]) {
        if (e.i !== 'nappe' && e.i !== 'aigu') continue;
        if (ks + e.d <= k) continue;
        const fin = Math.min(this._tb(base + ks) + e.d * this.P, this._tb(bc) + Math.min(8, this._avantSilence(k)) * this.P);
        if (fin - t > 0.1) this._jouer(e, t, fin);
      }
    }
  }
  _jouer(e, t, fin) {
    if (fin - t < 0.015) return;
    const dst = this.couches[e.c];
    switch (e.i) {
      case 'kick': this._kick(t, fin, e.v, dst); break;
      case 'caisse': this._caisse(t, fin, e.v, dst); break;
      case 'charley': this._charley(t, fin, e.v, dst); break;
      case 'rim': this._rim(t, fin, e.v, dst); break;
      case 'basse': this._basse(t, fin, e.n, e.v, dst); break;
      case 'piano': this._piano(t, fin, e.n, e.v, dst); break;
      case 'accord': this._accord(t, fin, e.n, e.v, dst); break;
      case 'nappe': this._nappe(t, fin, e.n, e.v, dst, e.r); break;
      case 'aigu': this._aigu(t, fin, e.n, e.v, dst); break;
      case 'arpege': this._arpege(t, fin, e.n, e.v, dst); break;
      default: break;
    }
  }

  // ---------- gestion des voix (pour pouvoir les arrêter et les libérer) ----------
  _voix(t, fin, dst, long, envoi) {
    const vg = this.ctx.createGain();
    vg.connect(dst);
    const v = { t, fin, vg, dst, srcs: [], nodes: [vg], long, vivant: 0 };
    if (envoi) { const s = this._n(v, this.ctx.createGain()); s.gain.value = envoi; vg.connect(s); s.connect(this.reverb); }
    this.voix.add(v);
    return v;
  }
  _n(v, node) { v.nodes.push(node); return node; }
  _src(v, src, t, fin, offset) {
    v.srcs.push(src); v.vivant++;
    src.onended = () => { if (--v.vivant <= 0) this._liberer(v); };
    if (offset !== undefined) src.start(t, offset); else src.start(t);
    src.stop(fin + 0.01);
    return src;
  }
  _liberer(v) {
    if (!this.voix.delete(v)) return;
    for (const s of v.srcs) { s.onended = null; try { s.disconnect(); } catch (e) { /* déjà fait */ } }
    for (const n of v.nodes) if (n) { try { n.disconnect(); } catch (e) { /* déjà fait */ } }
  }
  // futursSeulement : n'annule que ce qui n'a pas commencé (et adoucit les sons longs en cours)
  _toutCouper(r, futursSeulement) {
    const now = this.ctx.currentTime;
    for (const v of [...this.voix]) {
      if (v.t > now + 0.003) {
        for (const s of v.srcs) { try { s.stop(0); } catch (e) { /* rien */ } }
        this._liberer(v);
      } else if (!futursSeulement || (v.long && v.fin > now + r)) {
        const g = v.vg.gain;
        g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); g.linearRampToValueAtTime(0, now + r);
        for (const s of v.srcs) { try { s.stop(now + r + 0.01); } catch (e) { /* rien */ } }
        v.fin = now + r;
      }
    }
  }
  // attaque linéaire, décroissance exponentielle (constante dec), relâche courte qui finit pile à fin
  _env(param, t, fin, a, pic, dec, rel = 0.012) {
    const L = fin - t;
    a = Math.min(a, L * 0.4); rel = Math.min(rel, L * 0.3);
    const tr = fin - rel, val = Math.max(1e-4, pic * Math.exp(-(tr - t - a) / dec));
    param.setValueAtTime(0, t);
    param.linearRampToValueAtTime(pic, t + a);
    param.exponentialRampToValueAtTime(val, tr);
    param.linearRampToValueAtTime(0, fin);
  }
  _bruitSrc(v, t, fin) {
    const s = this.ctx.createBufferSource();
    s.buffer = this.bruit;
    return this._src(v, s, t, fin, ((t * 7919) % 0.7 + 0.7) % 0.7);
  }

  // ---------- instruments ----------
  _kick(t, fin, vel, dst) {
    const c = this.ctx; fin = Math.min(fin, t + 0.42);
    const v = this._voix(t, fin, dst, false, 0);
    const o = c.createOscillator(), g = this._n(v, c.createGain());
    o.type = 'sine';
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(52, t + 0.07); o.frequency.exponentialRampToValueAtTime(42, t + 0.3);
    this._env(g.gain, t, fin, 0.002, 1.0 * vel, 0.17);
    o.connect(g); g.connect(v.vg); this._src(v, o, t, fin);
    // attaque : petit claquement de bruit filtré
    const hp = this._n(v, c.createBiquadFilter()), gc = this._n(v, c.createGain());
    hp.type = 'highpass'; hp.frequency.value = 2500;
    const fc = Math.min(fin, t + 0.03);
    this._env(gc.gain, t, fc, 0.001, 0.3 * vel, 0.006, 0.004);
    const s = this._bruitSrc(v, t, fc); s.connect(hp); hp.connect(gc); gc.connect(v.vg);
  }
  _caisse(t, fin, vel, dst) { // caisse claire aux balais + claquement
    const c = this.ctx; fin = Math.min(fin, t + 0.28);
    const v = this._voix(t, fin, dst, false, 0.35);
    const bp = this._n(v, c.createBiquadFilter()), g = this._n(v, c.createGain());
    bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.7;
    this._env(g.gain, t, fin, 0.002, 0.42 * vel, 0.08);
    const s = this._bruitSrc(v, t, fin); s.connect(bp); bp.connect(g); g.connect(v.vg);
    const o = c.createOscillator(), go = this._n(v, c.createGain()), fo = Math.min(fin, t + 0.1);
    o.type = 'triangle'; o.frequency.setValueAtTime(200, t); o.frequency.exponentialRampToValueAtTime(160, fo);
    this._env(go.gain, t, fo, 0.001, 0.2 * vel, 0.04);
    o.connect(go); go.connect(v.vg); this._src(v, o, t, fo);
  }
  _charley(t, fin, vel, dst) {
    const c = this.ctx; fin = Math.min(fin, t + 0.09);
    const v = this._voix(t, fin, dst, false, 0);
    const hp = this._n(v, c.createBiquadFilter()), g = this._n(v, c.createGain());
    hp.type = 'highpass'; hp.frequency.value = 7000;
    this._env(g.gain, t, fin, 0.001, 0.2 * vel, 0.025, 0.006);
    const s = this._bruitSrc(v, t, fin); s.connect(hp); hp.connect(g); g.connect(v.vg);
  }
  _rim(t, fin, vel, dst) { // baguette sur le cercle : clic boisé court
    const c = this.ctx; fin = Math.min(fin, t + 0.06);
    const v = this._voix(t, fin, dst, false, 0.12);
    const o = c.createOscillator(), go = this._n(v, c.createGain());
    o.type = 'triangle'; o.frequency.setValueAtTime(1750, t); o.frequency.exponentialRampToValueAtTime(1200, fin);
    this._env(go.gain, t, fin, 0.001, 0.16 * vel, 0.012, 0.005);
    o.connect(go); go.connect(v.vg); this._src(v, o, t, fin);
    const bp = this._n(v, c.createBiquadFilter()), g = this._n(v, c.createGain());
    bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 2.5;
    this._env(g.gain, t, fin, 0.001, 0.22 * vel, 0.01, 0.005);
    const s = this._bruitSrc(v, t, fin); s.connect(bp); bp.connect(g); g.connect(v.vg);
  }
  _cymbale(t, fin, vel, dst) {
    const c = this.ctx;
    const v = this._voix(t, fin, dst, false, 0.4);
    const hp = this._n(v, c.createBiquadFilter()), g = this._n(v, c.createGain());
    hp.type = 'highpass'; hp.frequency.value = 5000;
    this._env(g.gain, t, fin, 0.01, 0.09 * vel, 0.8, 0.05);
    const s = this._bruitSrc(v, t, fin); s.loop = true; s.connect(hp); hp.connect(g); g.connect(v.vg);
  }
  _basse(t, fin, n, vel, dst) { // contrebasse pincée
    const c = this.ctx, f = mtof(n);
    const v = this._voix(t, fin, dst, false, 0);
    const lp = this._n(v, c.createBiquadFilter()), g = this._n(v, c.createGain());
    lp.type = 'lowpass'; lp.Q.value = 1.2;
    lp.frequency.setValueAtTime(1100, t); lp.frequency.exponentialRampToValueAtTime(260, t + Math.min(0.25, fin - t));
    this._env(g.gain, t, fin, 0.006, 0.36 * vel, 0.55, 0.015);
    const o1 = c.createOscillator(), o2 = c.createOscillator(), g2 = this._n(v, c.createGain());
    o1.type = 'sawtooth'; o1.frequency.value = f; o2.type = 'sine'; o2.frequency.value = f; g2.gain.value = 0.7;
    o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(v.vg);
    this._src(v, o1, t, fin); this._src(v, o2, t, fin);
  }
  _piano(t, fin, n, vel, dst) { // piano feutré
    const c = this.ctx, f = mtof(n);
    const v = this._voix(t, fin, dst, false, 0.3);
    const lp = this._n(v, c.createBiquadFilter()), g = this._n(v, c.createGain());
    lp.type = 'lowpass'; lp.frequency.value = 2400;
    this._env(g.gain, t, fin, 0.004, 0.13 * vel, 0.5, 0.02);
    const o1 = c.createOscillator(), o2 = c.createOscillator(), g2 = this._n(v, c.createGain());
    o1.type = 'triangle'; o1.frequency.value = f; o2.type = 'sine'; o2.frequency.value = 2 * f; g2.gain.value = 0.35;
    o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(v.vg);
    this._src(v, o1, t, fin); this._src(v, o2, t, fin);
  }
  _accord(t, fin, ns, vel, dst) { for (const n of ns) this._piano(t, fin, n, vel * 0.55, dst); }
  _nappe(t, fin, ns, vel, dst, rel = 0.012) { // cordes : scies désaccordées, filtrées
    const c = this.ctx;
    const v = this._voix(t, fin, dst, true, 0.4);
    const lp = this._n(v, c.createBiquadFilter()), g = this._n(v, c.createGain());
    lp.type = 'lowpass'; lp.frequency.value = 1300; lp.Q.value = 0.4;
    this._env(g.gain, t, fin, 0.25, 0.05 * vel, 30, rel);
    lp.connect(g); g.connect(v.vg);
    for (const n of ns) for (const dt of [-7, 7]) {
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(n); o.detune.value = dt;
      o.connect(lp); this._src(v, o, t, fin);
    }
  }
  _aigu(t, fin, n, vel, dst) { // note tenue aiguë en trémolo (tension)
    const c = this.ctx;
    const v = this._voix(t, fin, dst, true, 0.4);
    const o = c.createOscillator(), trem = this._n(v, c.createGain()), g = this._n(v, c.createGain());
    const lfo = c.createOscillator(), prof = this._n(v, c.createGain());
    o.type = 'triangle'; o.frequency.value = mtof(n);
    lfo.type = 'sine'; lfo.frequency.value = 7.5; prof.gain.value = 0.5; trem.gain.value = 0.5;
    lfo.connect(prof); prof.connect(trem.gain);
    this._env(g.gain, t, fin, 0.3, 0.035 * vel, 30);
    o.connect(trem); trem.connect(g); g.connect(v.vg);
    this._src(v, o, t, fin); this._src(v, lfo, t, fin);
  }
  _arpege(t, fin, n, vel, dst) {
    const c = this.ctx; fin = Math.min(fin, t + 0.25);
    const v = this._voix(t, fin, dst, false, 0.15);
    const lp = this._n(v, c.createBiquadFilter()), g = this._n(v, c.createGain());
    lp.type = 'lowpass'; lp.frequency.value = 2600; lp.Q.value = 3;
    this._env(g.gain, t, fin, 0.003, 0.24 * vel, 0.09, 0.01);
    const o = c.createOscillator(); o.type = 'square'; o.frequency.value = mtof(n);
    o.connect(lp); lp.connect(g); g.connect(v.vg); this._src(v, o, t, fin);
  }

  // ---------- composition ----------
  _theme() {
    const r = alea(hacher('theme:' + this.graine));
    const pc = choisir(r, [9, 2, 4, 7, 0, 5, 11]);
    let basse0 = 36 + pc; if (basse0 < 38) basse0 += 12;
    const nom = tirer(r, [['eolien', 0.45], ['harmonique', 0.35], ['dorien', 0.2]]);
    const progA = choisir(r, PROGS); let progB = choisir(r, PROGS);
    if (progB === progA) progB = PROGS[(PROGS.indexOf(progA) + 3) % PROGS.length];
    this.theme = { basse0, gamme: GAMMES[nom], progA, progB, vMaj: nom === 'harmonique' || r() < 0.5, swing: 0.6 + r() * 0.08 };
  }
  _deg(i) { const g = this.theme.gamme; return g[mod(i, 7)] + 12 * Math.floor(i / 7); }
  _accordDe(d) { // demi-tons depuis la tonique : fondamentale, tierce, quinte, septième
    const n = [this._deg(d), this._deg(d + 2), this._deg(d + 4), this._deg(d + 6)];
    if (mod(d, 7) === 4 && this.theme.vMaj) { n[1] = n[0] + 4; n[3] = n[0] + 10; }
    return n;
  }
  _partition(b) {
    const boucle = Math.max(0, Math.floor(b / MESURE)), v = boucle >> 1, cle = v * 2 + (boucle & 1);
    let p = this.cache.get(cle);
    if (!p) {
      if (this.cache.size > 6) this.cache.clear();
      p = this._composer(v, boucle & 1);
      this.cache.set(cle, p);
    }
    return p;
  }
  _composer(v, deuxieme) {
    const th = this.theme, m = this.motif, b0 = th.basse0, sw = th.swing;
    const gv = this.graine + ':' + this.variante + ':' + v;
    const r = alea(hacher(gv));
    const prog = v % 4 === 2 ? th.progB : th.progA;
    const style = {
      melodie: r() < 0.85,
      octave: b0 < 42 && r() < 0.5 ? 12 : 0,
      comp: v === 0 || r() < 0.7 ? choisir(r, COMPS) : null,
      basse: r() < 0.65 ? 'marche' : 'pedale',
      caisseSeule: r() < 0.5, // certains coups sans grosse caisse (pas sur le premier temps)
      roulement: r() < 0.7, // petit roulement avant un silence
      fantome: r() < 0.5,
      arp: choisir(r, [[0, 1, 2, 3], [3, 2, 1, 0], [0, 2, 1, 3], [0, 1, 2, 1], [2, 0, 3, 1]]),
      aigu: choisir(r, [13, 14, 18, 22]),
    };
    const P = Array.from({ length: MESURE }, () => []);
    const ajoute = (k, e) => { if (m[k] !== '_') P[k].push(e); };
    const basseN = (o) => { let n = b0 + o; while (n > b0 + 9) n -= 12; while (n < b0 - 4) n += 12; return n; };
    const dans = (n, lo, hi) => { while (n < lo) n += 12; while (n > hi) n -= 12; return n; };

    for (let mes = 0; mes < 4; mes++) {
      const d = prog[mes], ac = this._accordDe(d), suiv = this._accordDe(prog[(mes + 1) % 4]);
      for (let j = 0; j < 4; j++) {
        const k = mes * 4 + j, tp = m[k];
        if (tp === '_') continue;
        // batterie : les coups dominent, les temps ordinaires sont à peine marqués
        const avantSilence = m[(k + 1) % MESURE] === '_';
        if (tp === 'X') {
          if (!(style.caisseSeule && k > 0 && m[k - 1] === 'X' && r() < 0.6)) ajoute(k, { i: 'kick', o: 0, d: 1, v: 1, c: 0 });
          ajoute(k, { i: 'caisse', o: 0, d: 1, v: 0.9, c: 0 });
        } else {
          // temps ordinaire : charleston et baguette sur le cercle, nets mais nettement sous un coup
          ajoute(k, { i: 'charley', o: 0, d: 0.3, v: j === 0 ? 1 : 0.85, c: 0 });
          ajoute(k, { i: 'rim', o: 0, d: 0.2, v: j === 0 ? 0.9 : 0.7, c: 0 });
          if (style.fantome && !avantSilence) ajoute(k, { i: 'charley', o: sw, d: 0.2, v: 0.35 + 0.1 * (v % 3), c: 0 });
        }
        if (style.roulement && avantSilence) [0.5, 0.75].forEach((o, q) => ajoute(k, { i: 'caisse', o, d: 0.25, v: 0.3 + 0.15 * q, c: 0 }));
        // contrebasse
        let bn = null; const bd = 0.92;
        if (style.basse === 'marche') {
          if (j === 0 || (tp === 'X' && j !== 3)) bn = ac[0];
          else if (j === 1) bn = r() < 0.5 ? ac[1] : ac[2];
          else if (j === 2) bn = r() < 0.6 ? ac[2] : ac[0] + 12;
          else bn = suiv[0] + (r() < 0.5 ? -1 : 1);
        } else bn = j === 2 && tp !== 'X' ? ac[2] : ac[0]; // pédale : une note par temps
        if (bn !== null) ajoute(k, { i: 'basse', o: 0, d: bd, n: basseN(bn), v: tp === 'X' ? 1 : j === 0 || j === 2 || style.basse === 'marche' ? 0.75 : 0.5, c: 0 });
        // poursuite : arpèges en doubles croches, charleston serré, basse en croches sur le contretemps
        ajoute(k, { i: 'basse', o: 0.5, d: 0.45, n: basseN(j & 1 ? ac[2] : ac[0]), v: 1, c: 2 });
        for (let q = 0; q < 4; q++) {
          const n = dans(b0 + 24 + ac[style.arp[q]], b0 + 22, b0 + 38);
          ajoute(k, { i: 'arpege', o: q / 4, d: 0.24, n, v: q === 0 ? 1 : 0.7, c: 2 });
          if (tp !== 'X' || q > 0) ajoute(k, { i: 'charley', o: q / 4, d: 0.2, v: [0.9, 0.5, 0.75, 0.5][q], c: 2 });
        }
      }
      // accompagnement (piano, voicing sans fondamentale)
      if (style.comp) for (const [j, o, dd] of style.comp) {
        const voic = [ac[1], ac[2], ac[3]].map((x) => dans(b0 + 12 + x, b0 + 15, b0 + 29));
        ajoute(mes * 4 + j, { i: 'accord', o: o === 'sw' ? sw : o, d: dd, n: voic, v: 0.7, c: 0 });
      }
      // nappe de cordes (tension) : une tenue par segment sans silence, dans la mesure
      for (let j = 0; j < 4; j++) {
        const k = mes * 4 + j;
        if (m[k] === '_' || (j > 0 && m[k - 1] !== '_')) continue;
        let len = 1; while (j + len < 4 && m[k + len] !== '_') len++;
        const coupe = m[mod(k + len, MESURE)] === '_';
        ajoute(k, { i: 'nappe', o: 0, d: len, n: [dans(b0 + 12 + ac[0], b0 + 7, b0 + 19), dans(b0 + 12 + ac[2], b0 + 14, b0 + 26), dans(b0 + 24 + ac[1], b0 + 22, b0 + 34)], v: 1, c: 1, r: coupe ? 0.012 : 0.09 });
        ajoute(k, { i: 'aigu', o: 0, d: len, n: b0 + 24 + ac[0] + style.aigu, v: 1, c: 1 });
      }
    }

    // mélodie : question (mesures 1-2), réponse (3 reprend le rythme de 1), cadence (4)
    if (style.melodie) {
      const base = b0 + 24 + style.octave;
      let i = r() < 0.5 ? 2 : 4;
      const chordIdx = (x, d) => { for (const e of [0, -1, 1, -2, 2, -3, 3]) if ([0, 2, 4].includes(mod(x + e - d, 7))) return x + e; return x; };
      const borner = (x) => Math.max(-2, Math.min(11, x));
      const cellules = [];
      const rd = deuxieme ? alea(hacher(gv + ':fin')) : r;
      for (let mes = 0; mes < 4; mes++) {
        const rr = mes === 3 ? rd : r;
        const d = prog[mes];
        for (let j = 0; j < 4; j++) {
          const k = mes * 4 + j;
          let cell = mes === 2 ? cellules[j] : tirer(rr, CELLULES);
          if (mes === 3 && j === 3) cell = 'rien';
          if (mes === 3 && j === 2) cell = 'blanche';
          if (mes === 0) cellules[j] = cell;
          if (m[k] === '_') continue;
          const notes = { rien: [], noire: [[0, 1]], croches: [[0, sw], [sw, 1 - sw]], contretemps: [[sw, 1.4 - sw]], blanche: [[0, 2]], triolet: [[0, 1 / 3], [1 / 3, 1 / 3], [2 / 3, 1 / 3]] }[cell];
          notes.forEach(([o, dd], q) => {
            i = borner(i + choisir(rr, [-2, -1, -1, 1, 1, 2, 0, 3, -3]));
            if (q === 0 && (j === 0 || m[k] === 'X')) i = chordIdx(i, d);
            if (mes === 3 && j === 2) i = chordIdx(i < 4 ? 0 : 7, 0);
            // sur la dominante rendue majeure, le 7e degré monte d'un demi-ton (tierce de l'accord)
            const sensible = th.vMaj && mod(d, 7) === 4 && mod(i, 7) === 6 ? 11 - th.gamme[6] : 0;
            P[k].push({ i: 'piano', o, d: dd, n: base + this._deg(i) + sensible, v: (m[k] === 'X' && q === 0 ? 0.95 : 0.75) + rr() * 0.15, c: 0 });
          });
        }
      }
    }
    return P;
  }
}
