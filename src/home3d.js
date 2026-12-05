import * as THREE from 'three';
import { WORK } from './truck.js';
import { fitDistance, silhouettePoints } from './cadrage.js';

// ---------------------------------------------------------------------------
// Accueil : le camion-grue seul, en 3D, sans décor. La caméra en fait le tour comme un drone (vitesse et
// angle constants). De temps en temps, un mouvement léger, comme un économiseur d'écran : la grue tourne
// un peu, la flèche monte, les rallonges sortent, les témoins du limiteur s'allument. Chaque mouvement
// part et s'arrête en douceur, puis la grue revient au repos.
// Le rendu utilise le moteur 3D de l'application (un seul contexte WebGL) dans un coin de l'image, puis il
// est copié dans le cadre de l'accueil. L'image fixe reste en place si la 3D n'est pas disponible.
// Adapté de src/home3d.js du simulateur de chariot élévateur.
// ---------------------------------------------------------------------------

const LAYER = 7;
const TURN = 40;          // s pour un tour complet
const ELEV = 0.32;        // angle de la caméra au-dessus de l'horizon (rad)
const FOV = 30;
const FILL = 0.86;        // le camion-grue occupe environ 86 % de la largeur ou de la hauteur du cadre

const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

// mouvements : écart à la position de repos, temps en secondes (départ et arrêt en douceur)
const MOVES = [
  { key: 'slew', d: 9, keys: [[0, 0], [3.5, 0.45], [5.5, 0.45], [9, 0]] },
  { key: 'a1', d: 8, keys: [[0, 0], [3, 0.14], [5, 0.14], [8, 0]] },
  { key: 'ext', d: 9, keys: [[0, 0], [3.5, 0.35], [5.5, 0.35], [9, 0]] },
  { key: 'lamp', d: 5 },
];

function sample(keys, t) {
  for (let i = 1; i < keys.length; i++) {
    const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
    if (t <= t1) return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0));
  }
  return keys[keys.length - 1][1];
}

export class HomeTurntable {
  constructor(app) {
    this.app = app;
    this.cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
    this.cam.layers.set(LAYER);
    this.angle = 0.6;
    this.next = 3;          // premier mouvement après 3 s
    this.move = null;
    this.n = 0;
    this.ready = false;
    this.failed = false;
  }

  el() { return document.getElementById('home-3d'); }

  // visible : accueil affiché, onglet du navigateur au premier plan
  active() {
    const a = this.app, c = this.el();
    const tab = document.getElementById('tab-home');
    return !this.failed && a.mode === 'menu' && tab && tab.classList.contains('active') && c && c.parentElement.offsetParent !== null
      && getComputedStyle(c.parentElement).display !== 'none' && !document.hidden;
  }

