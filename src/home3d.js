import * as THREE from 'three';
import { WORK } from './truck.js';
import { fitDistance, silhouettePoints, dirFrom, ease, reducedMotion } from './cadrage.js';

// ---------------------------------------------------------------------------
// Accueil : le camion-grue seul, en 3D, sans décor. Page d'attente projetée en classe : un « caméraman »
// fait lentement le tour du camion-grue, comme un écran de veille (même rythme et mêmes règles que les
// autres formations du Pavillon de l'Avenir).
//  - Plan d'ensemble : orbite lente (1 tour en 48 s), un peu au-dessus de la hauteur des yeux ; le camion-grue
//    remplit le cadre (distance calculée pour chaque angle par le cadrage commun, src/cadrage.js).
//  - De temps en temps, un plan rapproché (8 s, léger travelling) d'une partie : poste de commande et colonne,
//    stabilisateur et calage, moufle et crochet, cabine. Le plan commence quand l'orbite passe du côté de la
//    partie : la caméra ne fait jamais demi-tour.
//  - Transitions de 5 s, départ et arrivée en douceur (position ET point visé) ; aucune rotation au-delà
//    d'environ 10°/s.
//  - Glisser, molette ou pincement : la visite s'arrête ; elle reprend en douceur après 15 s sans action.
//    Double-clic : retour à la taille normale.
//  - prefers-reduced-motion : orbite très lente seulement, sans plan rapproché.
//  - Pendant le plan d'ensemble, un mouvement léger de la grue (rotation, flèche, rallonges, témoins).
// Le rendu utilise le moteur 3D de l'application (un seul contexte WebGL) dans un coin de l'image, puis il
// est copié dans le cadre de l'accueil (≈ 30 images/s), seulement si l'accueil est affiché et l'onglet visible.
// ---------------------------------------------------------------------------

const LAYER = 7;
const TURN = 48;          // s pour un tour complet (plan d'ensemble)
const TURN_SLOW = 120;    // prefers-reduced-motion
const ELEV = 0.3;         // angle de la caméra au-dessus de l'horizon (rad)
const FOV = 30;
const FILL = 0.88;        // le camion-grue occupe environ 88 % de la largeur ou de la hauteur du cadre
const WIDE_MIN = [22, 14];   // durée minimale du plan d'ensemble (1re fois, puis entre 2 plans rapprochés), s
const CLOSE = 8;          // durée d'un plan rapproché, s
const TRANS = 5;          // durée d'une transition, s
const IDLE = 15;          // s sans action avant la reprise de la visite
const ZMIN = 0.6, ZMAX = 2.6;
const TAU = Math.PI * 2;
const LAG = (TAU / TURN) * TRANS / 2;   // avance de l'orbite pendant une demi-transition (rad)

// Plans rapprochés : pièces (this.parts du camion) ou objets, angle de vue (lacet : 0 = vue de la droite du
// camion (+z), π/2 = vue de l'avant (+x)), tangage, part du cadre occupée par la partie.
export const SHOTS = [
  { id: 'poste', name: 'Poste de commande et colonne', parts: ['poste', 'leviers', 'limiteur', 'temoins', 'tableau', 'urgence', 'colonne'], yaw: Math.PI - 0.55, pitch: 0.22, fill: 0.62 },
  { id: 'stab', name: 'Stabilisateur et calage', stab: [-4.6, -1], yaw: -2.35, pitch: 0.3, fill: 0.6 },
  { id: 'crochet', name: 'Moufle et crochet', parts: ['moufle', 'linguet'], hook: true, pitch: 0.12, fill: 0.34 },
  { id: 'cabine', name: 'Cabine du camion', cab: true, yaw: 0.95, pitch: 0.2, fill: 0.7 },
];

// mouvements de la grue (plan d'ensemble seulement) : écart à la position de repos, temps en secondes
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
const wrap = (a) => ((((a + Math.PI) % TAU) + TAU) % TAU) - Math.PI;   // angle ramené dans [-π, π[

