// Le Casse — affichage « 2D HD » : sprites pixel art dans un décor 3D en relief, éclairé (Three.js).
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ATLAS } from './atlas.gen.js';
import { DX, DY, GS, G_P, G_D, G_M, M_INV, M_FIX, M_WAKE, M_KO, M_CHASE, M_SHUT, lightGrid, effH, lampeOn, soundReach } from './engine.js';

const ELEV = (55 * Math.PI) / 180; // inclinaison de la caméra
const TILT = (24 * Math.PI) / 180; // inclinaison des sprites vers la caméra
const HU = 0.5; // hauteur d'un niveau (meuble bas = 1 niveau, mur = 2 niveaux)
const SUB = 4; // résolution de la carte de lumière (texels par case)
const N_OMBRE = 5, N_SIMPLE = 7; // lampes rendues en vraies lumières (les plus proches)
// Paliers de qualité, du plus léger au plus riche. px : nombre maximal de pixels calculés ; ombre / simple : lampes
// rendues en vraies lumières (avec / sans ombres portées) ; lune : taille de la carte d'ombres de la lune.
// D'un palier à l'autre c'est surtout la résolution qui change : le nombre de lumières (qui oblige à recompiler
// les shaders, donc un à-coup) ne change qu'entre 2 et 3 et entre 4 et 5.
// La lecture du jeu n'en dépend pas : la carte de lumière des règles est dessinée à tous les paliers.
const QUALITES = [
  { px: 0.5e6, ombre: 0, simple: 4, lune: 1024, bloom: false, lanternes: false },
  { px: 0.8e6, ombre: 0, simple: 4, lune: 1024, bloom: true, lanternes: false },
  { px: 1.2e6, ombre: 0, simple: 4, lune: 2048, bloom: true, lanternes: false },
  { px: 1.3e6, ombre: 2, simple: 4, lune: 2048, bloom: true, lanternes: true },
  { px: 1.9e6, ombre: 2, simple: 4, lune: 2048, bloom: true, lanternes: true },
  { px: 2.8e6, ombre: 4, simple: 7, lune: 2048, bloom: true, lanternes: true },
];
export const Q_MAX = QUALITES.length - 1;
const ZOOMS = [14, 22]; // distances de caméra (puis vue d'ensemble)
const HAUT = new THREE.Vector3(0, 1, 0);
const DUREE = 280; // durée de référence par défaut des animations d'un tour (ms)
// marqueurs de visée : couleur de l'anneau et icône
const APERCU = { caillou: [0xfff0c0, 'caillou'], fumee: [0xb4c4e0, 'bombe'], grappin: [0xe8b46c, 'grappin'], arrache: [0xffcc40, 'grappin'], saut: [0x8fe0ff, null] };

// --- atlas -------------------------------------------------------------------
function uvOf(name) {
  const f = ATLAS.frames[name];
  if (!f) throw new Error('image inconnue : ' + name);
  const e = 0.03, x0 = f[0] * ATLAS.cell + 1, y0 = f[1] * ATLAS.cell + 1;
  return [(x0 + e) / ATLAS.w, 1 - (y0 + 16 - e) / ATLAS.h, (x0 + 16 - e) / ATLAS.w, 1 - (y0 + e) / ATLAS.h];
}

class Maillage {
  constructor() { this.p = []; this.n = []; this.u = []; this.i = []; this.c = []; this.teinte = [1, 1, 1]; }
  // a = bas-gauche, b = bas-droite, c = haut-droite, d = haut-gauche
  quad(a, b, c, d, nrm, name, vFrac = 1, rot = 0) {
    const k = this.p.length / 3;
    this.p.push(...a, ...b, ...c, ...d);
    for (let j = 0; j < 4; j++) { this.n.push(...nrm); this.c.push(...this.teinte); }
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
    while (this.c.length < this.p.length) this.c.push(1);
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.i);
    return g;
  }
}

function boxGeo(w, h, d, faces) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(uv.count * 3).fill(1), 3));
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
const lerp = (a, b, k) => a + (b - a) * k;

// Répliques des gardes (ambiance : elles ne décrivent que ce qu'on voit déjà).
const REPLIQUES = {
  spot: ['Halte !', 'Hé ! Toi, là !', 'Au voleur !', 'Qui va là ?!'],
  heard: ['Hein ?', 'C\'était quoi ?', 'Tu as entendu ?', 'Hm ?'],
  lamp: ['Qui a touché à ça ?', 'Tiens, la lumière…', 'Encore cette lampe.'],
  door: ['Cette porte…', 'Qui a laissé ouvert ?', 'On ferme derrière soi !'],
  body: ['Hé ! Debout !', 'Qu\'est-ce que… ?!'],
  search: ['Par là !', 'Il a filé par ici !', 'Reviens ici !'],
  lost: ['Envolé…', 'Il est passé où ?', 'Sûrement un rat.', 'Bah. Rien.'],
  alarm: ['Le butin ! ALERTE !', 'On nous a volés !'],
  wake: ['Aïe, ma tête…', 'Hein ? Quoi ?'],
  caught: ['Je te tiens !', 'Fini de courir.', 'Pris la main dans le sac !'],
};

