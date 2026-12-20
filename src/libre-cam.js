// Grue libre : caméras (adaptées du simulateur du chargeur, src/sim-camera.js de cette formation-là).
// - Caméraman : suit le crochet ou la charge et montre aussi ce qui compte : la prochaine cible (gardée dans la partie
//   de la vue qu'aucun élément affiché ne couvre, demandes 273 et 277 : FreeCrane.measureFree), le travailleur
//   près de la charge ou dans la zone, la ligne électrique quand la grue s'en approche, les stabilisateurs
//   quand ils bougent. Mouvements amortis, pas de saut.
// - Poste : les yeux de l'opérateur debout au poste de commande (tête masquée) ; on voit ses mains sur les leviers.
// - Crochet : depuis la tête de flèche, vers le crochet ou la charge et le sol dessous.
// - Orbite : vue libre autour du camion (glisser, molette, pincement) ; Dessus : plan, l'avant du camion en haut.
// Glisser (souris, doigt) ou boutons supérieurs de la manette : la vue tourne ; elle revient doucement au plan
// après 4 s sans geste (sauf Orbite). Changement de vue : fondu de 0,9 s.
// Plan « Objectif » (demande 277, le même dans les quatre formations) : au début d'un défi seulement (demande 281 :
// une nouvelle destination se signale par un message et le plan, sans bouger la caméra), dans la vue Cinéma, la caméra cadre environ 3 s ce qui doit être déplacé (crochet ou charge) et sa
// destination, puis revient en douceur (1 s) à la vue de conduite. Toute commande l'interrompt aussitôt.
// Gros plan (demande 283, les quatre) : `gros(pts, { hold })`, même mécanique, plus serré, sur le point critique au moment
// clé : chaque bon geste de la démonstration seulement (patins sur le calage, crochet, essai à 15 cm, pose ; jamais pendant
// un défi, demande 281). Entrée 0,9 s, environ 2,4 s, retour 1 s ; glisser ou zoomer l'arrête.
import * as THREE from 'three';
import { SLEW_X } from './truck.js';
import { fitDistance, dirFrom, ease, reducedMotion } from './cadrage.js';
import { SITE } from './chantier.js';

export const CAMS = [
  ['cameraman', 'Cinéma', '1', 'Vue cinéma : la caméra suit la charge et montre sa destination'],
  ['crochet', 'Crochet', '2', 'Vue du crochet et de la charge, depuis la tête de flèche'],
  ['poste', 'Poste', '3', 'Vue du grutier au poste de commande'],
  ['orbite', 'Orbite', '4', 'Vue libre : glissez pour tourner autour du camion'],
  ['dessus', 'Dessus', '5', 'Vue de dessus, l\'avant du camion en haut'],
];
const IDLE_RETURN = 4;
const BLEND = 0.9;
const OBJ = { in: 0.9, hold: 3, out: 1 };   // plan Objectif : entrée, fin du plan, retour (s)
export const GROS = { hold: 2.4 };          // gros plan : fin du plan (s), entrée et retour comme le plan Objectif
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// amortissement critique de s[k] vers target ; time ≈ temps de réponse (s)
function damp(s, k, target, time, dt) {
  const cur = s[k] ?? target, v = s[k + 'V'] || 0;
  const om = 2 / Math.max(1e-3, time), x = om * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const ch = cur - target, tmp = (v + om * ch) * dt;
  s[k + 'V'] = (v - om * tmp) * e;
  s[k] = target + (ch + tmp) * e;
  return s[k];
}
function dampV(s, k, v, time, dt) { return new THREE.Vector3(damp(s, k + 'x', v.x, time, dt), damp(s, k + 'y', v.y, time, dt), damp(s, k + 'z', v.z, time, dt)); }

