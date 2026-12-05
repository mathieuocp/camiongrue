// Cadrage commun des vues 3D (même logique dans les formations du Pavillon de l'Avenir : chariot élévateur,
// camion-grue, pont roulant, chargeur sur roues).
//  - freeRect : partie de la vue 3D qui n'est couverte par aucun panneau (plus grand rectangle libre).
//  - setFrameOffset : décale la projection pour que l'axe de la caméra (le point visé, centre de rotation)
//    tombe au centre de cette partie libre, sans changer l'échelle de l'image.
//  - fitDistance : distance de la caméra pour que la boîte d'un objet occupe une part donnée (fill) de la
//    partie libre, pour une direction de vue donnée.
//  - visibility : part des points d'une pièce que la caméra voit sans obstacle (lancer de rayon).
//  - frameObject : tout ensemble (direction, distance, cible) pour une caméra et des contrôles d'orbite.
import * as THREE from 'three';

export const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
export const reducedMotion = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

// view : {left, top, width, height} (px, écran) ; covers : rectangles (px, écran) qui couvrent la vue.
// Rend le rectangle libre (px, relatif à la vue) qui a le meilleur score (aire, pénalité si très allongé).
export function freeRect(view, covers, minSide = 40) {
  const W = view.width, H = view.height;
  const cs = [];
  for (const c of covers) {
    if (!c || c.width < 2 || c.height < 2) continue;
    const l = Math.max(0, c.left - view.left), t = Math.max(0, c.top - view.top);
    const r = Math.min(W, c.left + c.width - view.left), b = Math.min(H, c.top + c.height - view.top);
    if (r - l > 1 && b - t > 1) cs.push({ l, t, r, b });
  }
  if (!cs.length) return { x: 0, y: 0, w: W, h: H };
  const xs = [...new Set([0, W, ...cs.flatMap((c) => [c.l, c.r])])].sort((a, b) => a - b);
  const ys = [...new Set([0, H, ...cs.flatMap((c) => [c.t, c.b])])].sort((a, b) => a - b);
  let best = null, bs = -1;
  for (let i = 0; i < xs.length; i++) for (let j = i + 1; j < xs.length; j++) {
    const x0 = xs[i], x1 = xs[j];
    if (x1 - x0 < minSide) continue;
    for (let k = 0; k < ys.length; k++) for (let m = k + 1; m < ys.length; m++) {
      const y0 = ys[k], y1 = ys[m];
      if (y1 - y0 < minSide) continue;
      if (cs.some((c) => c.l < x1 - 0.5 && c.r > x0 + 0.5 && c.t < y1 - 0.5 && c.b > y0 + 0.5)) continue;
      const w = x1 - x0, h = y1 - y0, s = w * h * Math.sqrt(Math.min(w, h) / Math.max(w, h));
      if (s > bs) { bs = s; best = { x: x0, y: y0, w, h }; }
    }
  }
  return best || { x: 0, y: 0, w: W, h: H };
}

// Projection décalée : le centre de fr (rectangle libre, px relatifs à la vue vw × vh) devient le point de
// fuite de la caméra. L'échelle (pixels par mètre) reste celle d'une caméra de champ baseFov sur la vue.
export function setFrameOffset(cam, vw, vh, fr, baseFov) {
  const cx = fr.x + fr.w / 2, cy = fr.y + fr.h / 2;
  const Wv = 2 * Math.max(cx, vw - cx), Hv = 2 * Math.max(cy, vh - cy);
  cam.fov = 2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(baseFov) / 2) * Hv / vh));
  cam.aspect = Wv / Hv;
  cam.setViewOffset(Wv, Hv, Wv / 2 - cx, Hv / 2 - cy, vw, vh);
  cam.updateProjectionMatrix();
}
export function clearFrameOffset(cam, baseFov, aspect) {
  cam.clearViewOffset();
  cam.fov = baseFov;
  if (aspect) cam.aspect = aspect;
  cam.updateProjectionMatrix();
}

// direction de vue (unitaire, de la cible vers la caméra) depuis lacet et tangage
export const dirFrom = (yaw, pitch) => new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));

// Points qui décrivent la silhouette d'un objet : coins de la boîte de chaque maillage (plus juste que la
// boîte de l'ensemble, dont les coins sont souvent vides).
export function silhouettePoints(root) {
  const pts = [], b = new THREE.Box3();
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    if (!o.isMesh || o.visible === false) return;
    b.setFromObject(o);
    if (b.isEmpty()) return;
    for (let i = 0; i < 8; i++) pts.push(new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z));
  });
  return pts;
}
const corners = (box) => { const p = []; for (let i = 0; i < 8; i++) p.push(new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z)); return p; };