  setup() {
    const a = this.app;
    a.truck.root.traverse((o) => o.layers.enable(LAYER));
    a.scene.traverse((o) => { if (o.isLight) o.layers.enable(LAYER); });
    // ombre douce au sol (pas de sol) : disque dégradé sous le camion
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    grd.addColorStop(0, 'rgba(0,0,0,.38)'); grd.addColorStop(0.55, 'rgba(0,0,0,.16)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.set(-0.2, 0.005, 0.4);
    this.shadow.scale.set(12, 8, 1);
    this.shadow.layers.set(LAYER);
    a.scene.add(this.shadow);
    this.ready = true;
  }

  // centre et rayon du camion-grue au repos : la caméra tourne autour de ce point
  measure() {
    const tr = this.app.truck;
    tr.root.updateMatrixWorld(true);
    const b = new THREE.Box3().expandByObject(tr.root);
    b.min.y = Math.max(0, b.min.y);
    this.box = b;
    this.pts = silhouettePoints(tr.root).filter((q) => q.y > -0.05);
    this.tKey = null;
    this.center = b.getCenter(new THREE.Vector3());
    const s = b.getSize(new THREE.Vector3());
    this.radius = Math.max(3, Math.hypot(s.x, s.z) / 2);
    this.height = s.y;
  }

  update(dt) {
    if (!this.active()) {
      if (this.rest) this.restore();
      return;
    }
    const a = this.app, tr = a.truck, r = a.renderer;
    try {
      if (!this.ready) this.setup();
      if (!this.rest) {
        this.rest = { ...WORK };
        Object.assign(tr.state, this.rest); Object.assign(tr.target, this.rest);
        tr.update(0, 0);
        this.measure();
      }
      const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!still) this.angle += dt * (Math.PI * 2 / TURN);
      this.animate(still ? 0 : dt);
      // image copiée environ 30 fois par seconde
      this.acc = (this.acc || 0) + dt;
      if (this.acc < 1 / 30 && this.el().parentElement.classList.contains('live')) return;
      this.acc = 0;
      const cv = this.el(), box = cv.getBoundingClientRect();
      const pr = r.getPixelRatio();
      const w = Math.max(40, Math.round(box.width)), h = Math.max(40, Math.round(box.height));
      if (h > innerHeight || w > innerWidth) return;
      if (cv.width !== Math.round(w * pr) || cv.height !== Math.round(h * pr)) { cv.width = Math.round(w * pr); cv.height = Math.round(h * pr); }
      // caméra : tour du camion-grue ; la distance, calculée pour chaque angle depuis la boîte du camion-grue
      // et le rapport du cadre, le fait remplir le cadre (grand et centré)
      const cam = this.cam;
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      const dist = this.distAt(this.angle, w, h);
      const C = this.center;
      cam.position.set(C.x + Math.sin(this.angle) * Math.cos(ELEV) * dist, C.y + Math.sin(ELEV) * dist, C.z + Math.cos(this.angle) * Math.cos(ELEV) * dist);
      cam.lookAt(C);
      // rendu sans décor : seuls le camion-grue, son ombre et les lumières (calque dédié) ; fond = couleur de la page
      const sc = a.scene, bg = sc.background, fog = sc.fog;
      sc.background = null; sc.fog = null;
      const cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha();
      r.setClearColor(this.paper(), 1);
      r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true);
      r.clear();
      r.render(sc, cam);
      r.setScissorTest(false);
      r.setViewport(0, 0, innerWidth, innerHeight);
      r.setClearColor(cc, ca);
      sc.background = bg; sc.fog = fog;
      const g = cv.getContext('2d');
      const ch = Math.round(h * pr), cw = Math.round(w * pr);
      g.drawImage(r.domElement, 0, r.domElement.height - ch, cw, ch, 0, 0, cw, ch);
      cv.parentElement.classList.add('live');
    } catch (e) {
      console.warn('Accueil 3D indisponible', e);
      this.failed = true;
      const cv = this.el();
      if (cv) cv.parentElement.classList.remove('live');
    }
  }

  // distance de la caméra selon l'angle : table de 48 angles, lissée (pas d'effet de « respiration »)
  distAt(a, w, h) {
    const key = `${w}x${h}`;
    if (this.tKey !== key) {
      this.tKey = key;
      const N = 48, raw = [], cam = this.cam;
      cam.userData.baseFov = FOV;
      for (let i = 0; i < N; i++) {
        const t = (i / N) * Math.PI * 2;
        const dir = new THREE.Vector3(Math.sin(t) * Math.cos(ELEV), Math.sin(ELEV), Math.cos(t) * Math.cos(ELEV));
        raw.push(fitDistance(cam, this.pts, this.center, dir, w, h, { x: 0, y: 0, w, h }, FILL, 2));
      }
      const at = (arr, i) => arr[((i % N) + N) % N];
      const mx = raw.map((_, i) => Math.max(at(raw, i - 2), at(raw, i - 1), raw[i], at(raw, i + 1), at(raw, i + 2)));
      this.table = mx.map((_, i) => (at(mx, i - 3) + at(mx, i - 2) + at(mx, i - 1) + mx[i] + at(mx, i + 1) + at(mx, i + 2) + at(mx, i + 3)) / 7);
    }
    const N = this.table.length, u = (((a / (Math.PI * 2)) % 1) + 1) % 1 * N, i = Math.floor(u), f = u - i;
    return this.table[i % N] * (1 - f) + this.table[(i + 1) % N] * f;
  }

  // couleur du fond de l'accueil, relue une fois par seconde
  paper() {
    const now = performance.now();
    if (this.paperC && now - this.paperT < 1000) return this.paperC;
    this.paperT = now;
    let el = this.el().parentElement, col = 'rgb(255,255,255)';
    while (el) {
      const bg = getComputedStyle(el).backgroundColor;
      if (bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) { col = bg; break; }
      el = el.parentElement;
    }
    const m = col.match(/[\d.]+/g) || [255, 255, 255];
    this.paperC = new THREE.Color(`rgb(${Math.round(m[0])},${Math.round(m[1])},${Math.round(m[2])})`);
    return this.paperC;
  }

  // mouvements occasionnels (économiseur d'écran)
  animate(dt) {
    const R = this.rest, pose = { ...R };
    let lamp = 'off';
    if (dt) {
      if (!this.move) {
        this.next -= dt;
        if (this.next <= 0) this.move = { m: MOVES[this.n++ % MOVES.length], t: 0 };
      }
      if (this.move) {
        const { m } = this.move;
        this.move.t += dt;
        const t = this.move.t;
        if (m.keys) pose[m.key] += sample(m.keys, t);
        else lamp = t < 1.6 ? 'vert' : t < 3.2 ? 'jaune' : 'vert';
        if (t >= m.d) { this.move = null; this.next = 5 + Math.random() * 5; }
      }
    }
    this.apply(pose, lamp);
  }

  apply(pose, lamp) {
    const tr = this.app.truck;
    Object.assign(tr.state, pose); Object.assign(tr.target, pose);
    tr.limit = lamp;
    tr.update(0, 0);
  }

  // retour à la position de repos quand on quitte l'accueil
  restore() {
    const R = this.rest;
    this.rest = null;
    this.move = null;
    this.next = 3;
    if (this.app.mode === 'menu' || this.app.mode === 'explore') this.apply(R, 'off');
  }
}