export class CraneCam {
  constructor(free) {
    this.f = free;
    this.mode = 'cameraman';
    this.orbit = { yaw: -0.75, pitch: 0.42, dist: 19, target: new THREE.Vector3(-1, 1.6, 1.5) };
    this.reset();
  }
  reset() { this.s = {}; this.u = { yaw: 0, pitch: 0, idle: 99 }; this.zoom = 1; this.blend = null; this.snap = true; this.obj = null; this.shots = []; }
  set(mode) {
    if (mode === this.mode) return;
    const cam = this.f.app.camera;
    this.blend = reducedMotion() ? null : { t: 0, p: cam.position.clone(), q: cam.quaternion.clone(), fov: cam.fov };
    if (!this.blend) this.snap = true;
    this.mode = mode; this.s = {}; this.u = { yaw: 0, pitch: 0, idle: 99 }; this.zoom = 1; this.obj = null;
  }
  drag(dx, dy) {
    this.cancelObjectif(true);
    if (this.mode === 'orbite') { const o = this.orbit; o.yaw -= dx * 0.006; o.pitch = clamp(o.pitch + dy * 0.005, 0.05, 1.4); return; }
    const u = this.u; u.yaw = wrap(u.yaw - dx * 0.006); u.pitch = clamp(u.pitch + dy * 0.004, -0.5, 0.9); u.idle = 0;
  }
  zoomBy(k) {
    this.cancelObjectif(true);
    if (this.mode === 'orbite') { this.orbit.dist = clamp(this.orbit.dist * k, 6, 45); this.userZoom = true; return; }
    this.zoom = clamp(this.zoom * k, 0.55, 1.9); this.u.idle = 0;
  }
  // plan Objectif : pts() donne les points à cadrer (ce qui se déplace et sa destination), relus à chaque image
  objectif(pts) {
    if (this.mode !== 'cameraman' || reducedMotion()) return;
    this.obj = { t: 0, pts, out: null, k0: 0, k: 0 };
  }
  // gros plan sur le point critique : pts() relu à chaque image ; o.yaw (direction de la caméra, sinon de côté),
  // o.pitch, o.min (distance minimale, m), o.hold, o.name (vérifié par les tests : this.shots)
  // o.wide : plan d'ensemble (films de prévention, src/films.js), cadré comme le plan Objectif
  gros(pts, o = {}) {
    if (this.mode !== 'cameraman' || reducedMotion()) return false;
    // un plan en remplace un autre : fondu depuis l'image en cours (sans repasser par la vue de conduite)
    const cam = this.f.app.camera, prev = !!this.obj;
    if (prev) this.blend = { t: 0, p: cam.position.clone(), q: cam.quaternion.clone(), fov: cam.fov };
    this.obj = { t: prev ? OBJ.in : 0, pts, out: null, k0: prev ? 1 : 0, k: prev ? 1 : 0, tight: !o.wide, keep: true, hold: (o.hold || GROS.hold) + (prev ? OBJ.in : 0), yaw: o.yaw, pitch: o.pitch ?? 0.38, min: o.min || 3, name: o.name };
    (this.shots = this.shots || []).push(o.name || '?');
    return true;
  }
  get shotName() { return this.obj && this.obj.tight ? this.obj.name : null; }
  // une commande : le plan s'arrête et la caméra revient à la vue de conduite (1 s). Un gros plan reste (force : geste
  // sur la vue, glisser ou zoomer)
  cancelObjectif(force = false) { const O = this.obj; if (O && O.out === null && (!O.keep || force)) { O.out = O.t; O.k0 = O.k; } }
  get objectifOn() { return !!this.obj; }

