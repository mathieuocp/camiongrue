// Film 4 de la Prévention (src/films.js) : « Élinguer solidement la pile de panneaux » (cas « elingues » de src/data.js,
// rapport d'enquête de la CNESST, Coffrages Synergy, cahier du participant p. 18 et 19). L'accident a eu lieu avec une
// grue à tour : ici, le camion-grue charge la pile sur une semi-remorque à plateau garée à sa gauche.
// Décor propre au film, ajouté à la scène du simulateur pendant le film seulement, puis retiré :
// - semi-remorque à plateau (sur ses béquilles, sans tracteur), plancher à DECK ; boîte d'obstacle dans SITE.boxes ;
// - pile de 8 panneaux de coffrage sur deux madriers, au sol devant le camion ; charge ajoutée à F.loads ;
// - deux élingues synthétiques (courroies) en panier sous la pile, à la place des 4 brins du simulateur ;
// - le travailleur en dossard (F.walker) arrêté près du plateau (situation dangereuse) ou loin, hors de la zone balisée
//   (méthode sécuritaire) ; la ligne électrique et l'aire DÉPÔT C sont cachées (sans rapport avec le cas).
// Situation dangereuse : une élingue est près du bout de la pile. Pendant la descente, elle glisse ; la pile tombe sur le
// plateau, bascule, tourne, et les deux panneaux du dessus sont projetés sur le travailleur (vitesse réelle, sans ralenti).
import * as THREE from 'three';
import { SITE } from './chantier.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.8, metalness: o.m ?? 0.05 });
function box(w, h, d, mat, parent, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}

// semi-remorque : plancher de x0 à x1 (arrière vers −x), de z0 à z1 ; dessus du plancher à DECK
export const DECK = 1.45;
export const TR = { x0: -10.2, x1: 2.0, z0: -6.65, z1: -4.15 };
const TZ = (TR.z0 + TR.z1) / 2;
// pile : 8 panneaux de 2,4 m × 1,2 m (épaisseur 8,5 cm), long côté le long de x
const N = 8, TH = 0.085, PW = 2.4, PD = 1.2;
export const PILE = { w: PW, h: N * TH, d: PD };
export const START = [5.0, -4.6];        // pile au sol, sur deux madriers de 10 cm (devant le camion, côté du poste)
const BEAR = 0.1;
export const DROP = [-2.2, TZ];          // place de la pile sur le plateau
// travailleur : près du plateau (situation dangereuse) ; loin, hors de la zone balisée (méthode sécuritaire)
export const WK_BAD = [-2.2, -8.15], WK_GOOD = [-11.8, -7.6];
// élingues (x dans le repère de la pile, centre = 0, bouts à ±1,2 m) : une près du bout, ou une de chaque côté du centre
const SLINGS = { bad: [-0.35, 1.05], good: [-0.6, 0.6] };
const SL = 2.2;                           // longueur d'un brin, du fond du crochet au coin du dessus de la pile
const SADDLE = 0.66;                      // du haut du moufle au fond du crochet (src/libre.js, HOOK_SADDLE)
const BW = 0.075, BT = 0.012;             // courroie : largeur, épaisseur

export const LOAD_DEF = { id: 'panneaux', n: 'Pile de panneaux de coffrage', f: true, kg: 400, size: [PW, PILE.h, PD], at: START, y: BEAR, kind: 'panneaux' };

