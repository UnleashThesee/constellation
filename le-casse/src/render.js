// Le Casse — affichage « 2D HD » : sprites pixel art dans un décor 3D éclairé (Three.js).
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ATLAS } from './atlas.gen.js';
import { DX, DY, GS, G_P, G_D, G_M, M_INV, M_FIX, M_WAKE, M_KO, M_CHASE, lightGrid } from './engine.js';

const ELEV = (52 * Math.PI) / 180; // inclinaison de la caméra
const TILT = (26 * Math.PI) / 180; // inclinaison des sprites vers la caméra
const BAS = 0.3, HAUT = 0.92; // hauteurs de mur (devant / fond)
const SUB = 4; // résolution de la carte de lumière (texels par case)

// --- atlas -------------------------------------------------------------------
function uvOf(name) {
  const f = ATLAS.frames[name];
  if (!f) throw new Error('image inconnue : ' + name);
  const e = 0.03, x0 = f[0] * ATLAS.cell + 1, y0 = f[1] * ATLAS.cell + 1;
  return [(x0 + e) / ATLAS.w, 1 - (y0 + 16 - e) / ATLAS.h, (x0 + 16 - e) / ATLAS.w, 1 - (y0 + e) / ATLAS.h];
}

class Maillage {
  constructor() { this.p = []; this.n = []; this.u = []; this.i = []; }
  // a = bas-gauche, b = bas-droite, c = haut-droite, d = haut-gauche
  quad(a, b, c, d, nrm, name, vFrac = 1, rot = 0) {
    const k = this.p.length / 3;
    this.p.push(...a, ...b, ...c, ...d);
    for (let j = 0; j < 4; j++) this.n.push(...nrm);
    const [u0, v0, u1, v1f] = uvOf(name);
    const v1 = v0 + (v1f - v0) * vFrac;
    const uv = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
    for (let j = 0; j < 4; j++) this.u.push(...uv[(j + rot) % 4]);
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  boite(x0, z0, x1, z1, y0, y1, faces, vFrac = 1) {
    if (faces.py) this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], faces.py);
    if (faces.pz) this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], faces.pz, vFrac);
    if (faces.nz) this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], faces.nz, vFrac);
    if (faces.px) this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], faces.px, vFrac);
    if (faces.nx) this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], faces.nx, vFrac);
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setIndex(this.i);
    return g;
  }
}

function boxGeo(w, h, d, faces) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const order = ['px', 'nx', 'py', 'ny', 'pz', 'nz'];
  for (let f = 0; f < 6; f++) {
    const [u0, v0, u1, v1] = uvOf(faces[order[f]] || faces.all);
    for (let k = 0; k < 4; k++) {
      const j = f * 4 + k;
      uv.setXY(j, u0 + (u1 - u0) * uv.getX(j), v0 + (v1 - v0) * uv.getY(j));
    }
  }
  return g;
}

const hash = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const ease = (k) => k * k * (3 - 2 * k);