// Distance pour que la boîte (ou la liste de points) vue depuis dir, centrée sur target, occupe fill de la
// partie libre fr. Mesure exacte par projection (perspective comprise), en quelques itérations.
export function fitDistance(cam, box, target, dir, vw, vh, fr, fill = 0.75, near = 0.4) {
  const c = cam.clone();
  const pts = Array.isArray(box) ? box : corners(box);
  const pxPerRad = vh / (2 * Math.tan(THREE.MathUtils.degToRad(cam.userData.baseFov || cam.fov) / 2));
  const sz = Array.isArray(box) ? new THREE.Box3().setFromPoints(pts).getSize(new THREE.Vector3()).length() : box.getSize(new THREE.Vector3()).length();
  let d = Math.max(near, sz * pxPerRad / Math.max(1, Math.min(fr.w, fr.h)) / fill);
  const v = new THREE.Vector3();
  for (let it = 0; it < 6; it++) {
    c.position.copy(target).addScaledVector(dir, d);
    c.up.set(0, 1, 0);
    if (Math.abs(dir.y) > 0.999) c.up.set(0, 0, -1);
    c.lookAt(target);
    c.updateMatrixWorld();
    c.matrixWorldInverse.copy(c.matrixWorld).invert();
    let mx = 0, my = 0, behind = false;
    for (const q of pts) {
      v.copy(q).applyMatrix4(c.matrixWorldInverse);
      if (-v.z < 0.05) { behind = true; break; }
      mx = Math.max(mx, Math.abs(v.x / -v.z)); my = Math.max(my, Math.abs(v.y / -v.z));
    }
    if (behind) { d *= 1.6; continue; }
    // demi-largeur et demi-hauteur à l'écran (px) autour du point visé
    const k = Math.max(mx * pxPerRad / (fr.w / 2), my * pxPerRad / (fr.h / 2)) / fill;
    if (Math.abs(k - 1) < 0.01) break;
    d = Math.max(near, d * (0.25 + 0.75 * k));
  }
  return d;
}

// Part (0…1) des points de la boîte de la pièce que l'on voit depuis eye sans obstacle (lancer de rayon).
// meshes : objets à tester ; own : Set des objets de la pièce (ils ne la masquent pas).
const rc = new THREE.Raycaster();
export function visibility(eye, box, meshes, own) {
  const c = box.getCenter(new THREE.Vector3()), h = box.getSize(new THREE.Vector3()).multiplyScalar(0.45);
  const pts = [c];
  for (let i = 0; i < 8; i++) pts.push(new THREE.Vector3(c.x + (i & 1 ? h.x : -h.x), c.y + (i & 2 ? h.y : -h.y), c.z + (i & 4 ? h.z : -h.z)));
  let seen = 0;
  const dir = new THREE.Vector3();
  for (const p of pts) {
    dir.subVectors(p, eye);
    const len = dir.length();
    rc.set(eye, dir.normalize());
    rc.far = len + 0.02;
    const hit = rc.intersectObjects(meshes, false).find((x) => x.object.visible !== false);
    if (!hit || own.has(hit.object) || hit.distance > len - 0.05) seen++;
  }
  return seen / pts.length;
}

// Nombre de rayons d'une grille (n × n) lancés de la caméra sur l'image de la boîte de la pièce qui touchent
// d'abord la pièce : la pièce se voit à l'écran si ce nombre n'est pas nul.
export function screenHits(cam, box, meshes, own, n = 11) {
  cam.updateMatrixWorld();
  const v = new THREE.Vector3();
  let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
  for (let i = 0; i < 8; i++) {
    v.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).project(cam);
    x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y);
  }
  let hits = 0;
  const m = new THREE.Vector2();
  rc.far = Infinity;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    m.set(x0 + (x1 - x0) * (i + 0.5) / n, y0 + (y1 - y0) * (j + 0.5) / n);
    rc.setFromCamera(m, cam);
    const hit = rc.intersectObjects(meshes, false).find((x) => x.object.visible !== false);
    if (hit && own.has(hit.object)) hits++;
  }
  return hits;
}

// Cadrage complet d'un objet pour une caméra et une orbite (yaw, pitch, dist, target) :
// opts = { yaw, pitch, fill, view: {width,height}, free: {x,y,w,h}, minDist, maxDist }
export function frameObject(camera, orbit, box, opts) {
  const target = box.getCenter(new THREE.Vector3());
  const dir = dirFrom(opts.yaw, opts.pitch);
  const d = fitDistance(camera, box, target, dir, opts.view.width, opts.view.height, opts.free, opts.fill || 0.5, opts.minDist || 0.4);
  orbit.target.copy(target);
  orbit.yaw = opts.yaw; orbit.pitch = opts.pitch;
  orbit.dist = THREE.MathUtils.clamp(d, opts.minDist || 0.4, opts.maxDist || 80);
  return orbit;
}
