// Grue libre : le chantier autour du camion-grue (même style que la cour du chargeur et l'entrepôt du chariot).
// Repère du camion : x = avant, y = hauteur, z = côté droit ; colonne de la grue en (SLEW_X, 0, 0).
// - zone de levage balisée (balises tubulaires et ruban), avec une entrée du côté de la roulotte ;
// - cercle peint de la portée maximale ; aires DÉPÔT A (sol), plateforme B (dalle surélevée), DÉPÔT C (sol) ;
// - camion de livraison (chauffeur dans la cabine), avec des charges sur son plateau ;
// - ligne électrique derrière le camion (poteaux, 3 fils à 8,6 m) ; panneaux (zone, ligne, ÉPI) ;
// - roulotte de chantier et coffre à outils ; travailleur en dossard qui va de la roulotte au coffre, hors de la zone ;
//   au défi « Un travailleur entre dans la zone », il entre pour remettre le bon de livraison au chauffeur (demande 283) ;
// - opérateur au poste de commande, debout sur un marchepied, les mains sur les leviers ;
// - cibles au sol des exercices (seulement les deux prochaines) et plan du chantier (minicarte).
// Les boîtes d'obstacles (SITE.boxes) servent à la physique : la flèche et la charge ne les traversent pas.
import * as THREE from 'three';
import { baliseQC } from './signalisation-qc.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { SLEW_X } from './truck.js';
import { Personnage, makeHead, makeTorse } from './personnage.js';

export const SITE = {
  zone: { x0: -10.5, x1: 8.5, z0: -9, z1: 11.5, gate: [-5, -3] },   // zone de levage balisée (entrée sur z1)
  reach: 10.5,                                                     // portée maximale de la grue (cercle peint)
  line: { z: -11.5, y: 8.6, dz: [-0.6, 0, 0.6], min: 3 },          // ligne électrique : fils parallèles à x
  depots: {
    A: { n: 'DÉPÔT A', x: -0.6, z: 8.8, hx: 1.6, hz: 1.6, y: 0 },
    B: { n: 'Plateforme B', x: 5.2, z: 6.0, hx: 1.5, hz: 1.5, y: 1.2 },
    C: { n: 'DÉPÔT C', x: -1.5, z: -7.2, hx: 2.6, hz: 1.2, y: 0 },
  },
  delivery: { bed: { x0: -9, x1: -3.05, z0: 4.45, z1: 6.75, h: 1.2 }, cab: { x0: -2.95, x1: -1.1, z0: 4.5, z1: 6.7, h: 2.75 } },
  trailer: { x: -15.5, z: 15.6 },
  patrol: [[-13.9, 13.1], [9, 13.1]],                               // porte de la roulotte ↔ coffre à outils
  toolbox: { x: 9.2, z: 14.0 },
  // vers la vitre du chauffeur du camion de livraison (côté du camion-grue), par l'entrée de la zone
  enter: [[-4, 13.1], [-4, 11.0], [-0.2, 8.0], [-0.4, 4.0], [-1.75, 3.85]],
  operator: { x: 0.5, z: -1.62, step: 0.35 },
};
// obstacles (boîtes posées au sol) : x0 x1 z0 z1 h
const D = SITE.delivery, P = SITE.depots.B;
SITE.boxes = [
  { ...D.bed, n: 'plateau du camion de livraison' },
  { ...D.cab, n: 'cabine du camion de livraison' },
  { x0: P.x - P.hx, x1: P.x + P.hx, z0: P.z - P.hz, z1: P.z + P.hz, h: P.y, n: 'plateforme B' },
  ...[-14, 14].map((x) => ({ x0: x - 0.2, x1: x + 0.2, z0: SITE.line.z - 0.2, z1: SITE.line.z + 0.2, h: 9.6, n: 'poteau' })),
];
export const inZone = (x, z) => { const Z = SITE.zone; return x > Z.x0 && x < Z.x1 && z > Z.z0 && z < Z.z1; };
// Films de prévention : la ligne électrique plus près ou plus loin du camion (z de son fil du milieu), puis remise
// à sa place (LINE_Z0). Les calculs (wireDist, plans, poteaux) suivent SITE.line.z.
export const LINE_Z0 = SITE.line.z;
export function setLineZ(site, z) {
  const dz = z - SITE.line.z;
  if (!dz) return;
  SITE.line.z = z;
  for (const b of SITE.boxes) if (b.n === 'poteau') { b.z0 += dz; b.z1 += dz; }
  if (site && site.lineG) site.lineG.position.z = z - LINE_Z0;
}
// distance la plus courte entre un point et les fils de la ligne électrique
export function wireDist(p) {
  const L = SITE.line;
  let d = 1e9;
  for (const dz of L.dz) d = Math.min(d, Math.hypot(p.y - L.y, p.z - (L.z + dz)));
  return d;
}

const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.8, metalness: o.m ?? 0.05, ...(o.e ? { emissive: o.e, emissiveIntensity: o.ei ?? 0.2 } : {}) });
function box(w, h, d, mat, parent, x = 0, y = 0, z = 0, round = 0) {
  const m = new THREE.Mesh(round ? new RoundedBoxGeometry(w, h, d, 2, round) : new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
function cyl(r, h, mat, parent, x, y, z, seg = 12) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat);
  m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m;
}