// --- post-traitement -----------------------------------------------------------
const FlouShader = {
  uniforms: { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2(1, 0) }, uMax: { value: 2.2 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uDir; uniform float uMax; varying vec2 vUv;
    void main(){
      float a = smoothstep(0.17, 0.46, abs(vUv.y - 0.5)) * uMax;
      vec4 c = texture2D(tDiffuse, vUv) * 0.227;
      c += (texture2D(tDiffuse, vUv + uDir * a * 1.0) + texture2D(tDiffuse, vUv - uDir * a * 1.0)) * 0.1945;
      c += (texture2D(tDiffuse, vUv + uDir * a * 2.0) + texture2D(tDiffuse, vUv - uDir * a * 2.0)) * 0.1216;
      c += (texture2D(tDiffuse, vUv + uDir * a * 3.0) + texture2D(tDiffuse, vUv - uDir * a * 3.0)) * 0.0541;
      c += (texture2D(tDiffuse, vUv + uDir * a * 4.0) + texture2D(tDiffuse, vUv - uDir * a * 4.0)) * 0.0162;
      gl_FragColor = c;
    }`,
};
const EtalonShader = {
  uniforms: { tDiffuse: { value: null }, uAlerte: { value: 0 }, uFondu: { value: 1 } },
  vertexShader: FlouShader.vertexShader,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uAlerte; uniform float uFondu; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(c, c * vec3(0.92, 0.98, 1.12), smoothstep(0.25, 0.0, l));   // ombres froides
      c = mix(c, c * vec3(1.08, 1.0, 0.9), smoothstep(0.3, 0.9, l));      // lumières chaudes
      vec2 q = vUv - 0.5;
      float v = smoothstep(0.85, 0.25, length(q * vec2(1.05, 1.25)));
      c *= mix(0.42, 1.0, v);
      c = mix(c, vec3(l * 1.3, l * 0.25, l * 0.2), uAlerte * (0.35 + 0.65 * (1.0 - v)));
      gl_FragColor = vec4(c * uFondu, 1.0);
    }`,
};

// =============================================================================
export class Vue {
  constructor(canvas, atlasImage) {
    this.canvas = canvas;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }));
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.15;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x05060b);
    this.camera = new THREE.PerspectiveCamera(26, 1, 0.5, 200);
    this.cible = new THREE.Vector3();
    this.regard = new THREE.Vector3();

    const tex = (this.atlas = new THREE.Texture(atlasImage));
    tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
    tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;

    // uniformes partagés (carte de lumière des règles)
    this.U = { map: { value: tex }, uLightA: { value: null }, uLightB: { value: null }, uMix: { value: 1 }, uGrid: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 } };
    this.matDecor = this.patch(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, metalness: 0, alphaTest: 0.5 }));
    this.matTapis = this.patch(new THREE.MeshStandardMaterial({ map: tex, roughness: 1, metalness: 0, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    this.matDehors = new THREE.MeshStandardMaterial({ map: tex, color: 0x4a5578, roughness: 1, metalness: 0 });
    this.matOmbre = new THREE.MeshDistanceMaterial({ map: tex, alphaTest: 0.5 });
    this.matNu = new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, toneMapped: false, side: THREE.DoubleSide });
    this.halo = this.texHalo();

    this.scene.add(new THREE.HemisphereLight(0x7f97e6, 0x1c2036, 1.25));
    const lune = new THREE.DirectionalLight(0x8fa6ff, 0.22);
    lune.position.set(-3, 6, 4);
    this.scene.add(lune);

    const comp = (this.composer = new EffectComposer(r));
    comp.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.34, 0.6, 0.95);
    comp.addPass(this.bloom);
    this.flouH = new ShaderPass(FlouShader); this.flouV = new ShaderPass(FlouShader);
    comp.addPass(this.flouH); comp.addPass(this.flouV);
    this.etalon = new ShaderPass(EtalonShader);
    comp.addPass(this.etalon);
    comp.addPass(new OutputPass());

    this.tweens = [];
    this.fx = [];
    this.niv = null;
    this.t = 0;
    this.ombres = 3;
    this.alerte = 0; this.alerteCible = 0;
    this.fondu = 0; this.fonduCible = 1;
    this.resize();
  }

  texHalo() {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  // Module l'éclairage physique par la carte de lumière des règles : ce qu'on voit est ce qui compte.
  patch(mat) {
    const U = this.U;
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uLightA = U.uLightA; sh.uniforms.uLightB = U.uLightB; sh.uniforms.uMix = U.uMix; sh.uniforms.uGrid = U.uGrid;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNrm;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvWNrm = normalize(mat3(modelMatrix) * objectNormal);');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform sampler2D uLightA;\nuniform sampler2D uLightB;\nuniform float uMix;\nuniform vec2 uGrid;\nvarying vec3 vWPos;\nvarying vec3 vWNrm;')
        .replace('#include <opaque_fragment>', `
          vec2 lp = (vWPos.xz + vWNrm.xz * 0.45) / uGrid;
          float lit = smoothstep(0.25, 0.75, mix(texture2D(uLightA, lp).r, texture2D(uLightB, lp).r, uMix));
          vec3 nuit = pow(diffuseColor.rgb, vec3(0.65)) * vec3(0.040, 0.058, 0.115);
          outgoingLight = outgoingLight * mix(0.20, 1.0, lit) + nuit * (1.0 - 0.6 * lit) + diffuseColor.rgb * vec3(0.26, 0.19, 0.10) * lit;
          #include <opaque_fragment>`);
    };
    return mat;
  }

  matSprite(min = 0) {
    const U = this.U;
    return new THREE.ShaderMaterial({
      uniforms: { map: U.map, uLightA: U.uLightA, uLightB: U.uLightB, uMix: U.uMix, uGrid: U.uGrid, uMin: { value: min }, uTint: { value: new THREE.Color(1, 1, 1) }, uFlash: { value: 0 } },
      vertexShader: `uniform vec2 uGrid; varying vec2 vUv; varying vec2 vLp;
        void main(){ vUv = uv; vLp = vec2(modelMatrix[3].x, modelMatrix[3].z) / uGrid; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform sampler2D map; uniform sampler2D uLightA; uniform sampler2D uLightB; uniform float uMix; uniform float uMin; uniform vec3 uTint; uniform float uFlash;
        varying vec2 vUv; varying vec2 vLp;
        void main(){
          vec4 t = texture2D(map, vUv);
          if (t.a < 0.5) discard;
          float l = smoothstep(0.25, 0.75, mix(texture2D(uLightA, vLp).r, texture2D(uLightB, vLp).r, uMix));
          l = max(l, uMin);
          vec3 c = t.rgb * mix(vec3(0.15, 0.20, 0.38), vec3(0.98, 0.90, 0.78), l) * uTint;
          gl_FragColor = vec4(mix(c, vec3(1.5, 1.4, 1.2), uFlash), 1.0);
        }`,
      side: THREE.DoubleSide,
    });
  }

  // Sprite debout, légèrement incliné vers la caméra, ancré par les pieds.
  sprite(name, size = 1, opts = {}) {
    const g = new THREE.PlaneGeometry(1, 1);
    g.translate(0, 0.5, 0);
    const m = new THREE.Mesh(g, opts.nu ? this.matNu : this.matSprite(opts.min || 0));
    m.scale.set(size, size, 1);
    m.rotation.x = -TILT;
    m.userData.frame = null;
    if (opts.ombre !== false && !opts.nu) { m.castShadow = true; m.customDistanceMaterial = this.matOmbre; }
    this.cadre(m, name, false);
    return m;
  }

  cadre(m, name, flip) {
    const key = name + (flip ? '<' : '');
    if (m.userData.frame === key) return;
    m.userData.frame = key;
    let [u0, v0, u1, v1] = uvOf(name);
    if (flip) [u0, u1] = [u1, u0];
    const uv = m.geometry.attributes.uv;
    uv.setXY(0, u0, v1); uv.setXY(1, u1, v1); uv.setXY(2, u0, v0); uv.setXY(3, u1, v0);
    uv.needsUpdate = true;
  }

  // ---------------------------------------------------------------------------
  charger(L) {
    if (this.niv) {
      this.scene.remove(this.niv.g);
      this.niv.g.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.isLight && o.shadow && o.shadow.map) o.shadow.map.dispose(); });
      for (const t of [this.U.uLightA.value, this.U.uLightB.value]) if (t) t.dispose();
    }
    this.tweens.length = 0; this.fx.length = 0;
    const def = L.def, deco = def.deco || {};
    const g = new THREE.Group();
    const N = (this.niv = { L, g, portes: [], lampes: [], caisses: [], butin: [], objets: [], gardes: [], joueur: null });
    const X = (t) => L.X[t] + 0.5, Z = (t) => L.Y[t] + 0.5;
    const at = (x, y) => (x < 0 || y < 0 || x >= L.w || y >= L.h ? -1 : y * L.w + x);
    const ins = (x, y) => { const t = at(x, y); return t >= 0 && L.inside[t] === 1; };
    const estMur = (x, y) => { const t = at(x, y); if (t < 0) return false; const c = L.ch[t]; return c === '#' || c === ' ' || c === 't' || c === 'u'; };
    const murVu = (x, y) => estMur(x, y) && L.ch[at(x, y)] !== ' ';
    const hMur = (x, y) => (ins(x, y - 1) ? BAS : HAUT);
    N.hMur = (t) => hMur(L.X[t], L.Y[t]);

    // sols
    const zones = (deco.zones || []).map(([r, nom]) => { const [x1, y1, x2, y2] = r.split(',').map(Number); return { x1, y1, x2, y2, nom }; });
    const sol = new Maillage(), tapis = new Maillage(), murs = new Maillage();
    const mursTex = { creme: ['marbre', 'marbre2'], brique: ['brique', 'brique2'], pierre: ['dalle', 'dalle2'], boiserie: ['m_bois', 'm_bois2'] }[deco.mur || 'pierre'];
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) {
      const t = at(x, y);
      if (L.inside[t]) {
        let nom = deco.sol || 'dalle';
        let z = null;
        for (const zz of zones) if (x >= zz.x1 && x <= zz.x2 && y >= zz.y1 && y <= zz.y2) z = zz;
        if (z && !z.nom.startsWith('tapis')) nom = z.nom;
        const v = hash(x, y, 1) < 0.5 ? nom : nom + '2';
        sol.quad([x, 0, y + 1], [x + 1, 0, y + 1], [x + 1, 0, y], [x, 0, y], [0, 1, 0], v, 1, Math.floor(hash(x, y, 2) * 2) * 2);
        if (z && z.nom.startsWith('tapis')) {
          const i = z.x1 === z.x2 ? 1 : x === z.x1 ? 0 : x === z.x2 ? 2 : 1;
          const j = z.y1 === z.y2 ? 1 : y === z.y1 ? 0 : y === z.y2 ? 2 : 1;
          tapis.quad([x, 0.004, y + 1], [x + 1, 0.004, y + 1], [x + 1, 0.004, y], [x, 0.004, y], [0, 1, 0], z.nom + (j * 3 + i));
        }
      } else if (murVu(x, y)) {
        const h = hMur(x, y);
        const f = { py: 'm_cap' };
        const face = (dx, dy) => { const v = murVu(x + dx, y + dy); return !v || hMur(x + dx, y + dy) < h; };
        const tx = mursTex[hash(x, y, 3) < 0.6 ? 0 : 1];
        if (face(0, 1)) f.pz = tx; if (face(0, -1)) f.nz = tx; if (face(1, 0)) f.px = tx; if (face(-1, 0)) f.nx = tx;
        murs.boite(x, y, x + 1, y + 1, 0, h, f, Math.min(1, h));
        // décor mural (tableaux, bannières) sur les murs du fond
        if (h === HAUT && ins(x, y + 1) && L.ch[t] === '#' && hash(x, y, 7) < 0.3) {
          const lst = deco.murs || ['tab1', 'tab3', 'tab2', 'tab4'];
          const nom = lst[Math.floor(hash(x, y, 8) * lst.length)];
          murs.quad([x + 0.2, 0.22, y + 1.012], [x + 0.8, 0.22, y + 1.012], [x + 0.8, 0.82, y + 1.012], [x + 0.2, 0.82, y + 1.012], [0, 0, 1], nom);
        }
      }
      const c = L.ch[t];
      if (c === 'B') murs.boite(x + 0.04, y + 0.08, x + 0.96, y + 0.92, 0, 1.05, { py: 'caisse_top', pz: 'etagere', nz: 'etagere2', px: 'm_bois', nx: 'm_bois' });
      else if (c === 'T') murs.boite(x + 0.08, y + 0.12, x + 0.92, y + 0.88, 0, 0.42, { py: 'table', pz: 'm_bois', nz: 'm_bois', px: 'm_bois', nx: 'm_bois' }, 0.42);
      else if (c === '=') murs.boite(x, y + 0.44, x + 1, y + 0.56, 0, 0.85, { pz: 'grille', nz: 'grille' });
      else if (c === 'M' || c === '%') murs.boite(x + 0.24, y + 0.24, x + 0.76, y + 0.76, 0, 0.42, { py: 'plat_pierre', pz: 'm_pierre', nz: 'm_pierre', px: 'm_pierre', nx: 'm_pierre' }, 0.5);
    }
    const mk = (b, mat, cast) => { const m = new THREE.Mesh(b.geo(), mat); m.receiveShadow = true; m.castShadow = cast; g.add(m); return m; };
    mk(sol, this.matDecor, false);
    if (tapis.i.length) mk(tapis, this.matTapis, false);
    mk(murs, this.matDecor, true);
    const dehors = new Maillage();
    for (let y = -7; y < L.h + 7; y++) for (let x = -10; x < L.w + 10; x++) {
      const t = at(x, y);
      if (t >= 0 && (L.inside[t] || murVu(x, y))) continue;
      dehors.quad([x, -0.01, y + 1], [x + 1, -0.01, y + 1], [x + 1, -0.01, y], [x, -0.01, y], [0, 1, 0], hash(x, y, 4) < 0.5 ? 'dalle' : 'dalle2', 1, Math.floor(hash(x, y, 6) * 4));
    }
    const md = new THREE.Mesh(dehors.geo(), this.matDehors); md.receiveShadow = true; g.add(md);
    const fond = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshBasicMaterial({ color: 0x06070d }));
    fond.rotation.x = -Math.PI / 2; fond.position.set(L.w / 2, -0.02, L.h / 2);
    g.add(fond);

    // sorties
    for (const e of L.exits) {
      let d = 2;
      for (let k = 0; k < 4; k++) { const q = L.nb[e * 4 + k]; if (q >= 0 && L.inside[q]) d = (k + 2) % 4; }
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ map: this.atlas, transparent: true, opacity: 0.5, color: 0x9fe8b0, depthWrite: false, toneMapped: false }));
      this.cadre(m, 'chevron', false);
      m.rotation.set(-Math.PI / 2, 0, -d * Math.PI / 2);
      m.position.set(X(e), 0.012, Z(e));
      m.userData.pulse = true;
      g.add(m);
      N.sortie = N.sortie || []; N.sortie.push(m);
    }

    // portes
    L.doors.forEach((dr) => {
      const x = L.X[dr.i], y = L.Y[dr.i];
      const horiz = !(estMur(x, y - 1) && estMur(x, y + 1));
      const fer = dr.init === 2;
      const nom = fer ? 'porte_fer' : 'porte';
      // deux vantaux qui se rabattent le long des montants, sans sortir de la case
      const vantaux = [];
      for (const cote of [0, 1]) {
        const piv = new THREE.Group();
        const geo = boxGeo(0.41, 0.8, horiz ? 0.17 : 0.3, { all: nom, py: nom, px: fer ? 'plat_pierre' : 'caisse_top', nx: fer ? 'plat_pierre' : 'caisse_top' });
        geo.translate(0.205, 0.4, 0);
        const pan = new THREE.Mesh(geo, this.matDecor);
        pan.castShadow = true; pan.receiveShadow = true;
        piv.add(pan);
        const o = cote ? 0.91 : 0.09;
        if (horiz) piv.position.set(x + o, 0, y + 0.5); else piv.position.set(x + 0.5, 0, y + o);
        const ferme = horiz ? (cote ? Math.PI : 0) : (cote ? Math.PI / 2 : -Math.PI / 2);
        const ouvert = horiz ? Math.PI / 2 : 0;
        g.add(piv);
        vantaux.push({ piv, ferme, ouvert });
      }
      N.portes.push({ vantaux, a: 0 });
    });

    // caisses
    L.crates.forEach(() => {
      const m = new THREE.Mesh(boxGeo(0.86, 0.8, 0.86, { all: 'caisse', py: 'caisse_top' }), this.matDecor);
      m.castShadow = true; m.receiveShadow = true;
      g.add(m);
      N.caisses.push({ m, x: 0, z: 0 });
    });

    // lampes
    L.lamps.forEach((lp) => {
      const o = { lp, k: 0, cible: 0, sprite: null, flamme: null, base: 3.2 * (0.75 + 0.22 * Math.sqrt(lp.r2)), ph: hash(L.X[lp.at], L.Y[lp.at], 5) * 10 };
      const li = (o.light = new THREE.PointLight(0xffb469, 0, Math.sqrt(lp.r2) + 2.2, 1.5));
      li.castShadow = true;
      li.shadow.mapSize.set(512, 512); li.shadow.bias = -0.003; li.shadow.normalBias = 0.03; li.shadow.camera.near = 0.08; li.shadow.camera.far = 14;
      let fx = X(lp.at), fy = 0.72, fz = Z(lp.at);
      if (lp.fixed) {
        o.sprite = this.sprite('lustre', 0.85, { min: 0.8, ombre: false });
        o.sprite.position.set(fx, 1.25, fz + 0.1);
        li.position.set(fx, 1.2, fz); fy = 1.55; fz += 0.12;
      } else if (lp.wall) {
        const bas = N.hMur(lp.at) === BAS;
        fx += DX[lp.dir] * 0.58; fz += DY[lp.dir] * 0.58;
        o.sprite = this.sprite('torche_off', 0.8, { min: 0.5, ombre: false });
        o.sprite.position.set(fx, bas ? 0.05 : 0.22, fz);
        li.position.set(X(lp.at) + DX[lp.dir] * 0.75, bas ? 0.75 : 0.9, Z(lp.at) + DY[lp.dir] * 0.75);
        fy = bas ? 0.62 : 0.8;
      } else {
        o.sprite = this.sprite('lampe_off', 0.95, { min: 0.45 });
        o.sprite.position.set(fx, 0, fz + 0.1);
        li.position.set(fx, 1.0, fz + 0.05); fy = 0.84; fz += 0.1;
      }
      const fl = (o.flamme = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.halo, color: new THREE.Color(2.6, 1.5, 0.55), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })));
      fl.position.set(fx, fy, fz + 0.04); fl.rotation.x = -TILT;
      g.add(o.sprite, li, fl);
      N.lampes.push(o);
    });

    // butin et objets
    const B = def.butin || { main: 'bague', bonus: 'bourse' };
    L.loot.forEach((lt) => {
      const m = this.sprite(lt.main ? B.main : B.bonus, lt.main ? 0.72 : 0.6, { min: lt.main ? 0.8 : 0.6 });
      const y0 = lt.solid ? 0.42 : 0.02;
      m.position.set(X(lt.i), y0, Z(lt.i) + 0.08);
      const halo = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: this.halo, color: lt.main ? new THREE.Color(0.9, 0.75, 0.3) : new THREE.Color(0.45, 0.4, 0.25), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      halo.rotation.x = -Math.PI / 2; halo.position.set(X(lt.i), y0 + 0.02, Z(lt.i));
      g.add(m, halo);
      N.butin.push({ m, halo, y0, vis: 1, ph: hash(L.X[lt.i], L.Y[lt.i], 9) * 6 });
    });
    L.items.forEach((it) => {
      const m = this.sprite(it.kind === 'key' ? 'cle' : 'fiole', 0.55, { min: 0.5 });
      m.position.set(X(it.i), 0.02, Z(it.i) + 0.08);
      g.add(m);
      N.objets.push({ m, vis: 1 });
    });

    // gardes
    L.guards.forEach((gd) => {
      const o = { base: gd.key ? 'gardecle' : 'garde', m: null, x: 0, z: 0, hop: 0, ko: 0 };
      o.m = this.sprite(o.base, 1.06);
      o.lanterne = new THREE.PointLight(0xffc27a, 1.5, 3.4, 1.4);
      o.bulle = this.sprite('bulle_q', 0.5, { nu: true });
      o.bulle.visible = false;
      o.chev = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: this.atlas, transparent: true, opacity: 0.9, color: 0xffd08a, depthWrite: false, toneMapped: false }));
      this.cadre(o.chev, 'chevron', false);
      o.chev.rotation.x = -Math.PI / 2;
      g.add(o.m, o.lanterne, o.bulle, o.chev);
      N.gardes.push(o);
    });

    // voleur
    const j = (N.joueur = { m: this.sprite('voleur', 1.02), x: 0, z: 0, hop: 0, d: 0, vis: 1 });
    g.add(j.m);
    j.fleches = [];
    for (let d = 0; d < 4; d++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: this.atlas, transparent: true, opacity: 0.9, color: 0xffe9a8, depthWrite: false, toneMapped: false }));
      this.cadre(m, 'chevron', false);
      m.rotation.set(-Math.PI / 2, 0, -d * Math.PI / 2);
      m.visible = false;
      g.add(m); j.fleches.push(m);
    }

    // poussières dans la lumière
    {
      const n = Math.round(L.w * L.h * 0.8), pos = new Float32Array(n * 3), ph = new Float32Array(n);
      for (let i = 0; i < n; i++) { pos[i * 3] = hash(i, 1, 11) * L.w; pos[i * 3 + 1] = 0.15 + hash(i, 2, 11) * 1.3; pos[i * 3 + 2] = hash(i, 3, 11) * L.h; ph[i] = hash(i, 4, 11) * 6.28; }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      pg.setAttribute('ph', new THREE.BufferAttribute(ph, 1));
      const U = this.U;
      const pm = new THREE.ShaderMaterial({
        uniforms: { uLightA: U.uLightA, uLightB: U.uLightB, uMix: U.uMix, uGrid: U.uGrid, uTime: U.uTime, uPx: { value: 1 } },
        vertexShader: `uniform sampler2D uLightA; uniform sampler2D uLightB; uniform float uMix; uniform vec2 uGrid; uniform float uTime; uniform float uPx; attribute float ph; varying float vA;
          void main(){ vec3 p = position; p.x += sin(uTime * 0.21 + ph) * 0.35; p.y += sin(uTime * 0.33 + ph * 1.7) * 0.18; p.z += cos(uTime * 0.17 + ph * 0.6) * 0.3;
            vec2 lp = p.xz / uGrid; float l = mix(texture2D(uLightA, lp).r, texture2D(uLightB, lp).r, uMix);
            vA = smoothstep(0.45, 0.95, l) * (0.16 + 0.14 * sin(uTime * 0.8 + ph * 3.0));
            vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPx * 34.0 / -mv.z; }`,
        fragmentShader: 'varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(vec3(1.6, 1.3, 0.9) * vA * smoothstep(0.5, 0.1, d), 1.0); }',
        transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      });
      N.poussiere = new THREE.Points(pg, pm);
      N.poussiere.frustumCulled = false;
      g.add(N.poussiere);
    }

    // carte de lumière
    const tw = L.w * SUB, th = L.h * SUB;
    const mkTex = () => { const t = new THREE.DataTexture(new Uint8Array(tw * th), tw, th, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
    this.U.uLightA.value = mkTex(); this.U.uLightB.value = mkTex();
    this.U.uGrid.value.set(L.w, L.h);
    N.tw = tw; N.th = th;

    this.scene.add(g);
    this.cible.set(L.w / 2, 0, L.h / 2);
    this.regard.copy(this.cible);
    this.cadrer();
    this.fondu = 0; this.fonduCible = 1; this.alerte = 0; this.alerteCible = 0;
  }

  // Carte de lumière lissée à partir de la grille logique.
  carteLumiere(S) {
    const N = this.niv, L = N.L, lg = lightGrid(L, S);
    const w = L.w, h = L.h, d = new Uint8Array(w * h);
    for (let t = 0; t < L.n; t++) {
      if (L.inside[t]) { d[t] = lg[t]; continue; }
      const x = L.X[t], y = L.Y[t];
      let v = 0;
      for (let dy = -1; dy <= 1 && !v; dy++) for (let dx = -1; dx <= 1; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx >= 0 && yy >= 0 && xx < w && yy < h && L.inside[yy * w + xx] && lg[yy * w + xx]) { v = 1; break; }
      }
      d[t] = v;
    }
    const tw = N.tw, th = N.th, a = new Float32Array(tw * th), b = new Float32Array(tw * th), out = new Uint8Array(tw * th);
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) a[y * tw + x] = d[((y / SUB) | 0) * w + ((x / SUB) | 0)];
    const K = [1, 2, 3, 2, 1];
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) { let s = 0; for (let k = -2; k <= 2; k++) s += K[k + 2] * a[y * tw + Math.min(tw - 1, Math.max(0, x + k))]; b[y * tw + x] = s / 9; }
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) { let s = 0; for (let k = -2; k <= 2; k++) s += K[k + 2] * b[Math.min(th - 1, Math.max(0, y + k)) * tw + x]; out[y * tw + x] = Math.round((s / 9) * 255); }
    return out;
  }

  majLumiere(S, instant) {
    const A = this.U.uLightA.value, B = this.U.uLightB.value;
    const neuf = this.carteLumiere(S);
    if (instant) { A.image.data.set(neuf); B.image.data.set(neuf); this.U.uMix.value = 1; } else {
      const k = this.U.uMix.value, a = A.image.data, b = B.image.data;
      for (let i = 0; i < a.length; i++) a[i] = a[i] + (b[i] - a[i]) * k;
      b.set(neuf);
      this.U.uMix.value = 0;
    }
    A.needsUpdate = true; B.needsUpdate = true;
  }

  // --- animations ----------------------------------------------------------------
  tween(dur, fn, delay = 0) { this.tweens.push({ t0: this.t + delay, dur: Math.max(1, dur), fn }); }
  finir() { for (const tw of this.tweens) tw.fn(1); this.tweens.length = 0; }

  // Place tout exactement dans l'état S.
  poser(S) {
    const N = this.niv, L = N.L;
    this.finir();
    for (const f of this.fx) this.niv.g.remove(f.m);
    this.fx.length = 0;
    N.joueur.x = L.X[S.p] + 0.5; N.joueur.z = L.Y[S.p] + 0.5; N.joueur.hop = 0; N.joueur.d = 2; N.joueur.vis = 1; N.joueur.dx = 0; N.joueur.dz = 0;
    N.gardes.forEach((o, gi) => { const p = S.g[gi * GS + G_P]; o.x = L.X[p] + 0.5; o.z = L.Y[p] + 0.5; o.hop = 0; o.ko = S.g[gi * GS + G_M] === M_KO ? 1 : 0; o.signe = null; o.flash = 0; });
    N.caisses.forEach((o, ci) => { o.x = L.X[S.cr[ci]] + 0.5; o.z = L.Y[S.cr[ci]] + 0.5; });
    N.portes.forEach((o, di) => { o.a = S.doors[di] === 1 ? 1 : 0; });
    N.lampes.forEach((o, li) => { o.k = o.cible = (S.lamps >> li) & 1; });
    N.butin.forEach((o, k) => { o.vis = (S.loot >> k) & 1 ? 0 : 1; });
    N.objets.forEach((o, k) => { o.vis = (S.items >> k) & 1 ? 0 : 1; });
    this.majCailloux(S, -1);
    this.S = S;
    this.majLumiere(S, true);
    this.alerteCible = this.tension(S);
    this.viser(false);
    this.ombres = 4;
  }

  // Cailloux posés par terre : autant de sprites que nécessaire, replacés à chaque tour.
  majCailloux(S, sauf) {
    const N = this.niv, L = N.L;
    if (!N.cailloux) N.cailloux = [];
    let k = 0;
    for (const t of S.sf) {
      if (t === sauf) { sauf = -1; continue; }
      let m = N.cailloux[k];
      if (!m) { m = this.sprite('caillou', 0.5, { min: 0.5 }); N.g.add(m); N.cailloux[k] = m; }
      const dec = (k % 3) * 0.12 - 0.12;
      m.position.set(L.X[t] + 0.5 + dec, 0.02, L.Y[t] + 0.58 + dec * 0.5);
      m.visible = true;
      k++;
    }
    for (; k < N.cailloux.length; k++) N.cailloux[k].visible = false;
  }

  // 0 : calme ; 0,45 : un garde est à nos trousses ; 1 : pris
  tension(S) {
    if (S.status === 1) return 1;
    for (let o = 0; o < S.g.length; o += GS) if (S.g[o + G_M] === M_CHASE) return 0.45;
    return 0;
  }

  // Anime la transition vers S à partir des événements du tour.
  jouer(S, ev, dur) {
    const N = this.niv, L = N.L;
    this.finir();
    const j = N.joueur;
    const cx = (t) => L.X[t] + 0.5, cz = (t) => L.Y[t] + 0.5;
    const glisse = (o, x1, z1, hop) => {
      const x0 = o.x, z0 = o.z;
      if (x0 === x1 && z0 === z1) return;
      this.tween(dur, (k) => { const e = ease(k); o.x = x0 + (x1 - x0) * e; o.z = z0 + (z1 - z0) * e; o.hop = hop * Math.sin(Math.PI * k); });
    };
    const elan = (d, amp = 0.22) => { if (d === undefined || d < 0) return; j.d = d; this.tween(dur, (k) => { const s = Math.sin(Math.PI * k) * amp; j.dx = DX[d] * s; j.dz = DY[d] * s; }); };
    const vias = {};
    let vol = -1;
    for (const e of ev) {
      switch (e.type) {
        case 'move': j.d = e.dir; break;
        case 'nope': elan(e.dir, 0.12); break;
        case 'ko': elan(e.dir, 0.3); N.gardes[e.gi].flash = 1; this.tween(dur * 2, (k) => { N.gardes[e.gi].flash = 1 - k; }); break;
        case 'unlock': case 'loot': case 'push': if (e.dir !== undefined && e.type !== 'push') elan(e.dir); break;
        case 'door': if (e.by === 'p') elan(e.dir, 0.15); break;
        case 'lamp': if (e.by === 'p' && !e.far) elan(e.dir, 0.2); break;
        case 'steal': elan(e.dir, 0.28); break;
        case 'gmove': if (e.via >= 0) vias[e.gi] = e.via; break;
        case 'spot': this.signe(e.gi, 'bulle_x', 1100); N.gardes[e.gi].flash = 0.8; this.tween(380, (k) => { N.gardes[e.gi].flash = 0.8 * (1 - k); }); for (const gi of e.heard) this.signe(gi, 'bulle_q', 900); break;
        case 'throw': {
          j.d = e.dir; vol = e.to;
          const m = this.sprite('caillou', 0.4, { min: 0.6 });
          N.g.add(m);
          const x0 = cx(e.from), z0 = cz(e.from), x1 = cx(e.to), z1 = cz(e.to);
          const f = { m }; this.fx.push(f);
          this.tween(dur * 1.3, (k) => { m.position.set(x0 + (x1 - x0) * k, 0.45 + Math.sin(Math.PI * k) * 0.8 - 0.4 * k, z0 + (z1 - z0) * k); if (k >= 1) { N.g.remove(m); this.fx.splice(this.fx.indexOf(f), 1); } });
          break;
        }
        case 'noise': this.onde(cx(e.at), cz(e.at), e.r, dur); for (const gi of e.heard) this.signe(gi, 'bulle_q', 900); break;
        case 'notice': this.signe(e.gi, 'bulle_x', 900); break;
        case 'wake': N.gardes[e.gi].flash = 0.7; this.tween(400, (k) => { N.gardes[e.gi].flash = 0.7 * (1 - k); }); break;
        case 'caught': this.rayon(e.gi, S); this.signe(e.gi, 'bulle_x', 1e9); break;
        default: break;
      }
    }
    glisse(j, cx(S.p), cz(S.p), 0.1);
    N.gardes.forEach((o, gi) => {
      const p = S.g[gi * GS + G_P];
      if (vias[gi] === undefined) return;
      // course : deux cases dans le tour, en passant par la case intermédiaire
      const x0 = o.x, z0 = o.z, xm = cx(vias[gi]), zm = cz(vias[gi]), x1 = cx(p), z1 = cz(p);
      this.tween(dur, (k) => { const a = k < 0.5 ? k * 2 : 1, b = k < 0.5 ? 0 : (k - 0.5) * 2; o.x = x0 + (xm - x0) * a + (x1 - xm) * b; o.z = z0 + (zm - z0) * a + (z1 - zm) * b; o.hop = 0.09 * Math.abs(Math.sin(2 * Math.PI * k)); });
    });
    N.gardes.forEach((o, gi) => { const p = S.g[gi * GS + G_P]; if (vias[gi] === undefined) glisse(o, cx(p), cz(p), 0.06); const ko = S.g[gi * GS + G_M] === M_KO ? 1 : 0; if (ko !== o.ko) { const k0 = o.ko; this.tween(dur * 1.5, (k) => { o.ko = k0 + (ko - k0) * ease(k); }); } });
    N.caisses.forEach((o, ci) => { const x1 = cx(S.cr[ci]), z1 = cz(S.cr[ci]); const x0 = o.x, z0 = o.z; if (x0 !== x1 || z0 !== z1) this.tween(dur, (k) => { const e = ease(k); o.x = x0 + (x1 - x0) * e; o.z = z0 + (z1 - z0) * e; }); });
    N.portes.forEach((o, di) => { const a1 = S.doors[di] === 1 ? 1 : 0, a0 = o.a; if (a0 !== a1) this.tween(dur * 1.4, (k) => { o.a = a0 + (a1 - a0) * ease(k); }); });
    N.lampes.forEach((o, li) => { o.cible = (S.lamps >> li) & 1; });
    N.butin.forEach((o, k) => { const v = (S.loot >> k) & 1 ? 0 : 1; if (v !== o.vis) this.tween(dur * 1.6, (q) => { o.vis = 1 - q; }); });
    N.objets.forEach((o, k) => { const v = (S.items >> k) & 1 ? 0 : 1; if (v !== o.vis) this.tween(dur, (q) => { o.vis = 1 - q; }); });
    this.majCailloux(S, vol);
    if (vol >= 0) this.tween(dur * 1.3, (k) => { if (k >= 1) this.majCailloux(this.S, -1); });
    if (S.status === 2) this.tween(dur * 2.5, (k) => { j.vis = 1 - k; }, dur * 0.6);
    this.S = S;
    this.majLumiere(S, false);
    const m0 = 0;
    this.tween(dur, (k) => { this.U.uMix.value = m0 + (1 - m0) * k; });
    this.alerteCible = this.tension(S);
    this.ombres = 3;
  }

  signe(gi, nom, ms) { const o = this.niv.gardes[gi]; o.signe = nom; o.signeFin = this.t + ms; }

  onde(x, z, r, dur) {
    const N = this.niv;
    const m = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 1.1, 0.8), transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, 0.03, z);
    N.g.add(m);
    const f = { m }; this.fx.push(f);
    const R = 0.6 + r * 0.42;
    this.tween(Math.max(520, dur * 3), (k) => { const s = 0.2 + R * Math.sqrt(k); m.scale.set(s, s, s); m.material.opacity = 0.75 * (1 - k); if (k >= 1) { N.g.remove(m); m.geometry.dispose(); const i = this.fx.indexOf(f); if (i >= 0) this.fx.splice(i, 1); } });
  }

  rayon(gi, S) {
    const N = this.niv, L = N.L, gp = S.g[gi * GS + G_P];
    const a = new THREE.Vector3(L.X[gp] + 0.5, 0.62, L.Y[gp] + 0.5), b = new THREE.Vector3(L.X[S.p] + 0.5, 0.5, L.Y[S.p] + 0.5);
    const len = Math.max(0.01, a.distanceTo(b));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.09), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.9, 0.5), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false, side: THREE.DoubleSide }));
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.scale.x = len;
    m.rotation.order = 'YXZ';
    m.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x);
    m.rotation.x = -Math.PI / 2 + 0.6;
    N.g.add(m);
    this.fx.push({ m });
  }

  viser(on) { const j = this.niv && this.niv.joueur; if (j) { j.vise = !!on; } }

  // --- boucle --------------------------------------------------------------------
  cadrer() {
    if (!this.niv) return;
    const L = this.niv.L, cam = this.camera;
    const dir = new THREE.Vector3(0, Math.sin(ELEV), Math.cos(ELEV));
    const c = new THREE.Vector3(L.w / 2, 0, L.h / 2 + 0.2);
    const pts = [];
    for (const x of [0, L.w]) for (const z of [0, L.h]) { pts.push(new THREE.Vector3(x, 0, z)); pts.push(new THREE.Vector3(x, HAUT + 0.3, z)); }
    const mx = 0.95, haut = 0.64, bas = -0.62;
    const ok = (d) => {
      cam.position.copy(c).addScaledVector(dir, d); cam.lookAt(c); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
      for (const p of pts) { const q = p.clone().project(cam); if (Math.abs(q.x) > mx || q.y > haut || q.y < bas) return false; }
      return true;
    };
    let lo = 4, hi = 120;
    for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (ok(mid)) hi = mid; else lo = mid; }
    this.dist = hi; this.dirCam = dir; this.centre = c;
    this.regard.copy(c);
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    const pr = this.renderer.getPixelRatio();
    this.flouH.uniforms.uDir.value.set(1 / (w * pr), 0); this.flouV.uniforms.uDir.value.set(0, 1 / (h * pr));
    this.flouH.uniforms.uMax.value = this.flouV.uniforms.uMax.value = 2.3 * pr * Math.max(0.6, h / 900);
    this.pxScale = h * pr / 900;
    this.cadrer();
    this.ombres = 3;
  }

  frame(now) {
    const dt = Math.min(0.1, (now - this.t) / 1000 || 0);
    this.t = now;
    const N = this.niv;
    if (!N || !this.S) return;
    const L = N.L, S = this.S, time = now / 1000;
    this.U.uTime.value = time;
    // tweens
    let actif = this.tweens.length > 0;
    for (let i = 0; i < this.tweens.length; i++) {
      const tw = this.tweens[i];
      const k = (now - tw.t0) / tw.dur;
      if (k < 0) continue;
      tw.fn(Math.min(1, k));
      if (k >= 1) { const j = this.tweens.indexOf(tw); if (j >= 0) this.tweens.splice(j, 1); i--; }
    }
    // voleur
    const j = N.joueur;
    j.m.position.set(j.x + (j.dx || 0), j.hop, j.z + 0.1 + (j.dz || 0));
    this.cadre(j.m, j.d === 0 ? 'voleur_dos' : j.d === 2 ? 'voleur' : 'voleur_cote', j.d === 3);
    j.m.visible = j.vis > 0.02;
    j.m.scale.set(1.02 * (0.4 + 0.6 * j.vis), 1.02 * j.vis, 1);
    j.fleches.forEach((m, d) => { m.visible = !!j.vise; if (j.vise) { const o = 0.72 + 0.06 * Math.sin(time * 7); m.position.set(j.x + DX[d] * o, 0.03, j.z + DY[d] * o); } });
    // gardes
    N.gardes.forEach((o, gi) => {
      const d = S.g[gi * GS + G_D], mode = S.g[gi * GS + G_M];
      const m = o.m;
      this.cadre(m, o.base + (d === 0 ? '_dos' : d === 2 ? '' : '_cote'), d === 3);
      m.rotation.z = -o.ko * Math.PI / 2;
      m.position.set(o.x - o.ko * 0.42, o.hop + o.ko * 0.34, o.z + 0.1);
      m.material.uniforms.uFlash.value = o.flash || 0;
      m.material.uniforms.uTint.value.setScalar(1 - 0.25 * o.ko);
      o.lanterne.position.set(o.x + DX[d] * 0.2, 0.7, o.z + 0.2 + DY[d] * 0.2);
      o.lanterne.intensity = (1 - o.ko) * (1.5 + 0.12 * Math.sin(time * 9 + gi * 2));
      o.chev.visible = o.ko < 0.5;
      o.chev.position.set(o.x + DX[d] * 0.46, 0.02, o.z + DY[d] * 0.46);
      o.chev.rotation.z = -d * Math.PI / 2;
      let signe = null;
      if (o.signe && now < o.signeFin) signe = o.signe;
      else if (mode === M_KO) signe = 'bulle_z'; else if (mode === M_INV) signe = 'bulle_q'; else if (mode === M_FIX || mode === M_WAKE || mode === M_CHASE) signe = 'bulle_x';
      o.bulle.visible = !!signe;
      if (signe) { this.cadre(o.bulle, signe, false); o.bulle.position.set(o.x - o.ko * 0.2, 0.95 - o.ko * 0.35 + 0.05 * Math.sin(time * 4 + gi), o.z - 0.25); }
    });
    N.caisses.forEach((o) => o.m.position.set(o.x, 0.4, o.z));
    N.portes.forEach((o) => { for (const v of o.vantaux) v.piv.rotation.y = v.ferme + (v.ouvert - v.ferme) * o.a * 0.96; });
    // lampes
    N.lampes.forEach((o) => {
      o.k += (o.cible - o.k) * Math.min(1, dt * 12);
      const fl = 0.9 + 0.07 * Math.sin(time * 11 + o.ph) + 0.05 * Math.sin(time * 23.7 + o.ph * 2) + 0.03 * Math.sin(time * 5.3 + o.ph);
      o.light.intensity = o.base * o.k * fl;
      const on = o.cible > 0.5;
      if (o.lp.wall) this.cadre(o.sprite, on ? (Math.floor(time * 7 + o.ph) % 2 ? 'torche_on1' : 'torche_on2') : 'torche_off', false);
      else if (!o.lp.fixed) this.cadre(o.sprite, on ? 'lampe_on' : 'lampe_off', false);
      o.sprite.material.uniforms.uMin.value = o.lp.fixed ? 0.8 : 0.35 + 0.55 * o.k;
      o.flamme.material.opacity = (o.lp.fixed ? 0.32 : 0.5) * o.k * fl;
      const s = (o.lp.fixed ? 1.1 : 0.8) * (0.9 + 0.2 * fl);
      o.flamme.scale.set(s, s, 1);
    });
    N.butin.forEach((o) => {
      o.m.visible = o.vis > 0.02;
      o.m.position.y = o.y0 + 0.05 + 0.04 * Math.sin(time * 2.2 + o.ph) + (1 - o.vis) * 0.7;
      o.halo.material.opacity = (0.32 + 0.12 * Math.sin(time * 2.2 + o.ph)) * o.vis;
    });
    N.objets.forEach((o) => { o.m.visible = o.vis > 0.02; o.m.scale.setScalar(0.55 * o.vis); });
    if (N.sortie) for (const m of N.sortie) m.material.opacity = 0.32 + 0.2 * Math.sin(time * 2.6);
    N.poussiere.material.uniforms.uPx.value = this.pxScale * (26 / this.dist) * 3.2;

    // caméra : cadre tout le niveau, léger suivi du voleur
    this.regard.lerp(new THREE.Vector3(this.centre.x + (j.x - this.centre.x) * 0.08, 0, this.centre.z + (j.z - this.centre.z) * 0.08), Math.min(1, dt * 3));
    const tremble = this.alerteCible >= 1 && this.alerte > 0.02 && this.alerte < 0.9 ? (1 - this.alerte) * 0.05 : 0;
    this.camera.position.copy(this.regard).addScaledVector(this.dirCam, this.dist);
    this.camera.position.x += Math.sin(time * 61) * tremble; this.camera.position.y += Math.cos(time * 53) * tremble;
    this.camera.lookAt(this.regard);

    this.alerte += (this.alerteCible - this.alerte) * Math.min(1, dt * 6);
    this.fondu += (this.fonduCible - this.fondu) * Math.min(1, dt * 5);
    this.etalon.uniforms.uAlerte.value = this.alerte * 0.55;
    this.etalon.uniforms.uFondu.value = this.fondu;

    if (actif || this.ombres > 0) { this.renderer.shadowMap.needsUpdate = true; if (!actif) this.ombres--; }
    this.composer.render();
  }
}