export class HomeTurntable {
  constructor(app) {
    this.app = app;
    this.cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 120);
    this.cam.userData.baseFov = FOV;
    this.cam.layers.set(LAYER);
    this.ready = false;
    this.failed = false;
    this.zoom = 1;
    this.w = 480; this.h = 640;
    this.resetTour();
    this.bindInput();
  }

  resetTour() {
    this.t = 0;                         // temps de la visite (s), avance seulement quand l'accueil est affiché
    this.shot = { kind: 'wide', t0: 0, yaw0: 0.6 };
    this.prev = null;                   // plan précédent pendant une transition
    this.trans = null;                  // { t0, d }
    this.nShots = 0;
    this.lastShot = null;
    this.manual = null;                 // l'apprenant a la main jusqu'à manual.until
    this.move = null; this.next = 3; this.n = 0;
  }

  el() { return document.getElementById('home-3d'); }

  // visible : accueil affiché, onglet du navigateur au premier plan
  active() {
    const a = this.app, c = this.el();
    const tab = document.getElementById('tab-home');
    return !this.failed && a.mode === 'menu' && tab && tab.classList.contains('active') && c && c.parentElement.offsetParent !== null
      && getComputedStyle(c.parentElement).display !== 'none' && !document.hidden;
  }

  // ---------------------------------------------------------------- commandes de l'apprenant
  // Souris : glisser fait tourner, molette = zoom. Tactile : un doigt à l'horizontale fait tourner (à la
  // verticale, la page défile), 2 doigts = zoom. Double-clic : taille normale.
  bindInput() {
    const c = this.el();
    if (!c) return;
    const fig = c.parentElement, pts = new Map();
    let d0 = 0, z0 = 1, drag = null;
    const live = () => fig.classList.contains('live');
    fig.addEventListener('wheel', (e) => {
      if (!live() || (e.ctrlKey && !e.deltaY)) return;
      e.preventDefault();
      this.takeOver();
      this.zoom = THREE.MathUtils.clamp(this.zoom * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)), ZMIN, ZMAX);
    }, { passive: false });
    const gap = () => { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    fig.addEventListener('pointerdown', (e) => {
      if (!live()) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { d0 = gap(); z0 = this.zoom; drag = null; this.takeOver(); }
      else if (pts.size === 1) drag = { x: e.clientX, y: e.clientY, id: e.pointerId, mouse: e.pointerType === 'mouse' };
    });
    fig.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && d0 > 10) { this.takeOver(); this.zoom = THREE.MathUtils.clamp(z0 * gap() / d0, ZMIN, ZMAX); return; }
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on && Math.hypot(dx, dy) < 4) return;
      if (!drag.on) { drag.on = true; try { fig.setPointerCapture(e.pointerId); } catch (_) { /* rien */ } }
      drag.x = e.clientX; drag.y = e.clientY;
      const m = this.takeOver();
      m.yaw -= dx * 0.006;
      if (drag.mouse) m.pitch = THREE.MathUtils.clamp(m.pitch + dy * 0.004, 0.02, 1.1);
    });
    const up = (e) => { pts.delete(e.pointerId); d0 = 0; if (drag && drag.id === e.pointerId) drag = null; if (this.manual) this.manual.until = this.t + IDLE; };
    fig.addEventListener('pointerup', up);
    fig.addEventListener('pointercancel', up);
    fig.addEventListener('dblclick', () => { if (!live()) return; this.takeOver(); this.zoom = 1; });
  }

  // l'apprenant prend la main : la caméra garde sa position actuelle ; la visite reprend après IDLE s
  takeOver() {
    if (!this.manual) {
      const s = this.cur || this.wideState(this.t, this.shot);
      this.manual = { target: s.target.clone(), yaw: s.yaw, pitch: s.pitch, dist: s.dist / this.zoom };
      this.trans = null; this.prev = null; this.zoomFrom = null;
    }
    this.manual.until = this.t + IDLE;
    return this.manual;
  }

  // ---------------------------------------------------------------- préparation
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

  // centre du camion-grue au repos, silhouette, boîtes des parties des plans rapprochés
  measure() {
    const tr = this.app.truck;
    tr.root.updateMatrixWorld(true);
    const b = new THREE.Box3().expandByObject(tr.root);
    b.min.y = Math.max(0, b.min.y);
    this.box = b;
    this.pts = silhouettePoints(tr.root).filter((q) => q.y > -0.05);
    this.tKey = null;
    this.center = b.getCenter(new THREE.Vector3());
    this.shots = SHOTS.map((s) => {
      const box = new THREE.Box3();
      if (s.parts) s.parts.forEach((id) => (tr.parts[id] || []).forEach((m) => box.expandByObject(m)));
      if (s.stab) {
        // stabilisateur : le bout du bras, le vérin, le patin et le calage
        const st = tr.stabs.find((q) => q.x === s.stab[0] && q.s === s.stab[1]);
        if (st) {
          box.expandByObject(st.leg); box.expandByObject(st.crib); box.expandByObject(st.barrel);
          const z = st.crib.position.z;
          box.union(new THREE.Box3(new THREE.Vector3(st.x - 0.3, 0, z - st.s * 1.1), new THREE.Vector3(st.x + 0.3, 1.2, z)));
        }
      }
      if (s.cab && tr.cabGroup) box.expandByObject(tr.cabGroup);
      const target = box.getCenter(new THREE.Vector3());
      let yaw = s.yaw;
      // crochet : vu de l'extérieur, du côté où il pend, un peu de biais
      if (s.hook) { const d = target.clone().sub(this.center); yaw = Math.atan2(d.x, d.z) + 0.5; }
      return { ...s, box, target, yaw };
    });
  }

  // ---------------------------------------------------------------- plans de caméra
  // état de la caméra : point visé, lacet, tangage, distance
  wideState(t, sh) {
    const turn = reducedMotion() ? TURN_SLOW : TURN;
    const yaw = sh.yaw0 + (t - sh.t0) * (TAU / turn);
    return { target: this.center.clone(), yaw, pitch: ELEV, dist: this.distAt(yaw) * this.zoom };
  }
  closeState(t, sh) {
    const s = sh.s, u = Math.min(1, (t - sh.t0) / (CLOSE + 2 * TRANS));
    // léger travelling : la caméra glisse de quelques degrés et s'approche un peu
    const yaw = s.yaw - 0.16 + u * 0.32;
    if (!sh.dist) sh.dist = fitDistance(this.cam, s.box, s.target, dirFrom(s.yaw, s.pitch), this.w, this.h, { x: 0, y: 0, w: this.w, h: this.h }, s.fill, 1.2);
    return { target: s.target.clone(), yaw, pitch: s.pitch, dist: sh.dist * (1.04 - 0.08 * u) * this.zoom };
  }
  manualState() {
    const m = this.manual;
    return { target: m.target.clone(), yaw: m.yaw, pitch: m.pitch, dist: m.dist * this.zoom };
  }
  stateOf(sh, t) { return sh.kind === 'wide' ? this.wideState(t, sh) : sh.kind === 'close' ? this.closeState(t, sh) : { ...sh.state, target: sh.state.target.clone() }; }

  // fait avancer la visite de dt secondes ; rend l'état de la caméra
  advance(dt) {
    this.t += dt;
    const t = this.t;
    if (this.manual) {
      if (t < this.manual.until) return (this.cur = this.manualState());
      // reprise : transition en douceur vers l'orbite, à partir de l'angle laissé par l'apprenant
      const st = this.manualState();
      this.manual = null;
      this.zoomFrom = this.zoom; this.zoom = 1;
      this.prev = { kind: 'fixed', state: st };
      this.shot = { kind: 'wide', t0: t, yaw0: st.yaw - LAG * (TRANS + 1) / TRANS };
      this.trans = { t0: t, d: TRANS + 1 };
    }
    // fin d'une transition
    if (this.trans && t >= this.trans.t0 + this.trans.d) { this.trans = null; this.prev = null; this.zoomFrom = null; }
    if (!this.trans) {
      const sh = this.shot;
      if (sh.kind === 'close' && t >= sh.t0 + TRANS + CLOSE) {
        // retour au plan d'ensemble : l'orbite repart de l'angle du plan rapproché
        const st = this.closeState(t, sh);
        this.prev = sh;
        // l'orbite part un peu en arrière : pendant la transition, la caméra accélère sans dépasser la vitesse de l'orbite
        this.shot = { kind: 'wide', t0: t, yaw0: st.yaw - LAG };
        this.trans = { t0: t, d: TRANS };
      } else if (sh.kind === 'wide' && !reducedMotion() && !(this.move && this.move.m.keys) && t - sh.t0 >= WIDE_MIN[this.nShots ? 1 : 0]) {
        // plan rapproché quand l'orbite arrive du côté d'une partie (pas la même que la dernière fois) : l'angle
        // du plan rapproché est celui que l'orbite atteint au milieu de la transition (la caméra ne recule jamais)
        const yaw = this.wideState(t, sh).yaw;
        const pick = (this.shots || []).find((s) => s.id !== this.lastShot && Math.abs(wrap(s.yaw - 0.16 - yaw) - LAG) < 0.08);
        if (pick) {
          this.prev = sh;
          this.shot = { kind: 'close', t0: t, s: pick };
          this.trans = { t0: t, d: TRANS };
          this.lastShot = pick.id; this.nShots++;
        }
      }
    }
    let st = this.stateOf(this.shot, t);
    if (this.trans) {
      const u = ease((t - this.trans.t0) / this.trans.d);
      const a = this.stateOf(this.prev, t);
      if (this.zoomFrom) st.dist *= this.zoomFrom + (1 - this.zoomFrom) * u;
      st = {
        target: a.target.clone().lerp(st.target, u),
        yaw: a.yaw + wrap(st.yaw - a.yaw) * u,
        pitch: a.pitch + (st.pitch - a.pitch) * u,
        // distance : interpolation géométrique (le zoom paraît régulier)
        dist: a.dist * Math.pow(st.dist / a.dist, u),
      };
    }
    return (this.cur = st);
  }

  // place la caméra selon un état
  place(st) {
    const cam = this.cam;
    cam.position.copy(st.target).addScaledVector(dirFrom(st.yaw, st.pitch), st.dist);
    cam.lookAt(st.target);
    cam.updateMatrixWorld();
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
      const cv = this.el(), box = cv.getBoundingClientRect();
      const w = Math.max(40, Math.round(box.width)), h = Math.max(40, Math.round(box.height));
      if (w !== this.w || h !== this.h) { this.w = w; this.h = h; this.tKey = null; this.shot.dist = null; if (this.prev) this.prev.dist = null; }
      this.cam.aspect = w / h;
      this.cam.updateProjectionMatrix();
      const st = this.advance(dt);
      this.animate(this.manual || this.shot.kind !== 'wide' || this.trans ? 0 : dt);
      // image copiée environ 30 fois par seconde
      this.acc = (this.acc || 0) + dt;
      if (this.acc < 1 / 30 && cv.parentElement.classList.contains('live')) return;
      this.acc = 0;
      const pr = r.getPixelRatio();
      if (h > innerHeight || w > innerWidth) return;
      if (cv.width !== Math.round(w * pr) || cv.height !== Math.round(h * pr)) { cv.width = Math.round(w * pr); cv.height = Math.round(h * pr); }
      this.place(st);
      // rendu sans décor : seuls le camion-grue, son ombre et les lumières (calque dédié) ; fond = couleur de la page
      const sc = a.scene, bg = sc.background, fog = sc.fog;
      sc.background = null; sc.fog = null;
      const cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha();
      r.setClearColor(this.paper(), 1);
      r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true);
      r.clear();
      r.render(sc, this.cam);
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

  // distance du plan d'ensemble selon l'angle : table de 48 angles, lissée (pas d'effet de « respiration »)
  distAt(a) {
    const w = this.w, h = this.h, key = `${w}x${h}`;
    if (this.tKey !== key) {
      this.tKey = key;
      const N = 48, raw = [], cam = this.cam;
      for (let i = 0; i < N; i++) raw.push(fitDistance(cam, this.pts, this.center, dirFrom((i / N) * TAU, ELEV), w, h, { x: 0, y: 0, w, h }, FILL, 2));
      const at = (arr, i) => arr[((i % N) + N) % N];
      const mx = raw.map((_, i) => Math.max(at(raw, i - 2), at(raw, i - 1), raw[i], at(raw, i + 1), at(raw, i + 2)));
      this.table = mx.map((_, i) => (at(mx, i - 3) + at(mx, i - 2) + at(mx, i - 1) + mx[i] + at(mx, i + 1) + at(mx, i + 2) + at(mx, i + 3)) / 7);
    }
    const N = this.table.length, u = (((a / TAU) % 1) + 1) % 1 * N, i = Math.floor(u), f = u - i;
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

  // mouvements occasionnels de la grue (plan d'ensemble seulement) ; un mouvement commencé se termine
  animate(dt) {
    const R = this.rest, pose = { ...R };
    let lamp = 'off';
    if (this.move && !dt) dt = 1 / 60;
    if (dt && !reducedMotion()) {
      if (!this.move) {
        this.next -= dt;
        // un mouvement de la grue finit avant le plan rapproché suivant (la partie filmée ne bouge pas) ;
        // ensuite, seulement les témoins du limiteur
        const m = MOVES[this.n % MOVES.length], left = WIDE_MIN[this.nShots ? 1 : 0] - (this.t - this.shot.t0);
        if (this.next <= 0 && (!m.keys || m.d < left)) { this.move = { m, t: 0 }; this.n++; }
        else if (this.next <= 0 && left < 0) { this.move = { m: MOVES[MOVES.length - 1], t: 0 }; }
      }
      if (this.move) {
        const { m } = this.move;
        this.move.t += dt;
        const t = this.move.t;
        if (m.keys) pose[m.key] += sample(m.keys, t);
        else lamp = t < 1.6 ? 'vert' : t < 3.2 ? 'jaune' : 'vert';
        if (t >= m.d) { this.move = null; this.next = 4 + Math.random() * 4; }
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