// panneau (texte sur toile)
function signTexture(lines, { bg = '#ffffff', fg = '#1e516d', border = '#1e516d', w = 512, h = 320, icon = null } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, w, h);
  x.lineWidth = 18; x.strokeStyle = border; x.strokeRect(9, 9, w - 18, h - 18);
  let y0 = 40;
  if (icon) { icon(x, w, h); y0 = h * 0.5; }
  const n = lines.length, lh = (h - y0 - 30) / n;
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((t, i) => {
    let fs = Math.min(lh * 0.8, 96);
    x.font = `800 ${fs}px Arial, sans-serif`;
    while (x.measureText(t).width > w - 60 && fs > 20) { fs -= 4; x.font = `800 ${fs}px Arial, sans-serif`; }
    x.fillText(t, w / 2, y0 + lh * (i + 0.5));
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
// pictogrammes : piéton, éclair
const walker2D = (fg) => (x, w, h) => {
  x.fillStyle = fg; const cx = w / 2, s = h / 320;
  x.beginPath(); x.arc(cx, 52 * s, 20 * s, 0, 7); x.fill();
  x.lineWidth = 16 * s; x.strokeStyle = fg; x.lineCap = 'round';
  x.beginPath(); x.moveTo(cx, 78 * s); x.lineTo(cx - 4 * s, 120 * s); x.lineTo(cx - 26 * s, 152 * s); x.moveTo(cx - 4 * s, 120 * s); x.lineTo(cx + 22 * s, 150 * s);
  x.moveTo(cx - 24 * s, 100 * s); x.lineTo(cx + 2 * s, 86 * s); x.lineTo(cx + 26 * s, 108 * s); x.stroke();
};
const bolt2D = (fg) => (x, w, h) => {
  const cx = w / 2, s = h / 320;
  x.fillStyle = '#f2c200'; x.beginPath(); x.moveTo(cx, 22 * s); x.lineTo(cx + 70 * s, 150 * s); x.lineTo(cx - 70 * s, 150 * s); x.closePath(); x.fill();
  x.lineWidth = 8 * s; x.strokeStyle = '#1d1f22'; x.stroke();
  x.fillStyle = fg; x.beginPath(); x.moveTo(cx + 8 * s, 50 * s); x.lineTo(cx - 18 * s, 102 * s); x.lineTo(cx + 2 * s, 102 * s); x.lineTo(cx - 10 * s, 140 * s); x.lineTo(cx + 22 * s, 92 * s); x.lineTo(cx + 2 * s, 92 * s); x.closePath(); x.fill();
};
function sign(parent, tex, x, z, rotY, w = 1.3, h = 0.8, post = 1.2) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; parent.add(g);
  const pm = M(0x6d747b, { m: 0.5, r: 0.5 });
  cyl(0.04, post + h, pm, g, 0, (post + h) / 2, -0.03, 8);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }));
  face.position.set(0, post + h / 2, 0.01); g.add(face);
  box(w + 0.04, h + 0.04, 0.03, M(0xdfe3e6), g, 0, post + h / 2, -0.01);
  return g;
}
// aire peinte au sol (cadre et nom)
function areaTex(name, w, h) {
  const c = document.createElement('canvas'); c.width = Math.round(128 * w); c.height = Math.round(128 * h);
  const x = c.getContext('2d');
  x.strokeStyle = '#f2b705'; x.lineWidth = 16; x.strokeRect(10, 10, c.width - 20, c.height - 20);
  x.fillStyle = '#f2b705'; x.font = `700 ${Math.round(Math.min(c.height * 0.24, 64))}px Barlow Condensed, Arial Narrow, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(name, c.width / 2, c.height / 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
// aire peinte au sol : wz = largeur le long de z, wx = longueur le long de x. Le texte se lit avec l'avant
// du camion (+x) en haut, comme sur le plan et la vue de dessus.
function decalArea(parent, name, cx, cz, wz, wx, y = 0.012) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wz, wx), new THREE.MeshBasicMaterial({ map: areaTex(name, wz, wx), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); m.position.set(cx, y, cz); parent.add(m);
  return m;
}

// ---------------------------------------------------------------- personnages : personnage commun des formations (src/personnage.js)

// Travailleur en dossard : va de la porte de la roulotte au coffre à outils et revient, hors de la zone (il s'arrête
// face à la porte ou au coffre). enter() : il entre dans la zone par l'entrée pour remettre le bon de livraison au
// chauffeur du camion de livraison (main levée vers la vitre, feuille à la main), puis ressort et reprend son trajet.
// update(dt, load) : load = charge suspendue { x, z, w, d } (ou null). Le travailleur ne marche jamais vers une charge
// suspendue : si son trajet passe à moins de WALK_CLEAR de la charge (règle « pieton » de libre.js : 3 m), il reste où
// il est (blocked). S'il est bloqué dans la zone plus de WALK_GIVEUP s, il rebrousse chemin et ressort de la zone :
// (hors de la zone, il attend : l'opérateur peut déplacer la charge sans faute)
// l'opérateur, arrêté, n'a pas à bouger la charge pendant qu'il est dans la zone.
export const WALK_CLEAR = 3.3;     // m, du bord de la charge (la règle compte une faute sous 3 m)
const WALK_AHEAD = 2.5;            // m de trajet regardés devant le travailleur
const WALK_GIVEUP = 6;             // s
// distance horizontale d'un point au bord de la charge (même calcul que la règle « pieton »)
export const loadDist = (L, x, z) => Math.max(0, Math.hypot(x - L.x, z - L.z) - Math.max(L.w, L.d) / 2);
export class Walker {
  constructor(parent) {
    const f = this.fig = new Personnage({ role: 'pieton' });
    this.g = f.g; parent.add(f.g);
    this.legs = f.legs;
    this.arms = f.arms;
    // bon de livraison (feuille sur une planchette), dans la main droite pendant l'entrée dans la zone
    this.paper = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.27), new THREE.MeshStandardMaterial({ color: 0xf4f2ea, roughness: 0.8 }));
    this.paper.position.set(0, -0.08, 0.06); this.paper.rotation.x = Math.PI / 2; this.paper.visible = false;
    f.hands[0].add(this.paper);
    this.reset();
  }
  reset() { this.blocked = false; this.blockT = 0; this.mode = 'patrol'; this.path = SITE.patrol; this.i = 0; this.dir = 1; [this.x, this.z] = this.path[0]; this.wait = 2; this.phase = 0; this.amp = 0; this.h = Math.PI / 2; this.sync(); }
  enter() {
    if (this.mode !== 'patrol') return;
    this.mode = 'enter';
    this.path = [[this.x, this.z], ...SITE.enter]; this.i = 0; this.dir = 1; this.wait = 0;
  }
  inZone() { return inZone(this.x, this.z); }
  // charge suspendue sur le trajet, devant le travailleur
  loadAhead(L, tx, tz) {
    const dx = tx - this.x, dz = tz - this.z, d = Math.hypot(dx, dz);
    if (!L || d < 1e-6) return false;
    const now = loadDist(L, this.x, this.z), look = Math.min(d, WALK_AHEAD);
    for (let k = 0.3; k <= look + 0.2; k += 0.4) {
      const f = Math.min(k, look) / d, a = loadDist(L, this.x + dx * f, this.z + dz * f);
      if (a < WALK_CLEAR && a < now) return true;
    }
    return false;
  }
  update(dt, load = null) {
    let moving = false;
    if (this.wait > 0) { this.wait -= dt; this.blocked = false; this.blockT = 0; }
    else {
      let P = this.path, j = this.i + this.dir;
      let [tx, tz] = P[j];
      this.blocked = this.loadAhead(load, tx, tz);
      this.blockT = this.blocked ? this.blockT + dt : 0;
      // bloqué dans la zone : il rebrousse chemin vers l'entrée, puis ressort (mode 'out')
      if (this.blocked && this.mode === 'enter' && this.dir === 1 && this.inZone() && this.blockT > WALK_GIVEUP) {
        this.i += 1; this.dir = -1; this.blockT = 0; this.blocked = false;
        j = this.i + this.dir; [tx, tz] = P[j];
      }
      if (!this.blocked) {
      const dx = tx - this.x, dz = tz - this.z, d = Math.hypot(dx, dz), step = 1.2 * dt;
      if (d <= step) {
        this.x = tx; this.z = tz; this.i = j;
        if (j === P.length - 1 || j === 0) {
          if (this.mode === 'enter' && j === P.length - 1) { this.dir = -1; this.wait = 7; }
          else if (this.mode === 'enter' && j === 0) { this.mode = 'out'; this.path = SITE.patrol; this.i = 0; this.dir = 1; this.wait = 1; }
          else { this.dir = -this.dir; this.wait = j === 0 ? 6 : 4; this.h = 0; }   // face à la porte ou au coffre
        }
      } else { this.x += dx / d * step; this.z += dz / d * step; this.h = Math.atan2(dx, dz); moving = true; }
      }
    }
    if (moving) this.phase += dt * 7;
    this.amp = moving ? Math.min(1, this.amp + dt * 6) : this.amp * 0.85;
    this.sync();
  }
  // à la vitre du chauffeur : il tend le bon de livraison
  get handing() { return this.mode === 'enter' && this.dir === -1 && this.wait > 0 && this.i === this.path.length - 1; }
  sync() {
    const hand = this.handing;
    if (hand) this.h = 0;
    this.g.position.set(this.x, 0, this.z); this.g.rotation.y = this.h;
    this.paper.visible = this.mode === 'enter';
    if (hand) { this.fig.repos(); this.fig.atteindre(0, new THREE.Vector3(-0.12, 1.78, 0.5)); this.fig.head.rotation.x = -0.2; }
    else { if (this.wasHand) this.fig.repos(); this.fig.marche(this.phase, this.amp); }
    this.wasHand = hand;
  }
}

// Opérateur debout sur le marchepied, face au banc de leviers (regarde vers +z), mains sur 2 leviers.
// hands : positions des pommeaux (repère du monde).
function buildOperator(parent, hands) {
  const O = SITE.operator, f = new Personnage({ role: 'operateur' });
  f.g.position.set(O.x, O.step, O.z); parent.add(f.g);
  f.headG = f.head;     // la vue « poste » cache la tête
  // le groupe n'est pas tourné : point de la main = pommeau − position du personnage
  hands.forEach((h, i) => f.atteindre(i, h.clone().sub(f.g.position)));
  // après une chute (film de prévention) : debout sur le marchepied, mains sur les leviers
  const at = hands.map((h) => h.clone().sub(f.g.position));
  f.remettre = () => { f.relever(); f.g.quaternion.identity(); f.g.position.set(O.x, O.step, O.z); at.forEach((h, i) => f.atteindre(i, h)); };
  // marchepied grillagé (2 pieds)
  const sm = M(0x4b5258, { m: 0.6, r: 0.5 });
  box(0.66, 0.05, 0.62, sm, parent, O.x, O.step - 0.025, O.z);
  for (const dx of [-0.28, 0.28]) box(0.05, O.step - 0.05, 0.56, sm, parent, O.x + dx, (O.step - 0.05) / 2, O.z);
  return f;
}

// Cibles au sol : anneau, colonne de lumière, numéro. Seulement les deux prochaines (la suivante plus pâle).
export class Targets {
  constructor(parent) {
    this.g = new THREE.Group(); parent.add(this.g);
    this.items = [0, 1].map((k) => {
      const t = new THREE.Group(); this.g.add(t); t.visible = false;
      const c = k ? 0xffffff : 0xf2c200;
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.3, 48), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: k ? 0.5 : 0.95, side: THREE.DoubleSide, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; t.add(ring);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 3.5, 32, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: k ? 0.08 : 0.16, side: THREE.DoubleSide, depthWrite: false }));
      col.position.y = 1.75; t.add(col);
      const cv = document.createElement('canvas'); cv.width = cv.height = 128;
      const tex = new THREE.CanvasTexture(cv);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: k ? 0.6 : 1 }));
      sp.scale.set(1.1, 1.1, 1); sp.position.y = 4.1; t.add(sp);
      let arrow = null;
      if (!k) {
        const am = new THREE.MeshStandardMaterial({ color: 0xf2c200, emissive: 0x6a5200, roughness: 0.5 });
        arrow = new THREE.Group();
        const head = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.65, 20), am); head.rotation.x = Math.PI; arrow.add(head);
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.6, 14), am); shaft.position.y = 0.6; arrow.add(shaft);
        arrow.position.y = 5.2; t.add(arrow);
      }
      return { t, ring, col, cv, tex, sp, arrow, label: null };
    });
    // Chevrons au sol (demande 273, comme le chariot) : 3 chevrons jaunes près de la charge (ou sous le crochet),
    // tournés vers la prochaine destination, qui s'allument l'un après l'autre ; masqués tout près du but
    const shape = new THREE.Shape();   // chevron : pointe vers +z
    shape.moveTo(0, 0.55); shape.lineTo(0.5, -0.05); shape.lineTo(0.25, -0.05); shape.lineTo(0, 0.25);
    shape.lineTo(-0.25, -0.05); shape.lineTo(-0.5, -0.05); shape.closePath();
    const geo = new THREE.ShapeGeometry(shape); geo.rotateX(-Math.PI / 2); geo.scale(1, 1, -1);
    this.chev = new THREE.Group(); this.chev.visible = false; this.chev.renderOrder = 2; parent.add(this.chev);
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xf2c200, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      m.position.z = i * 0.55; m.renderOrder = 2; this.chev.add(m);
    }
    this.chev.scale.setScalar(1.4);
  }
  // from : charge ou crochet {x, z} ; floor(x, z) : hauteur de la surface sous le premier chevron
  chevrons(from, t, floor = () => 0) {
    const it = this.items[0], c = this.chev;
    c.visible = false;
    if (!from || !it.t.visible) return;
    const p = it.t.position, dx = p.x - from.x, dz = p.z - from.z, d = Math.hypot(dx, dz);
    const r = 1.4;
    if (d < r + 2.2) return;
    const a = Math.atan2(dx, dz);
    c.visible = true;
    const x = from.x + Math.sin(a) * r, z = from.z + Math.cos(a) * r;
    c.position.set(x, floor(x, z) + 0.05, z);
    c.rotation.y = a;
    c.children.forEach((m, i) => { const ph = (t * 2.2 - i * 0.33) % 1; m.material.opacity = 0.95 * (0.25 + 0.75 * Math.max(0, Math.sin(ph * Math.PI))); });
  }
  // list : [{ x, z, y?, label, r? }] (au plus deux)
  set(list) {
    this.items.forEach((it, k) => {
      const p = list[k];
      it.t.visible = !!p;
      if (!p) return;
      it.t.position.set(p.x, p.y || 0, p.z);
      const s = (p.r || 1.2) / 2.1; it.ring.scale.set(s, s, 1); it.col.scale.set(s, 1, s);
      if (it.label !== p.label) {
        it.label = p.label;
        const x = it.cv.getContext('2d'); x.clearRect(0, 0, 128, 128);
        x.fillStyle = k ? '#5a6068' : '#1e516d'; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill();
        x.lineWidth = 8; x.strokeStyle = '#fff'; x.stroke();
        x.fillStyle = '#fff'; x.font = '800 64px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(p.label ?? ''), 64, 68);
        it.tex.needsUpdate = true;
      }
    });
  }
  pulse(t) {
    const it = this.items[0];
    if (it.t.visible) { it.col.material.opacity = 0.12 + 0.07 * Math.sin(t * 4); it.arrow.position.y = 5.0 + 0.3 * Math.sin(t * 3.5); it.arrow.rotation.y = t; }
  }
}

// ---------------------------------------------------------------- construction du chantier
// hands : pommeaux des leviers tenus par l'opérateur (repère du monde)
export function buildSite(parent, hands) {
  const g = new THREE.Group(); parent.add(g);
  const out = { group: g };
  // ---- zone de levage balisée : balises tous les 2,5 m environ, ruban rouge et blanc entre les balises
  // balises tubulaires orange (modèle québécois, src/signalisation-qc.js)
  const Z = SITE.zone;
  const rc = document.createElement('canvas'); rc.width = 64; rc.height = 8;
  { const x = rc.getContext('2d'); for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#d0201a'; x.fillRect(i * 16, 0, 16, 8); } }
  const ribbonTex = new THREE.CanvasTexture(rc); ribbonTex.wrapS = THREE.RepeatWrapping; ribbonTex.colorSpace = THREE.SRGBColorSpace;
  const corners = [[Z.x0, Z.z0], [Z.x1, Z.z0], [Z.x1, Z.z1], [Z.x0, Z.z1]];
  const posts = [];
  for (let e = 0; e < 4; e++) {
    const [ax, az] = corners[e], [bx, bz] = corners[(e + 1) % 4], len = Math.hypot(bx - ax, bz - az), n = Math.ceil(len / 2.5);
    for (let i = 0; i < n; i++) {
      const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n;
      posts.push([x, z]);
    }
  }
  const gate = (x, z) => Math.abs(z - Z.z1) < 0.01 && x > Z.gate[0] + 0.01 && x < Z.gate[1] - 0.01;
  const pts = posts.filter(([x, z]) => !gate(x, z));
  for (const [x, z] of pts) {
    const b = baliseQC(); b.position.set(x, 0, z); g.add(b);
  }
  // ruban : entre les balises voisines (pas dans l'entrée)
  for (let i = 0; i < posts.length; i++) {
    const [ax, az] = posts[i], [bx, bz] = posts[(i + 1) % posts.length];
    const mx = (ax + bx) / 2, mz = (az + bz) / 2;
    if (gate(ax, az) || gate(bx, bz) || (Math.abs(mz - Z.z1) < 0.01 && mx > Z.gate[0] && mx < Z.gate[1])) continue;
    const len = Math.hypot(bx - ax, bz - az);
    const t = ribbonTex.clone(); t.repeat.set(len * 2, 1); t.needsUpdate = true;
    const r = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.08), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.7 }));
    r.position.set(mx, 0.95, mz); r.rotation.y = -Math.atan2(bz - az, bx - ax); g.add(r);
  }
  // ---- cercle peint de la portée maximale (tirets jaunes autour de la colonne)
  {
    const geo = [], n = 72;
    for (let i = 0; i < n; i += 2) {
      const r = new THREE.RingGeometry(SITE.reach - 0.07, SITE.reach + 0.07, 4, 1, i / n * Math.PI * 2, Math.PI * 2 / n);
      geo.push(r);
    }
    const mm = new THREE.MeshBasicMaterial({ color: 0xf2b705, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    for (const r of geo) { const m = new THREE.Mesh(r, mm); m.rotation.x = -Math.PI / 2; m.position.set(SLEW_X, 0.011, 0); g.add(m); }
  }
  // ---- aires de dépôt
  const A = SITE.depots.A, C = SITE.depots.C, B = SITE.depots.B;
  decalArea(g, A.n, A.x, A.z, 2 * A.hz, 2 * A.hx);
  out.decalC = decalArea(g, C.n, C.x, C.z, 2 * C.hz, 2 * C.hx);   // caché par le film des panneaux (src/films.js)
  // plateforme B : dalle de béton sur 4 blocs, nom peint sur le dessus
  const conc = M(0xb9b6ae, { r: 0.95 });
  box(2 * B.hx, 0.24, 2 * B.hz, conc, g, B.x, B.y - 0.12, B.z);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.5, B.y - 0.24, 0.5, M(0x9da3a6, { r: 0.95 }), g, B.x + sx * (B.hx - 0.4), (B.y - 0.24) / 2, B.z + sz * (B.hz - 0.4));
  decalArea(g, 'B', B.x, B.z, 2 * B.hz - 0.2, 2 * B.hx - 0.2, B.y + 0.006);
  // ---- camion de livraison (plateau, cabine avec chauffeur)
  {
    const Dl = SITE.delivery, bd = Dl.bed, cb = Dl.cab, zc = (bd.z0 + bd.z1) / 2;
    const red = M(0x2b7399, { r: 0.45, m: 0.2 }), dark = M(0x2a2d31, { r: 0.7 }), tire = M(0x1d1f22, { r: 0.9 });
    box(bd.x1 - bd.x0 + 0.1, 0.18, bd.z1 - bd.z0, M(0x6b5a44), g, (bd.x0 + bd.x1) / 2, bd.h - 0.09, zc);
    box(cb.x1 - bd.x0 - 0.4, 0.3, 0.9, dark, g, (cb.x1 + bd.x0) / 2, 0.75, zc);
    box(cb.x1 - cb.x0, cb.h - 0.75, cb.z1 - cb.z0, red, g, (cb.x0 + cb.x1) / 2, 0.75 + (cb.h - 0.75) / 2, zc, 0.12);
    // pare-brise et vitres latérales
    const glass = new THREE.MeshStandardMaterial({ color: 0x1c2a36, roughness: 0.15, metalness: 0.4 });
    box(0.04, 0.8, cb.z1 - cb.z0 - 0.3, glass, g, cb.x1 + 0.01, cb.h - 0.62, zc);
    for (const s of [-1, 1]) box(0.9, 0.62, 0.04, glass, g, cb.x1 - 0.6, cb.h - 0.62, zc + s * ((cb.z1 - cb.z0) / 2 + 0.005));
    // chauffeur (tête et épaules derrière la vitre)
    const hd = makeHead(0.12); hd.position.set(cb.x1 - 0.65, cb.h - 0.62, zc - 0.45); hd.rotation.y = Math.PI / 2; g.add(hd);
    const tr = makeTorse(0xff7a00); tr.position.set(cb.x1 - 0.68, cb.h - 0.62 - 0.12 - 0.6, zc - 0.45); tr.rotation.y = Math.PI / 2; g.add(tr);
    for (const x of [bd.x0 + 0.9, bd.x0 + 2.2, cb.x0 + 0.9]) for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.32, 20), tire); w.rotation.x = Math.PI / 2; w.position.set(x, 0.48, zc + s * 1.02); w.castShadow = true; g.add(w);
    }
    // ridelles basses du plateau
    for (const s of [-1, 1]) box(bd.x1 - bd.x0, 0.12, 0.05, red, g, (bd.x0 + bd.x1) / 2, bd.h + 0.06, zc + s * ((bd.z1 - bd.z0) / 2 - 0.025));
  }
  // ---- ligne électrique : poteaux de bois, traverse, isolateurs, 3 fils
  // groupe à part : les films de prévention (src/films.js) rapprochent ou éloignent la ligne du camion (setLineZ)
  const lg = out.lineG = new THREE.Group(); g.add(lg);
  {
    const L = SITE.line, wood = M(0x6b4f34, { r: 0.9 });
    for (const x of [-42, -14, 14, 42]) {
      cyl(0.16, 10, wood, lg, x, 5, L.z);
      box(0.14, 0.14, 2.0, wood, lg, x, L.y + 0.25, L.z);
      for (const dz of L.dz) cyl(0.05, 0.2, M(0x7da2b8, { r: 0.3 }), lg, x, L.y + 0.1, L.z + dz, 8);
    }
    out.wireMat = new THREE.MeshStandardMaterial({ color: 0x24272b, roughness: 0.6, metalness: 0.3, emissive: 0x000000 });
    for (const dz of L.dz) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 84, 8), out.wireMat); w.rotation.z = Math.PI / 2; w.position.set(0, L.y, L.z + dz); lg.add(w);
    }
    // distance d'approche (3 m autour des fils), montrée seulement dans les films : volume rouge transparent
    const zone = out.lineZone = new THREE.Mesh(new THREE.CylinderGeometry(L.min, L.min, 84, 40, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xd0201a, transparent: true, opacity: 0.07, depthWrite: false }));
    zone.rotation.z = Math.PI / 2; zone.scale.z = (L.min + 0.6) / L.min; zone.position.set(0, L.y, L.z); zone.visible = false; lg.add(zone);
  }
  // ---- roulotte de chantier
  {
    const T = SITE.trailer;
    box(6, 2.5, 2.6, M(0xeceae4, { r: 0.7 }), g, T.x, 1.55, T.z, 0.08);
    box(6.1, 0.12, 2.7, M(0x9a9da1), g, T.x, 2.86, T.z);
    box(0.9, 1.9, 0.05, M(0x1e516d), g, T.x + 1.6, 1.3, T.z - 1.31);
    for (const dx of [-1.6, -0.2]) box(1.0, 0.7, 0.05, new THREE.MeshStandardMaterial({ color: 0x1c2a36, roughness: 0.15, metalness: 0.4 }), g, T.x + dx, 1.9, T.z - 1.31);
    for (const dx of [-2.4, 2.4]) box(0.3, 0.3, 2.2, M(0x2a2d31), g, T.x + dx, 0.15, T.z);
  }
  // ---- coffre à outils de chantier (but du trajet du travailleur)
  {
    const T = SITE.toolbox;
    box(1.4, 0.75, 0.75, M(0xf2b705, { r: 0.6, m: 0.3 }), g, T.x, 0.42, T.z, 0.03);
    box(1.44, 0.08, 0.79, M(0x2a2d31, { r: 0.6 }), g, T.x, 0.83, T.z);
    for (const dx of [-0.6, 0.6]) box(0.12, 0.08, 0.7, M(0x2a2d31), g, T.x + dx, 0.04, T.z);
  }
  // ---- panneaux
  sign(g, signTexture(['ZONE DE LEVAGE', 'ACCÈS INTERDIT'], { fg: '#c4313a', border: '#c4313a', icon: walker2D('#1d1f22') }), -6.2, Z.z1 + 0.4, Math.PI, 1.3, 0.85);
  sign(lg, signTexture(['DANGER', 'LIGNE ÉLECTRIQUE', 'RESTEZ À 3 m'], { bg: '#ffffff', fg: '#1d1f22', border: '#c4313a', icon: bolt2D('#1d1f22') }), -10, SITE.line.z + 0.6, 0, 1.3, 0.9);
  sign(g, signTexture(['ÉPI OBLIGATOIRES', 'casque · bottes · dossard']), SITE.trailer.x + 3.6, SITE.trailer.z - 1.9, Math.PI, 1.3, 0.8);
  sign(g, signTexture(['CHARGE SUSPENDUE', 'NE PAS PASSER DESSOUS'], { fg: '#c4313a', border: '#c4313a' }), 7.2, Z.z1 + 0.4, Math.PI, 1.3, 0.75);
  // ---- personnages, cibles
  out.walker = new Walker(g);
  out.operator = buildOperator(g, hands);
  out.targets = new Targets(g);
  return out;
}

// ---------------------------------------------------------------- plan du chantier (minicarte et cartes)
// Haut = +x (avant du camion), droite = +z.
const VIEW = { x0: -14, x1: 14, z0: -13, z1: 15 };
function planShapes() {
  const Z = SITE.zone, Dl = SITE.delivery, L = SITE.line;
  return {
    zone: Z, line: L, bed: Dl.bed, cab: Dl.cab,
    truck: [[-5.3, -1.25], [4.9, 1.25]],
  };
}
// Plan de la pratique, comme celui du chariot élévateur : rapproché (environ 18 m de large), centré sur le
// crochet. Mode « flèche » (par défaut) : le plan tourne pour que la flèche pointe toujours vers le haut, comme
// un GPS ; mode « fixe » : l'avant du camion en haut. Prochaine cible : chemin pointillé et cible qui pulse ;
// une cible hors du plan est posée sur le bord, dans sa direction.
export class Minimap {
  constructor(canvas) { this.c = canvas; this.x = canvas.getContext('2d'); this.mode = 'boom'; this.th = 0; }
  // F : la grue libre (src/libre.js)
  draw(F) {
    const c = this.c, x = this.x;
    const W = c.clientWidth || 160, H = c.clientHeight || 160, dpr = Math.min(2, devicePixelRatio || 1);
    if (!W || !H) return;
    if (c.width !== Math.round(W * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const hk = F.hk || { x: SLEW_X, z: 0 }, fx = hk.x, fz = hk.z;
    const sc = W / 18;
    // orientation : direction colonne → crochet vers le haut (gardée si le crochet est près de la colonne)
    if (this.mode === 'boom') {
      const dx = hk.x - SLEW_X, dz = hk.z;
      if (Math.hypot(dx, dz) > 0.6) this.th = -Math.PI / 2 - Math.atan2(-dx, dz);
    } else this.th = 0;
    const ct = Math.cos(this.th), st = Math.sin(this.th), cx = W / 2, cy = H * (this.mode === 'boom' ? 0.6 : 0.5);
    const P = (wx, wz) => { const u = wz - fz, v = -(wx - fx); return [cx + (u * ct - v * st) * sc, cy + (u * st + v * ct) * sc]; };
    const poly = (pts, fill, stroke, lw = 1, dash) => {
      x.beginPath(); pts.forEach(([a, b], i) => { const [u, v] = P(a, b); if (i) x.lineTo(u, v); else x.moveTo(u, v); }); x.closePath();
      if (fill) { x.fillStyle = fill; x.fill(); }
      if (stroke) { x.setLineDash(dash || []); x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); x.setLineDash([]); }
    };
    const rect = (x0, z0, x1, z1, fill, stroke, lw, dash) => poly([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], fill, stroke, lw, dash);
    x.clearRect(0, 0, W, H);
    x.fillStyle = 'rgba(176,168,152,0.96)'; x.fillRect(0, 0, W, H);
    const S = planShapes(), Z = S.zone;
    rect(Z.x0, Z.z0, Z.x1, Z.z1, null, '#d0201a', 1.5, [5, 4]);                     // zone balisée
    { const [u, v] = P(SLEW_X, 0); x.setLineDash([4, 4]); x.strokeStyle = '#c99a00'; x.lineWidth = 1.2; x.beginPath(); x.arc(u, v, SITE.reach * sc, 0, 7); x.stroke(); x.setLineDash([]); }
    // ligne électrique et sa distance d'approche
    rect(-60, S.line.z, 60, S.line.z + S.line.min, 'rgba(208,32,26,.16)');
    { x.strokeStyle = '#d0201a'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(...P(-60, S.line.z)); x.lineTo(...P(60, S.line.z)); x.stroke(); }
    for (const d of Object.values(SITE.depots)) rect(d.x - d.hx, d.z - d.hz, d.x + d.hx, d.z + d.hz, d.y ? '#9da3a6' : 'rgba(242,183,5,.35)', '#c99a00', 1.2);
    rect(S.bed.x0, S.bed.z0, S.bed.x1, S.bed.z1, '#7c6a52');
    rect(S.cab.x0, S.cab.z0, S.cab.x1, S.cab.z1, '#2b7399');
    rect(S.truck[0][0], S.truck[0][1], S.truck[1][0], S.truck[1][1], '#c4313a', '#1d1f22', 1.2);
    // avant du camion : petit triangle
    poly([[S.truck[1][0] + 0.9, 0], [S.truck[1][0] - 0.2, -0.8], [S.truck[1][0] - 0.2, 0.8]], '#1d1f22');
    for (const L of F.loads) rect(L.x - L.w / 2, L.z - L.d / 2, L.x + L.w / 2, L.z + L.d / 2, L === F.load ? '#1e516d' : '#5a6068', '#2a2e33', 0.8);
    // flèche (de la colonne à la tête de flèche)
    if (F.tipW) { x.strokeStyle = '#f2b705'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(...P(SLEW_X, 0)); x.lineTo(...P(F.tipW.x, F.tipW.z)); x.stroke(); x.lineCap = 'butt'; }
    // prochaine cible : chemin pointillé, cible qui pulse ; hors du plan : sur le bord
    const T = F.targetList || [];
    if (T.length) {
      const [hu, hv] = P(fx, fz);
      x.setLineDash([6, 4]); x.strokeStyle = 'rgba(0,150,190,.9)'; x.lineWidth = 2.2;
      x.beginPath(); x.moveTo(hu, hv); for (const t of T) x.lineTo(...P(t.x, t.z)); x.stroke(); x.setLineDash([]);
      const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 220);
      T.slice().reverse().forEach((t, i) => {
        const k = T.length - 1 - i;
        let [u, v] = P(t.x, t.z);
        const m = 12, out = u < m || u > W - m || v < m || v > H - m;
        if (out) { const dx = u - hu, dy = v - hv, f = Math.min(Math.abs((dx > 0 ? W - m - hu : m - hu) / (dx || 1e-6)), Math.abs((dy > 0 ? H - m - hv : m - hv) / (dy || 1e-6))); u = hu + dx * f; v = hv + dy * f; }
        if (!k) { x.strokeStyle = 'rgba(0,150,190,.9)'; x.lineWidth = 2; x.beginPath(); x.arc(u, v, 9 + 4 * pulse, 0, 7); x.stroke(); }
        // nouvelle destination (demande 281) : second anneau plus ample pendant 3 s, puis la pulsation normale ;
        // animations réduites : anneau fixe
        const cue = !k && F.destCue ? F.destCue - performance.now() : 0;
        if (cue > 0) {
          const still = F.motionStill && F.motionStill(), ph = still ? 0.5 : (performance.now() % 750) / 750;
          x.strokeStyle = `rgba(90,190,255,${(still ? 0.95 : (1 - ph) * Math.min(1, cue / 600)).toFixed(3)})`;
          x.lineWidth = 3; x.beginPath(); x.arc(u, v, still ? 17 : 10 + 18 * ph, 0, 7); x.stroke();
        }
        x.fillStyle = k ? '#5a6068' : '#f2c200'; x.strokeStyle = '#1d1f22'; x.lineWidth = 1.2;
        x.beginPath(); x.arc(u, v, 7.5, 0, 7); x.fill(); x.stroke();
        x.fillStyle = k ? '#fff' : '#1d1f22'; x.font = '700 9px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(t.label ?? ''), u, v + 0.5);
      });
    }
    // crochet (centre du plan)
    { const [u, v] = P(fx, fz); x.fillStyle = '#fff'; x.strokeStyle = '#1d1f22'; x.lineWidth = 1.6; x.beginPath(); x.arc(u, v, 4.2, 0, 7); x.fill(); x.stroke(); }
    if (F.walker) { const [u, v] = P(F.walker.x, F.walker.z); x.fillStyle = '#ff7a00'; x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.beginPath(); x.arc(u, v, 4.2, 0, 7); x.fill(); x.stroke(); }
  }
}
// petit plan d'un exercice pour sa carte (SVG) : le chantier, les cibles numérotées
export function exercisePlanSVG(ex, loads) {
  const sc = 4.2, W = (VIEW.z1 - VIEW.z0) * sc, H = (VIEW.x1 - VIEW.x0) * sc;
  const cz = (VIEW.z0 + VIEW.z1) / 2, cx = (VIEW.x0 + VIEW.x1) / 2;
  const P = (wx, wz) => [(W / 2 + (wz - cz) * sc).toFixed(1), (H / 2 - (wx - cx) * sc).toFixed(1)];
  const r = (x0, z0, x1, z1, fill, extra = '') => { const [u, v] = P(x1, z0), [u1, v1] = P(x0, z1); return `<rect x="${u}" y="${v}" width="${(u1 - u).toFixed(1)}" height="${(v1 - v).toFixed(1)}" fill="${fill}" ${extra}/>`; };
  const S = planShapes(), Z = S.zone;
  let g = `<rect width="${W}" height="${H}" fill="#d8d2c6"/>`;
  g += r(Z.x0, Z.z0, Z.x1, Z.z1, 'none', 'stroke="#d0201a" stroke-width="2" stroke-dasharray="6 4"');
  const [lu] = P(0, S.line.z); g += `<line x1="${lu}" y1="0" x2="${lu}" y2="${H}" stroke="#d0201a" stroke-width="3"/>`;
  for (const d of Object.values(SITE.depots)) g += r(d.x - d.hx, d.z - d.hz, d.x + d.hx, d.z + d.hz, d.y ? '#9da3a6' : '#ecd27a');
  g += r(S.bed.x0, S.bed.z0, S.bed.x1, S.bed.z1, '#7c6a52') + r(S.cab.x0, S.cab.z0, S.cab.x1, S.cab.z1, '#2b7399');
  g += r(S.truck[0][0], S.truck[0][1], S.truck[1][0], S.truck[1][1], '#c4313a', 'stroke="#1d1f22" stroke-width="1.2"');
  for (const L of loads) { const [w, , d] = L.size; g += r(L.at[0] - w / 2, L.at[1] - d / 2, L.at[0] + w / 2, L.at[1] + d / 2, '#5a6068'); }
  const pts = [];
  for (const s of ex.steps) { const p = s.dest && s.dest(); if (p && !pts.some((q) => q.label === p.label)) pts.push(p); }
  if (pts.length) {
    const [u0, v0] = P(SLEW_X, 0);
    g += `<path d="M${u0} ${v0}${pts.map((p) => ` L${P(p.x, p.z).join(' ')}`).join('')}" fill="none" stroke="#1e516d" stroke-width="3" stroke-dasharray="6 4"/>`;
  }
  pts.forEach((p) => { const [u, v] = P(p.x, p.z); g += `<circle cx="${u}" cy="${v}" r="10" fill="#f2c200" stroke="#1d1f22" stroke-width="1.4"/><text x="${u}" y="${(+v + 4.5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" font-family="Arial" fill="#1d1f22">${p.label}</text>`; });
  return `<svg class="ex-plan" viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg>`;
}