  update(dt) {
    const f = this.f, cam = f.app.camera, u = this.u;
    if (this.snap) { this.s = {}; dt = 10; }
    // retour doux au plan après 4 s sans geste
    u.idle += dt;
    if (u.idle > IDLE_RETURN) {
      const d = Math.min(dt, 0.1);
      u.yaw = damp(u, 'yawR', 0, 1.0, d); u.pitch = damp(u, 'pitchR', 0, 1.0, d);
      this.zoom = damp(this, 'zoomR', 1, 1.2, d);
      if (Math.abs(u.yaw) < 0.002) u.yaw = 0;
    } else { u.yawR = u.yaw; u.pitchR = u.pitch; u.yawRV = u.pitchRV = 0; this.zoomR = this.zoom; this.zoomRV = 0; }
    const pad = f.camYaw || 0;
    if (pad) { if (this.mode === 'orbite') this.orbit.yaw -= pad * 1.4 * Math.min(dt, 0.1); else { u.yaw = wrap(u.yaw - pad * 1.4 * Math.min(dt, 0.1)); u.idle = 0; } }
    const head = f.site && f.site.operator.headG;
    if (head) head.visible = this.mode !== 'poste';
    cam.up.set(0, 1, 0);
    cam.near = 0.1;
    if (this.mode === 'poste') this.poste(cam, dt);
    else if (this.mode === 'crochet') this.crochet(cam, dt);
    else if (this.mode === 'orbite') this.orb(cam, dt);
    else if (this.mode === 'dessus') this.top(cam, dt);
    else { this.operator(cam, dt); if (this.obj) this.objShot(cam, Math.min(dt, 0.1)); }
    // fondu de la vue précédente vers la nouvelle
    if (this.blend) {
      const B = this.blend; B.t += dt;
      const k = ease(B.t / BLEND);
      if (k >= 1 || this.snap) this.blend = null;
      else {
        cam.position.lerpVectors(B.p, cam.position, k);
        cam.quaternion.slerpQuaternions(B.q, cam.quaternion.clone(), k);
        cam.fov = lerp(B.fov, cam.fov, k);
      }
    }
    this.snap = false;
    cam.updateProjectionMatrix();
  }
  // pas de caméra sous le sol
  keep(p) { p.y = Math.max(p.y, 0.8); return p; }

