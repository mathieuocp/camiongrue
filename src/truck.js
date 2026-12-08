// Modèle 3D du camion-grue : camion porteur à plateau et grue à flèche articulée fixée derrière la cabine.
// Axes : x = avant du camion (la cabine est du côté +x), y = hauteur, z = côté droit du camion (+z).
// Le conducteur est à gauche (côté -z), comme au Canada. Unités : mètres.
// Chaque pièce nommée (PARTS de data.js) est enregistrée dans this.parts[id] : liste de maillages,
// pour la mise en évidence dans la vue 3D des pièces.
// État animé (this.state, valeurs visées dans this.target) :
//   stabH 0..1 (bras sortis à l'horizontale), stabV 0..1 (vérins descendus), slew (rad, 0 = flèche vers
//   l'arrière, positif = vers la droite du camion vue d'en haut), a1 (angle de la flèche principale avec
//   l'horizontale, rad), a2 (angle de la flèche secondaire par rapport à la principale, rad, négatif = pliée
//   vers le bas), ext 0..1 (rallonges), drop (longueur de câble sous la poulie, m).
import * as THREE from 'three';
import { EXT_STAGES } from './data.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
// Logos intégrés au paquet (data URL) : WebGL refuse les images chargées depuis file://
import decalFonce from './decal-pavillon-fonce.webp';
import decalSae from './decal-sae.webp';
import decalCss from './decal-css.webp';

// Autocollant plat (logo) : image transparente sur un plan, à l'aspect de l'image (hauteur = largeur × ratio) ;
// léger décalage de profondeur pour éviter le scintillement sur la surface (comme le chariot élévateur).
function decal(url, w, ratio, x, y, z, rotY) {
  const tex = new THREE.TextureLoader().load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.05, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, w * ratio), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  return mesh;
}

const C = {
  cab: 0xe9ecef, cabDark: 0x2b3036, frame: 0x1d2024, crane: 0xc0392b, craneDark: 0x8e2a20, steel: 0x8d949b,
  rubber: 0x16181b, rim: 0xb8bec4, deck: 0x6b5a45, wood: 0xb98d52, glass: 0x22313d, yellow: 0xf2b705,
  black: 0x111315, hose: 0x101113, chrome: 0xc9ced3, grey: 0x6d747b,
};
export const SLEW_X = 0.95;         // axe de rotation de la grue (x)
export const SLEW_Y = 1.42;               // dessus de la couronne d'orientation
const COL_H = 0.85;                 // hauteur de la colonne
const L1 = 2.0;                     // longueur de la flèche principale (axe à axe)
const L2 = 2.3;                     // longueur de la flèche secondaire, rallonges rentrées
const EXT = 6.2;                    // course totale des rallonges (4 rallonges de 1,55 m)
const N_EXT = 4;                    // nombre de rallonges
const STAB_OUT = 1.55;              // course horizontale de chaque bras stabilisateur
// position des patins, stabilisateurs sortis : avant (à la colonne de la grue), arrière, demi-largeur
export const STAB_PADS = { xf: 0.95, xr: -4.6, zw: 1.32 + STAB_OUT };
// Transport : flèche principale levée, flèche secondaire repliée vers le bas ; hauteur totale ≈ 4,2 m
export const TRANSPORT = { stabH: 0, stabV: 0, slew: 0, a1: 1.15, a2: -2.72, ext: 0, drop: 0.25 };
export const WORK = { stabH: 1, stabV: 1, slew: 1.25, a1: 0.75, a2: -0.55, ext: 0.5, drop: 3.6 };

