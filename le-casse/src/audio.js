// Sons : échantillons CC0 (Kenney) embarqués + quelques notes synthétisées.
import pas1 from '../assets/sfx/pas1.mp3';
import pas2 from '../assets/sfx/pas2.mp3';
import pas3 from '../assets/sfx/pas3.mp3';
import porte_o from '../assets/sfx/porte_o.mp3';
import porte_g from '../assets/sfx/porte_g.mp3';
import porte_f from '../assets/sfx/porte_f.mp3';
import verrou from '../assets/sfx/verrou.mp3';
import lampe from '../assets/sfx/lampe.mp3';
import butin from '../assets/sfx/butin.mp3';
import butin2 from '../assets/sfx/butin2.mp3';
import objet from '../assets/sfx/objet.mp3';
import lancer from '../assets/sfx/lancer.mp3';
import caillou from '../assets/sfx/caillou.mp3';
import chute from '../assets/sfx/chute.mp3';
import coup from '../assets/sfx/coup.mp3';
import caisse from '../assets/sfx/caisse.mp3';
import alerte from '../assets/sfx/alerte.mp3';
import refus from '../assets/sfx/refus.mp3';
import saut from '../assets/sfx/saut.mp3';
import porte_f2 from '../assets/sfx/porte_f2.mp3';

const SRC = { pas1, pas2, pas3, porte_o, porte_g, porte_f, verrou, lampe, butin, butin2, objet, lancer, caillou, chute, coup, caisse, alerte, refus, saut, porte_f2 };

function octets(dataUrl) {
  const b = atob(dataUrl.slice(dataUrl.indexOf(',') + 1));
  const u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return u.buffer;
}

export class Sons {
  constructor() { this.ctx = null; this.buf = {}; this.muet = false; this.pas = 0; }
  // À appeler sur un geste de l'utilisateur (les navigateurs l'exigent).
  reveil() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.gain = this.ctx.createGain();
      this.gain.gain.value = 0.8;
      this.gain.connect(this.ctx.destination);
      for (const [k, url] of Object.entries(SRC)) {
        try { this.ctx.decodeAudioData(octets(url), (b) => { this.buf[k] = b; }, () => {}); } catch (e) { /* format non pris en charge */ }
      }
    } catch (e) { this.ctx = null; }
  }
  jouer(nom, vol = 1, delai = 0, taux = 1) {
    if (this.muet || !this.ctx || !this.buf[nom]) return;
    const s = this.ctx.createBufferSource();
    s.buffer = this.buf[nom];
    s.playbackRate.value = taux;
    const g = this.ctx.createGain();
    g.gain.value = vol;
    s.connect(g); g.connect(this.gain);
    s.start(this.ctx.currentTime + delai / 1000);
  }
  marche() { this.pas = (this.pas + 1) % 3; this.jouer('pas' + (this.pas + 1), 0.55, 0, 0.95 + 0.1 * this.pas); }
  note(freq, t0, dur, type = 'triangle', vol = 0.16) {
    if (this.muet || !this.ctx) return;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(), t = this.ctx.currentTime + t0;
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g); g.connect(this.gain);
    o.start(t); o.stop(t + dur + 0.05);
  }
  victoire() { [392, 494, 587, 784, 988].forEach((f, i) => this.note(f, i * 0.09, 0.5)); this.note(1175, 0.5, 0.9, 'sine', 0.12); }
  repere() { this.jouer('alerte', 0.7); this.note(196, 0, 0.7, 'sawtooth', 0.1); this.note(207.6, 0.02, 0.8, 'sawtooth', 0.1); this.note(98, 0.05, 1.0, 'square', 0.07); }
  alarme() { this.jouer('alerte', 0.5); this.note(740, 0, 0.1, 'square', 0.06); this.note(988, 0.08, 0.22, 'square', 0.06); }
  doute() { this.note(660, 0, 0.12, 'sine', 0.1); this.note(880, 0.09, 0.18, 'sine', 0.1); }
  eveil() { this.note(880, 0, 0.1, 'square', 0.05); this.note(1320, 0.07, 0.16, 'square', 0.05); }
  // souffle (fumigène) : un bruit blanc filtré qui retombe
  souffle(dur = 0.9, vol = 0.22) {
    if (this.muet || !this.ctx) return;
    const c = this.ctx, n = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    let x = 12345;
    for (let i = 0; i < n; i++) { x = (x * 1103515245 + 12345) & 0x7fffffff; d[i] = (x / 0x3fffffff - 1) * (1 - i / n); }
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = b; f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.6; g.gain.value = vol;
    s.connect(f); f.connect(g); g.connect(this.gain); s.start();
  }
  cherche() { this.note(520, 0, 0.1, 'square', 0.05); this.note(620, 0.08, 0.14, 'square', 0.05); }
  perdu() { this.note(392, 0, 0.16, 'sine', 0.09); this.note(294, 0.12, 0.3, 'sine', 0.09); }
  sirene() { this.jouer('alerte', 0.6); for (let i = 0; i < 4; i++) { this.note(880, i * 0.22, 0.12, 'square', 0.06); this.note(660, i * 0.22 + 0.11, 0.12, 'square', 0.06); } }
  menu() { this.note(520, 0, 0.08, 'sine', 0.07); }
}