export class PanneauxScene {
  constructor(F) {
    this.F = F;
    const g = this.g = new THREE.Group(); g.visible = false;
    F.site.group.add(g);
    this.buildTrailer(g);
    // madriers sous la pile, au départ
    for (const s of [-1, 1]) box(0.1, BEAR, PD + 0.3, M(0x8a6a40), g, START[0] + s * 0.8, BEAR / 2, START[1]);
    // pile de panneaux : origine au centre du dessous
    const o = this.pile = new THREE.Group();
    const frame = M(0x8f9aa4, { m: 0.5, r: 0.45 }), ply = M(0xc99d5e, { r: 0.85 }), ply2 = M(0xb98c50, { r: 0.85 });
    this.panels = [];
    for (let i = 0; i < N; i++) {
      const p = new THREE.Group();
      box(PW, TH - 0.012, PD, frame, p, 0, (TH - 0.012) / 2, 0);
      box(PW - 0.06, 0.006, PD - 0.06, i % 2 ? ply : ply2, p, 0, TH - 0.012 + 0.003, 0);
      this.panels.push(p); o.add(p);
    }
    this.tag = new THREE.Group();   // pas d'étiquette de masse (FreeCrane.declutterTags attend un objet)
    o.add(this.tag);
    F.group.add(o);
    this.L = { def: LOAD_DEF, obj: o, tag: this.tag, w: PW, h: PILE.h, d: PD, x: START[0], y: BEAR, z: START[1] };
    // élingues : courroie sous la pile et sur ses deux côtés (enfants de la pile), deux brins jusqu'au crochet (scène)
    const sm = new THREE.MeshStandardMaterial({ color: 0x2f7d32, roughness: 0.75 });
    this.slings = [0, 1].map(() => {
      const band = new THREE.Group();
      box(BW, BT, PD + 0.024, sm, band, 0, -BT / 2, 0);
      for (const s of [-1, 1]) box(BW, PILE.h, BT, sm, band, 0, PILE.h / 2, s * (PD / 2 + BT / 2));
      o.add(band);
      const legs = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(BW, 1, BT), sm); m.castShadow = true; F.group.add(m); return m; });
      const loop = new THREE.Mesh(new THREE.BoxGeometry(BW, BT, 0.3), sm); F.group.add(loop);
      return { band, legs, loop, x: 0, state: 'on', t: 0 };
    });
    this.hideAll();
  }

  buildTrailer(g) {
    const { x0, x1, z0, z1 } = TR, xm = (x0 + x1) / 2, len = x1 - x0, wd = z1 - z0;
    const steel = M(0x2a2d31, { r: 0.55, m: 0.45 }), paint = M(0x3d4c5a, { r: 0.5, m: 0.4 });
    const tire = M(0x1d1f22, { r: 0.9 }), rim = M(0xa7adb3, { m: 0.6, r: 0.4 });
    const t = this.trailer = new THREE.Group(); g.add(t);
    // plancher de bois en lattes, cadre d'acier (longerons de rive), traverses et poutres maîtresses dessous
    const planks = 8, pw = (wd - 0.12) / planks;
    for (let i = 0; i < planks; i++) box(len - 0.1, 0.06, pw - 0.01, M(i % 2 ? 0x7a6248 : 0x6e573f, { r: 0.9 }), t, xm, DECK - 0.03, z0 + 0.06 + pw * (i + 0.5));
    for (const s of [-1, 1]) box(len, 0.22, 0.06, paint, t, xm, DECK - 0.11, TZ + s * (wd / 2 - 0.03));
    box(0.1, 0.22, wd, paint, t, x0 + 0.05, DECK - 0.11, TZ);
    box(0.1, 0.22, wd, paint, t, x1 - 0.05, DECK - 0.11, TZ);
    for (const s of [-1, 1]) box(len - 0.4, 0.42, 0.12, steel, t, xm, DECK - 0.06 - 0.21, TZ + s * 0.5);
    for (let x = x0 + 0.6; x < x1 - 0.3; x += 1.2) box(0.08, 0.14, wd - 0.2, steel, t, x, DECK - 0.13, TZ);
    // poches de ridelles le long des rives
    for (let x = x0 + 0.5; x < x1; x += 1.0) for (const s of [-1, 1]) box(0.08, 0.14, 0.05, steel, t, x, DECK - 0.15, TZ + s * (wd / 2 + 0.01));
    // essieux tandem à l'arrière : roues jumelées de chaque côté
    for (const ax of [x0 + 1.7, x0 + 3.0]) {
      box(0.12, 0.12, wd - 0.3, steel, t, ax, 0.5, TZ);
      for (const s of [-1, 1]) for (const dz of [0.22, 0.55]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.28, 22), tire);
        w.rotation.x = Math.PI / 2; w.position.set(ax, 0.5, TZ + s * (wd / 2 - dz)); w.castShadow = true; t.add(w);
        const r = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.29, 16), rim);
        r.rotation.x = Math.PI / 2; r.position.copy(w.position); t.add(r);
      }
      for (const s of [-1, 1]) box(0.9, 0.08, 0.6, steel, t, ax, 1.06, TZ + s * (wd / 2 - 0.4));   // garde-boue
    }
    // pare-chocs arrière, feux et bavettes
    box(0.12, 0.12, wd - 0.4, steel, t, x0 - 0.15, 0.62, TZ);
    for (const s of [-1, 1]) box(0.12, 0.5, 0.12, steel, t, x0 - 0.1, 0.9, TZ + s * 0.8);
    for (const s of [-1, 1]) box(0.04, 0.1, 0.22, M(0xc4313a, { r: 0.3 }), t, x0 - 0.02, DECK - 0.12, TZ + s * (wd / 2 - 0.25));
    for (const s of [-1, 1]) box(0.02, 0.55, 0.6, M(0x1d1f22, { r: 0.9 }), t, x0 + 4.0, 0.42, TZ + s * (wd / 2 - 0.4));
    // béquilles avant (semi-remorque dételée) et plaque du pivot d'attelage
    const lx = x1 - 2.4;
    for (const s of [-1, 1]) {
      box(0.16, DECK - 0.5, 0.16, paint, t, lx, (DECK - 0.5) / 2 + 0.05, TZ + s * 0.85);
      box(0.4, 0.05, 0.4, steel, t, lx, 0.025, TZ + s * 0.85);
    }
    box(0.08, 0.08, 1.7, steel, t, lx, 0.6, TZ);
    box(1.4, 0.1, wd - 0.4, steel, t, x1 - 0.8, DECK - 0.42, TZ);
    // bandes réfléchissantes rouge et blanc sur les rives
    for (let x = x0 + 0.3, k = 0; x < x1 - 0.2; x += 0.6, k++) for (const s of [-1, 1]) box(0.3, 0.05, 0.005, M(k % 2 ? 0xffffff : 0xd0201a, { r: 0.4 }), t, x, DECK - 0.11, TZ + s * (wd / 2 + 0.002));
  }

  // ---------------------------------------------------------------- entrée et sortie du film
  enter() {
    const F = this.F, site = F.site;
    this.g.visible = true;
    if (!F.loads.includes(this.L)) F.loads.push(this.L);
    this.boxes = [
      { x0: TR.x0, x1: TR.x1, z0: TR.z0, z1: TR.z1, h: DECK, n: 'semi-remorque' },
      { x0: START[0] - 1.25, x1: START[0] + 1.25, z0: START[1] - 0.7, z1: START[1] + 0.7, h: BEAR, n: 'madriers' },
    ];
    SITE.boxes.push(...this.boxes);
    if (site.lineG) site.lineG.visible = false;
    if (site.decalC) site.decalC.visible = false;
    for (const m of F.calage || []) m.visible = false;   // madriers des charges de la cour (cachées pendant le film)
    // le travailleur ne marche pas pendant le film : il reste où le film le place
    F.walker.update = () => {};
  }
  leave() {
    const F = this.F, site = F.site;
    this.g.visible = false;
    const i = F.loads.indexOf(this.L);
    if (i >= 0) F.loads.splice(i, 1);
    for (const b of this.boxes || []) { const k = SITE.boxes.indexOf(b); if (k >= 0) SITE.boxes.splice(k, 1); }
    this.boxes = null;
    if (site.lineG) site.lineG.visible = true;
    if (site.decalC) site.decalC.visible = true;
    for (const m of F.calage || []) m.visible = true;
    this.hideAll();
    const W = F.walker;
    delete W.update;
    W.fig.relever(); W.g.quaternion.identity(); W.fig.repos();
    W.reset();
  }
  hideAll() {
    this.pile.visible = false;
    for (const s of this.slings) { s.legs.forEach((m) => { m.visible = false; }); s.loop.visible = false; }
    for (const p of this.panels) if (p.parent !== this.pile) this.pile.attach(p);
  }

  // ---------------------------------------------------------------- début d'un passage (après FilmPlayer.scene)
  reset(ph) {
    const F = this.F, L = this.L, tr = F.app.truck;
    this.ph = ph; this.fall = null; this.creep = null; this.flying = []; this.hit = false;
    // les panneaux reviennent dans la pile, la pile est droite
    this.panels.forEach((p, i) => { this.pile.add(p); p.position.set(0, i * TH, 0); p.rotation.set(0, 0, 0); });
    this.pile.visible = true;
    L.obj.rotation.set(0, 0, 0);
    this.slings.forEach((s, i) => {
      s.x = SLINGS[ph][i]; s.state = 'on'; s.t = 0;
      s.band.position.set(s.x, 0, 0); s.band.visible = true;
      s.loop.visible = false;
    });
    // brins longs (comme de vraies élingues de 2,2 m) : la pile pend sous le crochet, brins à plus de 50°
    if (F.load === L) {
      const tip = F.tipOf(tr.state), restY = L.y + L.h + SL;
      F.sling = SL;
      tr.state.drop = tip.y - restY + 0.02;   // câble un peu lâche : la pile reste posée
      tr.target.drop = tr.state.drop;
      tr.update(0, 0);
      Object.assign(F.hk, { x: L.x, y: restY, z: L.z, vx: 0, vz: 0 });
      F.loadRest = true;
      F.updateHook(0);
    }
    this.place(ph === 'bad' ? WK_BAD : WK_GOOD, ph === 'bad');
    this.sync();
  }
  // le travailleur (dossard) debout, tourné vers la place de la pile sur le plateau
  place([x, z], near) {
    const W = this.F.walker, f = W.fig;
    f.relever(); W.g.quaternion.identity();
    W.mode = 'patrol'; W.wait = 1e9; W.amp = 0; W.phase = 0;
    W.x = x; W.z = z; W.h = Math.atan2(DROP[0] - x, DROP[1] - z);
    W.sync();
    f.repos();
    f.head.rotation.x = near ? -0.35 : -0.15;   // il regarde la charge
  }

  // ---------------------------------------------------------------- élingue qui glisse (situation dangereuse)
  // la courroie du bout glisse hors de la pile ; la pile tombe en basculant vers ce bout, frappe le plateau et tourne
  slip() {
    if (this.F.load !== this.L || this.creep || this.fall) return;
    this.creep = { t: 0 };
    this.slings[1].state = 'creep';
  }
  // la courroie lâche : la pile n'est plus tenue
  release() {
    const F = this.F, rz = this.pile.rotation.z;
    this.creep = null;
    F.load = null; F.loadRest = true; F.syncSlings();
    F.stopAll();
    this.slings[1].state = 'slide'; this.slings[1].t = 0;
    this.fall = { t: 0, vy: -0.25, rz, wz: -0.8, ry: 0, wy: 0, landed: -1 };
  }
  creepStep(dt) {
    // 0,45 s : la courroie du bout glisse vers le bout de la pile, qui penche de ce côté
    const C = this.creep, k = Math.min(1, (C.t += dt) / 0.45), s = this.slings[1];
    s.x = SLINGS.bad[1] + (PW / 2 - 0.05 - SLINGS.bad[1]) * k * k;
    s.band.position.x = s.x;
    this.pile.rotation.z = -0.08 * k * k;
    if (k >= 1) this.release();
  }
  // coins de la pile (panneaux restés dedans), dans le monde
  lowY() {
    const o = this.pile, n = this.panels.filter((p) => p.parent === o).length, h = n * TH;
    o.updateMatrixWorld(true);
    let m = 1e9;
    for (const x of [-PW / 2, PW / 2]) for (const y of [0, h]) for (const z of [-PD / 2, PD / 2]) m = Math.min(m, V(x, y, z).applyMatrix4(o.matrixWorld).y);
    return m;
  }
  fallStep(dt) {
    const Z = this.fall, L = this.L, o = this.pile;
    Z.t += dt;
    if (Z.landed < 0) {
      Z.vy -= 9.8 * dt; L.y += Z.vy * dt;
      Z.wz -= 7 * dt; Z.rz = Math.max(-0.32, Z.rz + Z.wz * dt);
      o.rotation.set(0, Z.ry, Z.rz); o.position.set(L.x, L.y, L.z);
      const lo = this.lowY();
      if (lo <= DECK) { L.y += DECK - lo; Z.landed = Z.t; Z.wy = -1.45; }
    } else {
      // la pile se couche à plat sur le plateau et tourne ; les deux panneaux du dessus glissent et partent
      Z.rz *= Math.exp(-14 * dt);
      Z.ry += Z.wy * dt; Z.wy *= Math.exp(-3.2 * dt);
      o.rotation.set(0, Z.ry, Z.rz); o.position.set(L.x, L.y, L.z);
      L.y += DECK - this.lowY();
      if (!this.flying.length && Z.t - Z.landed > 0.1) this.throwPanels();
    }
    o.position.set(L.x, L.y, L.z);
  }
  throwPanels() {
    const F = this.F;
    // vitesses : vers le travailleur (−z), un peu vers le haut ; le panneau du dessus part plus vite et plus haut
    const spec = [[7, -4.6, 1.25, -0.25, 0], [6, -4.0, 1.1, 0.3, 0.06]];
    this.flying = spec.map(([i, vz, vy, vx, delay]) => {
      const p = this.panels[i];
      F.group.attach(p);
      return { p, v: V(vx, vy, vz), wx: -0.6, delay, hit: false, rest: null, done: false };
    });
    this.landed = 0;
  }
  flyStep(dt) {
    const W = this.F.walker;
    for (const P of this.flying) {
      if (P.done) continue;
      if ((P.delay -= dt) > 0) continue;
      const p = P.p;
      P.v.y -= 9.8 * dt;
      p.position.addScaledVector(P.v, dt);
      p.rotation.x += P.wx * dt;
      p.rotation.z *= Math.exp(-8 * dt);
      // le panneau frappe le travailleur : il s'arrête contre lui et tombe ; le travailleur tombe de côté
      if (!P.hit && p.position.z <= W.z + 0.75) {
        P.hit = true; P.v.z = 0.3; P.v.x *= 0.3; P.wx = 0.5;
        if (!this.hit) { this.hit = true; W.fig.tomber({ x: -1, z: -0.2 }); }
      }
      // au sol : à plat, l'un sur l'autre
      p.updateMatrixWorld(true);
      let lo = 1e9;
      for (const x of [-PW / 2, PW / 2]) for (const z of [-PD / 2, PD / 2]) lo = Math.min(lo, V(x, 0, z).applyMatrix4(p.matrixWorld).y);
      if (P.v.y < 0 && P.hit && lo <= (P.rest ?? (P.rest = this.landed++ * TH))) {
        P.done = true;
        p.rotation.set(0, p.rotation.y, 0);
        p.position.y = P.rest;
      }
    }
  }

  // ---------------------------------------------------------------- à chaque image (FilmPlayer.tick, après la physique)
  tick(dt) {
    const F = this.F;
    if (this.creep) this.creepStep(dt);
    if (this.fall) {
      const n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n;
      for (let k = 0; k < n; k++) { this.fallStep(h); this.flyStep(h); }
    }
    F.walker.fig.majChute(dt);
    this.sync(dt);
  }
  // élingues : les 4 brins du simulateur sont cachés ; les deux courroies suivent la pile et le crochet
  sync(dt = 0) {
    const F = this.F, o = this.pile, h = F.hk;
    F.slings.forEach((m) => { m.visible = false; });
    F.guideLine.visible = F.guideRing.visible = false;   // repère vertical du simulateur : il cacherait le dessus de la pile
    const saddle = V(h.x, h.y - SADDLE, h.z), tr = F.app.truck;
    const n = this.panels.filter((p) => p.parent === o).length, top = n * TH;
    o.updateMatrixWorld(true);
    this.slings.forEach((s, i) => {
      if (s.state === 'slide') {
        s.t += dt;
        s.x = Math.min(PW / 2 + 0.25, s.x + dt * 2.2);
        s.band.position.x = s.x;
        if (s.t > 0.14) s.state = 'hang';
      }
      // la pile tombe hors de l'autre courroie
      if (s.state === 'on' && this.fall && this.fall.t > 0.12) s.state = 'hang';
      // pile posée et décrochée (méthode sécuritaire) : les brins sont rabattus sur le dessus de la pile
      if (s.state === 'on' && !this.fall && F.load !== this.L) {
        s.band.visible = true; s.loop.visible = false;
        [-1, 1].forEach((sz, k) => tr.setBetween(s.legs[k], V(s.x, top + BT, sz * (PD / 2 + BT)).applyMatrix4(o.matrixWorld), V(s.x + 0.04 * sz, top + BT, -0.05 * sz).applyMatrix4(o.matrixWorld)));
        s.legs.forEach((m) => { m.visible = true; });
        return;
      }
      if (s.state === 'hang') {
        // courroie libre : une boucle qui pend sous le crochet
        s.band.visible = false;
        const dx = (i ? 0.06 : -0.06), a = V(h.x + dx, saddle.y - 1.05, h.z - 0.13), b = V(h.x + dx, saddle.y - 1.05, h.z + 0.13);
        tr.setBetween(s.legs[0], saddle, a); tr.setBetween(s.legs[1], saddle, b);
        s.loop.position.set(h.x + dx, saddle.y - 1.05, h.z); s.loop.rotation.set(0, 0, 0); s.loop.visible = true;
      } else {
        s.band.visible = true; s.loop.visible = false;
        [-1, 1].forEach((sz, k) => tr.setBetween(s.legs[k], V(s.x, top, sz * (PD / 2 + BT)).applyMatrix4(o.matrixWorld), saddle));
      }
      s.legs.forEach((m) => { m.visible = true; });
    });
  }

  // ---------------------------------------------------------------- points à cadrer (gros plans du film)
  pileBox(k = 0) { const L = this.L; return [V(L.x - PW / 2, L.y - k, L.z - PD / 2), V(L.x + PW / 2, L.y + L.h, L.z + PD / 2)]; }
  worker(h = 1.9) { const W = this.F.walker; return [V(W.x - 0.5, 0, W.z - 0.5), V(W.x + 0.5, h, W.z + 0.5)]; }
  slingPts() { const h = this.F.hk; return [...this.pileBox(0.05), V(h.x, h.y - SADDLE, h.z)]; }
  // la chute : la pile au-dessus de sa place, le plateau, l'endroit où les panneaux tombent et le travailleur (points fixes :
  // le cadre ne bouge pas pendant que les panneaux volent)
  // et le sol où il tombe, à l'écart du plateau (il reste entier dans l'image)
  fallPts() { const W = this.F.walker; return [V(DROP[0] - 1.3, DECK, TR.z1), V(DROP[0] + 1.3, DECK + 1.6, TR.z0), ...this.worker(), V(W.x - 2.1, 0, W.z - 0.5)]; }
}