  // Plan Objectif : vue un peu plus haute, de côté par rapport au trajet (ce qui bouge → destination), du côté où
  // se trouve déjà la caméra ; mélangée à la vue de conduite (déjà calculée dans cam) selon k (entrée, plan, retour)
  objShot(cam, dt) {
    const O = this.obj, f = this.f, s = this.s;
    O.t += dt;
    let k;
    const hold = O.hold || OBJ.hold;
    if (O.out !== null) k = O.k0 * (1 - ease((O.t - O.out) / OBJ.out));
    else if (O.t < hold) k = ease(O.t / OBJ.in);
    else { O.out = hold; O.k0 = 1; k = 1; }
    if (O.out !== null && O.t - O.out >= OBJ.out) { this.obj = null; return; }
    O.k = k;
    const pts = O.pts();
    if (!pts || pts.length < 2) { this.obj = null; return; }
    const box = new THREE.Box3().setFromPoints(pts), c = box.getCenter(new THREE.Vector3());
    if (O.yaw === undefined) {
      const a = pts[0], b = pts[pts.length - 1], path = Math.atan2(b.x - a.x, b.z - a.z), cur = s.yaw ?? 0;
      const y1 = path + Math.PI / 2, y2 = path - Math.PI / 2;
      O.yaw = Math.abs(wrap(y1 - cur)) <= Math.abs(wrap(y2 - cur)) ? y1 : y2;
    }
    const v = f.viewRect(), fr = this.frame(v, O.tight ? 0.8 : 0.92);
    const dir = dirFrom(O.yaw, O.tight ? O.pitch : 0.75);
    // gros plan : le détail remplit la partie libre (diagonale de sa boîte), de 3 à 16 m
    const d = O.tight ? clamp(fitDistance(cam, pts, c, dir, v.width, v.height, fr, 1.05, O.min), O.min, 16) : clamp(fitDistance(cam, pts, c, dir, v.width, v.height, fr, 0.8, 6), 8, 45);
    const P = c.clone().addScaledVector(dir, d);
    const q0 = cam.quaternion.clone(), p0 = cam.position.clone();
    cam.position.copy(this.keep(P)); cam.lookAt(c); this.shift(cam, v, fr, false);
    const q1 = cam.quaternion.clone();
    cam.position.lerpVectors(p0, cam.position, k);
    cam.quaternion.slerpQuaternions(q0, q1, k);
  }
  // partie de la vue qu'aucun élément affiché ne couvre (FreeCrane.measureFree), réduite de « fill » pour garder de l'air
  frame(v, fill = 1) {
    const F = this.f.freeFr || { x: v.width * 0.1, y: v.height * 0.1, w: v.width * 0.8, h: v.height * 0.58 };
    return { x: F.x, y: F.y, w: F.w * fill, h: F.h * fill, cx: F.x + F.w / 2, cy: F.y + F.h / 2 };
  }
  // le point visé (centre de l'image) passe au centre de la partie libre : la caméra tourne un peu (sans décaler la
  // projection), décalage amorti pour qu'un panneau qui s'ouvre ne fasse pas sauter l'image
  shift(cam, v, fr, step = true) {
    const s = this.s, px = v.height / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2)), dt = this.dtS || 0.016;
    const ox = step ? damp(s, 'ox', fr.cx - v.width / 2, 0.6, dt) : s.ox ?? 0, oy = step ? damp(s, 'oy', fr.cy - v.height / 2, 0.6, dt) : s.oy ?? 0;
    cam.rotateY(Math.atan(ox / px)); cam.rotateX(Math.atan(oy / px));
  }

  // l'opérateur au poste : yeux à la hauteur de sa tête, regard vers la charge (ou le crochet)
  poste(cam, dt) {
    const f = this.f, s = this.s, u = this.u, O = SITE.operator;
    // juste derrière la tête (masquée), un peu plus haut : on voit les mains sur les leviers et le chantier
    const eye = new THREE.Vector3(O.x - 0.25, O.step + 1.86, O.z - 0.42);
    const fc = f.focus();
    let look = fc.clone();
    if (Math.hypot(look.x - eye.x, look.z - eye.z) < 1.6) look.set(SLEW_X, 1.6, 3);
    // regard un peu plus bas que la charge : les mains et les leviers restent dans le bas de l'image
    look.y -= 0.8;
    const l = dampV(s, 'pl', look, 0.35, dt);
    cam.fov = 66; cam.near = 0.05;
    cam.position.copy(eye); cam.lookAt(l);
    if (u.yaw || u.pitch) { cam.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), u.yaw * 1.3); cam.rotateX(-u.pitch * 0.6); }
  }

  // depuis la tête de flèche (un peu en retrait, sur le côté) vers le crochet ou la charge et le sol dessous
  crochet(cam, dt) {
    const f = this.f, s = this.s, u = this.u, tip = f.tipW;
    const rad = new THREE.Vector3(tip.x - SLEW_X, 0, tip.z); if (rad.lengthSq() < 0.01) rad.set(0, 0, 1); rad.normalize();
    const side = new THREE.Vector3(-rad.z, 0, rad.x);
    const a = u.yaw, d = 2.2 * this.zoom;
    const eye = tip.clone().addScaledVector(rad, -Math.cos(a) * d).addScaledVector(side, 0.8 + Math.sin(a) * d).add(new THREE.Vector3(0, 1.3 + u.pitch * 2, 0));
    const fc = f.focus(), fl = f.floorAt(fc.x, fc.z);
    const look = new THREE.Vector3(fc.x, lerp(fc.y, fl, 0.45), fc.z);
    const p = dampV(s, 'ce', eye, 0.25, dt), l = dampV(s, 'cl', look, 0.25, dt);
    cam.fov = 62; cam.position.copy(this.keep(p)); cam.lookAt(l);
  }

  orb(cam, dt) {
    const f = this.f, o = this.orbit, t = o.target, fc = f.focus();
    const want = new THREE.Vector3((SLEW_X + fc.x) / 2, clamp((2.2 + fc.y) / 2, 1.2, 4), fc.z / 2);
    t.lerp(want, Math.min(1, dt * 1.5));
    const span = Math.hypot(fc.x - SLEW_X, fc.z);
    if (!this.userZoom) o.dist += (clamp(15 + span * 0.9, 15, 30) - o.dist) * Math.min(1, dt * 0.8);
    const p = t.clone().addScaledVector(dirFrom(o.yaw, o.pitch), o.dist);
    cam.fov = 50; cam.position.copy(this.keep(p)); cam.lookAt(t);
  }

  top(cam, dt) {
    const f = this.f, s = this.s, fc = f.focus();
    const c = dampV(s, 'tc', new THREE.Vector3((SLEW_X + fc.x) / 2 - 0.5, 0, fc.z / 2 + 0.5), 0.6, dt);
    cam.fov = 50;
    cam.position.set(c.x, 30 * this.zoom, c.z);
    cam.up.set(1, 0, 0);
    cam.lookAt(c.x, 0, c.z);
  }

  // Caméraman : cadre la charge (ou le crochet) avec ce qui compte à ce moment
  operator(cam, dt) {
    const f = this.f, s = this.s, u = this.u;
    const fc = f.focus();
    const pts = [fc, new THREE.Vector3(SLEW_X, 3.2, 0), new THREE.Vector3(SLEW_X, 0, 0)];
    let pitch = 0.5, side = null;
    const what = [];
    if (f.stabMoving) {
      // stabilisateurs en mouvement : vue du côté du poste, les deux patins gauches dans le cadre
      pts.length = 0;
      pts.push(new THREE.Vector3(SLEW_X, 0, -2.9), new THREE.Vector3(-4.6, 0, -2.9), new THREE.Vector3(SLEW_X, 1.6, -1), new THREE.Vector3(-4.6, 1.4, -1));
      side = Math.PI + 0.35; pitch = 0.32; what.push('stab');
    } else {
      const L = f.load, ld = L && !f.loadRest;
      if (L) pts.push(new THREE.Vector3(L.x, L.y, L.z), new THREE.Vector3(L.x, L.y + L.h, L.z));
      const t = f.targetList && f.targetList[0];
      if (t) { pts.push(new THREE.Vector3(t.x, t.y || 0, t.z)); what.push('cible'); }
      const W = f.walker;
      if (W && (W.inZone() || Math.hypot(W.x - fc.x, W.z - fc.z) < 8)) { pts.push(new THREE.Vector3(W.x, 0, W.z), new THREE.Vector3(W.x, 1.9, W.z)); what.push('pieton'); }
      if (f.wireD < 6) { pts.push(new THREE.Vector3(f.wireP.x, SITE.line.y, SITE.line.z), new THREE.Vector3(f.wireP.x, f.wireP.y, f.wireP.z)); pitch = 0.12; what.push('ligne'); }
      if (ld) { const C = SITE.delivery.cab; if (Math.hypot(fc.x - (C.x0 + C.x1) / 2, fc.z - (C.z0 + C.z1) / 2) < 5) { pts.push(new THREE.Vector3((C.x0 + C.x1) / 2, C.h, (C.z0 + C.z1) / 2)); what.push('cabine'); } }
    }
    const box = new THREE.Box3().setFromPoints(pts), center = box.getCenter(new THREE.Vector3());
    // côté : de biais par rapport à la ligne colonne → charge, du côté où se trouve déjà la caméra
    if (side === null) {
      const ang = Math.atan2(fc.x - SLEW_X, fc.z);
      const r = Math.hypot(fc.x - SLEW_X, fc.z);
      const off = r < 3 ? 1.6 : 1.15;
      const cur = s.yaw ?? (ang + off);
      const a1 = ang + off, a2 = ang - off;
      side = Math.abs(wrap(a1 - cur)) <= Math.abs(wrap(a2 - cur)) + 0.25 ? a1 : a2;
      // ligne électrique : vue de biais depuis le côté opposé aux fils, basse : les fils passent derrière la flèche
      if (what.includes('ligne')) side = Math.abs(wrap(0.75 - cur)) < Math.abs(wrap(-0.75 - cur)) ? 0.75 : -0.75;
    }
    const yawT = (s.yaw ?? side) + wrap(side - (s.yaw ?? side));
    const yaw = damp(s, 'yaw', yawT, 1.1, dt);
    const pt = damp(s, 'pitch', pitch, 1.0, dt);
    // cadre : la partie de la vue qu'aucun élément affiché ne couvre (FreeCrane.measureFree), la charge et la destination dedans
    const v = f.viewRect(), fr = this.frame(v, 0.88);
    cam.fov = 50;
    const dir = dirFrom(yaw + u.yaw, clamp(pt + u.pitch, 0.05, 1.3));
    const dist = clamp(fitDistance(cam, pts, center, dir, v.width, v.height, fr, 0.85, 6), 13, 42);
    const dS = damp(s, 'd', dist, 0.9, dt) * this.zoom;
    const c = dampV(s, 'c', center, 0.7, dt);
    // le centre du cadre au centre de la partie libre de l'écran
    const p = c.clone().addScaledVector(dir, dS);
    this.dtS = dt;
    cam.position.copy(this.keep(p)); cam.lookAt(c); this.shift(cam, v, fr);
    this.what = what;
  }
}
