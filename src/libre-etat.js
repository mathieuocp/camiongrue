// Grue libre : schéma « État de la grue » (colonne de gauche, comme le transfert de masse du chariot
// élévateur et du chargeur sur roues).
// 1. Flèche et rallonges, vue de côté : la partie fixe, puis les 4 rallonges. Chaque palier porte la capacité
//    de la plaque (EXT_STAGES) ; plus la flèche est longue, plus la capacité diminue. Le repère montre la
//    portée actuelle et la capacité à cette portée (même valeur que le limiteur).
// 2. Appuis, vue de dessus (avant du camion en haut) : le rectangle des 4 stabilisateurs, le triangle de
//    stabilité (colonne de la grue → 2 stabilisateurs arrière) et ses liens vers les stabilisateurs avant ;
//    centre de gravité combiné (camion, grue, charge) et part du poids sur chaque stabilisateur.
// Répartition : approximation de formation (interpolation bilinéaire du centre de gravité dans le rectangle
// des appuis). Ce n'est pas un calcul d'ingénierie.
import { EXT_STAGES, STAB_MASS } from './data.js';
import { SLEW_X, STAB_PADS } from './truck.js';

const nf = (n, d = 1) => n.toLocaleString('fr-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
const kg = (n) => `${Math.round(n).toLocaleString('fr-CA')} kg`;
const OK = '#1f9d55', AMBER = '#d99a00', BAD = '#d0201a';
export const padColor = (share) => (share < 0.03 ? '#8a939c' : share > 0.45 ? BAD : share > 0.35 ? AMBER : OK);

// part du poids sur chaque stabilisateur (avG, avD, arG, arD) pour un centre de gravité (x, z)
export function padShares(x, z) {
  const { xf, xr, zw } = STAB_PADS;
  const u = (x - xr) / (xf - xr), v = (z + zw) / (2 * zw);   // u : 0 = arrière, 1 = avant ; v : 0 = gauche, 1 = droite
  const raw = { avG: u * (1 - v), avD: u * v, arG: (1 - u) * (1 - v), arD: (1 - u) * v };
  let sum = 0;
  for (const k in raw) { raw[k] = Math.max(0, raw[k]); sum += raw[k]; }
  for (const k in raw) raw[k] = sum ? raw[k] / sum : 0.25;
  return raw;
}

// centre de gravité combiné en plan (repère du camion : x = avant, z = droite)
export function combinedCG(st, reach, liftedKg) {
  const c = Math.cos(st.slew), s = Math.sin(st.slew);
  const at = (r) => [SLEW_X - r * c, r * s];   // même convention que evalState (slew 0 = vers l'arrière)
  const parts = [
    [STAB_MASS.truck, STAB_MASS.truckX, 0],
    [STAB_MASS.column, SLEW_X, 0],
    [STAB_MASS.boom, ...at(reach * 0.45)],
  ];
  if (liftedKg > 0) parts.push([liftedKg, ...at(reach)]);
  let m = 0, x = 0, z = 0;
  for (const [mm, px, pz] of parts) { m += mm; x += mm * px; z += mm * pz; }
  return { m, x: x / m, z: z / m, tip: at(reach) };
}

export class CraneStatus {
  constructor(canvas) { this.c = canvas; this.sm = null; this.t = 0; }

  draw(st, ev, { stabOut, stow, lim }) {
    const c = this.c;
    if (!c || c.offsetParent === null) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), cw = c.clientWidth || 260, ch = c.clientHeight || 240;
    if (c.width !== Math.round(cw * dpr) || c.height !== Math.round(ch * dpr)) { c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr); }
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cw, ch);
    const cs = getComputedStyle(c), ink = cs.color || '#16181b', muted = cs.getPropertyValue('--muted').trim() || '#6b7480';
    const font = (s, w = 700) => { g.font = `${w} ${s}px Barlow, system-ui, sans-serif`; };
    const now = performance.now(), dt = Math.min(0.1, (now - (this.t || now)) / 1000); this.t = now;
    const limCol = { rouge: BAD, jaune: AMBER, vert: OK }[lim] || muted;

    // ------------------------------------------------ 1. flèche et rallonges (vue de côté)
    const top = 4, bh = 96, x0 = 10, x1 = cw - 10;
    const rMax = EXT_STAGES[EXT_STAGES.length - 1].r;
    const X = (r) => x0 + (r / rMax) * (x1 - x0);
    const yB = top + 52;
    font(11, 700); g.fillStyle = ink; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillText('Flèche et rallonges', x0, top + 11);
    const nOut = Math.min(4, Math.max(0, Math.ceil(st.ext * 4 - 0.02)));
    g.textAlign = 'right'; g.fillStyle = muted; font(10.5, 600);
    g.fillText(nOut === 0 ? 'Aucune rallonge sortie' : `${nOut} rallonge${nOut > 1 ? 's' : ''} sortie${nOut > 1 ? 's' : ''}`, x1, top + 11);
    // colonne
    g.fillStyle = '#8e2a20'; g.fillRect(X(0) - 3, yB - 2, 6, 26);
    // partie fixe (flèches 1 et 2), puis rallonges (de plus en plus minces)
    const segs = EXT_STAGES.map((s, i) => [i ? EXT_STAGES[i - 1].r : 0, s.r, i]);
    const extLen = st.ext * (rMax - EXT_STAGES[0].r);
    for (const [a, b, i] of segs) {
      const hgt = i === 0 ? 10 : 9 - i;
      const out = i === 0 || a - EXT_STAGES[0].r < extLen - 0.01;
      const end = i === 0 ? b : Math.min(b, EXT_STAGES[0].r + extLen);
      if (out && end > a) {
        g.fillStyle = i === 0 ? '#c0392b' : i % 2 ? '#d4503f' : '#c0392b';
        g.fillRect(X(a), yB - hgt / 2, X(end) - X(a), hgt);
      }
      g.setLineDash(out ? [] : [3, 3]); g.strokeStyle = out ? 'rgba(0,0,0,.35)' : muted; g.lineWidth = 1;
      g.strokeRect(X(a) + 0.5, yB - hgt / 2 + 0.5, X(b) - X(a) - 1, hgt - 1); g.setLineDash([]);
    }
    // paliers de la plaque : portée maximale et capacité de chaque palier (valeurs de la plaque du poste)
    g.textAlign = 'center';
    const cx = (px) => Math.min(x1 - 9, Math.max(x0 + 12, px));
    EXT_STAGES.forEach((s, i) => {
      const px = X(s.r), out = i <= nOut;
      g.strokeStyle = muted; g.lineWidth = 1;
      g.beginPath(); g.moveTo(px, yB + 8); g.lineTo(px, yB + 14); g.stroke();
      font(9.5, out ? 700 : 600); g.fillStyle = out ? ink : muted;
      g.fillText(nf(s.kg / 1000), cx(px), yB + 25);
      font(8.5, 600); g.fillStyle = muted;
      g.fillText(nf(s.r), cx(px), yB - 18);
    });
    // unités, à gauche des paliers
    g.textAlign = 'left'; font(8.5, 600); g.fillStyle = muted;
    g.fillText('portée (m)', x0 + 8, yB - 18); g.fillText('capacité (t)', x0 + 8, yB + 25);
    // repère de la portée actuelle et capacité à cette portée (limiteur)
    if (!stow) {
      const px = X(Math.min(rMax, ev.r));
      g.fillStyle = limCol;
      g.beginPath(); g.moveTo(px, yB - 7); g.lineTo(px - 5, yB - 15); g.lineTo(px + 5, yB - 15); g.closePath(); g.fill();
      g.strokeStyle = limCol; g.lineWidth = 2; g.beginPath(); g.moveTo(px, yB - 7); g.lineTo(px, yB + 7); g.stroke();
    }
    font(12, 800); g.textAlign = 'left'; g.fillStyle = stow ? muted : limCol;
    g.fillText(stow ? 'Grue rangée' : ev.cap ? `Capacité max. ici : ${kg(ev.cap)}` : 'Hors du tableau de charge', x0, top + bh - 4);

    // ------------------------------------------------ 2. appuis (vue de dessus, avant en haut)
    const py0 = top + bh + 8, ph = ch - py0 - 4;
    font(11, 700); g.fillStyle = ink; g.textAlign = 'left';
    g.fillText('Poids sur les stabilisateurs', x0, py0 + 7);
    const { xf, xr, zw } = STAB_PADS;
    const spanX = 3.9 - (xr - 0.9), spanZ = 2 * zw + 3.4;
    const s = Math.min((cw - 20) / spanZ, (ph - 16) / spanX);
    const ox = cw / 2, oy = py0 + 14 + (ph - 14) / 2;
    const midX = (3.9 + xr - 0.9) / 2;
    const P = (x, z) => [ox + z * s, oy - (x - midX) * s];
    const line = (a, b) => { g.beginPath(); g.moveTo(...P(...a)); g.lineTo(...P(...b)); g.stroke(); };
    // camion (silhouette)
    g.fillStyle = 'rgba(120,130,140,.14)'; g.strokeStyle = 'rgba(120,130,140,.45)'; g.lineWidth = 1;
    const [tx0, ty0] = P(3.6, -1.25), [tx1, ty1] = P(-5.3, 1.25);
    g.fillRect(tx0, ty0, tx1 - tx0, ty1 - ty0); g.strokeRect(tx0, ty0, tx1 - tx0, ty1 - ty0);
    const [cx0, cy0] = P(3.6, -1.25), [, cy1] = P(2.0, -1.25);
    g.fillStyle = 'rgba(120,130,140,.22)'; g.fillRect(cx0, cy0, tx1 - tx0, cy1 - cy0);
    const pads = { avG: [xf, -zw], avD: [xf, zw], arG: [xr, -zw], arD: [xr, zw] };
    const col = [xf, 0];
    if (!stabOut) {
      g.setLineDash([4, 3]); g.strokeStyle = muted; g.lineWidth = 1.2;
      line(pads.avG, pads.avD); line(pads.avD, pads.arD); line(pads.arD, pads.arG); line(pads.arG, pads.avG); g.setLineDash([]);
      font(10.5, 700); g.fillStyle = muted; g.textAlign = 'center';
      g.fillText('Sortez les stabilisateurs', ox, oy + 4);
      this.sm = null;
      return;
    }
    // centre de gravité (lissé)
    const cg = combinedCG(st, stow ? 0 : ev.r, ev.lifted || 0);
    const sm = this.sm || (this.sm = { x: cg.x, z: cg.z }), al = 1 - Math.exp(-dt / 0.15);
    sm.x += (cg.x - sm.x) * al; sm.z += (cg.z - sm.z) * al;
    const sh = padShares(sm.x, sm.z);
    // rectangle des appuis
    g.strokeStyle = 'rgba(52,140,90,.55)'; g.lineWidth = 1.2;
    line(pads.avG, pads.avD); line(pads.avD, pads.arD); line(pads.arD, pads.arG); line(pads.arG, pads.avG);
    // triangle de stabilité : colonne → stabilisateurs arrière ; liens vers les stabilisateurs avant
    g.beginPath(); g.moveTo(...P(...col)); g.lineTo(...P(...pads.arG)); g.lineTo(...P(...pads.arD)); g.closePath();
    g.fillStyle = 'rgba(31,157,85,.12)'; g.fill(); g.strokeStyle = 'rgba(31,157,85,.9)'; g.lineWidth = 1.6; g.stroke();
    g.setLineDash([3, 3]); g.strokeStyle = 'rgba(31,157,85,.7)'; g.lineWidth = 1.2;
    line(col, pads.avG); line(col, pads.avD); g.setLineDash([]);
    // flèche de la grue vers le crochet
    if (!stow) {
      g.strokeStyle = 'rgba(192,57,43,.85)'; g.lineWidth = 3; line(col, cg.tip);
      if (ev.lifted) { const [lx, ly] = P(...cg.tip); g.fillStyle = '#7a5a00'; g.fillRect(lx - 4, ly - 4, 8, 8); }
    }
    g.fillStyle = '#8e2a20'; g.beginPath(); g.arc(...P(...col), 3.5, 0, Math.PI * 2); g.fill();
    // stabilisateurs : patin coloré selon sa part du poids
    g.textBaseline = 'middle';
    for (const [k, [px, pz]] of Object.entries(pads)) {
      const share = sh[k], [x, y] = P(px, pz), cc = padColor(share), r = 4 + share * 16;
      g.globalAlpha = share < 0.03 ? 0.5 : 1;
      g.fillStyle = cc; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      g.globalAlpha = 1;
      if (share < 0.03) { g.setLineDash([2, 2]); g.strokeStyle = Math.floor(now / 250) % 2 ? BAD : muted; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 8, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); }
      font(11, 800); g.fillStyle = cc; g.textAlign = pz < 0 ? 'right' : 'left';
      g.fillText(share < 0.03 ? 'soulevé' : `${Math.round(share * 100)} %`, x + (pz < 0 ? -1 : 1) * Math.max(13, r + 4), y);
    }
    // centre de gravité combiné
    const [gx, gy] = P(sm.x, sm.z);
    g.fillStyle = limCol; g.strokeStyle = '#111'; g.lineWidth = 1;
    g.beginPath(); g.arc(gx, gy, 4.5, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#111'; g.fillRect(gx - 4.5, gy - 0.5, 9, 1); g.fillRect(gx - 0.5, gy - 4.5, 1, 9);
    g.textBaseline = 'alphabetic'; g.textAlign = 'center'; font(8.5, 600); g.fillStyle = muted;
    g.fillText('Avant (cabine)', ox, P(2.7, 0)[1] + 3);
    this.shares = sh;
  }
}