// --- post-traitement -----------------------------------------------------------
const FlouShader = {
  uniforms: { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2(1, 0) }, uMax: { value: 2.2 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uDir; uniform float uMax; varying vec2 vUv;
    void main(){
      float a = smoothstep(0.2, 0.48, abs(vUv.y - 0.5)) * uMax;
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
      c = mix(c, c * vec3(0.9, 0.98, 1.14), smoothstep(0.25, 0.0, l));   // ombres froides
      c = mix(c, c * vec3(1.08, 1.0, 0.9), smoothstep(0.3, 0.9, l));     // lumières chaudes
      vec2 q = vUv - 0.5;
      float v = smoothstep(0.9, 0.3, length(q * vec2(1.05, 1.25)));
      c *= mix(0.5, 1.0, v);
      c = mix(c, vec3(l * 1.3, l * 0.25, l * 0.2), uAlerte * (0.35 + 0.65 * (1.0 - v)));
      gl_FragColor = vec4(c * uFondu, 1.0);
      // dernière passe : rendu des tons et espace de couleur faits ici (pas de passe de sortie séparée)
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

// =============================================================================
export class Vue {
  constructor(canvas, atlasImage, bulles) {
    this.canvas = canvas;
    this.bullesEl = bulles || null;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }));
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.2;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x070a14);
    this.camera = new THREE.PerspectiveCamera(26, 1, 0.5, 260);
    this.regard = new THREE.Vector3();
    this.v3 = new THREE.Vector3();

    const tex = (this.atlas = new THREE.Texture(atlasImage));
    tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
    tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;

    // uniformes partagés (carte de lumière des règles)
    this.U = { map: { value: tex }, uLightA: { value: null }, uLightB: { value: null }, uMix: { value: 1 }, uGrid: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 } };
    this.matDecor = this.patch(new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, vertexColors: true }));
    this.matTapis = this.patch(new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    this.matLoin = new THREE.MeshLambertMaterial({ map: tex, color: 0x5a6a8c, alphaTest: 0.5, side: THREE.DoubleSide });
    this.matOmbre = new THREE.MeshDistanceMaterial({ map: tex, alphaTest: 0.5 });
    this.matOmbreDir = new THREE.MeshDepthMaterial({ map: tex, alphaTest: 0.5, depthPacking: THREE.RGBADepthPacking });
    this.matNu = new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, toneMapped: false, side: THREE.DoubleSide });
    this.halo = this.texHalo();

    this.scene.add(new THREE.HemisphereLight(0x9097b6, 0x282a36, 1.05));
    const lune = (this.lune = new THREE.DirectionalLight(0xb6c0e4, 0.62));
    lune.castShadow = true;
    lune.shadow.mapSize.set(2048, 2048); lune.shadow.bias = -0.0015; lune.shadow.normalBias = 0.04;
    lune.shadow.autoUpdate = false; // chaque carte d'ombres n'est redessinée que si quelque chose a bougé près d'elle (majOmbres)
    this.scene.add(lune, lune.target);

    // lumières des lampes : un petit lot réaffecté aux lampes les plus proches de la caméra
    this.lot = [];
    for (let k = 0; k < N_OMBRE + N_SIMPLE; k++) {
      const li = new THREE.PointLight(0xffb469, 0, 6, 1.5);
      if (k < N_OMBRE) { li.castShadow = true; li.shadow.mapSize.set(512, 512); li.shadow.bias = -0.003; li.shadow.normalBias = 0.03; li.shadow.camera.near = 0.08; li.shadow.camera.far = 14; li.shadow.autoUpdate = false; }
      this.scene.add(li);
      this.lot.push(li);
    }

    const comp = (this.composer = new EffectComposer(r));
    comp.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.34, 0.6, 0.95);
    { const b = this.bloom, taille = b.setSize; b.setSize = (w, h) => taille.call(b, w / 2, h / 2); } // halo calculé deux fois plus petit : il est flou par nature
    comp.addPass(this.bloom);
    this.flouH = new ShaderPass(FlouShader); this.flouV = new ShaderPass(FlouShader);
    comp.addPass(this.flouH); comp.addPass(this.flouV);
    this.etalon = new ShaderPass(EtalonShader);
    comp.addPass(this.etalon);

    this.tweens = [];
    this.fx = [];
    this.niv = null;
    this.t = 0;
    this.ombres = 3;
    this.alerte = 0; this.alerteCible = 0;
    this.fondu = 0; this.fonduCible = 1;
    this.rot = 0; this.yaw = 0; // quart de tour de la caméra (0 : le nord est en haut de l'écran)
    this.zoom = 1; this.dist = ZOOMS[1]; this.distCible = ZOOMS[1]; this.distMax = 40;
    this.secousse = 0;
    this.D = DUREE; // durée de référence d'un tour (voir duree())
    this.tm = 0; // horloge d'ambiance (elle s'arrête dans les silences de la musique)
    this.pouls = null; this.periode = 600; this.silence = 0;
    // qualité : palier courant, plafond trouvé, réglage automatique d'après la fluidité mesurée
    this.q = -1; this.Q = QUALITES[3]; this.nLot = this.Q.ombre + this.Q.simple;
    this.qMax = Q_MAX; this.qAuto = true; this.surQualite = null;
    this.ech = []; this.echT = 0; this.mesureDes = 0; this.lent = 0; this.bon = 0; this.essai = false;
    this.mob = []; this.nImg = 0; this.ombresSales = false; this.luneSale = false;
    this.regler(3);
    {
      const g = new THREE.PlaneGeometry(1, 1);
      g.setAttribute('aD', new THREE.Float32BufferAttribute([0, 0, 0, 0], 1));
      this.gardien = new THREE.Mesh(g, this.matOnde(new THREE.Color(1, 1, 1)));
      try { this.renderer.compile(this.gardien, this.camera, this.scene); } catch (e) { /* sans importance */ }
    }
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
          vec3 nuit = pow(diffuseColor.rgb, vec3(0.7)) * vec3(0.046, 0.062, 0.112);
          outgoingLight = outgoingLight * mix(0.34, 1.0, lit) + nuit * (1.0 - 0.6 * lit) + diffuseColor.rgb * vec3(0.26, 0.19, 0.10) * lit;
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
          vec3 c = t.rgb * mix(vec3(0.22, 0.29, 0.50), vec3(0.88, 0.82, 0.72), l) * uTint;
          gl_FragColor = vec4(mix(c, vec3(1.5, 1.4, 1.2), uFlash), 1.0);
        }`,
      side: THREE.DoubleSide,
    });
  }

  // Silhouette visible à travers les murs (dessinée seulement là où le sprite est caché).
  matFantome(couleur) {
    return new THREE.ShaderMaterial({
      uniforms: { map: this.U.map, uCol: { value: new THREE.Color(couleur) }, uA: { value: 0.55 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform sampler2D map; uniform vec3 uCol; uniform float uA; varying vec2 vUv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(uCol, uA); }',
      side: THREE.DoubleSide, transparent: true, depthWrite: false, depthFunc: THREE.GreaterDepth,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -60,
    });
  }

  // Sprite debout, tourné vers la caméra et légèrement incliné, ancré par les pieds.
  sprite(name, size = 1, opts = {}) {
    let g;
    if (opts.haut) {
      // deux images empilées (arbre)
      g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0, -0.5, 1, 0, 0.5, 1, 0, 0.5, 2, 0, -0.5, 2, 0], 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(16), 2));
      g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
    } else { g = new THREE.PlaneGeometry(1, 1); g.translate(0, 0.5, 0); }
    const m = new THREE.Mesh(g, opts.nu ? this.matNu : this.matSprite(opts.min || 0));
    m.scale.set(size, size, 1);
    m.rotation.order = 'YXZ';
    m.rotation.x = -TILT;
    m.userData.frame = null;
    if (opts.ombre !== false && !opts.nu) { m.castShadow = true; m.customDistanceMaterial = this.matOmbre; m.customDepthMaterial = this.matOmbreDir; }
    if (opts.haut) this.cadreHaut(m, name, opts.haut); else this.cadre(m, name, false);
    if (opts.fantome) {
      const f = new THREE.Mesh(g, this.matFantome(opts.fantome));
      f.renderOrder = 20;
      m.add(f);
      m.userData.fantome = f;
    }
    if (this.niv) this.niv.faces.push(m);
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

  // Sprite de deux cases de haut (arbre) : deux images empilées.
  cadreHaut(m, bas, haut) {
    const uv = m.geometry.attributes.uv;
    [bas, haut].forEach((nom, q) => {
      const [u0, v0, u1, v1] = uvOf(nom);
      uv.setXY(q * 4, u0, v0); uv.setXY(q * 4 + 1, u1, v0); uv.setXY(q * 4 + 2, u1, v1); uv.setXY(q * 4 + 3, u0, v1);
    });
    uv.needsUpdate = true;
  }

  // ---------------------------------------------------------------------------
  charger(L) {
    if (this.niv) {
      this.scene.remove(this.niv.g);
      this.niv.g.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      for (const t of [this.U.uLightA.value, this.U.uLightB.value]) if (t) t.dispose();
      for (const b of this.niv.bulles) if (b.el) b.el.remove();
    }
    this.tweens.length = 0; this.fx.length = 0;
    const def = L.def, deco = def.deco || {};
    const g = new THREE.Group();
    const N = (this.niv = { L, g, faces: [], portes: [], lampes: [], caisses: [], butin: [], objets: [], gardes: [], fumees: new Map(), bulles: [], joueur: null, apercu: [], apercuVu: 0 });
    this.pouls = null; this.silence = 0;
    const X = (t) => L.X[t] + 0.5, Z = (t) => L.Y[t] + 0.5;
    const at = (x, y) => (x < 0 || y < 0 || x >= L.w || y >= L.h ? -1 : y * L.w + x);
    const ch = (x, y) => { const t = at(x, y); return t < 0 ? ' ' : L.ch[t]; };
    const haut = (x, y) => { const t = at(x, y); return t < 0 ? 0 : L.H[t] === 9 ? 0 : L.H[t]; };
    const estMur = (x, y) => { const c = ch(x, y); return c === '#' || c === 't' || c === 'u'; };
    const dehors = (x, y) => { const t = at(x, y); return t < 0 || L.ext[t] === 1 || L.ch[t] === ' '; };

    // sols
    const zones = (deco.zones || []).map(([r, nom]) => { const [x1, y1, x2, y2] = r.split(',').map(Number); return { x1, y1, x2, y2, nom }; });
    const sol = new Maillage(), tapis = new Maillage(), murs = new Maillage(), loin = new Maillage();
    const mursTex = { creme: ['marbre', 'marbre2'], brique: ['brique', 'brique2'], pierre: ['dalle', 'dalle2'], boiserie: ['m_bois', 'm_bois2'] }[deco.mur || 'pierre'];
    const presBati = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const c = ch(x + dx, y + dy); if (c === '#' || c === 't' || c === 'u' || c === 'W' || c === '+' || c === '/' || c === 'L') return true; } return false; };
    const solDe = (x, y) => {
      const t = at(x, y);
      // sols bruyants : toujours reconnaissables, quelle que soit la zone de décor
      if (L.ch[t] === ';') return hash(x, y, 1) < 0.5 ? 'grince' : 'grince2';
      if (L.ch[t] === ':') return hash(x, y, 1) < 0.5 ? 'gravier' : 'gravier2';
      if (L.ext[t]) return presBati(x, y) ? (hash(x, y, 1) < 0.5 ? 'pave' : 'pave2') : (hash(x, y, 1) < 0.08 ? 'terre' : hash(x, y, 2) < 0.5 ? 'herbe' : 'herbe2');
      let nom = deco.sol || 'dalle';
      for (const zz of zones) if (x >= zz.x1 && x <= zz.x2 && y >= zz.y1 && y <= zz.y2 && !zz.nom.startsWith('tapis')) nom = zz.nom;
      return hash(x, y, 1) < 0.5 ? nom : nom + '2';
    };
    N.arbres = [];
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) {
      const t = at(x, y), c = L.ch[t];
      if (c === ' ') continue;
      const mur = estMur(x, y);
      if (!mur && c !== 'B' && c !== '&') {
        { const nm = solDe(x, y), v = 0.92 + 0.16 * hash(x, y, 17);
          sol.teinte = nm.startsWith('herbe') ? [0.43 * v, 0.52 * v, 0.44 * v] : nm.startsWith('gravier') ? [0.9 * v, 0.88 * v, 0.84 * v] : nm.startsWith('pave') ? [0.74 * v, 0.7 * v, 0.66 * v] : nm.startsWith('terre') ? [0.62 * v, 0.6 * v, 0.56 * v] : [1, 1, 1];
          sol.quad([x, 0, y + 1], [x + 1, 0, y + 1], [x + 1, 0, y], [x, 0, y], [0, 1, 0], nm, 1, L.ext[t] && c !== ';' ? Math.floor(hash(x, y, 2) * 4) : Math.floor(hash(x, y, 2) * 2) * 2);
          sol.teinte = [1, 1, 1]; }
        if (!L.ext[t] && c !== ';' && c !== ':') {
          let z = null;
          for (const zz of zones) if (x >= zz.x1 && x <= zz.x2 && y >= zz.y1 && y <= zz.y2 && zz.nom.startsWith('tapis')) z = zz;
          if (z) {
            const i = z.x1 === z.x2 ? 1 : x === z.x1 ? 0 : x === z.x2 ? 2 : 1;
            const j = z.y1 === z.y2 ? 1 : y === z.y1 ? 0 : y === z.y2 ? 2 : 1;
            tapis.quad([x, 0.004, y + 1], [x + 1, 0.004, y + 1], [x + 1, 0.004, y], [x, 0.004, y], [0, 1, 0], z.nom + (j * 3 + i));
          }
        }
      }
      if (mur) {
        const f = {};
        const tx = mursTex[hash(x, y, 3) < 0.6 ? 0 : 1];
        // dessus du mur : un chemin de ronde en pierre, bordé d'un liseré plus clair côté vide
        { const v = 0.9 + 0.2 * hash(x, y, 18); murs.teinte = [0.5 * v, 0.5 * v, 0.56 * v];
          murs.quad([x, 2 * HU, y + 1], [x + 1, 2 * HU, y + 1], [x + 1, 2 * HU, y], [x, 2 * HU, y], [0, 1, 0], hash(x, y, 19) < 0.5 ? 'dalle' : 'dalle2', 1, Math.floor(hash(x, y, 20) * 4));
          murs.teinte = [0.78, 0.76, 0.8];
          const e = 0.07, Y = 2 * HU + 0.006;
          if (haut(x, y + 1) < 2) murs.quad([x, Y, y + 1], [x + 1, Y, y + 1], [x + 1, Y, y + 1 - e], [x, Y, y + 1 - e], [0, 1, 0], 'plat_pierre', e);
          if (haut(x, y - 1) < 2) murs.quad([x, Y, y + e], [x + 1, Y, y + e], [x + 1, Y, y], [x, Y, y], [0, 1, 0], 'plat_pierre', e);
          if (haut(x + 1, y) < 2) murs.quad([x + 1 - e, Y, y + 1], [x + 1, Y, y + 1], [x + 1, Y, y], [x + 1 - e, Y, y], [0, 1, 0], 'plat_pierre', e);
          if (haut(x - 1, y) < 2) murs.quad([x, Y, y + 1], [x + e, Y, y + 1], [x + e, Y, y], [x, Y, y], [0, 1, 0], 'plat_pierre', e);
          murs.teinte = [1, 1, 1]; }
        if (haut(x, y + 1) < 2) f.pz = tx; if (haut(x, y - 1) < 2) f.nz = tx; if (haut(x + 1, y) < 2) f.px = tx; if (haut(x - 1, y) < 2) f.nx = tx;
        murs.boite(x, y, x + 1, y + 1, 0, 2 * HU, f, 1);
        // décor mural (tableaux) sur quelques murs intérieurs
        if (c === '#' && hash(x, y, 7) < 0.22) {
          const lst = deco.murs || ['tab1', 'tab3', 'tab2', 'tab4'];
          const nom = lst[Math.floor(hash(x, y, 8) * lst.length)];
          if (haut(x, y + 1) === 0 && !dehors(x, y + 1)) murs.quad([x + 0.22, 0.3, y + 1.012], [x + 0.78, 0.3, y + 1.012], [x + 0.78, 0.86, y + 1.012], [x + 0.22, 0.86, y + 1.012], [0, 0, 1], nom);
          else if (haut(x + 1, y) === 0 && !dehors(x + 1, y)) murs.quad([x + 1.012, 0.3, y + 0.78], [x + 1.012, 0.3, y + 0.22], [x + 1.012, 0.86, y + 0.22], [x + 1.012, 0.86, y + 0.78], [1, 0, 0], nom);
        }
      } else if (c === 'B' || c === '&') {
        murs.boite(x + 0.03, y + 0.03, x + 0.97, y + 0.97, 0, 2 * HU, { py: 'caisse_top', pz: 'etagere', nz: 'etagere', px: 'etagere2', nx: 'etagere2' });
        sol.quad([x, 0, y + 1], [x + 1, 0, y + 1], [x + 1, 0, y], [x, 0, y], [0, 1, 0], solDe(x, y));
      } else if (c === 'T') {
        if (L.ext[t]) {
          // dehors : un tonneau
          const k = murs.p.length / 3;
          const cyl = new THREE.CylinderGeometry(0.36, 0.4, HU, 10);
          const [u0, v0, u1, v1] = uvOf('m_bois'), [a0, b0, a1, b1] = uvOf('caisse_top');
          const P = cyl.attributes.position, Nn = cyl.attributes.normal, Uu = cyl.attributes.uv;
          for (let i = 0; i < P.count; i++) {
            murs.p.push(P.getX(i) + x + 0.5, P.getY(i) + HU / 2, P.getZ(i) + y + 0.5);
            murs.n.push(Nn.getX(i), Nn.getY(i), Nn.getZ(i));
            const cap = Math.abs(Nn.getY(i)) > 0.9;
            if (cap) murs.u.push(lerp(a0, a1, Uu.getX(i)), lerp(b0, b1, Uu.getY(i))); else murs.u.push(lerp(u0, u1, (Uu.getX(i) * 3) % 1), lerp(v0, v1, Uu.getY(i)));
          }
          for (let i = 0; i < cyl.index.count; i++) murs.i.push(cyl.index.getX(i) + k);
          cyl.dispose();
        } else murs.boite(x + 0.06, y + 0.06, x + 0.94, y + 0.94, 0, HU, { py: 'table', pz: 'm_bois', nz: 'm_bois', px: 'm_bois', nx: 'm_bois' }, 0.5);
      } else if (c === '=') {
        if (L.ext[t]) { murs.teinte = [0.5, 0.66, 0.52]; murs.boite(x + 0.04, y + 0.04, x + 0.96, y + 0.96, 0, HU, { py: 'feuillage', pz: 'feuillage', nz: 'feuillage', px: 'feuillage', nx: 'feuillage' }, 0.5); murs.teinte = [1, 1, 1]; }
        else murs.boite(x + 0.05, y + 0.05, x + 0.95, y + 0.95, 0, HU, { py: 'plat_bois', pz: 'm_bois2', nz: 'm_bois2', px: 'm_bois2', nx: 'm_bois2' }, 0.5);
      } else if (c === 'W') {
        // fenêtre : une brèche dans le mur, avec son appui
        const tx = mursTex[0];
        murs.boite(x, y, x + 1, y + 1, 0, HU, { py: 'plat_bois', pz: tx, nz: tx, px: tx, nx: tx }, 0.5);
        const ns = estMur(x, y - 1) || estMur(x, y + 1);
        for (const s of [0, 1]) {
          // montants
          if (ns) murs.boite(x + 0.42, y + (s ? 0.94 : 0), x + 0.58, y + (s ? 1 : 0.06), HU, 2 * HU, { pz: 'm_bois', nz: 'm_bois', px: 'm_bois', nx: 'm_bois', py: 'm_bois' });
          else murs.boite(x + (s ? 0.94 : 0), y + 0.42, x + (s ? 1 : 0.06), y + 0.58, HU, 2 * HU, { pz: 'm_bois', nz: 'm_bois', px: 'm_bois', nx: 'm_bois', py: 'm_bois' });
        }
      } else if (c === 'M' || c === '%') murs.boite(x + 0.22, y + 0.22, x + 0.78, y + 0.78, 0, HU, { py: 'plat_pierre', pz: 'm_pierre', nz: 'm_pierre', px: 'm_pierre', nx: 'm_pierre' }, 0.5);
      else if (c === 'A') N.arbres.push(t);
    }
    const mk = (b, mat, cast) => { const m = new THREE.Mesh(b.geo(), mat); m.receiveShadow = true; m.castShadow = cast; g.add(m); return m; };
    mk(sol, this.matDecor, false);
    if (tapis.i.length) mk(tapis, this.matTapis, false);
    mk(murs, this.matDecor, true);
    // au-delà de la carte : la campagne dans la nuit
    const B = 9;
    for (let y = -B; y < L.h + B; y++) for (let x = -B; x < L.w + B; x++) {
      if (at(x, y) >= 0 && ch(x, y) !== ' ') continue;
      loin.quad([x, -0.01, y + 1], [x + 1, -0.01, y + 1], [x + 1, -0.01, y], [x, -0.01, y], [0, 1, 0], hash(x, y, 4) < 0.5 ? 'herbe' : 'herbe2', 1, Math.floor(hash(x, y, 6) * 4));
      const bord = Math.max(-x, x - L.w + 1, -y, y - L.h + 1);
      if (bord >= 2 && hash(x, y, 12) < 0.2) {
        const [bas, hautA] = hash(x, y, 13) < 0.5 ? ['sapin_b', 'sapin_h'] : ['arbre_b', 'arbre_h'];
        const s = 0.5 + 0.2 * hash(x, y, 14), cx = x + 0.5, cz = y + 0.5;
        for (const [ax, az] of [[s, 0], [0, s]]) {
          loin.quad([cx - ax, 0, cz - az], [cx + ax, 0, cz + az], [cx + ax, 2 * s, cz + az], [cx - ax, 2 * s, cz - az], [0, 1, 0], bas);
          loin.quad([cx - ax, 2 * s, cz - az], [cx + ax, 2 * s, cz + az], [cx + ax, 4 * s, cz + az], [cx - ax, 4 * s, cz - az], [0, 1, 0], hautA);
        }
      }
    }
    const ml = new THREE.Mesh(loin.geo(), this.matLoin); ml.receiveShadow = true; g.add(ml);
    const fond = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: 0x070a14 }));
    fond.rotation.x = -Math.PI / 2; fond.position.set(L.w / 2, -0.03, L.h / 2);
    g.add(fond);

    // arbres (sur la carte)
    for (const t of N.arbres) {
      const x = L.X[t], y = L.Y[t];
      const [bas, hautA] = hash(x, y, 13) < 0.4 ? ['sapin_b', 'sapin_h'] : hash(x, y, 13) < 0.7 ? ['arbre_b', 'arbre_h'] : ['arbre2_b', 'arbre2_h'];
      const m = this.sprite(bas, 1.05 + 0.12 * hash(x, y, 15), { haut: hautA });
      m.material.uniforms.uTint.value.setRGB(0.6, 0.7, 0.6);
      m.position.set(X(t), 0, Z(t));
      g.add(m);
    }

    // sorties
    N.sortie = [];
    for (const e of L.exits) {
      let d = 2;
      const x = L.X[e], y = L.Y[e];
      if (y === 0) d = 0; else if (x === L.w - 1) d = 1; else if (y === L.h - 1) d = 2; else if (x === 0) d = 3;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.78), new THREE.MeshBasicMaterial({ map: this.atlas, transparent: true, opacity: 0.5, color: 0x9fe8b0, depthWrite: false, toneMapped: false }));
      this.cadre(m, 'chevron', false);
      m.rotation.set(-Math.PI / 2, 0, -d * Math.PI / 2);
      m.position.set(X(e), 0.014, Z(e));
      g.add(m);
      N.sortie.push(m);
    }

    // portes
    L.doors.forEach((dr) => {
      const x = L.X[dr.i], y = L.Y[dr.i];
      const horiz = !(haut(x, y - 1) >= 2 && haut(x, y + 1) >= 2);
      const fer = dr.init === 2;
      const nom = fer ? 'porte_fer' : 'porte';
      // deux vantaux qui se rabattent le long des montants, sans sortir de la case
      const vantaux = [];
      for (const cote of [0, 1]) {
        const piv = new THREE.Group();
        const geo = boxGeo(0.41, 0.92, horiz ? 0.17 : 0.3, { all: nom, py: nom, px: fer ? 'plat_pierre' : 'caisse_top', nx: fer ? 'plat_pierre' : 'caisse_top' });
        geo.translate(0.205, 0.46, 0);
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
      const m = new THREE.Mesh(boxGeo(0.84, HU, 0.84, { all: 'caisse', py: 'caisse_top' }), this.matDecor);
      m.castShadow = true; m.receiveShadow = true;
      g.add(m);
      N.caisses.push({ m, x: 0, z: 0 });
    });

    // lampes
    L.lamps.forEach((lp) => {
      const o = { lp, k: 0, cible: 0, sprite: null, flamme: null, base: 3.4 * (0.75 + 0.22 * Math.sqrt(lp.r2)), ph: hash(L.X[lp.at], L.Y[lp.at], 5) * 10, portee: Math.sqrt(lp.r2) + 2.4, pos: new THREE.Vector3(), fy: 0, feu: new THREE.Vector3() };
      const fx = X(lp.at), fz = Z(lp.at);
      if (lp.fixed) {
        o.sprite = this.sprite('lustre', 0.85, { min: 0.8, ombre: false });
        o.sprite.position.set(fx, 1.3, fz);
        o.pos.set(fx, 1.45, fz); o.feu.set(fx, 1.7, fz);
      } else if (lp.wall) {
        o.sprite = this.sprite('torche_off', 0.8, { min: 0.5, ombre: false });
        o.sprite.position.set(fx + DX[lp.dir] * 0.56, 0.24, fz + DY[lp.dir] * 0.56);
        o.pos.set(fx + DX[lp.dir] * 0.8, 0.95, fz + DY[lp.dir] * 0.8); o.feu.set(fx + DX[lp.dir] * 0.58, 0.84, fz + DY[lp.dir] * 0.58);
      } else {
        o.sprite = this.sprite('lampe_off', 0.95, { min: 0.45 });
        o.sprite.position.set(fx, 0, fz);
        o.pos.set(fx, 1.05, fz); o.feu.set(fx, 0.86, fz);
      }
      const fl = (o.flamme = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.halo, color: new THREE.Color(2.6, 1.5, 0.55), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })));
      fl.rotation.order = 'YXZ'; fl.rotation.x = -TILT;
      fl.position.copy(o.feu);
      N.faces.push(fl);
      g.add(o.sprite, fl);
      N.lampes.push(o);
    });

    // butin et objets
    const Bt = def.butin || { main: 'bague', bonus: 'bourse' };
    L.loot.forEach((lt) => {
      const m = this.sprite(lt.main ? Bt.main : Bt.bonus, lt.main ? 0.72 : 0.6, { min: lt.main ? 0.8 : 0.6 });
      const y0 = lt.solid ? HU : lt.perche ? 2 * HU : 0.02;
      m.position.set(X(lt.i), y0, Z(lt.i));
      const halo = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: this.halo, color: lt.main ? new THREE.Color(0.9, 0.75, 0.3) : new THREE.Color(0.45, 0.4, 0.25), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      halo.rotation.x = -Math.PI / 2; halo.position.set(X(lt.i), y0 + 0.02, Z(lt.i));
      g.add(m, halo);
      N.butin.push({ m, halo, y0, vis: 1, ph: hash(L.X[lt.i], L.Y[lt.i], 9) * 6, bx: X(lt.i), bz: Z(lt.i), ox: 0, oy: 0, oz: 0 });
    });
    L.items.forEach((it) => {
      const m = this.sprite({ key: 'cle', potion: 'fiole', smoke: 'bombe', hook: 'grappin' }[it.kind], 0.55, { min: 0.5 });
      m.position.set(X(it.i), 0.02, Z(it.i));
      g.add(m);
      N.objets.push({ m, vis: 1 });
    });

    // gardes
    L.guards.forEach((gd, gi) => {
      const o = { base: gd.key ? 'gardecle' : 'garde', m: null, x: 0, z: 0, hop: 0, ko: 0 };
      o.m = this.sprite(o.base, 1.06, { fantome: 0xff7a5c });
      o.lanterne = new THREE.PointLight(0xffc27a, 1.5, 3.4, 1.4);
      o.lanterne.visible = this.Q.lanternes;
      o.bulle = this.sprite('bulle_q', 0.5, { nu: true });
      o.bulle.visible = false;
      o.chev = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: this.atlas, transparent: true, opacity: 0.9, color: 0xffd08a, depthWrite: false, toneMapped: false }));
      this.cadre(o.chev, 'chevron', false);
      o.chev.rotation.x = -Math.PI / 2;
      g.add(o.m, o.lanterne, o.bulle, o.chev);
      N.gardes.push(o);
      const b = { el: null, fin: 0, gi };
      if (this.bullesEl) { b.el = document.createElement('div'); b.el.className = 'bulle'; b.el.style.display = 'none'; this.bullesEl.appendChild(b.el); }
      N.bulles.push(b);
    });

    // voleur
    const j = (N.joueur = { m: this.sprite('voleur', 1.02, { fantome: 0x8fe0ff }), x: 0, y: 0, z: 0, hop: 0, d: 0, vis: 1, sx: 1, sy: 1 });
    g.add(j.m);
    j.fleches = [];
    for (let d = 0; d < 4; d++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: this.atlas, transparent: true, opacity: 0.9, color: 0xffe9a8, depthWrite: false, depthTest: false, toneMapped: false }));
      this.cadre(m, 'chevron', false); m.renderOrder = 8; // jamais caché par un muret ni par le voleur
      m.rotation.set(-Math.PI / 2, 0, -d * Math.PI / 2);
      m.visible = false;
      g.add(m); j.fleches.push(m);
    }
    // ombre de contact : aide à lire la hauteur
    j.pastille = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ map: this.halo, color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false }));
    j.pastille.rotation.x = -Math.PI / 2;
    g.add(j.pastille);

    // poussières dans la lumière
    {
      const n = Math.round(L.w * L.h * 0.6), pos = new Float32Array(n * 3), ph = new Float32Array(n);
      for (let i = 0; i < n; i++) { pos[i * 3] = hash(i, 1, 11) * L.w; pos[i * 3 + 1] = 0.15 + hash(i, 2, 11) * 1.4; pos[i * 3 + 2] = hash(i, 3, 11) * L.h; ph[i] = hash(i, 4, 11) * 6.28; }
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

    // lune : couvre toute la carte
    {
      const R = Math.hypot(L.w, L.h) / 2 + 2;
      this.lune.target.position.set(L.w / 2, 0, L.h / 2);
      this.lune.position.set(L.w / 2 - R * 0.55, R * 1.3, L.h / 2 + R * 0.45);
      const c = this.lune.shadow.camera;
      c.left = -R; c.right = R; c.top = R; c.bottom = -R; c.near = 0.5; c.far = R * 4;
      c.updateProjectionMatrix();
    }

    this.scene.add(g);
    this.centre = new THREE.Vector3(L.w / 2, 0, L.h / 2);
    this.regard.copy(this.centre);
    this.cadrer();
    this.fondu = 0; this.fonduCible = 1; this.alerte = 0; this.alerteCible = 0;
    this.lotVu = null;
  }

  hauteur(S, t) { return Math.min(2, effH(this.niv.L, S, t)) * HU; }

  // Carte de lumière lissée à partir de la grille logique.
  carteLumiere(S) {
    const N = this.niv, L = N.L, lg = lightGrid(L, S);
    const w = L.w, h = L.h;
    const tw = N.tw, th = N.th, a = new Float32Array(tw * th), b = new Float32Array(tw * th), out = new Uint8Array(tw * th);
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) a[y * tw + x] = lg[((y / SUB) | 0) * w + ((x / SUB) | 0)];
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

  // Les lampes les plus proches du regard reçoivent une vraie lumière (avec ombres pour les premières).
  affecterLumieres() {
    const N = this.niv;
    // une lampe allumée qui bat la mesure garde sa lumière même dans ses temps éteints (pas de réaffectation à chaque temps)
    const ordre = N.lampes.map((o) => ({ o, d: o.cible > 0.5 || o.allume || o.k > 0.05 ? o.pos.distanceToSquared(this.regard) : 1e9 })).sort((a, b) => a.d - b.d);
    N.lampes.forEach((o) => { o.light = null; });
    ordre.forEach(({ o, d }, k) => {
      if (k >= this.nLot || d >= 1e9) return;
      const li = this.lot[k];
      // une lumière qui change de lampe : sa carte d'ombres est à refaire (les autres restent valables)
      if (li.castShadow && (li.position.distanceToSquared(o.pos) > 1e-6 || li.distance !== o.portee)) { li.shadow.needsUpdate = true; this.renderer.shadowMap.needsUpdate = true; }
      o.light = li; li.position.copy(o.pos); li.distance = o.portee;
    });
    this.lotVu = this.regard.clone();
  }

  // --- animations ----------------------------------------------------------------
  // Durée de référence des animations d'un tour (ms) : tout ce qui anime un tour tient dedans.
  duree(ms) { if (ms > 0 && Number.isFinite(ms)) this.D = ms; return this.D; }

  // libre : effet purement visuel (onde, poussière, éclair) qui n'est pas coupé au tour suivant
  tween(dur, fn, delay = 0, libre = false) { this.tweens.push({ t0: this.t + delay, dur: Math.max(1, dur), fn, libre }); }
  finir(tout = false) {
    const reste = [];
    for (const tw of this.tweens) { if (tw.libre && !tout) reste.push(tw); else tw.fn(1); }
    this.tweens.length = 0;
    for (const tw of reste) this.tweens.push(tw);
  }

  // Retire un effet (un ou plusieurs maillages) de la scène.
  retirerFx(f) {
    const N = this.niv;
    if (!N || f.fini) return;
    f.fini = true;
    for (const m of f.ms || [f.m]) {
      N.g.remove(m);
      const fi = N.faces.indexOf(m); if (fi >= 0) N.faces.splice(fi, 1);
      if (m.userData.jetable) m.geometry.dispose();
    }
    const i = this.fx.indexOf(f); if (i >= 0) this.fx.splice(i, 1);
  }

  // Place tout exactement dans l'état S.
  poser(S) {
    const N = this.niv, L = N.L;
    this.finir(true);
    for (const f of this.fx.slice()) this.retirerFx(f);
    this.fx.length = 0;
    const j = N.joueur;
    j.x = L.X[S.p] + 0.5; j.z = L.Y[S.p] + 0.5; j.y = this.hauteur(S, S.p); j.hop = 0; j.d = 2; j.vis = 1; j.dx = 0; j.dz = 0; j.sx = 1; j.sy = 1;
    N.gardes.forEach((o, gi) => { const p = S.g[gi * GS + G_P]; o.x = L.X[p] + 0.5; o.z = L.Y[p] + 0.5; o.hop = 0; o.ko = S.g[gi * GS + G_M] === M_KO ? 1 : 0; o.signe = null; o.flash = 0; });
    N.caisses.forEach((o, ci) => { o.x = L.X[S.cr[ci]] + 0.5; o.z = L.Y[S.cr[ci]] + 0.5; });
    N.portes.forEach((o, di) => { o.a = S.doors[di] & 1; });
    N.lampes.forEach((o, li) => { o.allume = (S.lamps >> li) & 1; o.k = o.cible = lampeOn(L, S, li) ? 1 : 0; });
    N.butin.forEach((o, k) => { o.vis = (S.loot >> k) & 1 ? 0 : 1; o.ox = o.oy = o.oz = 0; });
    N.objets.forEach((o, k) => { o.vis = (S.items >> k) & 1 ? 0 : 1; });
    for (const b of N.bulles) { b.fin = 0; if (b.el) b.el.style.display = 'none'; }
    this.S = S;
    this.apercu(null);
    this.majCailloux(S, -1);
    this.majFumee(S, true);
    this.majLumiere(S, true);
    this.alerteCible = this.tension(S);
    this.viser(false);
    this.regard.copy(this.cibleCamera());
    this.affecterLumieres();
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
      m.position.set(L.X[t] + 0.5 + dec, this.hauteur(S, t) + 0.02, L.Y[t] + 0.5 + dec * 0.5);
      m.visible = true;
      k++;
    }
    for (; k < N.cailloux.length; k++) N.cailloux[k].visible = false;
  }

  // Nuages de fumée : un amas de volutes par fumigène actif.
  majFumee(S, instant) {
    const N = this.niv, L = N.L;
    const vus = new Set();
    for (let i = 0; i < S.sm.length; i += 2) {
      const c = S.sm[i];
      vus.add(c);
      let f = N.fumees.get(c);
      if (!f) {
        f = { g: new THREE.Group(), a: instant ? 1 : 0, cible: 1, volutes: [] };
        for (let k = 0; k < 16; k++) {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.halo, color: new THREE.Color(0.62, 0.66, 0.74), transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
          m.rotation.order = 'YXZ'; m.rotation.x = -TILT;
          const o = { m, x: (hash(c, k, 21) - 0.5) * 2.6, y: 0.25 + hash(c, k, 22) * 0.95, z: (hash(c, k, 23) - 0.5) * 2.6, s: 1.4 + hash(c, k, 24) * 1.1, ph: hash(c, k, 25) * 6.28 };
          N.faces.push(m);
          f.g.add(m); f.volutes.push(o);
        }
        f.g.position.set(L.X[c] + 0.5, 0, L.Y[c] + 0.5);
        N.g.add(f.g);
        N.fumees.set(c, f);
      }
      f.cible = 1;
    }
    for (const [c, f] of N.fumees) if (!vus.has(c)) { f.cible = 0; if (instant) f.a = 0; }
  }

  // 0 : calme ; 0,45 : un garde est à nos trousses ; 1 : pris
  tension(S) {
    if (S.status === 1) return 1;
    for (let o = 0; o < S.g.length; o += GS) if (S.g[o + G_M] === M_CHASE) return 0.45;
    return 0;
  }
  // Anime la transition vers S à partir des événements du tour.
  // dur : durée de référence (par défaut celle réglée par duree()) ; toutes les interpolations du tour tiennent dedans.
  jouer(S, ev, dur) {
    const N = this.niv, L = N.L;
    const D = dur > 0 ? dur : this.D;
    this.finir();
    const j = N.joueur;
    const cx = (t) => L.X[t] + 0.5, cz = (t) => L.Y[t] + 0.5;
    const glisse = (o, x1, z1, hop, T = D * 0.7) => {
      const x0 = o.x, z0 = o.z;
      if (x0 === x1 && z0 === z1) return;
      this.tween(T, (k) => { const e = ease(k); o.x = x0 + (x1 - x0) * e; o.z = z0 + (z1 - z0) * e; o.hop = hop * Math.sin(Math.PI * k); });
    };
    const elan = (d, amp = 0.22) => { if (d === undefined || d < 0) return; j.d = d; this.tween(D * 0.7, (k) => { const s = Math.sin(Math.PI * k) * amp; j.dx = DX[d] * s; j.dz = DY[d] * s; }); };
    const ecrase = (delai, force = 0.3) => this.tween(Math.max(1, D - delai), (k) => { const s = Math.sin(Math.PI * k) * force; j.sy = 1 - s; j.sx = 1 + s * 0.7; }, delai);
    const vias = {};
    let vol = -1, bouge = false, grap = null, prise = -1, atterrit = -1;
    for (const e of ev) {
      switch (e.type) {
        case 'move': {
          j.d = e.back ? (e.dir + 2) & 3 : e.dir; bouge = true;
          const x0 = j.x, z0 = j.z, y0 = j.y, x1 = cx(e.to), z1 = cz(e.to), y1 = Math.min(2, e.h1) * HU;
          const chute = e.h0 - e.h1;
          if (e.kind === 'walk') { glisse(j, x1, z1, 0.08); j.y = y1; } else if (e.kind === 'climb') {
            this.tween(D * 0.8, (k) => { const q = ease(k); j.x = lerp(x0, x1, q); j.z = lerp(z0, z1, q); j.y = lerp(y0, y1, Math.min(1, k * 1.6)); j.hop = 0.2 * Math.sin(Math.PI * k); j.sy = 1 + 0.12 * Math.sin(Math.PI * k); });
          } else if (e.kind === 'hook' || e.kind === 'zip') {
            // la corde file jusqu'au sommet visé, puis le voleur s'y hisse en arc
            const zip = e.kind === 'zip', d = e.dir;
            const ax = zip ? x1 - DX[d] * 0.4 : lerp(x0, x1, 0.8), az = zip ? z1 - DY[d] * 0.4 : lerp(z0, z1, 0.8), ay = y1 + 0.04;
            const c = this.corde(zip);
            const p0 = zip ? 0.3 : 0.35, arc = zip ? 0.3 : 0.12;
            this.tween(D, (k) => {
              const a = Math.min(1, k / p0), b = Math.max(0, (k - p0) / (1 - p0)), q = ease(b);
              j.x = lerp(x0, x1, zip ? q : q * q); j.z = lerp(z0, z1, zip ? q : q * q); j.y = lerp(y0, y1, Math.min(1, q * 1.15)); j.hop = arc * Math.sin(Math.PI * b);
              if (zip) { const s = Math.sin(Math.PI * b); j.sy = 1 + 0.12 * s; j.sx = 1 - 0.06 * s; }
              const hx = j.x, hy = j.y + j.hop + 0.55, hz = j.z;
              this.tendre(c, hx, hy, hz, lerp(hx, ax, a), lerp(hy, ay, a) + 0.35 * Math.sin(Math.PI * a) * (1 - a), lerp(hz, az, a));
              if (k >= 1) this.retirerFx(c);
            });
          } else {
            // chute ou saut : une parabole, puis une réception
            const saut = e.kind === 'leap';
            const T = D * (saut ? 0.78 : Math.min(0.78, 0.6 + 0.09 * Math.max(0, chute - 1)));
            const arc = saut ? 0.5 : 0.16;
            this.tween(T, (k) => { const q = saut ? k : Math.min(1, k * 1.5); j.x = lerp(x0, x1, q); j.z = lerp(z0, z1, q); j.y = lerp(y0, y1, k * k); j.hop = arc * Math.sin(Math.PI * k); j.sy = 1 + 0.1 * Math.sin(Math.PI * k); });
            ecrase(T, chute >= 2 ? 0.4 : 0.22);
            atterrit = T;
            if (chute >= 2) { this.tween(1, () => { this.poussiere(x1, y1, z1); this.secousse = 0.5; }, T); }
          }
          break;
        }
        case 'grapple': {
          grap = e; j.d = e.dir;
          if (!e.grab) break;
          // le grappin file jusqu'au socle et ramène le butin
          const lt = ev.find((x) => x.type === 'loot' && x.far && x.at === e.to);
          const o = lt ? N.butin[lt.lo] : null;
          if (o) prise = lt.lo;
          const ax = cx(e.to), az = cz(e.to), ay = (o ? o.y0 : this.hauteur(S, e.to)) + 0.3;
          const x0 = j.x, z0 = j.z, yh = j.y + 0.55, d = e.dir;
          const c = this.corde(true);
          this.tween(D, (k) => {
            const aller = k < 0.35, a = aller ? ease(k / 0.35) : 1 - ease((k - 0.35) / 0.65);
            const px = lerp(x0, ax, a), py = lerp(yh, ay, a) + (aller ? 0.3 * Math.sin(Math.PI * a) * (1 - a) : 0), pz = lerp(z0, az, a);
            this.tendre(c, x0, yh, z0, px, py, pz);
            const tire = aller ? 0 : Math.sin(Math.PI * Math.min(1, (k - 0.35) / 0.5));
            j.dx = -DX[d] * 0.1 * tire; j.dz = -DY[d] * 0.1 * tire;
            if (o) {
              if (!aller) { o.ox = px - o.bx; o.oz = pz - o.bz; o.oy = py - 0.3 - o.y0; }
              o.vis = k < 0.85 ? 1 : 1 - (k - 0.85) / 0.15;
            }
            if (k >= 1) { this.retirerFx(c); if (o) { o.vis = 0; o.ox = o.oy = o.oz = 0; } }
          });
          break;
        }
        case 'nope': elan(e.dir, 0.12); break;
        case 'ko': {
          if (!e.above) elan(e.dir, 0.3);
          const o = N.gardes[e.gi];
          o.flash = 1; this.tween(D * 1.5, (k) => { o.flash = 1 - k; }, e.above ? D * 0.6 : 0, true);
          if (e.above) this.tween(1, () => { this.poussiere(cx(e.at), 0, cz(e.at)); this.secousse = 0.8; }, D * 0.75);
          break;
        }
        case 'unlock': case 'loot': if (e.dir !== undefined && !e.far) elan(e.dir); break;
        case 'door': if (e.by === 'p') elan(e.dir, 0.15); break;
        case 'lamp': if (e.by === 'p' && !e.far) elan(e.dir, 0.2); break;
        case 'steal': elan(e.dir, 0.28); break;
        case 'gmove': if (e.via >= 0) vias[e.gi] = e.via; break;
        case 'spot': this.signe(e.gi, 'bulle_x', 1100); this.dire(e.gi, 'spot', S.t); N.gardes[e.gi].flash = 0.8; this.tween(380, (k) => { N.gardes[e.gi].flash = 0.8 * (1 - k); }, 0, true); for (const gi of e.heard) { this.signe(gi, 'bulle_q', 900); } break;
        case 'throw': {
          j.d = e.dir;
          const fumee = e.kind === 'smoke';
          if (!fumee) vol = e.to;
          const m = this.sprite(fumee ? 'bombe' : 'caillou', 0.42, { min: 0.6 });
          N.g.add(m);
          const x0 = cx(e.from), z0 = cz(e.from), x1 = cx(e.to), z1 = cz(e.to), y0 = j.y + 0.5, y1 = this.hauteur(S, e.to) + 0.05;
          const f = { m }; this.fx.push(f);
          this.tween(D * 0.85, (k) => { m.position.set(lerp(x0, x1, k), lerp(y0, y1, k) + Math.sin(Math.PI * k) * 0.7, lerp(z0, z1, k)); if (k >= 1) this.retirerFx(f); });
          break;
        }
        case 'noise': {
          // le bruit part quand il se produit : pas posé, caillou tombé, grappin qui mord, réception
          const delai = e.pas ? D * 0.4 : vol >= 0 ? D * 0.85 : grap ? D * 0.3 : atterrit >= 0 ? atterrit : 0;
          if (e.r > 0) this.onde(S, e, delai); else if (e.base > 0) this.bouffee(S, e.at, delai);
          for (const gi of e.heard) { this.signe(gi, 'bulle_q', 900); if (hash(gi, S.t, 31) < 0.6) this.dire(gi, 'heard', S.t); }
          break;
        }
        case 'notice': this.signe(e.gi, 'bulle_x', 900); this.dire(e.gi, e.what, S.t); break;
        case 'search': this.dire(e.gi, 'search', S.t); break;
        case 'lost': this.dire(e.gi, 'lost', S.t); break;
        case 'alarm': this.dire(e.gi, 'alarm', S.t); for (const gi of e.heard) this.signe(gi, 'bulle_x', 1200); break;
        case 'wake': N.gardes[e.gi].flash = 0.7; this.tween(400, (k) => { N.gardes[e.gi].flash = 0.7 * (1 - k); }, 0, true); this.dire(e.gi, 'wake', S.t); break;
        case 'caught': this.rayon(e.gi, S); this.signe(e.gi, 'bulle_x', 1e9); this.dire(e.gi, 'caught', S.t, 1e9); break;
        default: break;
      }
    }
    if (!bouge) { j.x = cx(S.p); j.z = cz(S.p); j.y = this.hauteur(S, S.p); }
    N.gardes.forEach((o, gi) => {
      const p = S.g[gi * GS + G_P];
      if (vias[gi] === undefined) return;
      // course : deux cases dans le tour, en passant par la case intermédiaire
      const x0 = o.x, z0 = o.z, xm = cx(vias[gi]), zm = cz(vias[gi]), x1 = cx(p), z1 = cz(p);
      this.tween(D * 0.8, (k) => { const a = k < 0.5 ? k * 2 : 1, b = k < 0.5 ? 0 : (k - 0.5) * 2; o.x = x0 + (xm - x0) * a + (x1 - xm) * b; o.z = z0 + (zm - z0) * a + (z1 - zm) * b; o.hop = 0.09 * Math.abs(Math.sin(2 * Math.PI * k)); });
    });
    N.gardes.forEach((o, gi) => { const p = S.g[gi * GS + G_P]; if (vias[gi] === undefined) glisse(o, cx(p), cz(p), 0.06); const ko = S.g[gi * GS + G_M] === M_KO ? 1 : 0; if (ko !== o.ko) { const k0 = o.ko; this.tween(D * 0.9, (k) => { o.ko = k0 + (ko - k0) * ease(k); }); } });
    N.caisses.forEach((o, ci) => { const x1 = cx(S.cr[ci]), z1 = cz(S.cr[ci]); const x0 = o.x, z0 = o.z; if (x0 !== x1 || z0 !== z1) this.tween(D * 0.7, (k) => { const e = ease(k); o.x = x0 + (x1 - x0) * e; o.z = z0 + (z1 - z0) * e; }); });
    N.portes.forEach((o, di) => { const a1 = S.doors[di] & 1, a0 = o.a; if (a0 !== a1) this.tween(D * 0.8, (k) => { o.a = a0 + (a1 - a0) * ease(k); }); });
    // lampes : celles qui battent la mesure basculent au temps (lampeOn suit le dernier temps joué)
    N.lampes.forEach((o, li) => { o.allume = (S.lamps >> li) & 1; o.cible = lampeOn(L, S, li) ? 1 : 0; });
    N.butin.forEach((o, k) => { const v = (S.loot >> k) & 1 ? 0 : 1; if (v !== o.vis && k !== prise) this.tween(D * 0.9, (q) => { o.vis = 1 - q; }); });
    N.objets.forEach((o, k) => { const v = (S.items >> k) & 1 ? 0 : 1; if (v !== o.vis) this.tween(D * 0.6, (q) => { o.vis = 1 - q; }); });
    this.majCailloux(S, vol);
    if (vol >= 0) this.tween(D * 0.85, (k) => { if (k >= 1) this.majCailloux(this.S, -1); });
    if (S.status === 2) this.tween(650, (k) => { j.vis = 1 - k; }, D * 0.6, true);
    this.S = S;
    this.majFumee(S, false);
    this.majLumiere(S, false);
    this.tween(Math.min(D * 0.6, 140), (k) => { this.U.uMix.value = k; });
    this.alerteCible = this.tension(S);
    this.affecterLumieres();
    this.ombres = 1;
  }

  signe(gi, nom, ms) { const o = this.niv.gardes[gi]; o.signe = nom; o.signeFin = this.t + ms; }

  dire(gi, quoi, tour, ms = 1700) {
    const b = this.niv.bulles[gi], l = REPLIQUES[quoi];
    if (!b || !b.el || !l) return;
    b.el.textContent = l[Math.floor(hash(gi, tour, 41) * l.length)];
    b.el.className = 'bulle' + (quoi === 'spot' || quoi === 'alarm' || quoi === 'caught' ? ' cri' : '');
    b.fin = this.t + ms;
  }

  // Corde (fin cylindre) terminée par un crochet ; tendre() la place entre deux points.
  corde(crochet) {
    const N = this.niv;
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 6, 1, true), new THREE.MeshBasicMaterial({ color: 0xc8a46c, toneMapped: false }));
    cyl.userData.jetable = true;
    const f = { m: cyl, ms: [cyl], cyl, croc: null };
    N.g.add(cyl);
    if (crochet) {
      const g = new THREE.PlaneGeometry(1, 1);
      const croc = new THREE.Mesh(g, this.matNu);
      croc.userData.jetable = true;
      this.cadre(croc, 'grappin', false);
      croc.scale.set(0.34, 0.34, 1);
      croc.rotation.order = 'YXZ'; croc.rotation.x = -TILT; croc.rotation.y = this.yaw;
      N.g.add(croc); N.faces.push(croc);
      f.croc = croc; f.ms.push(croc);
    }
    this.fx.push(f);
    return f;
  }

  tendre(f, ax, ay, az, bx, by, bz) {
    const v = this.v3.set(bx - ax, by - ay, bz - az);
    const len = Math.max(0.01, v.length());
    f.cyl.position.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
    f.cyl.scale.set(1, len, 1);
    f.cyl.quaternion.setFromUnitVectors(HAUT, v.multiplyScalar(1 / len));
    if (f.croc) f.croc.position.set(bx, by, bz);
  }

  // Onde de bruit : elle se propage case par case sur les cases que le son atteint (champ de soundReach).
  // Matériau de l'onde de bruit (jamais libéré : son shader reste compilé d'un bruit à l'autre).
  matOnde(col) {
    return new THREE.ShaderMaterial({
      uniforms: { uP: { value: 0 }, uA: { value: 1 }, uC: { value: col } },
      vertexShader: 'attribute float aD; varying float vD; varying vec2 vUv; void main(){ vD = aD; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uP; uniform float uA; uniform vec3 uC; varying float vD; varying vec2 vUv;
        void main(){
          float f = uP - vD;
          if (f < -0.7) discard;
          float front = exp(-f * f * 3.0), trace = smoothstep(-0.2, 0.6, f) * 0.14;
          vec2 q = abs(vUv - 0.5); float m = max(q.x, q.y);
          float forme = smoothstep(0.5, 0.42, m) * (0.55 + 0.45 * smoothstep(0.25, 0.42, m));
          float a = (front * 0.6 + trace) * forme * uA;
          gl_FragColor = vec4(uC, a);
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
  }

  onde(S, e, delai = 0) {
    const N = this.niv, L = N.L, r = e.r;
    const f = soundReach(L, S, e.at, r);
    const pos = [], uv = [], dist = [], idx = [];
    for (let t = 0; t < L.n; t++) {
      if (f[t] > r || !L.inside[t]) continue;
      const x = L.X[t], z = L.Y[t], y = this.hauteur(S, t) + 0.035, k = pos.length / 3;
      pos.push(x, y, z + 1, x + 1, y, z + 1, x + 1, y, z, x, y, z);
      uv.push(0, 0, 1, 0, 1, 1, 0, 1);
      dist.push(f[t], f[t], f[t], f[t]);
      idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
    if (!idx.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('aD', new THREE.Float32BufferAttribute(dist, 1));
    g.setIndex(idx);
    const col = e.tps === '_' ? new THREE.Color(1.25, 0.62, 0.4) : e.pas ? new THREE.Color(0.85, 0.8, 0.66) : new THREE.Color(1.1, 0.86, 0.5);
    const mat = this.matOnde(col);
    const m = new THREE.Mesh(g, mat);
    m.userData.jetable = true; m.renderOrder = 4; m.visible = false;
    N.g.add(m);
    const fx = { m }; this.fx.push(fx);
    const P = 400, Z = 300, fin = r + 0.8;
    this.tween(P + Z, (k) => {
      const t = k * (P + Z);
      m.visible = true;
      mat.uniforms.uP.value = Math.min(1, t / P) * fin;
      mat.uniforms.uA.value = t < P ? 1 : 1 - (t - P) / Z;
      if (k >= 1) this.retirerFx(fx);
    }, delai, true);
  }

  // Bruit étouffé : une petite note qui s'évanouit.
  bouffee(S, at, delai = 0) {
    const N = this.niv, L = N.L;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.atlas, transparent: true, alphaTest: 0.05, depthWrite: false, toneMapped: false, color: new THREE.Color(1.1, 1.05, 0.95) }));
    m.userData.jetable = true;
    this.cadre(m, 'note', false);
    m.rotation.order = 'YXZ'; m.rotation.x = -TILT; m.rotation.y = this.yaw; m.visible = false; m.renderOrder = 6;
    // au-dessus de la tête et un peu de côté : la note ne cache jamais le voleur
    const c = Math.cos(this.yaw), sn = Math.sin(this.yaw), cote = hash(at, S.t, 51) < 0.5 ? -0.42 : 0.42;
    const x = L.X[at] + 0.5 + c * cote, z = L.Y[at] + 0.5 - sn * cote, y = this.hauteur(S, at) + 1.25;
    N.g.add(m); N.faces.push(m);
    const f = { m }; this.fx.push(f);
    this.tween(700, (k) => {
      m.visible = true;
      m.position.set(x + 0.06 * c * Math.sin(k * 7), y + 0.45 * ease(k), z - 0.06 * sn * Math.sin(k * 7));
      const s = 0.3 + 0.08 * Math.sin(Math.PI * Math.min(1, k * 3));
      m.scale.set(s, s, 1);
      m.material.opacity = 0.9 * (1 - k * k);
      if (k >= 1) this.retirerFx(f);
    }, delai, true);
  }

  // Marqueurs de visée : { d, case, sorte } par direction possible ; null efface.
  apercu(liste) {
    const N = this.niv;
    if (!N) return;
    const L = N.L, S = this.S;
    const l = liste || [];
    let k = 0;
    for (const it of l) {
      const t = it && it.case;
      if (typeof t !== 'number' || t < 0 || t >= L.n) continue;
      let o = N.apercu[k];
      if (!o) {
        o = { anneau: new THREE.Mesh(new THREE.RingGeometry(0.26, 0.34, 28), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })) };
        o.anneau.rotation.x = -Math.PI / 2; o.anneau.renderOrder = 5;
        o.fond = new THREE.Mesh(new THREE.CircleGeometry(0.26, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
        o.fond.rotation.x = -Math.PI / 2; o.fond.renderOrder = 5;
        o.icone = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.atlas, transparent: true, alphaTest: 0.5, depthWrite: false, toneMapped: false }));
        o.icone.rotation.order = 'YXZ'; o.icone.rotation.x = -TILT; o.icone.renderOrder = 6;
        o.fleche = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), new THREE.MeshBasicMaterial({ map: this.atlas, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false }));
        this.cadre(o.fleche, 'chevron', false); o.fleche.renderOrder = 6;
        N.g.add(o.anneau, o.fond, o.icone, o.fleche); N.faces.push(o.icone);
        N.apercu[k] = o;
      }
      const [col, ic] = APERCU[it.sorte] || APERCU.caillou;
      o.anneau.material.color.setHex(col); o.fond.material.color.setHex(col);
      const x = L.X[t] + 0.5, z = L.Y[t] + 0.5;
      const y = (it.sorte === 'grappin' ? Math.min(2, L.H[t] === 9 ? 0 : L.H[t]) * HU : S ? this.hauteur(S, t) : 0) + 0.03;
      o.x = x; o.y = y; o.z = z; o.ph = k * 1.7; o.d = it.d | 0;
      o.anneau.position.set(x, y, z); o.fond.position.set(x, y - 0.002, z);
      o.icone.visible = !!ic; if (ic) this.cadre(o.icone, ic, false);
      o.fleche.visible = it.sorte === 'saut';
      o.fleche.material.color.setHex(col);
      o.fleche.rotation.set(-Math.PI / 2, 0, -o.d * Math.PI / 2);
      o.fleche.position.set(x, y + 0.004, z);
      o.anneau.visible = o.fond.visible = true; o.vu = true;
      k++;
    }
    N.apercuVu = k;
    for (; k < N.apercu.length; k++) { const o = N.apercu[k]; o.vu = false; o.anneau.visible = o.fond.visible = o.icone.visible = o.fleche.visible = false; }
  }

  // Un temps de musique : pulsation discrète (coup : rebond et lumières qui battent ; temps ordinaire : à peine ;
  // silence : le monde se fige et s'assombrit un peu).
  battement(b, tps) {
    const now = this.t; // même horloge que les animations (celle de frame())
    if (this.pouls) { const p = now - this.pouls.t0; if (p > 150 && p < 2000) this.periode = this.periode * 0.6 + p * 0.4; }
    this.pouls = { t0: now, b, tps };
    // une lampe qui bat la mesure prend l'état de ce temps dès qu'il sonne (le tour peut partir plus tard)
    const N = this.niv, S = this.S;
    if (N && S && S.status === 0 && S.t <= b + 1) N.lampes.forEach((o, li) => { const pu = o.lp.pulse; if (pu) o.cible = (S.lamps >> li) & 1 && pu[b % pu.length] ? 1 : 0; });
  }

  // Petit nuage de poussière à la réception d'une chute.
  poussiere(x, y, z) {
    const N = this.niv;
    for (let k = 0; k < 6; k++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.halo, color: new THREE.Color(0.8, 0.76, 0.66), transparent: true, opacity: 0.6, depthWrite: false, toneMapped: false }));
      m.rotation.order = 'YXZ'; m.rotation.x = -TILT; m.rotation.y = this.yaw;
      const a = (k / 6) * Math.PI * 2;
      N.g.add(m);
      m.userData.jetable = true;
      const f = { m }; this.fx.push(f);
      this.tween(420, (q) => { const d = 0.15 + 0.5 * Math.sqrt(q); m.position.set(x + Math.cos(a) * d, y + 0.08 + 0.2 * q, z + Math.sin(a) * d); const s = 0.3 + 0.5 * q; m.scale.set(s, s, 1); m.material.opacity = 0.55 * (1 - q); if (q >= 1) this.retirerFx(f); }, 0, true);
    }
  }

  rayon(gi, S) {
    const N = this.niv, L = N.L, gp = S.g[gi * GS + G_P];
    const a = new THREE.Vector3(L.X[gp] + 0.5, 0.62, L.Y[gp] + 0.5), b = new THREE.Vector3(L.X[S.p] + 0.5, this.hauteur(S, S.p) + 0.5, L.Y[S.p] + 0.5);
    const len = Math.max(0.01, a.distanceTo(b));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.09), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.9, 0.5), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false, side: THREE.DoubleSide }));
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.scale.x = len;
    m.rotation.order = 'YXZ';
    m.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x);
    m.rotation.x = -Math.PI / 2 + 0.6;
    m.userData.jetable = true;
    N.g.add(m);
    this.fx.push({ m });
  }

  viser(on) { const j = this.niv && this.niv.joueur; if (j) { j.vise = !!on; } }

  // --- caméra ----------------------------------------------------------------------
  tourner(sens) { this.rot = (this.rot + (sens > 0 ? 1 : 3)) & 3; this.yawCible = (this.yawCible ?? 0) - sens * Math.PI / 2; this.ombres = 3; }
  zoomer(pas) {
    if (pas === 0) { this.zoom = (this.zoom + 1) % 3; this.distCible = this.zoom === 2 ? this.distMax : Math.min(ZOOMS[this.zoom], this.distMax); return; }
    this.distCible = Math.min(this.distMax, Math.max(9, this.distCible * (pas > 0 ? 1.15 : 1 / 1.15)));
    this.zoom = this.distCible >= this.distMax - 0.01 ? 2 : this.distCible > (ZOOMS[0] + ZOOMS[1]) / 2 ? 1 : 0;
  }

  dirCamera(yaw) { return this.v3.set(Math.sin(yaw) * Math.cos(ELEV), Math.sin(ELEV), Math.cos(yaw) * Math.cos(ELEV)); }

  // Distance d'où tout le niveau tient à l'écran.
  cadrer() {
    if (!this.niv) return;
    const L = this.niv.L, cam = this.camera;
    const c = new THREE.Vector3(L.w / 2, 0, L.h / 2);
    const pts = [];
    for (const x of [0, L.w]) for (const z of [0, L.h]) { pts.push(new THREE.Vector3(x, 0, z)); pts.push(new THREE.Vector3(x, 2 * HU + 0.4, z)); }
    const garde = { pos: cam.position.clone(), quat: cam.quaternion.clone() };
    let pire = 0;
    for (const yaw of [0, Math.PI / 2]) {
      const dir = this.dirCamera(yaw).clone();
      const ok = (d) => {
        cam.position.copy(c).addScaledVector(dir, d); cam.lookAt(c); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
        for (const p of pts) { const q = p.clone().project(cam); if (Math.abs(q.x) > 0.95 || q.y > 0.78 || q.y < -0.8) return false; }
        return true;
      };
      let lo = 4, hi = 160;
      for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (ok(mid)) hi = mid; else lo = mid; }
      pire = Math.max(pire, hi);
    }
    cam.position.copy(garde.pos); cam.quaternion.copy(garde.quat);
    this.distMax = pire;
    this.distCible = this.zoom === 2 ? pire : Math.min(ZOOMS[this.zoom], pire);
    if (this.dist > pire || !this.distInit) { this.dist = this.distCible; this.distInit = true; }
  }

  // Point que la caméra regarde : le voleur de près, le centre du niveau en vue d'ensemble.
  cibleCamera() {
    const j = this.niv.joueur;
    const k = this.distMax > ZOOMS[1] + 1 ? Math.min(1, Math.max(0, (this.distMax - this.distCible) / (this.distMax - ZOOMS[1]))) : 0;
    const v = new THREE.Vector3(lerp(this.centre.x, j.x, k), lerp(0, j.y * 0.6, k), lerp(this.centre.z, j.z, k));
    if (j.vise || this.niv.apercuVu > 0) { const yaw = this.yawCible ?? this.yaw, dec = 1.9 * k; v.x += Math.sin(yaw) * dec; v.z += Math.cos(yaw) * dec; }
    return v;
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    // résolution de calcul : plafonnée par le palier de qualité (l'image est ensuite étirée à la taille de la fenêtre)
    const pr = Math.max(0.4, Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(this.Q.px / Math.max(1, w * h))));
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.flouH.uniforms.uDir.value.set(1 / (w * pr), 0); this.flouV.uniforms.uDir.value.set(0, 1 / (h * pr));
    this.flouH.uniforms.uMax.value = this.flouV.uniforms.uMax.value = 2.1 * pr * Math.max(0.6, h / 900);
    this.pxScale = h * pr / 900;
    this.largeur = w; this.hauteurEcran = h;
    this.cadrer();
    this.ombres = 3;
    this.mesureDes = this.t + 1200;
  }

  // Applique un palier de qualité (0 … Q_MAX).
  regler(n) {
    n = Math.max(0, Math.min(Q_MAX, n | 0));
    if (n === this.q) return;
    this.q = n;
    const Q = (this.Q = QUALITES[n]);
    this.nLot = Q.ombre + Q.simple;
    this.lot.forEach((li, k) => { li.visible = k < this.nLot; li.castShadow = k < Q.ombre; li.sale = false; });
    const om = this.lune.shadow;
    if (om.mapSize.x !== Q.lune) { om.mapSize.set(Q.lune, Q.lune); if (om.map) { om.map.dispose(); om.map = null; } }
    this.bloom.enabled = Q.bloom;
    if (this.niv) { for (const o of this.niv.gardes) o.lanterne.visible = Q.lanternes; this.affecterLumieres(); }
    this.resize();
    this.ech.length = 0; this.lent = 0;
    this.mesureDes = this.t + 1800; // le temps de recompiler les shaders : ces images-là ne comptent pas
  }
  // Réglage venu de la sauvegarde ou du joueur. auto : le jeu choisit lui-même le palier d'après la fluidité.
  qualite(o) {
    if (o.max !== undefined) this.qMax = Math.max(0, Math.min(Q_MAX, o.max | 0));
    if (o.auto !== undefined) { this.qAuto = !!o.auto; this.essai = false; this.bon = 0; this.lent = 0; }
    if (o.n !== undefined) this.regler(o.n);
  }
  // Mesure la durée des images ; trop lent : un palier plus bas. Longtemps fluide : un essai au palier du dessus,
  // abandonné pour de bon s'il fait ralentir.
  mesurer(now, brut) {
    if (!this.qAuto) return;
    if (now < this.mesureDes || !(brut > 0) || brut > 1500) { this.ech.length = 0; this.echT = now; return; }
    const a = this.ech;
    a.push(brut);
    if (now - this.echT < 1000 || a.length < 6) return;
    a.sort((x, y) => x - y);
    const med = a[a.length >> 1];
    a.length = 0; this.echT = now;
    if (med > 21) {
      this.bon = 0;
      if (++this.lent >= 2 || med > 40) {
        const essai = this.essai;
        this.essai = false; this.lent = 0;
        if (this.q > 0) {
          this.regler(this.q - (med > 50 && this.q > 1 && !essai ? 2 : 1));
          if (essai) this.qMax = this.q;
          if (this.surQualite) this.surQualite(this.q, this.qMax);
        }
      }
    } else {
      this.lent = 0; this.bon++;
      if (this.essai && this.bon >= 4) { this.essai = false; if (this.surQualite) this.surQualite(this.q, this.qMax); }
      if (!this.essai && this.bon >= 10 && this.q < this.qMax) { this.essai = true; this.bon = 0; this.regler(this.q + 1); }
    }
  }
  // Ombres portées : seules les cartes d'ombres près desquelles quelque chose vient de bouger sont redessinées,
  // et une image sur deux seulement tant que le mouvement dure (la dernière position est toujours rendue).
  majOmbres(tourne) {
    const mob = this.mob, bouge = mob.length > 0;
    let tout = tourne;
    if (this.ombres > 0) { tout = true; this.ombres--; }
    if (!tout && !bouge && !this.ombresSales) return;
    this.nImg++;
    let besoin = false, reste = false;
    if (bouge) this.luneSale = true;
    if (tout || (this.luneSale && (!bouge || (this.nImg & 1) === 0))) { this.lune.shadow.needsUpdate = true; this.luneSale = false; besoin = true; } else if (this.luneSale) reste = true;
    for (let k = 0; k < this.Q.ombre; k++) {
      const li = this.lot[k];
      let pres = false;
      const r = li.distance + 0.8, r2 = r * r;
      for (let i = 0; i < mob.length; i += 2) { const dx = mob[i] - li.position.x, dz = mob[i + 1] - li.position.z; if (dx * dx + dz * dz < r2) { pres = true; break; } }
      if (pres) li.sale = true;
      if (tout || (li.sale && (!pres || ((this.nImg + k) & 1) === 1))) { li.shadow.needsUpdate = true; li.sale = false; besoin = true; } else if (li.sale) reste = true;
    }
    this.ombresSales = reste;
    if (besoin) this.renderer.shadowMap.needsUpdate = true;
  }

  frame(now) {
    const brut = now - this.t;
    const dt = Math.min(0.1, brut / 1000 || 0);
    this.t = now;
    this.mesurer(now, brut);
    const N = this.niv;
    if (!N || !this.S) return;
    const S = this.S;
    // pulsation de la musique : e (coup, s'éteint en ~0,15 s), silence (le monde se fige le temps d'un temps)
    let e = 0, sil = 0, rebond = 0;
    const P = this.pouls;
    if (P) {
      const age = Math.max(0, now - P.t0);
      if (P.tps === 'X') e = Math.exp(-age / 130);
      else if (P.tps === '.') e = 0.2 * Math.exp(-age / 90);
      else if (P.tps === '_' && age < this.periode * 1.05) sil = 1;
      if (P.tps !== '_' && age < 220) rebond = Math.sin(Math.PI * age / 220) * (P.tps === 'X' ? 0.05 : 0.012);
    }
    this.silence += (sil - this.silence) * Math.min(1, dt * 22);
    this.tm += dt * (1 - 0.92 * this.silence);
    const time = this.tm; // horloge d'ambiance (flammes, poussières, butin…)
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
    // caméra : rotation, zoom, suivi
    const yc = this.yawCible ?? 0;
    if (Math.abs(yc - this.yaw) > 0.001) { this.yaw += (yc - this.yaw) * Math.min(1, dt * 9); actif = true; } else this.yaw = yc;
    // pendant une visée ou un aperçu, la caméra recule un peu : les cibles à 5 cases restent hors du bandeau du bas
    const recul = N.joueur.vise || N.apercuVu > 0 ? Math.max(this.distCible, Math.min(this.distMax, this.distCible * 1.25)) : this.distCible;
    this.dist += (recul - this.dist) * Math.min(1, dt * 7);
    this.regard.lerp(this.cibleCamera(), Math.min(1, dt * 5));
    if (this.lotVu && this.lotVu.distanceToSquared(this.regard) > 4) this.affecterLumieres();
    const yaw = this.yaw, sy = Math.sin(yaw), cy = Math.cos(yaw);
    const versCam = (o, d) => { o.x += sy * d; o.z += cy * d; };
    for (const m of N.faces) m.rotation.y = yaw;
    const relatif = (d) => (d - this.rot + 4) & 3;

    // voleur
    const j = N.joueur;
    j.m.position.set(j.x + (j.dx || 0), j.y + j.hop + rebond, j.z + (j.dz || 0));
    versCam(j.m.position, 0.1);
    const rd = relatif(j.d);
    this.cadre(j.m, rd === 0 ? 'voleur_dos' : rd === 2 ? 'voleur' : 'voleur_cote', rd === 3);
    j.m.visible = j.vis > 0.02;
    j.m.scale.set(1.02 * (0.4 + 0.6 * j.vis) * j.sx, 1.02 * j.vis * j.sy, 1);
    j.pastille.position.set(j.x + (j.dx || 0), j.y + 0.015, j.z + (j.dz || 0));
    j.pastille.material.opacity = 0.5 * j.vis * Math.max(0.3, 1 - j.hop * 1.5);
    j.fleches.forEach((m, d) => {
      m.visible = !!j.vise;
      if (!j.vise) return;
      // posé à la hauteur de la case voisine ; celui du haut de l'écran s'écarte pour sortir de la silhouette
      const o = (relatif(d) === 0 ? 0.98 : 0.72) + 0.06 * Math.sin(time * 7);
      const L = N.L, cx = L.X[S.p] + DX[d], cz = L.Y[S.p] + DY[d];
      const hv = cx >= 0 && cz >= 0 && cx < L.w && cz < L.h ? this.hauteur(S, cz * L.w + cx) : 0;
      m.position.set(j.x + DX[d] * o, Math.max(hv, j.y) + 0.03, j.z + DY[d] * o);
    });
    // gardes
    N.gardes.forEach((o, gi) => {
      const d = S.g[gi * GS + G_D], mode = S.g[gi * GS + G_M];
      const m = o.m, rdg = relatif(d);
      this.cadre(m, o.base + (rdg === 0 ? '_dos' : rdg === 2 ? '' : '_cote'), rdg === 3);
      // un garde à terre est couché à plat sur le sol : il ne masque jamais le voleur
      m.rotation.z = -o.ko * Math.PI / 2;
      m.rotation.x = -TILT - o.ko * (Math.PI / 2 - TILT);
      m.position.set(o.x - cy * o.ko * 0.42, o.hop + o.ko * 0.05 + rebond * (1 - o.ko), o.z + sy * o.ko * 0.42);
      versCam(m.position, 0.1);
      m.material.uniforms.uFlash.value = o.flash || 0;
      m.material.uniforms.uTint.value.setScalar(1 - 0.25 * o.ko);
      if (m.userData.fantome) m.userData.fantome.visible = o.ko < 0.5; // pas de silhouette pour un garde à terre
      o.lanterne.position.set(o.x + DX[d] * 0.2, 0.7, o.z + DY[d] * 0.2);
      o.lanterne.intensity = (1 - o.ko) * (1.5 + 0.12 * Math.sin(time * 9 + gi * 2));
      o.chev.visible = o.ko < 0.5;
      o.chev.position.set(o.x + DX[d] * 0.46, 0.02, o.z + DY[d] * 0.46);
      o.chev.rotation.z = -d * Math.PI / 2;
      let signe = null;
      if (o.signe && now < o.signeFin) signe = o.signe;
      else if (mode === M_KO) signe = 'bulle_z'; else if (mode === M_INV) signe = 'bulle_q'; else if (mode === M_FIX || mode === M_WAKE || mode === M_CHASE || mode === M_SHUT) signe = 'bulle_x';
      o.bulle.visible = !!signe;
      if (signe) { this.cadre(o.bulle, signe, false); o.bulle.position.set(o.x, 1.0 - o.ko * 0.35 + 0.05 * Math.sin(time * 4 + gi), o.z); versCam(o.bulle.position, -0.2); }
    });
    N.caisses.forEach((o) => o.m.position.set(o.x, HU / 2, o.z));
    N.portes.forEach((o) => { for (const v of o.vantaux) v.piv.rotation.y = v.ferme + (v.ouvert - v.ferme) * o.a * 0.96; });
    // lampes
    for (const li of this.lot) li.intensity = 0;
    N.lampes.forEach((o) => {
      // une lampe qui bat la mesure bascule net (fondu très court)
      o.k += (o.cible - o.k) * Math.min(1, dt * (o.lp.pulse ? 45 : 12));
      const fl = 0.9 + 0.07 * Math.sin(time * 11 + o.ph) + 0.05 * Math.sin(time * 23.7 + o.ph * 2) + 0.03 * Math.sin(time * 5.3 + o.ph);
      if (o.light) o.light.intensity = o.base * o.k * fl * (1 + 0.3 * e);
      const on = o.cible > 0.5;
      if (o.lp.wall) this.cadre(o.sprite, on ? (Math.floor(time * 7 + o.ph) % 2 ? 'torche_on1' : 'torche_on2') : 'torche_off', false);
      else if (!o.lp.fixed) this.cadre(o.sprite, on ? 'lampe_on' : 'lampe_off', false);
      o.sprite.material.uniforms.uMin.value = o.lp.fixed ? 0.8 : 0.35 + 0.55 * o.k;
      o.flamme.material.opacity = (o.lp.fixed ? 0.32 : 0.5) * o.k * fl * (1 + 0.5 * e);
      const s = (o.lp.fixed ? 1.1 : 0.8) * (0.9 + 0.2 * fl) * (1 + 0.12 * e);
      o.flamme.scale.set(s, s, 1);
      o.flamme.position.copy(o.feu); versCam(o.flamme.position, 0.06);
    });
    N.butin.forEach((o) => {
      o.m.visible = o.vis > 0.02;
      o.m.position.set(o.bx + o.ox, o.y0 + 0.05 + 0.04 * Math.sin(time * 2.2 + o.ph) + (1 - o.vis) * 0.7 + o.oy, o.bz + o.oz);
      o.halo.material.opacity = (0.32 + 0.12 * Math.sin(time * 2.2 + o.ph)) * o.vis * (1 + 0.5 * e);
    });
    N.objets.forEach((o) => { o.m.visible = o.vis > 0.02; o.m.scale.setScalar(0.55 * o.vis); });
    for (const m of N.sortie) m.material.opacity = 0.32 + 0.2 * Math.sin(time * 2.6) + 0.12 * e;
    // marqueurs de visée
    for (const o of N.apercu) {
      if (!o.vu) continue;
      const s = 1 + 0.07 * Math.sin(time * 6 + o.ph) + 0.12 * e;
      o.anneau.scale.set(s, s, s);
      o.fond.material.opacity = 0.12 + 0.06 * Math.sin(time * 6 + o.ph);
      if (o.icone.visible) { o.icone.position.set(o.x, o.y + 0.16 + 0.04 * Math.sin(time * 4 + o.ph), o.z); versCam(o.icone.position, 0.04); o.icone.scale.set(0.36, 0.36, 1); }
      if (o.fleche.visible) { const q = 0.04 * Math.sin(time * 6 + o.ph); o.fleche.position.set(o.x + DX[o.d] * q, o.y + 0.006, o.z + DY[o.d] * q); }
    }
    N.poussiere.material.uniforms.uPx.value = this.pxScale * (26 / this.dist) * 3.2;
    // fumée
    for (const [c, f] of N.fumees) {
      f.a += (f.cible - f.a) * Math.min(1, dt * 5);
      if (f.cible === 0 && f.a < 0.02) { N.g.remove(f.g); for (const o of f.volutes) { const i = N.faces.indexOf(o.m); if (i >= 0) N.faces.splice(i, 1); o.m.geometry.dispose(); } N.fumees.delete(c); continue; }
      for (const o of f.volutes) {
        o.m.position.set(o.x + 0.15 * Math.sin(time * 0.7 + o.ph), o.y + 0.08 * Math.sin(time * 0.9 + o.ph * 2), o.z + 0.15 * Math.cos(time * 0.6 + o.ph));
        const s = o.s * (0.6 + 0.4 * f.a) * (1 + 0.06 * Math.sin(time * 1.3 + o.ph));
        o.m.scale.set(s, s, 1);
        o.m.material.opacity = 0.5 * f.a;
      }
    }

    // caméra
    const dir = this.dirCamera(yaw);
    this.camera.position.copy(this.regard).addScaledVector(dir, this.dist);
    this.secousse = Math.max(0, this.secousse - dt * 3.5);
    const tremble = (this.alerteCible >= 1 && this.alerte > 0.02 && this.alerte < 0.9 ? (1 - this.alerte) * 0.05 : 0) + this.secousse * 0.05;
    this.camera.position.x += Math.sin(now * 0.061) * tremble; this.camera.position.y += Math.cos(now * 0.053) * tremble;
    this.camera.lookAt(this.regard);

    // bulles de texte (calque HTML)
    if (this.bullesEl) {
      this.camera.updateMatrixWorld();
      for (const b of N.bulles) {
        if (!b.el) continue;
        if (now >= b.fin) { if (b.el.style.display !== 'none') b.el.style.display = 'none'; continue; }
        const o = N.gardes[b.gi];
        const p = this.v3.set(o.x, 1.5, o.z).project(this.camera);
        b.el.style.display = 'block';
        b.el.style.left = ((p.x * 0.5 + 0.5) * this.largeur).toFixed(1) + 'px';
        b.el.style.top = ((-p.y * 0.5 + 0.5) * this.hauteurEcran).toFixed(1) + 'px';
      }
    }

    this.alerte += (this.alerteCible - this.alerte) * Math.min(1, dt * 6);
    this.fondu += (this.fonduCible - this.fondu) * Math.min(1, dt * 5);
    this.etalon.uniforms.uAlerte.value = this.alerte * 0.55;
    this.etalon.uniforms.uFondu.value = this.fondu * (1 - 0.09 * this.silence);
    this.bloom.strength = 0.34 + 0.1 * e;

    // ce qui a bougé depuis l'image précédente (et projette une ombre)
    const mob = this.mob;
    mob.length = 0;
    const note = (o, x, z, c) => { if (o._mx !== x || o._mz !== z || o._mc !== c) { if (o._mx !== undefined) mob.push(o._mx, o._mz); o._mx = x; o._mz = z; o._mc = c; mob.push(x, z); } };
    note(j, j.x + (j.dx || 0), j.z + (j.dz || 0), j.y + j.hop + j.vis * 8 + j.sy);
    for (const o of N.gardes) note(o, o.x, o.z, o.hop + o.ko * 4);
    for (const o of N.caisses) note(o, o.x, o.z, 0);
    for (const o of N.portes) { const v = o.vantaux[0]; if (v) note(o, v.piv.position.x, v.piv.position.z, o.a); }
    for (const o of N.butin) note(o, o.bx + o.ox, o.bz + o.oz, o.vis + o.oy);
    for (const o of N.objets) note(o, o.m.position.x, o.m.position.z, o.vis);
    for (const f of N.fumees.values()) { const o = f.volutes[0]; if (o) note(f, o.x, o.z, Math.round(f.a * 16)); }
    this.majOmbres(Math.abs(yc - yaw) > 0.0005);
    this.composer.render();
  }
}