export function textTexture(lines, { w = 512, h = 256, bg = '#fbfaf7', fg = '#16181b', border = '#16181b', font = 'Barlow Condensed, Arial Narrow, sans-serif', sizes = null } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  if (border) { g.strokeStyle = border; g.lineWidth = Math.max(6, w / 60); g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth); }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const n = lines.length;
  lines.forEach((t, i) => {
    const s = sizes ? sizes[i] : h / (n + 0.8);
    g.font = `700 ${s}px ${font}`;
    g.fillText(t, w / 2, (h / (n + 1)) * (i + 1));
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Plaque de capacité du poste de commande (texture) : la flèche et ses 4 rallonges, avec la portée maximale
// et la capacité de chaque palier (EXT_STAGES). Plus il y a de rallonges sorties, plus la capacité diminue.
function chartTexture() {
  const c = document.createElement('canvas'); c.width = 768; c.height = 480;
  const g = c.getContext('2d'), F = (s, w = 700) => `${w} ${s}px Barlow Condensed, Arial Narrow, sans-serif`;
  g.fillStyle = '#fbfaf7'; g.fillRect(0, 0, 768, 480);
  g.strokeStyle = '#16181b'; g.lineWidth = 8; g.strokeRect(4, 4, 760, 472);
  g.fillStyle = '#f2b705'; g.fillRect(8, 8, 752, 66);
  g.fillStyle = '#16181b'; g.font = F(50); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('PLAQUE DE CAPACITÉ', 384, 42);
  const rMax = EXT_STAGES[EXT_STAGES.length - 1].r, X = (r) => 70 + (r / rMax) * 640, yB = 150;
  // colonne, partie fixe, rallonges
  g.fillStyle = '#8e2a20'; g.fillRect(X(0) - 8, yB - 6, 16, 70);
  EXT_STAGES.forEach((st, i) => {
    const a = i ? EXT_STAGES[i - 1].r : 0, h = i ? 26 - i * 3 : 30;
    g.fillStyle = i % 2 ? '#d4503f' : '#c0392b'; g.fillRect(X(a), yB - h / 2, X(st.r) - X(a), h);
    g.strokeStyle = '#16181b'; g.lineWidth = 2; g.strokeRect(X(a), yB - h / 2, X(st.r) - X(a), h);
    g.beginPath(); g.moveTo(X(st.r), yB + 20); g.lineTo(X(st.r), yB + 40); g.stroke();
  });
  // tableau : rallonges sorties, portée maximale, capacité
  const y0 = 222, rh = 50, cols = [['RALLONGES', 175], ['PORTÉE MAX.', 400], ['CAPACITÉ', 615]];
  g.font = F(30); cols.forEach(([t, x]) => g.fillText(t, x, y0));
  EXT_STAGES.forEach((st, i) => {
    const y = y0 + 40 + i * rh * 0.82;
    if (i % 2 === 0) { g.fillStyle = 'rgba(22,24,27,.07)'; g.fillRect(40, y - 20, 688, 40); }
    g.fillStyle = '#16181b'; g.font = F(34, 600);
    g.fillText(st.n === 0 ? 'Aucune' : String(st.n), 175, y);
    g.fillText(`${String(st.r).replace('.', ',')} m`, 400, y);
    g.font = F(36, 800);
    g.fillText(`${st.kg.toLocaleString('fr-CA')} kg`, 615, y);
  });
  g.font = F(22, 600); g.fillStyle = '#444';
  g.fillText('Stabilisateurs sortis au complet · Exemple de formation', 384, 462);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; return tex;
}

export class Truck {
  constructor(scene, chartRows = []) {
    this.scene = scene;
    this.parts = {};
    this.root = new THREE.Group();
    scene.add(this.root);
    this.chartRows = chartRows;
    this.buildChassis();
    this.buildCab();
    this.buildDeck();
    this.buildStabilizers();
    this.buildCrane();
    this.buildControls();
    this.state = { ...TRANSPORT };
    this.target = { ...TRANSPORT };
    this.limit = 'off';
    this.update(0, 0);
  }

  mat(color, o = {}) {
    return new THREE.MeshStandardMaterial({ color, roughness: o.roughness ?? 0.6, metalness: o.metalness ?? 0.2, map: o.map || null, transparent: !!o.transparent, opacity: o.opacity ?? 1, emissive: o.emissive ?? 0x000000, emissiveIntensity: o.ei ?? 1 });
  }
  reg(id, ...meshes) { if (!id) return; (this.parts[id] = this.parts[id] || []).push(...meshes); }
  // Boîte à arêtes arrondies (tôle pliée, pièces moulées) : rayon d'environ 14 % du plus petit côté, au plus
  // 5 cm (o.r pour un autre rayon). Les pièces minces (vitres, étiquettes, tiges) restent à arêtes vives.
  box(w, h, d, color, part, parent, x = 0, y = 0, z = 0, o = {}) {
    const mn = Math.min(w, h, d), r = Math.min(o.r ?? Math.min(0.05, mn * 0.14), mn * 0.45);
    const geo = o.sharp || r < 0.006 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, r > 0.03 ? 2 : 1, r);
    const m = new THREE.Mesh(geo, this.mat(color, o));
    m.position.set(x, y, z); m.castShadow = o.shadow !== false; m.receiveShadow = true;
    parent.add(m); this.reg(part, m);
    return m;
  }
  cyl(r, len, color, part, parent, x, y, z, axis = 'y', o = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(o.r2 ?? r, r, len, o.seg || 20), this.mat(color, o));
    if (axis === 'x') m.rotation.z = Math.PI / 2;
    if (axis === 'z') m.rotation.x = Math.PI / 2;
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
    parent.add(m); this.reg(part, m);
    return m;
  }
  // cylindre placé entre 2 points (repère du parent), mis à jour par setBetween
  rod(r, color, part, parent, o = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, o.seg || 14), this.mat(color, o));
    m.castShadow = true; parent.add(m); this.reg(part, m);
    return m;
  }
  setBetween(m, a, b) {
    const d = b.clone().sub(a), len = Math.max(0.001, d.length());
    m.position.copy(a).addScaledVector(d, 0.5);
    m.scale.set(1, len, 1);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  }

  // ---------------------------------------------------------------- camion porteur
  buildChassis() {
    const g = this.root;
    // longerons du châssis (2 poutres en U), de l'avant à l'arrière
    for (const s of [-1, 1]) this.box(9.3, 0.28, 0.1, C.frame, 'chassis', g, -0.3, 0.92, s * 0.45, { metalness: 0.4 });
    for (const x of [4.0, 2.3, 0.4, -1.6, -3.1, -4.6]) this.box(0.12, 0.2, 0.9, C.frame, 'chassis', g, x, 0.92, 0);
    // pare-chocs avant
    this.box(0.22, 0.32, 2.4, C.chrome, 'cabine', g, 4.62, 0.78, 0, { metalness: 0.7, roughness: 0.3 });
    // roues : essieu avant simple, essieux arrière en tandem à roues jumelées.
    // Pneu : profil tourné (bande de roulement légèrement bombée, flancs arrondis) ; jante en acier en retrait,
    // moyeu et 8 écrous sur la face extérieure.
    const prof = [[0.3, -0.125], [0.36, -0.14], [0.43, -0.152], [0.485, -0.148], [0.51, -0.132], [0.522, -0.1], [0.527, -0.05], [0.528, 0],
      [0.527, 0.05], [0.522, 0.1], [0.51, 0.132], [0.485, 0.148], [0.43, 0.152], [0.36, 0.14], [0.3, 0.125]];
    const tireG = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 32).rotateX(Math.PI / 2);
    const rimG = new THREE.CylinderGeometry(0.3, 0.3, 0.25, 24).rotateX(Math.PI / 2);
    const dishG = new THREE.TorusGeometry(0.255, 0.022, 6, 24).translate(0, 0, 0.125);
    const hubG = mergeGeometries([
      new THREE.CylinderGeometry(0.12, 0.13, 0.05, 16).rotateX(Math.PI / 2).translate(0, 0, 0.145),
      new THREE.CylinderGeometry(0.06, 0.075, 0.06, 12).rotateX(Math.PI / 2).translate(0, 0, 0.18),
      ...Array.from({ length: 8 }, (_, k) => new THREE.CylinderGeometry(0.017, 0.017, 0.035, 6).rotateX(Math.PI / 2).translate(Math.cos(k * Math.PI / 4) * 0.165, Math.sin(k * Math.PI / 4) * 0.165, 0.152)),
    ]);
    const tireM = this.mat(C.rubber, { roughness: 0.92, metalness: 0 });
    const rimM = this.mat(C.rim, { metalness: 0.55, roughness: 0.38 });
    const hubM = this.mat(C.steel, { metalness: 0.7, roughness: 0.3 });
    const wheel = (x, z, part, face) => {
      const w = new THREE.Group(); w.position.set(x, 0.52, z); if (face < 0) w.rotation.y = Math.PI; g.add(w);
      const parts = [new THREE.Mesh(tireG, tireM), new THREE.Mesh(rimG, rimM)];
      if (face) parts.push(new THREE.Mesh(dishG, rimM), new THREE.Mesh(hubG, hubM));
      for (const m of parts) { m.castShadow = true; m.receiveShadow = true; w.add(m); }
      this.reg(part, ...parts);
    };
    for (const s of [-1, 1]) {
      wheel(3.45, s * 1.02, 'chassis', s);
      for (const x of [-2.35, -3.7]) { wheel(x, s * 0.84, 'chassis', 0); wheel(x, s * 1.16, 'chassis', s); }
    }
    for (const x of [3.45, -2.35, -3.7]) this.cyl(0.07, 2.1, C.frame, 'chassis', g, x, 0.52, 0, 'z');
    // garde-boue arrière (au-dessus du tandem), bavettes derrière les roues
    for (const s of [-1, 1]) {
      this.box(2.6, 0.06, 0.72, C.black, 'plateau', g, -3.0, 1.18, s * 1.0);
      this.box(0.03, 0.55, 0.62, C.black, 'plateau', g, -4.32, 0.6, s * 1.0, { roughness: 0.9 });
    }
    // barre anti-encastrement et feux arrière
    this.box(0.1, 0.12, 2.1, C.frame, 'chassis', g, -4.98, 0.62, 0);
    for (const s of [-1, 1]) {
      this.box(0.08, 0.5, 0.08, C.frame, 'chassis', g, -4.95, 0.86, s * 0.45);
      this.box(0.04, 0.1, 0.2, 0xc0201a, 'plateau', g, -4.93, 1.22, s * 1.05, { emissive: 0x300000 });
      this.box(0.04, 0.07, 0.07, 0xf28c1a, 'plateau', g, -4.93, 1.22, s * 0.86, { emissive: 0x301800 });
    }
    // réservoir hydraulique (côté droit, entre la cabine et le tandem) et réservoir de carburant (gauche)
    this.box(0.9, 0.5, 0.45, C.crane, 'reservoir', g, -0.9, 0.8, 0.78);
    this.cyl(0.06, 0.08, C.black, 'reservoir', g, -1.1, 1.08, 0.78, 'y');
    this.box(0.04, 0.2, 0.012, 0x2a3a44, 'reservoir', g, -0.62, 0.8, 1.008, { metalness: 0.3, roughness: 0.2 });   // voyant de niveau
    this.cyl(0.3, 0.9, C.chrome, 'cabine', g, -0.95, 0.75, -0.82, 'x', { metalness: 0.7, roughness: 0.3, seg: 28 });
    for (const x of [-0.68, -1.22]) this.cyl(0.308, 0.05, C.frame, 'cabine', g, x, 0.75, -0.82, 'x', { seg: 28 });   // sangles
    this.cyl(0.055, 0.05, C.frame, 'cabine', g, -0.75, 1.06, -0.82, 'y');   // bouchon
  }

  buildCab() {
    const g = this.root;
    const cab = this.cabGroup = new THREE.Group(); g.add(cab);
    // capot (moteur devant la cabine), calandre à barres, phares et clignotants
    this.box(1.4, 0.75, 1.9, C.cab, 'cabine', cab, 3.85, 1.48, 0, { r: 0.1 });
    this.box(0.06, 0.62, 1.1, C.chrome, 'cabine', cab, 4.57, 1.45, 0, { metalness: 0.7, roughness: 0.3, r: 0.025 });
    this.box(0.012, 0.5, 0.94, C.black, 'cabine', cab, 4.603, 1.45, 0, { sharp: true });
    for (let k = 0; k < 5; k++) this.box(0.02, 0.03, 0.94, C.chrome, 'cabine', cab, 4.61, 1.25 + k * 0.1, 0, { metalness: 0.7, roughness: 0.3, sharp: true });
    for (const s of [-1, 1]) {
      this.box(0.05, 0.18, 0.32, C.cabDark, 'cabine', cab, 4.56, 1.3, s * 0.78);
      this.box(0.02, 0.13, 0.26, 0xfff6d0, 'cabine', cab, 4.585, 1.3, s * 0.78, { emissive: 0x3a3320, sharp: true });
      this.box(0.03, 0.07, 0.1, 0xf28c1a, 'cabine', cab, 4.56, 1.3, s * 1.0, { emissive: 0x301800 });
    }
    // ailes avant : arc au-dessus de chaque roue, marchepied plat devant
    const wing = new THREE.CylinderGeometry(0.62, 0.62, 0.46, 18, 1, true, Math.PI / 2 + 0.35, Math.PI - 0.55).rotateX(Math.PI / 2);
    for (const s of [-1, 1]) {
      const m = new THREE.Mesh(wing, new THREE.MeshStandardMaterial({ color: C.cab, roughness: 0.6, metalness: 0.2, side: THREE.DoubleSide }));
      m.position.set(3.45, 0.52, s * 1.04); m.castShadow = true; cab.add(m); this.reg('cabine', m);
    }
    // cabine
    this.box(1.6, 1.85, 2.3, C.cab, 'cabine', cab, 2.35, 2.0, 0, { r: 0.12 });
    // portières : joints et poignées ; feux de gabarit et gyrophare sur le toit
    for (const s of [-1, 1]) {
      for (const x of [1.72, 3.0]) this.box(0.012, 1.3, 0.006, C.cabDark, 'cabine', cab, x, 1.7, s * 1.153, { sharp: true });
      this.box(0.16, 0.035, 0.03, C.chrome, 'cabine', cab, 1.9, 1.98, s * 1.16, { metalness: 0.7, roughness: 0.3, sharp: true });
    }
    // logos sur les 2 portières (cabine blanche : versions foncées) : Pavillon de l'Avenir, et dessous, même centre,
    // Centre de services scolaire de Kamouraska–Rivière-du-Loup (comme sur les flancs du chariot élévateur)
    for (const s of [-1, 1]) {
      const p = decal(decalFonce, 0.72, 355 / 900, 2.37, 1.79, s * 1.154, s > 0 ? 0 : Math.PI);
      const c = decal(decalCss, 0.41, 344 / 871, 2.37, 1.44, s * 1.154, s > 0 ? 0 : Math.PI);
      cab.add(p, c); this.reg('cabine', p, c);
    }
    for (const z of [-0.35, 0, 0.35]) this.box(0.05, 0.04, 0.1, 0xf28c1a, 'cabine', cab, 3.06, 2.93, z, { emissive: 0x402000, sharp: true });
    this.cyl(0.09, 0.05, C.frame, 'cabine', cab, 2.0, 2.95, 0, 'y');
    this.cyl(0.075, 0.13, 0xf2a20c, 'cabine', cab, 2.0, 3.04, 0, 'y', { emissive: 0x402800, transparent: true, opacity: 0.92, r2: 0.06 });
    this.box(1.62, 0.12, 2.32, C.cabDark, 'cabine', cab, 2.35, 1.1, 0);
    // pare-brise (incliné vers l'arrière) et vitres latérales
    const ws = this.box(0.04, 0.78, 2.1, C.glass, 'cabine', cab, 3.17, 2.45, 0, { metalness: 0.3, roughness: 0.15 });
    ws.rotation.z = 0.2;
    for (const s of [-1, 1]) this.box(0.9, 0.7, 0.03, C.glass, 'cabine', cab, 2.55, 2.45, s * 1.16, { metalness: 0.3, roughness: 0.15 });
    // rétroviseurs : miroir principal et miroir convexe, sur 2 bras
    for (const s of [-1, 1]) {
      this.box(0.07, 0.38, 0.2, C.black, 'cabine', cab, 3.15, 2.4, s * 1.46, { r: 0.025 });
      this.box(0.012, 0.32, 0.15, 0x9fb3c0, 'cabine', cab, 3.19, 2.4, s * 1.46, { metalness: 0.8, roughness: 0.1, sharp: true });
      for (const y of [2.55, 2.25]) this.box(0.3, 0.025, 0.025, C.black, 'cabine', cab, 3.05, y, s * 1.3, { sharp: true });
    }
    // volant (côté gauche) : colonne inclinée vers l'avant, volant perpendiculaire à la colonne
    const col = new THREE.Group(); col.position.set(2.85, 1.95, -0.48); col.rotation.z = -0.55; cab.add(col);
    this.cyl(0.03, 0.5, C.black, 'cabine', col, 0, -0.25, 0, 'y');
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 8, 24), this.mat(C.black));
    wheel.rotation.x = Math.PI / 2; col.add(wheel); this.reg('cabine', wheel);
    // marchepieds de la cabine
    for (const s of [-1, 1]) for (const y of [0.55, 0.9]) this.box(0.45, 0.04, 0.22, C.steel, 'cabine', cab, 2.5, y, s * 1.12, { metalness: 0.6 });
    // échappement vertical derrière la cabine
    this.cyl(0.07, 1.6, C.chrome, 'cabine', cab, 1.47, 2.4, 0.95, 'y', { metalness: 0.7, roughness: 0.3 });
  }

  buildDeck() {
    const g = this.root;
    // plateau : de la grue jusqu'à l'arrière
    this.box(5.2, 0.12, 2.45, C.deck, 'plateau', g, -2.3, 1.32, 0, { roughness: 0.85 });
    for (const s of [-1, 1]) this.box(5.2, 0.2, 0.08, C.frame, 'plateau', g, -2.3, 1.22, s * 1.22);
    // pare-cargaison derrière la grue
    this.box(0.08, 0.9, 2.3, C.steel, 'plateau', g, 0.25, 1.85, 0, { metalness: 0.5 });
    // cargaison : 2 paquets de blocs sur palette, bloqués et arrimés
    this.cargo = [];
    for (const x of [-2.0, -3.4]) {
      this.cargo.push(this.box(1.1, 0.12, 1.1, C.wood, 'plateau', g, x, 1.44, 0));
      this.cargo.push(this.box(1.0, 0.75, 1.0, 0x9da3a6, 'plateau', g, x, 1.88, 0, { roughness: 0.95, r: 0.02 }));
      this.cargo.push(this.box(0.03, 0.02, 2.48, C.yellow, 'plateau', g, x, 2.27, 0, { shadow: false }));
    }
    // marchepied et poignées d'accès (côté gauche, derrière la grue)
    for (const s of [-1, 1]) {
      for (const y of [0.5, 0.92]) this.box(0.4, 0.04, 0.22, C.steel, 'acces', g, -0.15, y, s * 1.33, { metalness: 0.6 });
      for (const x of [0.07, -0.37]) this.box(0.04, 1.0, 0.04, C.frame, 'acces', g, x, 0.75, s * 1.43);
      this.box(0.04, 0.7, 0.04, C.yellow, 'acces', g, 0.12, 1.75, s * 1.2);
    }
  }

  // ---------------------------------------------------------------- stabilisateurs (avant : sous la grue ; arrière)
  buildStabilizers() {
    const g = this.root;
    this.stabs = [];
    for (const [x, part] of [[SLEW_X, 'embase'], [-4.6, 'chassis']]) {
      // boîtier transversal fixe
      this.box(0.38, 0.32, 2.3, C.crane, part, g, x, 1.0, 0);
      for (const s of [-1, 1]) {
        const arm = new THREE.Group(); g.add(arm);
        arm.userData = { x, s };
        // bras mobile (sort du boîtier) et tête porte-vérin
        this.box(0.3, 0.24, 1.9, C.craneDark, 'stab', arm, 0, 0, -s * 0.6);
        this.box(0.34, 0.34, 0.3, C.crane, 'stab', arm, 0, 0.04, s * 0.3);
        // vérin vertical : corps fixe à la tête, tige qui descend
        const barrel = this.cyl(0.09, 1.0, C.crane, 'verinstab', arm, 0, 0.05, s * 0.3, 'y');
        const leg = new THREE.Group(); arm.add(leg);
        this.cyl(0.055, 0.85, C.chrome, 'verinstab', leg, 0, -0.475, 0, 'y', { metalness: 0.8, roughness: 0.25 });
        this.cyl(0.2, 0.06, C.frame, 'patins', leg, 0, -0.92, 0, 'y', { seg: 24 });
        leg.position.set(0, -0.1, s * 0.3);
        // calage sous le patin (posé au sol)
        const crib = this.box(0.55, 0.08, 0.55, 0x3f4a52, 'calage', g, x, 0.04, 0, { roughness: 0.8 });
        this.stabs.push({ arm, leg, barrel, crib, x, s });
      }
    }
  }

  // ---------------------------------------------------------------- grue articulée
  buildCrane() {
    const g = this.root;
    // base et couronne d'orientation (fixes)
    this.box(0.9, 0.3, 0.9, C.crane, 'embase', g, SLEW_X, 1.27, 0);
    this.cyl(0.42, 0.12, C.frame, 'couronne', g, SLEW_X, SLEW_Y - 0.02, 0, 'y', { metalness: 0.5, seg: 32 });
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      this.cyl(0.03, 0.05, C.steel, 'couronne', g, SLEW_X + Math.cos(a) * 0.36, SLEW_Y + 0.05, Math.sin(a) * 0.36, 'y', { metalness: 0.7 });
    }
    // partie tournante
    const slew = this.slew = new THREE.Group(); slew.position.set(SLEW_X, SLEW_Y, 0); g.add(slew);
    // repère du bras : +x = vers la flèche (rotation de 180° : à slew = 0, la flèche pointe vers l'arrière)
    const arm = this.arm = new THREE.Group(); arm.rotation.y = Math.PI; slew.add(arm);
    this.cyl(0.4, 0.14, C.crane, 'colonne', arm, 0, 0.07, 0, 'y', { seg: 32 });
    this.box(0.5, COL_H, 0.5, C.crane, 'colonne', arm, 0, COL_H / 2, 0);
    for (const s of [-1, 1]) this.box(0.42, 0.45, 0.06, C.craneDark, 'colonne', arm, 0.12, COL_H - 0.05, s * 0.22);
    this.cyl(0.07, 0.56, C.steel, 'colonne', arm, 0.12, COL_H - 0.05, 0, 'z', { metalness: 0.7 });
    // flèche principale : articulée en haut de la colonne
    const b1 = this.boom1 = new THREE.Group(); b1.position.set(0.12, COL_H - 0.05, 0); arm.add(b1);
    this.box(L1 + 0.2, 0.36, 0.32, C.crane, 'fleche1', b1, L1 / 2, 0, 0);
    for (const s of [-1, 1]) this.box(0.4, 0.5, 0.05, C.craneDark, 'fleche1', b1, L1, 0.02, s * 0.18);
    this.cyl(0.06, 0.42, C.steel, 'fleche1', b1, L1, 0, 0, 'z', { metalness: 0.7 });
    // plaque de capacité (2 côtés de la flèche principale)
    const r0 = this.chartRows[0] || [3, 7200];
    const capTex = textTexture(['CAPACITÉ MAX.', `${String(r0[1]).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} kg à ${r0[0]} m`], { w: 512, h: 160, bg: '#f2b705', sizes: [52, 60] });
    for (const s of [-1, 1]) {
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.19), new THREE.MeshStandardMaterial({ map: capTex, roughness: 0.6 }));
      pl.position.set(L1 * 0.42, 0, s * 0.161); if (s < 0) pl.rotation.y = Math.PI; b1.add(pl); this.reg('fleche1', pl);
    }
    // boyaux le long de la flèche principale
    this.box(L1 - 0.6, 0.04, 0.04, C.hose, 'boyaux', b1, L1 / 2, 0.06, 0.19, { shadow: false });
    this.box(L1 - 0.6, 0.04, 0.04, C.hose, 'boyaux', b1, L1 / 2, -0.04, 0.19, { shadow: false });
    // flèche secondaire : articulée au bout de la principale, décalée vers le dessus de la principale
    const b2 = this.boom2 = new THREE.Group(); b2.position.set(L1, 0, 0); b1.add(b2);
    const OFF = 0.34;   // décalage de l'axe de la flèche secondaire
    this.box(L2 + 0.25, 0.3, 0.28, C.crane, 'fleche2', b2, L2 / 2 - 0.1, OFF, 0);
    for (const s of [-1, 1]) this.box(0.5, 0.5, 0.05, C.craneDark, 'fleche2', b2, 0.05, OFF * 0.5, s * 0.17);
    this.box(L2 - 0.4, 0.04, 0.04, C.hose, 'boyaux', b2, L2 / 2, OFF + 0.17, 0.07, { shadow: false });
    // logo du SAE (couleurs) sur les 2 côtés de la flèche secondaire, sur une plaque blanche (lisible sur le rouge)
    for (const s of [-1, 1]) {
      this.box(1.42, 0.272, 0.008, 0xfbfaf7, 'fleche2', b2, 1.22, OFF, s * 0.143, { roughness: 0.5, sharp: true });
      const d = decal(decalSae, 1.34, 201 / 1024, 1.22, OFF, s * 0.148, s > 0 ? 0 : Math.PI); b2.add(d); this.reg('fleche2', d);
    }
    // rallonges télescopiques (sections emboîtées, de plus en plus minces)
    this.exts = [];
    for (let k = 0; k < N_EXT; k++) {
      const gk = new THREE.Group(); b2.add(gk);
      this.box(L2 - 0.3, 0.25 - k * 0.035, 0.23 - k * 0.035, k % 2 ? C.crane : C.craneDark, 'rallonges', gk, 0, 0, 0);
      this.exts.push(gk);
    }
    // tête de flèche : poulie
    this.tip = new THREE.Group(); b2.add(this.tip);
    this.box(0.34, 0.3, 0.14, C.crane, 'rallonges', this.tip, 0.1, -0.05, 0);
    this.sheave = this.cyl(0.13, 0.06, C.steel, 'cable', this.tip, 0.18, -0.12, 0, 'z', { metalness: 0.7 });
    this.OFF = OFF;
    // treuil sur la flèche secondaire, près de l'articulation
    this.drum = this.cyl(0.16, 0.36, C.frame, 'treuil', b2, 0.75, OFF + 0.32, 0, 'z', { metalness: 0.5 });
    this.cyl(0.11, 0.12, C.grey, 'treuil', b2, 0.75, OFF + 0.32, 0.24, 'z', { metalness: 0.5 });
    this.box(0.3, 0.06, 0.44, C.craneDark, 'treuil', b2, 0.75, OFF + 0.16, 0);
    // vérins (corps + tige) : placés à chaque mise à jour entre leurs points d'attache
    this.v1a = this.rod(0.11, C.crane, 'verin1', arm); this.v1b = this.rod(0.06, C.chrome, 'verin1', arm, { metalness: 0.85, roughness: 0.2 });
    this.v2a = this.rod(0.09, C.crane, 'verin2', b1); this.v2b = this.rod(0.05, C.chrome, 'verin2', b1, { metalness: 0.85, roughness: 0.2 });
    // câble : du treuil à la poulie, puis de la poulie au moufle (repère du monde)
    this.ropeA = this.rod(0.012, C.steel, 'cable', b2, { metalness: 0.8, roughness: 0.35, seg: 6 });
    this.ropeB = this.rod(0.012, C.steel, 'cable', this.root, { metalness: 0.8, roughness: 0.35, seg: 6 });
    // moufle et crochet (repère du monde, pend à la verticale)
    const hk = this.hook = new THREE.Group(); this.root.add(hk);
    this.box(0.28, 0.34, 0.18, C.yellow, 'moufle', hk, 0, -0.17, 0);
    this.cyl(0.1, 0.2, C.steel, 'moufle', hk, 0, -0.08, 0, 'z', { metalness: 0.7 });
    this.cyl(0.03, 0.16, C.frame, 'moufle', hk, 0, -0.42, 0, 'y', { metalness: 0.6 });
    // crochet : arc ouvert vers +x du moufle ; linguet qui ferme l'ouverture
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.032, 10, 24, Math.PI * 1.5), this.mat(C.frame, { metalness: 0.6, roughness: 0.35 }));
    arc.position.set(0, -0.6, 0); arc.rotation.z = Math.PI * 0.5; arc.castShadow = true; hk.add(arc); this.reg('moufle', arc);
    const latch = this.box(0.016, 0.13, 0.05, C.yellow, 'linguet', hk, 0.07, -0.56, 0);
    latch.rotation.z = 0.5;
  }

  // ---------------------------------------------------------------- poste de commande (côté gauche, près de la grue)
  buildControls() {
    const g = this.root;
    const p = this.post = new THREE.Group(); p.position.set(SLEW_X, 0, -1.05); g.add(p);
    // support (sur le boîtier des stabilisateurs) et banc de distributeurs
    this.box(0.12, 0.24, 0.12, C.frame, 'poste', p, 0, 1.25, 0.1);
    this.box(0.95, 0.16, 0.2, C.grey, 'poste', p, 0, 1.38, 0, { metalness: 0.5 });
    // 6 leviers : poignées verticales, pivotent vers l'opérateur (côté -z) ou vers le camion.
    // L'opérateur regarde vers +z : sa gauche est l'avant du camion (+x). Le 1er levier (rotation) est
    // donc à l'avant (+x), dans le même ordre que l'étiquette lue de gauche à droite.
    this.levers = [];
    for (let k = 0; k < 6; k++) {
      const lv = new THREE.Group(); lv.position.set(0.4 - k * 0.16, 1.46, -0.02); p.add(lv);
      this.cyl(0.012, 0.38, C.black, 'leviers', lv, 0, 0.19, 0, 'y', { metalness: 0.5 });
      this.cyl(0.03, 0.08, C.black, 'leviers', lv, 0, 0.4, 0, 'y', { roughness: 0.9 });
      this.levers.push(lv);
    }
    // étiquette des leviers (au-dessus du banc, face à l'opérateur)
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.14), new THREE.MeshStandardMaterial({ map: textTexture(['ROT · FL.1 · FL.2 · RALL. · TREUIL · STAB.'], { w: 1024, h: 150, sizes: [44] }), roughness: 0.7 }));
    lab.position.set(0, 1.27, -0.105); lab.rotation.y = Math.PI; p.add(lab); this.reg('leviers', lab);
    // arrêt d'urgence (champignon rouge sur boîtier jaune)
    this.box(0.14, 0.14, 0.1, C.yellow, 'urgence', p, 0.52, 1.44, 0);
    this.cyl(0.05, 0.05, 0xd0201a, 'urgence', p, 0.52, 1.47, -0.06, 'z', { r2: 0.055 });
    // limiteur de moment de charge : boîtier à écran
    this.box(0.3, 0.26, 0.1, 0xe4e6e2, 'limiteur', p, -0.62, 1.62, 0.02);
    this.box(0.2, 0.13, 0.01, 0x1c3040, 'limiteur', p, -0.62, 1.64, -0.035, { emissive: 0x0a2030 });
    // témoins lumineux : colonne vert / jaune / rouge
    this.lights = {};
    [['vert', 0x1f9d55], ['jaune', 0xf5b800], ['rouge', 0xd0201a]].forEach(([k, col], i) => {
      this.lights[k] = this.cyl(0.045, 0.09, col, 'temoins', p, -0.62, 1.82 + i * 0.1, 0.02, 'y', { emissive: 0x000000, transparent: true, opacity: 0.9 });
      this.lights[k].userData.col = col;
    });
    // tableau de charge (plaque face à l'opérateur)
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.31), new THREE.MeshStandardMaterial({ map: chartTexture(), roughness: 0.7 }));
    plate.position.set(0.15, 1.75, 0.0); plate.rotation.y = Math.PI; p.add(plate); this.reg('tableau', plate);
    this.box(0.54, 0.35, 0.02, C.grey, 'tableau', p, 0.15, 1.75, 0.015);
    this.box(0.04, 0.3, 0.04, C.frame, 'tableau', p, 0.15, 1.5, 0.02);
  }

  // ---------------------------------------------------------------- géométrie
  // position (repère du bras) du bout de la flèche, et portée horizontale depuis l'axe de rotation
  tipLocal(st) {
    const p1 = new THREE.Vector2(0.12, COL_H - 0.05);
    const a = st.a1, b = st.a1 + st.a2;
    const k = new THREE.Vector2(p1.x + Math.cos(a) * L1, p1.y + Math.sin(a) * L1);
    const off = new THREE.Vector2(-Math.sin(b) * this.OFF, Math.cos(b) * this.OFF);
    const len = L2 + st.ext * EXT + 0.2;
    return new THREE.Vector2(k.x + off.x + Math.cos(b) * len, k.y + off.y + Math.sin(b) * len);
  }
  reach(st = this.state) { return Math.max(0, this.tipLocal(st).x); }
  // points de l'axe des flèches (repère du bras) : pied de la flèche principale, articulation, bout de la flèche
  boomLocal(st) {
    const p1 = new THREE.Vector2(0.12, COL_H - 0.05);
    const k = new THREE.Vector2(p1.x + Math.cos(st.a1) * L1, p1.y + Math.sin(st.a1) * L1);
    return { p1, k, tip: this.tipLocal(st) };
  }

  // ---------------------------------------------------------------- animation
  setTarget(t) { Object.assign(this.target, t); }
  atTarget() { return Object.keys(this.target).every((k) => Math.abs(this.target[k] - this.state[k]) < 0.003); }

  update(dt, t) {
    const S = this.state, T = this.target;
    // vitesses des mouvements (unités par seconde). Ordre de sécurité : stabilisateurs avant la grue.
    const rate = { stabH: 0.5, stabV: 0.6, slew: 0.45, a1: 0.28, a2: 0.4, ext: 0.3, drop: 1.1 };
    const step = (k) => { const d = T[k] - S[k], m = rate[k] * dt; S[k] += Math.abs(d) <= m ? d : Math.sign(d) * m; };
    if (dt > 0) {
      // Ordre sécuritaire, un mouvement après l'autre :
      // - stabilisateurs sortis (bras, puis vérins) avant tout mouvement de la grue ;
      // - grue rangée (rallonges et câble, rotation, puis flèches) avant de rentrer les stabilisateurs (vérins, puis bras) ;
      // - dépliage : flèches d'abord, rallonges et câble ensuite (sinon le bout de la flèche repliée descend sous le plateau).
      const off = (k, e = 0.004) => Math.abs(T[k] - S[k]) > e;
      const craneMoving = ['slew', 'a1', 'a2', 'ext', 'drop'].some((k) => off(k, 0.0005));
      const stabIn = T.stabH < S.stabH - 1e-4 || T.stabV < S.stabV - 1e-4;
      const stabOut = () => S.stabH > 0.995 && S.stabV > 0.995;
      const stabs = () => {
        if (T.stabV < S.stabV) step('stabV');
        else if (T.stabH !== S.stabH) step('stabH');
        else step('stabV');
      };
      const crane = () => {
        if (T.ext < S.ext - 1e-4 || (T.drop < S.drop - 1e-4 && T.drop <= 1.2)) {
          step('ext'); step('drop');                                   // repli : rallonges et câble d'abord
        } else if (off('a2', 0.01) && T.a2 < S.a2 && T.a2 < -2.0) {
          // colonne dans l'axe, flèche principale levée, puis flèche secondaire repliée
          if (off('slew')) step('slew'); else if (off('a1', 0.01) && T.a1 > S.a1) step('a1'); else { step('a1'); step('a2'); }
        } else {
          // dépliage : flèche secondaire d'abord, puis flèche principale (le bout ne passe pas dans le plateau)
          step('a2');
          if (!(S.a2 < -1.6 && T.a2 > S.a2 + 0.01)) step('a1');
          if (!(S.a2 < -2.0 && T.a2 > S.a2 + 0.01)) step('slew');    // flèche repliée : déplier avant de tourner
          const ready = !off('a1', 0.02) && !off('a2', 0.02);
          if (T.ext < S.ext || ready) step('ext');
          if (T.drop < S.drop || ready) step('drop');
        }
      };
      if (stabIn && craneMoving) crane();
      else if (!stabOut() && (T.stabH > S.stabH || T.stabV > S.stabV)) stabs();
      else if (!stabOut() && craneMoving && !stabIn) { /* aucun mouvement de grue sans stabilisateurs */ }
      else { stabs(); if (stabOut()) crane(); }
    }
    // stabilisateurs
    for (const st of this.stabs) {
      const out = 1.32 + S.stabH * STAB_OUT;
      st.arm.position.set(st.x, 1.0, st.s * (out - 0.3));
      st.leg.position.y = 0.55 - S.stabV * 0.52;
      st.crib.position.set(st.x, 0.04, st.s * out);
      st.crib.visible = S.stabH > 0.98;
    }
    // grue
    this.slew.rotation.y = S.slew;
    this.boom1.rotation.z = S.a1;
    this.boom2.rotation.z = S.a2;
    const e = S.ext * EXT;
    this.exts.forEach((gk, k) => gk.position.set(L2 / 2 + e * (k + 1) / N_EXT, this.OFF, 0));
    this.tip.position.set(L2 + e - 0.1, this.OFF, 0);
    // vérin de la flèche principale : de la colonne (côté flèche, bas) au dessous de la flèche
    this.root.updateMatrixWorld(true);
    const A = new THREE.Vector3(0.3, 0.2, 0);
    const Bw = this.boom1.localToWorld(new THREE.Vector3(L1 * 0.55, -0.2, 0));
    const Ba = this.arm.worldToLocal(Bw.clone());
    this.cylinder(this.v1a, this.v1b, A, Ba, 0.55);
    // vérin de la flèche secondaire : du dessus de la flèche principale au levier de la secondaire
    const C1 = new THREE.Vector3(0.45, 0.22, 0);
    const Dw = this.boom2.localToWorld(new THREE.Vector3(-0.35, this.OFF + 0.05, 0));
    const D1 = this.boom1.worldToLocal(Dw.clone());
    this.cylinder(this.v2a, this.v2b, C1, D1, 0.5);
    // câble et moufle
    const tipW = this.tip.localToWorld(new THREE.Vector3(0.3, -0.12, 0));
    const drumW = this.boom2.localToWorld(new THREE.Vector3(0.75, this.OFF + 0.45, 0));
    const tipB2 = this.boom2.worldToLocal(tipW.clone());
    this.setBetween(this.ropeA, this.boom2.worldToLocal(drumW.clone()), tipB2.clone().add(new THREE.Vector3(0, 0.12, 0)));
    this.tipW = tipW;
    this.hook.rotation.y = S.slew;
    if (!this.freeHook) {
      const hookTop = new THREE.Vector3(tipW.x, Math.max(0.75, tipW.y - S.drop), tipW.z);
      this.placeHook(hookTop);
    }
    this.drum.rotation.y = 0; this.drum.rotation.z = Math.PI / 2; this.drum.rotation.x = Math.PI / 2 + S.drop * 3;
    // leviers : penchent pendant les mouvements
    const mv = (k) => Math.sign(T[k] - S[k]) * (Math.abs(T[k] - S[k]) > 0.003 ? 1 : 0);
    const tilt = this.leverTilt || [mv('slew'), mv('a1'), -mv('a2'), mv('ext'), mv('drop'), mv('stabH') || mv('stabV')];
    if (dt > 0) this.levers.forEach((lv, i) => { lv.rotation.x += ((tilt[i] * 0.35) - lv.rotation.x) * Math.min(1, dt * 10); });
    // témoins du limiteur
    const L = this.limit;
    for (const [k, m] of Object.entries(this.lights)) {
      const on = L === k || (L === 'off' && false);
      m.material.emissive.setHex(on ? m.userData.col : 0x000000);
      m.material.emissiveIntensity = on ? 1.4 : 1;
    }
    void t;
  }
  // moufle : position du haut du moufle (repère du monde) ; le câble va de la tête de flèche au moufle
  placeHook(top) {
    this.setBetween(this.ropeB, this.tipW, top);
    this.hook.position.copy(top);
  }
  // vérin : corps fixé en a, tige jusqu'à b ; frac = part du corps
  cylinder(barrel, rod, a, b, frac) {
    const d = b.clone().sub(a), len = d.length();
    const bl = Math.min(len * frac + 0.15, len - 0.1);
    this.setBetween(barrel, a, a.clone().addScaledVector(d.clone().normalize(), bl));
    this.setBetween(rod, a.clone().addScaledVector(d.clone().normalize(), bl - 0.1), b);
  }

  // Vue 3D des pièces : met en évidence une pièce (teinte lumineuse)
  highlight(id) {
    for (const [pid, list] of Object.entries(this.parts)) for (const m of list) {
      const mt = m.material;
      if (!mt || !mt.emissive) continue;
      if (mt.userData.base === undefined) mt.userData.base = mt.emissive.getHex();
      const on = id && (pid === id || id === 'camion');
      if (pid === 'temoins' && !on) continue;
      mt.emissive.setHex(on && id !== 'camion' ? 0x2a6cff : mt.userData.base);
      mt.emissiveIntensity = on && id !== 'camion' ? 0.55 : 1;
    }
  }
  partBox(id) {
    const box = new THREE.Box3();
    if (id === 'camion') { box.expandByObject(this.root); return box; }
    (this.parts[id] || []).forEach((m) => box.expandByObject(m));
    return box;
  }
  partCenter(id) {
    const b = this.partBox(id);
    return b.isEmpty() ? new THREE.Vector3(0, 2, 0) : b.getCenter(new THREE.Vector3());
  }
  partSize(id) {
    const b = this.partBox(id);
    return b.isEmpty() ? 6 : b.getSize(new THREE.Vector3()).length();
  }
}
