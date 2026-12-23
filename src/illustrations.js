// Illustrations (SVG intégré, animé en CSS) des vignettes, des études d'accidents et des signaux à bras.
// Style du chariot : dessin technique (fiche CNESST / CSA), traits noirs, aplats rares, sol hachuré.
// Clé = titre de la vignette (THEORY.t ou SAFETY.t). Dessins originaux : aucune image du diaporama.
// Pas de <marker> ni de <pattern> : le même dessin paraît plusieurs fois dans la page.

const INK = '#23272b', GRY = '#4a4f55', YEL = '#f5b800', WHT = '#fbfaf7',
  KRAFT = '#e2cfa8', CONC = '#e4dfd5', RED = '#c62828', GRN = '#2e7d32', BLU = '#1f4e79', SKIN = '#e8c4a0',
  VEST = '#ff8a1f', CRANE = '#c0392b', CAB = '#eef0f2', SAE = '#2b7399';

const r2 = (n) => Math.round(n * 100) / 100;

function txt(x, y, t, { size = 7.5, fill = INK, anchor = 'start', weight = 600, upper = true, cls = '', ls = 0 } = {}) {
  // Demande du propriétaire (lisibilité au téléphone) : légendes de 7,5 au moins, lettres rapprochées (0,02 em au plus).
  const fs = Math.max(size, 7.5), sp = Math.min(ls, 0.02);
  return `<text${cls ? ` class="${cls}"` : ''} x="${r2(x)}" y="${r2(y)}" fill="${fill}" font-size="${fs}" font-weight="${weight}" letter-spacing="${sp}em" text-anchor="${anchor}">${upper ? t.toUpperCase() : t}</text>`;
}
function head(x, y, dx, dy, c = INK, s = 4.5) {
  const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, bx = x - ux * s, by = y - uy * s, px = -uy * s * 0.36, py = ux * s * 0.36;
  return `<path d="M${r2(x)} ${r2(y)} L${r2(bx + px)} ${r2(by + py)} L${r2(bx - px)} ${r2(by - py)} Z" fill="${c}"/>`;
}
function arrow(x1, y1, x2, y2, { c = BLU, w = 1.2, s = 4.5, both = false } = {}) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = s * 0.8;
  const ax = both ? x1 + ux * k : x1, ay = both ? y1 + uy * k : y1;
  return `<path d="M${r2(ax)} ${r2(ay)} L${r2(x2 - ux * k)} ${r2(y2 - uy * k)}" stroke="${c}" stroke-width="${w}"/>`
    + head(x2, y2, x2 - x1, y2 - y1, c, s) + (both ? head(x1, y1, x1 - x2, y1 - y2, c, s) : '');
}
const num = (x, y, n) => `<rect x="${x}" y="${y}" width="9" height="9" fill="${WHT}" stroke="${INK}" stroke-width=".8"/>${txt(x + 4.5, y + 7, String(n), { size: 7, anchor: 'middle', weight: 700, ls: 0 })}`;
function ground(x1, x2, y, { d = 4, step = 5 } = {}) {
  let h = '';
  for (let x = x1 + d; x <= x2; x += step) h += `M${r2(x)} ${y} l${-d} ${d}`;
  return `<path d="${h}" stroke="${INK}" stroke-width=".5"/><path d="M${x1} ${y} H${x2}" stroke="${INK}" stroke-width="1.4"/>`;
}
const ok = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="7" fill="${GRN}"/><path d="M-3.4 0.2 -1 2.8 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const no = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="7" fill="${RED}"/><path d="M-3 -3 3 3 M3 -3 -3 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`;
const svg = (body) => `<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke-linejoin="round">${body}</svg>`;
const bolt = (x, y, s = 1) => `<path d="M${x} ${y} l${-4 * s} ${8 * s} h${4 * s} l${-3 * s} ${8 * s} l${9 * s} ${-11 * s} h${-4.5 * s} l${3 * s} ${-5 * s} z" fill="${YEL}" stroke="${INK}" stroke-width=".7"/>`;

// Scènes des illustrations de la Sécurité (comme le chariot, demande 168) : la figure porte data-pt = point lu
// (0 : le risque, puis chaque règle). show : points où le groupe paraît ; hide : points où il disparaît ;
// on : points où il est mis en évidence (les autres parties marquées « on » pâlissent) ;
// a : { point: 'animation CSS' } ; o : transform-origin ; v : variables des keyframes (--fx, --fy, --fr, --fo, --sw).
// Les animations finissent sur le dessin de base : « Figer les animations » montre le dessin au repos.
function sc(body, { show, hide, on, a, o, v } = {}) {
  const L = (x) => [].concat(x).join(' ');
  let at = '';
  const st = [];
  if (show != null) at += ` data-show="${L(show)}"`;
  if (hide != null) at += ` data-hide="${L(hide)}"`;
  if (on != null) at += ` data-on="${L(on)}"`;
  if (a) { at += ` data-a="${Object.keys(a).join(' ')}"`; for (const [k, x] of Object.entries(a)) st.push(`--a${k}:${x}`); }
  if (o) st.push(`transform-origin:${o}`);
  if (v) st.push(v);
  return `<g${at}${st.length ? ` style="${st.join(';')}"` : ''}>${body}</g>`;
}
// trait qui se trace (pathLength = 1) : animation cg-draw
const drawn = (d, c, w = 1.4, extra = '') => `<path d="${d}" pathLength="1" stroke-dasharray="1" stroke="${c}" stroke-width="${w}"${extra}/>`;
// crochet, élingues et charge sous la tête de flèche (x, y), câble de drop px
function hang(x, y, drop, [lw, lh, col] = [16, 12, KRAFT]) {
  const hy = y + drop;
  return `<path d="M${x} ${y} V${hy}" stroke="${GRY}" stroke-width=".8"/><rect x="${r2(x - 2.4)}" y="${hy}" width="4.8" height="5" fill="${YEL}" stroke="${INK}" stroke-width=".6"/>`
    + `<path d="M${x} ${r2(hy + 5)} v2 c0 2 -2.6 2.4 -2.6 4.4 c0 1.6 2.6 2.1 3.8 .4" stroke="${INK}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`
    + `<path d="M${x} ${r2(hy + 11)} L${r2(x - lw * 0.4)} ${r2(hy + 18)} M${x} ${r2(hy + 11)} L${r2(x + lw * 0.4)} ${r2(hy + 18)}" stroke="${INK}" stroke-width=".7"/>`
    + `<rect x="${r2(x - lw / 2)}" y="${r2(hy + 18)}" width="${lw}" height="${lh}" fill="${col}" stroke="${INK}" stroke-width=".8"/>`;
}
// personne vue de dessus (poste de commande, signaleur)
const topPerson = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="${VEST}" stroke="${INK}"/><circle cx="${x}" cy="${y}" r="2.5" fill="${YEL}"/>`;
const STEPS = (n) => `steps(${n}, end)`;

// Personne vue de côté (debout), pieds en (x, base), hauteur h (px)
function person(x, base, h = 34, { vest = VEST } = {}) {
  const k = h / 34;
  const top = base - h;
  return `<g stroke="${INK}" stroke-width="${r2(k)}" stroke-linecap="round">`
    + `<path d="M${r2(x - 2 * k)} ${base} L${r2(x - k)} ${r2(top + 20 * k)} M${r2(x + 2 * k)} ${base} L${r2(x + k)} ${r2(top + 20 * k)}" stroke-width="${r2(2.6 * k)}"/>`
    + `<rect x="${r2(x - 3.6 * k)}" y="${r2(top + 7 * k)}" width="${r2(7.2 * k)}" height="${r2(14 * k)}" rx="${r2(1.5 * k)}" fill="${vest}"/>`
    + `<circle cx="${x}" cy="${r2(top + 3.6 * k)}" r="${r2(2.9 * k)}" fill="${SKIN}"/>`
    + `<path d="M${r2(x - 3.4 * k)} ${r2(top + 3 * k)} a${r2(3.4 * k)} ${r2(3.2 * k)} 0 0 1 ${r2(6.8 * k)} 0 z" fill="${YEL}"/>`
    + `<path d="M${x} ${r2(top + 9 * k)} L${r2(x + 1.5 * k)} ${r2(top + 19 * k)}" stroke-width="${r2(2 * k)}" fill="none"/></g>`;
}

// Camion-grue vu de côté, cabine à droite. x0 : arrière du camion ; gy : sol ; s : px par mètre.
// a1 : angle de la flèche principale (rad) ; a2 : angle de la secondaire par rapport à la principale ;
// len2 : flèche secondaire avec rallonges (m) ; dir : -1 flèche vers l'arrière ; stab : stabilisateurs au sol ;
// drop : câble (m) ; load : [largeur, hauteur, couleur] de la charge. Retourne { s, tip, hook, axis }.
function truck(x0, gy, s, { a1 = 0.7, a2 = -0.4, len2 = 4.6, dir = -1, stab = true, drop = 2, hookOn = true, load = null } = {}) {
  const X = (m) => r2(x0 + m * s), Y = (m) => r2(gy - m * s);
  let o = '';
  o += `<rect x="${X(0.3)}" y="${Y(1.05)}" width="${r2(9.2 * s)}" height="${r2(0.25 * s)}" fill="${GRY}" stroke="${INK}" stroke-width=".6"/>`;
  o += `<rect x="${X(0)}" y="${Y(1.4)}" width="${r2(5.2 * s)}" height="${r2(0.15 * s)}" fill="#8a7458" stroke="${INK}" stroke-width=".7"/>`;
  o += `<path d="M${X(6.45)} ${Y(1.05)} V${Y(2.95)} H${X(7.75)} L${X(8.05)} ${Y(1.95)} H${X(9.45)} L${X(9.5)} ${Y(1.05)} Z" fill="${CAB}" stroke="${INK}" stroke-width=".8"/>`;
  o += `<path d="M${X(6.75)} ${Y(2.85)} H${X(7.65)} L${X(7.9)} ${Y(2.05)} H${X(6.75)} Z" fill="#5b7182" stroke="${INK}" stroke-width=".5"/>`;
  for (const m of [1.2, 2.55, 8.35]) o += `<circle cx="${X(m)}" cy="${Y(0.52)}" r="${r2(0.52 * s)}" fill="${INK}"/><circle cx="${X(m)}" cy="${Y(0.52)}" r="${r2(0.25 * s)}" fill="#b8bec4"/>`;
  for (const m of [5.85, 0.3]) {
    const yb = stab ? 0.08 : 0.55;
    o += `<rect x="${X(m - 0.12)}" y="${Y(1.15)}" width="${r2(0.24 * s)}" height="${r2((1.15 - yb) * s)}" fill="${CRANE}" stroke="${INK}" stroke-width=".5"/>`;
    o += `<rect x="${X(m - 0.3)}" y="${Y(yb)}" width="${r2(0.6 * s)}" height="${r2(0.07 * s + 1)}" fill="${INK}"/>`;
    if (stab) o += `<rect x="${X(m - 0.4)}" y="${Y(0.08)}" width="${r2(0.8 * s)}" height="${r2(0.08 * s)}" fill="#3f4a52"/>`;
  }
  const px = 5.85, py = 3.1;
  o += `<rect x="${X(px - 0.35)}" y="${Y(py)}" width="${r2(0.7 * s)}" height="${r2((py - 1.3) * s)}" fill="${CRANE}" stroke="${INK}" stroke-width=".7"/>`;
  const kx = px + dir * Math.cos(a1) * 4.1, ky = py + Math.sin(a1) * 4.1;
  const b = a1 + a2, tx = kx + dir * Math.cos(b) * len2, ty = ky + Math.sin(b) * len2;
  const beam = (x1, y1, x2, y2, w) => `<path d="M${X(x1)} ${Y(y1)} L${X(x2)} ${Y(y2)}" stroke="${INK}" stroke-width="${r2(w * s + 1.4)}" stroke-linecap="round"/><path d="M${X(x1)} ${Y(y1)} L${X(x2)} ${Y(y2)}" stroke="${CRANE}" stroke-width="${r2(w * s)}" stroke-linecap="round"/>`;
  o += beam(px, py, kx, ky, 0.38) + beam(kx, ky, tx, ty, 0.28);
  const cx = px + dir * 0.35, cy = 1.9, ex = px + dir * Math.cos(a1) * 1.5, ey = py + Math.sin(a1) * 1.5 - 0.2;
  o += `<path d="M${X(cx)} ${Y(cy)} L${X(ex)} ${Y(ey)}" stroke="${INK}" stroke-width="${r2(0.16 * s + 1)}" stroke-linecap="round"/><path d="M${X(cx)} ${Y(cy)} L${X(ex)} ${Y(ey)}" stroke="#d6d6d0" stroke-width="${r2(0.16 * s)}"/>`;
  o += `<circle cx="${X(px)}" cy="${Y(py)}" r="${r2(0.12 * s + 0.6)}" fill="${WHT}" stroke="${INK}" stroke-width=".6"/><circle cx="${X(kx)}" cy="${Y(ky)}" r="${r2(0.12 * s + 0.6)}" fill="${WHT}" stroke="${INK}" stroke-width=".6"/>`;
  let hookY = Y(ty - drop);
  if (hookOn) {
    o += `<path d="M${X(tx)} ${Y(ty)} V${hookY}" stroke="${GRY}" stroke-width=".8"/>`;
    o += `<rect x="${r2(X(tx) - 2.4)}" y="${hookY}" width="4.8" height="5" fill="${YEL}" stroke="${INK}" stroke-width=".6"/>`;
    o += `<path d="M${X(tx)} ${r2(hookY + 5)} v2 c0 2 -2.6 2.4 -2.6 4.4 c0 1.6 2.6 2.1 3.8 .4" stroke="${INK}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
    if (load) {
      const [lw, lh, col] = load;
      o += `<path d="M${X(tx)} ${r2(hookY + 11)} L${r2(X(tx) - lw * s * 0.4)} ${r2(hookY + 18)} M${X(tx)} ${r2(hookY + 11)} L${r2(X(tx) + lw * s * 0.4)} ${r2(hookY + 18)}" stroke="${INK}" stroke-width=".7"/>`;
      o += `<rect x="${r2(X(tx) - lw * s / 2)}" y="${r2(hookY + 18)}" width="${r2(lw * s)}" height="${r2(lh * s)}" fill="${col || KRAFT}" stroke="${INK}" stroke-width=".8"/>`;
      hookY = r2(hookY + 18 + lh * s);
    }
  }
  return { s: o, tip: [X(tx), Y(ty)], hook: [X(tx), hookY], axis: X(px) };
}

const doc = (x, y, w, h, title, sub) => `<path d="M${x} ${y} h${w - 8} l8 8 v${h - 8} h${-w} z" fill="#fff" stroke="${INK}" stroke-width="1"/><path d="M${x + w - 8} ${y} v8 h8" stroke="${INK}" stroke-width=".7"/>`
  + txt(x + 5, y + 16, title, { size: 7, weight: 800 }) + `<path d="M${x + 5} ${y + 24} h${w - 12} M${x + 5} ${y + 30} h${w - 18} M${x + 5} ${y + 36} h${w - 12} M${x + 5} ${y + 42} h${w - 22}" stroke="${INK}" stroke-width=".5"/>`
  + (sub ? txt(x + w / 2, y + h + 11, sub, { size: 6.5, anchor: 'middle', weight: 700 }) : '');

// Camion dont la flèche touche une ligne (vignette « Contact » et étude de cas « ligne »)
function lineContact(extra = '', opt = {}) {
  const t = truck(110, 136, 8.5, { a1: 0.9, a2: -0.25, len2: 6.2, drop: 2.2, ...opt });
  const [x, y] = t.tip;
  return `<path d="M18 ${y - 12} V136" stroke="${INK}" stroke-width="3"/><path d="M8 ${y - 6} h22" stroke="${INK}" stroke-width="2"/>`
    + `<path d="M18 ${y} Q${(18 + x) / 2} ${y + 3} ${x + 30} ${y}" stroke="${INK}" stroke-width="1.1"/>`
    + t.s + `<circle class="th-blink" cx="${x}" cy="${y}" r="6" fill="${YEL}" opacity=".7"/>` + bolt(x + 4, y - 22, 0.9) + extra;
}

export const THEORY_ILLUS = {
  // fiche unique du groupe 1 : deux colonnes, « Vous » à gauche et « L'employeur » à droite.
  // 1 : vous (cercle autour des personnes) ; 2 : l'employeur (formation, grue, méthode) ; 3 : formé et autorisé ;
  // 4 : droit de refus (arrêt) ; 5 : les textes à suivre
  'Vos droits et vos obligations': svg(
    `<path d="M120 22 V118" stroke="${INK}" stroke-width=".6" stroke-dasharray="3 3"/>`
    + txt(60, 18, 'Vous', { anchor: 'middle', size: 9, weight: 800 }) + txt(180, 18, 'L’employeur', { anchor: 'middle', size: 9, weight: 800 })
    + sc(person(46, 104, 34) + person(74, 104, 28, { vest: '#9aa0a6' }) + drawn('M94 86 C94 116 26 116 26 86 C26 56 94 56 94 86', GRN, 1), { on: [1, 3, 4], a: { 1: 'cg-draw 1.4s ease-in-out .2s both' } })
    + [['Formation', 146], ['Grue', 183], ['Méthode', 219]].map(([t, x], i) => sc(`<rect x="${x - 15}" y="44" width="30" height="40" fill="${WHT}" stroke="${INK}" stroke-width=".9"/>` + ok(x, 64, 0.7)
      + txt(x, 96, t, { anchor: 'middle', size: 6.2, weight: 700, upper: false }), { on: [2], a: { 2: `cg-from .5s ease-out ${0.2 + i * 0.4}s both` }, v: '--fo:0;--fy:8px' })).join('')
    + sc(`<rect x="22" y="34" width="76" height="16" rx="2" fill="#fff" stroke="${SAE}" stroke-width="1.1"/>` + txt(60, 45, 'Formé et autorisé', { anchor: 'middle', size: 5.6, weight: 800, fill: SAE, upper: false }), { show: 3, a: { 3: 'cg-from .5s ease-out .3s both' }, v: '--fo:0;--fy:-6px' })
    + sc(`<path d="M98 59 l9 -9 h12 l9 9 v12 l-9 9 h-12 l-9 -9 z" fill="${RED}" stroke="#fff" stroke-width="1.2"/>` + txt(113, 68, 'Refus', { anchor: 'middle', size: 6, fill: '#fff', weight: 800 }), { show: 4, a: { 4: 'cg-from .5s ease-out .3s both' }, v: '--fo:0' })
    + sc(['CSTC', 'RSST', 'CSA', 'Manuel'].map((t, i) => `<rect x="${30 + i * 48}" y="122" width="40" height="18" fill="#fff" stroke="${INK}" stroke-width=".8"/>` + txt(50 + i * 48, 134, t, { anchor: 'middle', size: 6.4, weight: 800 })).join(''), { on: [5] })
    + txt(120, 154, 'LSST, art. 12, 49 et 51', { anchor: 'middle', size: 6.4, fill: GRY })
  ),
  // 0 : les trois sources paraissent l'une après l'autre ; 1 à 3 : la loi (arrêt des travaux au point 3, la CNESST)
  'Pourquoi cette formation': svg(
    txt(120, 16, 'Trois sources de règles', { anchor: 'middle', size: 9, weight: 700 })
    + sc(doc(14, 30, 60, 80, 'LSST · CSTC', 'Loi et règlements') + num(14, 30, 1), { on: [1, 2, 3], a: { 0: 'cg-from .6s ease-out .1s both' }, v: '--fo:0;--fy:10px' })
    + sc(doc(90, 30, 60, 80, 'CSA · ASME', 'Normes') + num(90, 30, 2), { on: [], a: { 0: 'cg-from .6s ease-out .7s both' }, v: '--fo:0;--fy:10px' })
    + sc(doc(166, 30, 60, 80, 'Manuel', 'Fabricant') + num(166, 30, 3), { on: [], a: { 0: 'cg-from .6s ease-out 1.3s both' }, v: '--fo:0;--fy:10px' })
    + sc(`<path d="M49 65 l9 -9 h12 l9 9 v12 l-9 9 h-12 l-9 -9 z" fill="${RED}" stroke="#fff" stroke-width="1.2"/>` + txt(64, 74, 'Arrêt', { anchor: 'middle', size: 6, fill: '#fff', weight: 800 }), { show: 3, a: { 3: 'cg-from .5s ease-out .3s both' }, v: '--fo:0' })
    + txt(120, 148, 'Respectez les trois sources en même temps', { anchor: 'middle', size: 7, upper: false, fill: SAE, weight: 700 })
  ),
  // 1 : le cercle autour de l'opérateur ; 2 : l'autre personne aussi ; 3 : un risque repéré ; 4 : le programme de prévention
  'Vos obligations': (() => {
    const t = truck(34, 130, 11, { a1: 0.75, a2: -0.6, drop: 3, load: [1.6, 1.0] });
    return svg(t.s + ground(4, 236, 130) + person(165, 130, 30)
      + sc(drawn('M193 112 a28 28 0 1 1 0 -0.1', GRN, 1), { on: [1], a: { 1: 'cg-draw 1.4s ease-in-out .2s both' } })
      + person(214, 130, 30, { vest: '#9aa0a6' }) + sc(ok(226, 90), { on: [2], a: { 2: 'cg-from .5s ease-out 1.6s both' }, v: '--fo:0' })
      + sc(drawn('M236 112 C236 148 140 148 140 112 C140 76 236 76 236 112', GRN, 1), { show: 2, a: { 2: 'cg-draw 1.4s ease-in-out .2s both' } })
      + sc(`<rect x="176" y="96" width="14" height="18" fill="#fff" stroke="${INK}" stroke-width=".8"/><path d="M179 101 h8 M179 105 h8 M179 109 h6" stroke="${INK}" stroke-width=".5"/>`, { show: 4, a: { 4: 'cg-from .6s ease-out .2s both' }, v: '--fo:0;--fy:-8px' })
      + sc(`<path d="M50 108 l9 -16 l9 16 z" fill="${YEL}" stroke="${INK}"/>${txt(59, 106, '!', { anchor: 'middle', size: 9, weight: 800 })}` + ok(70, 92, 0.8), { show: 3, a: { 3: 'cg-from .6s ease-out .2s both' }, v: '--fo:0' })
      + txt(120, 152, 'Je me protège et je protège les autres', { anchor: 'middle', size: 6.4, upper: false, weight: 700 }));
  })(),
  // 0 : les trois panneaux paraissent ; 1, 4 et 5 : formation, autorisation, certificat ; 2 : grue inspectée ; 3 : méthode
  "Les obligations de l'employeur": svg(
    [['Formation', 40, [1, 4, 5], 'f'], ['Grue inspectée', 120, [2], 'g'], ['Méthode écrite', 200, [3], 'm']].map(([t, x, on, k], i) => sc(`<rect x="${x - 34}" y="26" width="68" height="86" fill="${WHT}" stroke="${INK}" stroke-width="1.1"/>` + num(x - 34, 26, i + 1)
      + (k === 'g' ? `<path d="M${x - 20} 92 h40 M${x - 14} 92 v-28 l20 -14" stroke="${CRANE}" stroke-width="4" stroke-linecap="round"/>${ok(x + 18, 56, 0.8)}`
        : k === 'm' ? `<rect x="${x - 16}" y="42" width="32" height="46" fill="#fff" stroke="${INK}"/><path d="M${x - 11} 52 h22 M${x - 11} 58 h18 M${x - 11} 64 h22 M${x - 11} 70 h14 M${x - 11} 76 h20" stroke="${INK}" stroke-width=".6"/>`
          : person(x - 10, 94, 36) + person(x + 12, 94, 30, { vest: '#9aa0a6' }))
      + txt(x, 126, t, { anchor: 'middle', size: 7.4, weight: 800 }), { on, a: { 0: `cg-from .6s ease-out ${0.1 + i * 0.6}s both` }, v: '--fo:0;--fy:10px' })).join('')
    + sc(ok(62, 40, 0.9), { show: 4, a: { 4: 'cg-from .5s ease-out .4s both' }, v: '--fo:0' })
    + sc(`<rect x="36" y="34" width="32" height="20" rx="2" fill="#fff" stroke="${SAE}" stroke-width="1.2"/>` + txt(52, 47, 'CCQ', { anchor: 'middle', size: 7, weight: 800, fill: SAE }), { show: 5, a: { 5: 'cg-from .5s ease-out .4s both' }, v: '--fo:0;--fy:-8px' })
    + txt(120, 146, 'LSST, art. 51', { anchor: 'middle', size: 7, fill: GRY })
  ),
  // 0 et 4 : le danger ; 1 et 2 : aviser le supérieur ; 3 : analyser, puis la solution
  'Le droit de refus': svg(
    [['Danger', 30, [0, 4]], ['Aviser', 95, [1, 2]], ['Analyser', 160, [3]], ['Solution', 215, [3]]].map(([t, x, on], i) => sc(`<circle cx="${x}" cy="62" r="20" fill="${i === 0 ? '#fdeaea' : i === 3 ? '#e6f3e8' : WHT}" stroke="${INK}" stroke-width="1.1"/>`
      + (i === 0 ? bolt(32, 48, 1.3) : i === 1 ? person(89, 78, 26) + person(101, 78, 24, { vest: SAE }) : i === 2 ? `<path d="M150 56 h20 M150 62 h20 M150 68 h14" stroke="${INK}" stroke-width=".8"/>` : ok(215, 62, 1.3))
      + txt(x, 98, t, { anchor: 'middle', size: 7.5, weight: 800 }), { on, a: i === 3 ? { 3: 'cg-from .6s ease-out 1.2s both' } : undefined, v: i === 3 ? '--fo:0' : undefined })
      + (i < 3 ? arrow(x + 22, 62, x + 41, 62, { c: INK }) : '')).join('')
    + txt(120, 128, 'LSST, art. 12 et 15', { anchor: 'middle', size: 7, fill: GRY }) + txt(120, 144, 'Le refus est un moment d’analyse', { anchor: 'middle', size: 7, upper: false, weight: 700, fill: SAE })
  ),
  // 0 : chantier (CSTC) ou ailleurs (RSST) ; 1 : CSTC ; 2 : RSST ; 3 : normes des grues articulées ; 4 : des grues mobiles ; 5 : tableau
  'Règlements et normes': svg(
    sc(sc(doc(10, 24, 50, 72, 'CSTC', 'Règlement'), { hide: 2 }) + sc(doc(10, 24, 50, 72, 'RSST', 'Règlement'), { show: 2, a: { 2: 'cg-from .5s ease-out .2s both' }, v: '--fo:0' }), { on: [1, 2] })
    + sc(sc(doc(68, 24, 50, 72, 'Z150.3', 'Norme CSA'), { hide: 4 }) + sc(doc(68, 24, 50, 72, 'Z150', 'Norme CSA'), { show: 4, a: { 4: 'cg-from .5s ease-out .2s both' }, v: '--fo:0' }), { on: [3, 4] })
    + sc(sc(doc(126, 24, 50, 72, 'B30.22', 'Norme ASME'), { hide: 4 }) + sc(doc(126, 24, 50, 72, 'B30.5', 'Norme ASME'), { show: 4, a: { 4: 'cg-from .5s ease-out .5s both' }, v: '--fo:0' }), { on: [3, 4] })
    + sc(`<rect x="184" y="24" width="48" height="72" fill="#fff" stroke="${INK}" stroke-width="1"/>` + txt(208, 36, 'Tableau', { anchor: 'middle', size: 6.5, weight: 800 })
      + [0, 1, 2, 3, 4].map((i) => `<rect x="${189 + i * 8}" y="${88 - (40 - i * 7)}" width="6" height="${40 - i * 7}" fill="${SAE}"/>`).join('') + txt(208, 107, 'Fabricant', { anchor: 'middle', size: 6.5, weight: 700 }), { on: [5] })
    + sc(txt(120, 140, 'Chantier : CSTC · ailleurs : RSST', { anchor: 'middle', size: 7, weight: 700, fill: SAE }), { on: [0] })
  ),
};

export const SAFETY_ILLUS = {
  // D21 : la personne aux commandes reste sur la machine ; en cas de feu seulement, saut pieds joints loin de la
  // machine, puis petits pas. 0 : sol sous tension ; 1 : rester sur le camion ; 2 : tout le monde recule ;
  // 3 : appeler ; 4 : feu, saut pieds joints ; 5 : petits pas
  'Contact avec une ligne électrique : que faire': svg(
    sc(`<rect x="40" y="132" width="196" height="4" fill="${RED}" opacity=".35"/><path d="M40 128 V140" stroke="${RED}" stroke-width="1.2" stroke-dasharray="2 2"/>`, { a: { 2: 'cg-flash 1.6s ease-in-out .3s both' } })
    + sc([34, 58, 82].map((r, i) => sc(`<ellipse cx="150" cy="136" rx="${r}" ry="${r / 9}" stroke="${YEL}" stroke-width="1.6"/>`, { a: { 0: `cg-blinkin 1.4s ease-in-out ${0.2 + i * 0.3}s both` } })).join(''), { show: 0 })
    + lineContact()
    + sc(sc(`<path d="M196 104 q-4 -8 1 -14 q1 6 5 4 q-1 -7 4 -12 q1 9 6 12 q3 -4 2 -8 q6 6 3 18 z" fill="#f08a24" stroke="${RED}" stroke-width=".8"/>`, { a: { 4: 'cg-flash 1.6s ease-in-out .1s both' } }), { show: [4, 5] })
    + sc(person(146, 124, 20) + ok(158, 94, 0.8), { show: 1, a: { 1: 'cg-from .6s ease-out .2s both' }, v: '--fo:0' })
    + ground(2, 238, 136)
    + sc(person(24, 136, 26) + ok(34, 100), { a: { 2: 'cg-from 2.6s ease-out .3s both' }, v: '--fx:62px' })
    + sc(`<rect x="6" y="104" width="7" height="12" rx="1.5" fill="${INK}"/><rect x="7.5" y="106" width="4" height="5" fill="#cfe8d4"/>` + txt(10, 100, '911', { anchor: 'middle', size: 6.5, weight: 800, fill: RED, upper: false }), { show: 3, a: { 3: 'cg-from .5s ease-out .3s both' }, v: '--fo:0' })
    + sc(person(74, 136, 22), { show: 4, a: { 4: 'cg-jump 1.4s ease-out 1s both' }, v: '--fx:40px;--fy:-12px' })
    + sc(person(48, 136, 22), { show: 5, a: { 5: `cg-from 3s ${STEPS(6)} .3s both` }, v: '--fx:26px' })
    + sc(arrow(150, 146, 58, 146, { c: RED, w: 1.2 }) + txt(54, 149, 'Loin', { anchor: 'end', size: 7.5, weight: 800, fill: RED, upper: false }), { on: [2] })
    + txt(120, 158, 'Restez loin · feu : sauter pieds joints', { anchor: 'middle', size: 6.2, upper: false, weight: 700 })
  ),
  // 0 : l'élingue à angle faible ; 1 : l'inspection ; 2 : l'étiquette ; 3 : les deux angles ; 4 : les coins de protection
  'Élingues et accessoires': svg(
    [[52, 26, 60, true, '60°'], [166, 70, 30, false, '30°']].map(([x, top, deg, good, lab]) => {
      const h = 104 - top, half = r2(h / Math.tan(deg * Math.PI / 180));
      return sc(`<path d="M${x} 12 V${top - 6}" stroke="${GRY}" stroke-width=".8"/><path d="M${x} ${top - 6} v2 c0 2 -2.6 2.4 -2.6 4.4 c0 1.6 2.6 2.1 3.8 .4" stroke="${INK}" stroke-width="1.1" fill="none"/>`
        + sc(`<path d="M${x} ${top} L${x - half} 104 M${x} ${top} L${x + half} 104" stroke="${good ? GRN : RED}" stroke-width="1.8"/>`, good ? {} : { a: { 0: 'cg-flash 1.6s ease-in-out .2s both', 3: 'cg-flash 1.6s ease-in-out .2s both' } })
        + `<rect x="${x - half - 4}" y="104" width="${2 * half + 8}" height="16" fill="${KRAFT}" stroke="${INK}"/>`
        + sc(`<path d="M${x + half - 16} 104 A16 16 0 0 0 ${r2(x + half - 16 * Math.cos(deg * Math.PI / 180))} ${r2(104 - 16 * Math.sin(deg * Math.PI / 180))}" stroke="${INK}" stroke-width=".8"/>`
          + txt(x + half - 24, 100, lab, { size: 7, weight: 800, upper: false, anchor: 'end' }), { a: { 3: 'cg-from .6s ease-out .4s both' }, v: '--fo:0' })
        + (good ? ok(x + 30, 34) : no(x + 40, 44))
        + txt(x, 136, good ? '60° ou plus' : 'Chaque élingue', { anchor: 'middle', size: 7, weight: 800, fill: good ? GRN : RED, upper: false })
        + txt(x, 146, good ? 'Force normale' : 'porte toute la charge', { anchor: 'middle', size: 6.5, weight: 700, fill: good ? GRN : RED, upper: false }), { on: good ? [1, 2, 4] : [0] });
    }).join('')
    + sc(`<path d="M21 59 l16 -5 l4 11 l-16 5 z" fill="${YEL}" stroke="${INK}" stroke-width=".7"/>` + txt(31, 66, '2 t', { anchor: 'middle', size: 5, weight: 800, upper: false }), { show: 2, a: { 2: 'cg-from .6s ease-out .3s both' }, v: '--fo:0;--fy:-6px' })
    + sc(`<circle cx="34" cy="82" r="7" fill="#fff" fill-opacity=".5" stroke="${INK}" stroke-width="1.4"/><path d="M39 87 l7 7" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`, { show: 1, a: { 1: 'cg-from 2.6s ease-in-out .3s both' }, v: '--fx:16px;--fy:-44px' })
    + sc(`<path d="M3 101 h8 v6 M101 101 h-8 v6" stroke="${INK}" stroke-width="2.4"/>`, { show: 4, a: { 4: 'cg-from .6s ease-out .3s both' }, v: '--fo:0;--fy:-8px' })
  ),
  'Gestes interdits': svg(
    // 1. Personne sur la charge
    `<path d="M40 8 V40" stroke="${GRY}" stroke-width=".8"/><path d="M40 40 L26 56 M40 40 L54 56" stroke="${INK}" stroke-width=".8"/><rect x="22" y="56" width="36" height="12" fill="${KRAFT}" stroke="${INK}"/>`
    + person(40, 56, 22) + no(64, 30) + ground(4, 76, 104) + txt(40, 122, 'Personne', { anchor: 'middle', size: 6.5, weight: 800 }) + txt(40, 132, 'sur la charge', { anchor: 'middle', size: 6.2, upper: false })
    // 2. Traction de côté
    + `<path d="M104 14 L130 14" stroke="${CRANE}" stroke-width="4"/><path d="M118 14 L146 88" stroke="${GRY}" stroke-width=".9"/><rect x="142" y="88" width="22" height="16" fill="${KRAFT}" stroke="${INK}"/>`
    + `<path d="M118 14 V104" stroke="${BLU}" stroke-dasharray="3 2"/>` + arrow(168, 96, 146, 96, { c: RED }) + no(156, 50) + ground(84, 156, 104)
    + txt(120, 122, 'Traction', { anchor: 'middle', size: 6.5, weight: 800 }) + txt(120, 132, 'de côté', { anchor: 'middle', size: 6.2, upper: false })
    // 3. Camion qui roule avec la grue sortie
    + `<rect x="170" y="80" width="44" height="12" fill="#8a7458" stroke="${INK}"/><rect x="214" y="70" width="18" height="22" fill="${CAB}" stroke="${INK}"/>`
    + `<circle cx="182" cy="96" r="6" fill="${INK}"/><circle cx="222" cy="96" r="6" fill="${INK}"/><path d="M206 80 L196 44 L176 40" stroke="${CRANE}" stroke-width="3.5" stroke-linecap="round"/>`
    + `<path d="M176 40 V62" stroke="${GRY}" stroke-width=".8"/><rect x="170" y="62" width="12" height="9" fill="${KRAFT}" stroke="${INK}"/>`
    + arrow(196, 112, 232, 112, { c: RED }) + no(220, 48) + ground(164, 238, 102)
    + txt(200, 122, 'Rouler', { anchor: 'middle', size: 6.5, weight: 800 }) + txt(200, 132, 'grue sortie', { anchor: 'middle', size: 6.2, upper: false })
    + txt(120, 152, 'Levage vertical, camion arrêté et stabilisé', { anchor: 'middle', size: 7, upper: false, weight: 700, fill: SAE })
  ),
  // 0 : la liste se coche ; 1 : le poids ; 2 : portée, dépôt, tableau ; 3 : le camion se rapproche ;
  // 4 : le vent fait balancer la charge ; 5 : rafale ou orage, levage arrêté
  'Planifier le levage': (() => {
    const t = truck(110, 134, 10, { a1: 0.55, a2: -0.3, len2: 5.8, hookOn: false });
    const [tx, ty] = t.tip;
    const load = sc(sc(hang(tx, ty, 24, [18, 14, KRAFT]), { on: [1] }), { a: { 4: 'cg-swing 3s ease-in-out .3s both', 5: 'cg-swing 2.2s ease-in-out .3s 2 both' }, o: `${tx}px ${ty}px`, v: '--sw:10deg' });
    const reach = sc(arrow(tx, 146, t.axis, 146, { c: SAE, both: true }) + `<path d="M${t.axis} ${t.axis > 0 ? 104 : 0} V150 M${tx} ${r2(ty + 56)} V150" stroke="${SAE}" stroke-width=".6" stroke-dasharray="3 2"/>`
      + txt((t.axis + tx) / 2, 157, 'Portée', { anchor: 'middle', size: 7, fill: SAE, weight: 800 }), { on: [2] });
    const list = ['Poids', 'Portée', 'Dépôt', 'Tableau'].map((w, i) => sc(txt(170, 28 + i * 11, w, { size: 6.5, weight: 800 })
      + sc(drawn(`M218 ${25 + i * 11} l3 3 6 -6`, GRN, 1.5), { a: { 0: `cg-draw .5s ease-out ${0.2 + i * 0.6}s both`, ...(i === 0 ? { 1: 'cg-draw .6s ease-out .6s both' } : { 2: `cg-draw .5s ease-out ${0.2 + i * 0.6}s both` }) } }), { on: i === 0 ? [1] : [2] })).join('');
    return svg(sc(t.s + load + reach, { a: { 3: 'cg-from 2.6s ease-in-out .3s both' }, v: '--fx:36px' }) + ground(2, 238, 134)
      + sc(`<rect x="164" y="16" width="70" height="52" fill="${WHT}" stroke="${INK}"/>` + list, { hide: [4, 5] })
      + sc(arrow(232, 94, 204, 94, { c: GRN, w: 2.2, s: 6 }), { show: 3, a: { 3: 'cg-from .5s ease-out .2s both' }, v: '--fo:0' })
      + sc([28, 42, 56].map((y, i) => sc(arrow(230, y, 190, y + 3, { c: SAE, w: 1.4 }), { a: { 4: `cg-from .8s ease-out ${i * 0.3}s both`, 5: `cg-from .5s ease-out ${i * 0.15}s both` }, v: '--fo:0;--fx:18px' })).join('')
        + txt(210, 18, 'Vent', { anchor: 'middle', size: 8, weight: 800, fill: SAE }), { show: [4, 5] })
      + sc(`<path d="M150 22 a8 8 0 0 1 14 -6 a9 9 0 0 1 16 4 a6 6 0 0 1 0 12 h-28 a5 5 0 0 1 -2 -10 z" fill="#9aa0a6" stroke="${INK}" stroke-width=".7"/>`
        + sc(bolt(164, 30, 0.9), { a: { 5: 'cg-blinkin 1.2s linear .8s both' } }) + sc(no(50, 84), { a: { 5: 'cg-from .5s ease-out 2.2s both' }, v: '--fo:0' }), { show: 5 }));
  })(),
  // vue de dessus. 0 : la flèche balaie la zone ; 1 : la personne sort de sous la charge ; 2 : les cônes ;
  // 3 : la charge passe à l'écart de la personne ; 5 : l'équipement
  'Zone de travail et ÉPI': (() => {
    const cones = [];
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; cones.push([92 + Math.cos(a) * 70, 80 + Math.sin(a) * 60]); }
    return svg(sc(`<ellipse cx="92" cy="80" rx="62" ry="52" fill="#fdeaea" stroke="${RED}" stroke-dasharray="4 3"/>`, { on: [0, 1] })
      + `<rect x="52" y="70" width="90" height="20" fill="#8a7458" stroke="${INK}"/><rect x="142" y="70" width="22" height="20" fill="${CAB}" stroke="${INK}"/>`
      + sc(`<path d="M130 80 L72 44" stroke="${CRANE}" stroke-width="5" stroke-linecap="round"/><rect x="64" y="36" width="14" height="12" fill="${KRAFT}" stroke="${INK}" stroke-width=".8"/>`,
        { a: { 0: 'cg-sweep 7s ease-in-out .2s both', 3: 'cg-from 2.4s ease-in-out .4s both' }, o: '130px 80px', v: '--fr:-62deg' }) + `<circle cx="130" cy="80" r="4" fill="${INK}"/>`
      + sc(cones.map(([x, y], k) => sc(`<path d="M${r2(x)} ${r2(y - 4)} l3 7 h-6 z" fill="${VEST}" stroke="${INK}" stroke-width=".5"/>`, { a: { 2: `cg-from .35s ease-out ${0.1 + k * 0.15}s both` }, v: '--fo:0;--fy:-6px' })).join(''), { on: [2] })
      + txt(92, 154, 'Zone de danger', { anchor: 'middle', size: 7.5, weight: 800, fill: RED })
      + sc(['Casque', 'Bottes', 'Gants', 'Lunettes', 'Dossard'].map((t, i) => sc(`<rect x="176" y="${22 + i * 24}" width="58" height="19" fill="${WHT}" stroke="${INK}" stroke-width=".8"/>` + txt(179, 35 + i * 24, t, { size: 6.5, weight: 700 })
        + sc(drawn(`M225 ${29 + i * 24} l2.5 2.5 5 -5`, GRN, 1.4), { a: { 5: `cg-draw .4s ease-out ${0.3 + i * 0.45}s both` } }), { a: { 5: `cg-from .4s ease-out ${i * 0.45}s both` }, v: '--fo:.25;--fx:6px' })).join(''), { on: [5] })
      + sc(topPerson(22, 140) + ok(10, 126, 0.8), { show: 3 })
      + sc(topPerson(16, 16), { show: 1, a: { 1: 'cg-from 2.4s ease-in-out 1.6s both' }, v: '--fx:56px;--fy:28px' })
      + sc(no(88, 28), { show: 1, a: { 1: 'cg-flash 1.4s ease-in-out .2s both' } }));
  })(),
  // 0 : une flèche trop longue touche la ligne ; 1 : la distance d'approche ; 2 : la tension inconnue ;
  // 3 : le camion se place loin de la ligne ; 4 : la limite réglée du limiteur de portée
  'Lignes électriques': (() => {
    const t = truck(118, 136, 8.5, { a1: 0.9, a2: -0.3, len2: 6.0, drop: 2 });
    const [x, y] = t.tip;
    return svg(sc(`<rect x="2" y="2" width="94" height="57" fill="${RED}" opacity=".1"/><path d="M96 2 V59 H2" stroke="${RED}" stroke-dasharray="3 2"/>`
        + arrow(70, 42, 96, 42, { c: RED, both: true }) + txt(83, 54, '3 m', { anchor: 'middle', size: 8, weight: 800, fill: RED, upper: false }), { on: [1], a: { 1: 'cg-flash 1.6s ease-in-out .2s both' } })
      + `<path d="M18 22 V136" stroke="${INK}" stroke-width="3"/><path d="M6 28 h24" stroke="${INK}" stroke-width="2"/>`
      + `<path d="M18 28 Q44 31 70 28 M18 33 Q44 36 70 33" stroke="${INK}" stroke-width="1.1"/>` + bolt(42, 40, 0.8)
      + sc(t.s + ok(x + 12, y - 12), { a: { 3: 'cg-from 2.6s ease-in-out .3s both' }, v: '--fx:-30px' })
      + sc(drawn(`M${x} ${y} L72 33`, RED, 2.2, ' stroke-linecap="round"'), { show: 0, a: { 0: 'cg-draw 1.2s ease-in .2s both' } })
      + sc(sc(`<circle cx="72" cy="33" r="7" fill="${YEL}" opacity=".7"/>` + bolt(76, 12, 0.9), { a: { 0: 'cg-blinkin 1.2s linear 1.4s both' } }), { show: 0 })
      + sc(`<path d="M100 2 V136" stroke="${SAE}" stroke-width="1.4"/>` + txt(104, 12, 'Limite réglée', { size: 7, weight: 800, fill: SAE }), { show: 4, a: { 4: 'cg-flash 1.6s ease-in-out .3s both' } })
      + sc(`<circle cx="44" cy="78" r="9" fill="#fff" stroke="${SAE}" stroke-width="1.4"/>` + txt(44, 82, '? V', { anchor: 'middle', size: 7, weight: 800, fill: SAE, upper: false }), { show: 2, a: { 2: 'cg-from .5s ease-out .3s both' }, v: '--fo:0' })
      + ground(2, 238, 136)
      + txt(120, 153, 'Moins de 125 000 V : 3 m (CSTC, art. 5.2.1)', { anchor: 'middle', size: 6.5, upper: false, weight: 700 }));
  })(),
  // Vraie vue de l'arrière (demande du propriétaire, 22 déc.) : mêmes cotes que le modèle 3D (src/truck.js), à 28 px par mètre,
  // axe du camion à x = 120, sol à y = 121. Le côté gauche du camion (poste de commande) paraît à gauche, comme la vue Arrière.
  // On voit : pneus jumelés de face (étroits), essieu et différentiel, longerons, plateau, ridelle avant, cabine et rétroviseurs
  // derrière, grue repliée au centre ; stabilisateurs arrière sortis à l'horizontale, vérins descendus sur patins et calage.
  // 0 : le camion penche ; 1 : le bord d'une tranchée ; 2 : le calage ; 3 : bras à l'horizontale, puis vérins au sol,
  // puis mise de niveau ; 4 : la sortie (rester loin) ; 5 : vérins remontés, puis bras rentrés
  Stabilisateurs: (() => {
    const G = 121, X = (z) => r2(120 + 28 * z), Y = (m) => r2(G - 28 * m);
    const DARK = '#8e2a20', STEEL = '#9aa3aa', DECK = '#6b5a45', CHROME = '#d4d8dc';
    // pneus vus de l'arrière : bande de roulement étroite, deux rainures ; jumelés à chaque bout de l'essieu
    const tire = (z) => {
      const x = r2(X(z) - 4.2);
      return `<rect x="${x}" y="${Y(1.056)}" width="8.4" height="${r2(G - Y(1.056))}" rx="3" fill="${INK}"/>`
        + `<path d="M${r2(x + 2.9)} ${r2(Y(1.056) + 3)} V${r2(G - 3)} M${r2(x + 5.5)} ${r2(Y(1.056) + 3)} V${r2(G - 3)}" stroke="#4b5258" stroke-width=".6"/>`;
    };
    const tires = [-1.16, -0.84, 0.84, 1.16].map(tire).join('');
    // cabine (derrière la ridelle) : toit, feux de gabarit, lunette arrière, rétroviseurs sur 2 bras
    const cab = `<path d="M${X(-1.15)} ${Y(1.4)} V${r2(Y(2.93) + 3)} q0 -3 3 -3 H${r2(X(1.15) - 3)} q3 0 3 3 V${Y(1.4)} Z" fill="${CAB}" stroke="${INK}" stroke-width=".8"/>`
      + [-0.35, 0, 0.35].map((z) => `<rect x="${r2(X(z) - 1.4)}" y="${r2(Y(2.93) - 1)}" width="2.8" height="1.4" fill="#f28c1a"/>`).join('')
      + `<rect x="${X(-0.75)}" y="${Y(2.62)}" width="${r2(28 * 1.5)}" height="${r2(Y(2.3) - Y(2.62))}" rx="1" fill="#22313d"/>`
      + [-1, 1].map((s) => {
        const xc = X(s * 1.46);
        return `<path d="M${X(s * 1.15)} ${Y(2.55)} H${xc} M${X(s * 1.15)} ${Y(2.25)} H${xc}" stroke="${INK}" stroke-width=".8"/>`
          + `<rect x="${r2(xc - 2.8)}" y="${r2(Y(2.4) - 5.3)}" width="5.6" height="10.6" rx="1" fill="${INK}"/>`;
      }).join('');
    // grue repliée pour le transport : colonne, flèche principale dressée, articulation et flèche secondaire rabattue
    const crane = `<rect x="${X(-0.25)}" y="${Y(2.27)}" width="14" height="${r2(Y(1.42) - Y(2.27))}" fill="${CRANE}" stroke="${INK}" stroke-width=".7"/>`
      + `<rect x="${r2(X(-0.16))}" y="${r2(Y(4.0))}" width="${r2(28 * 0.32)}" height="${r2(Y(2.27) - Y(4.0))}" fill="${CRANE}" stroke="${INK}" stroke-width=".7"/>`
      + `<rect x="${r2(X(-0.14))}" y="${r2(Y(3.75))}" width="${r2(28 * 0.28)}" height="${r2(Y(2.6) - Y(3.75))}" fill="${DARK}" stroke="${INK}" stroke-width=".5"/>`
      + `<rect x="${r2(X(-0.23))}" y="${r2(Y(4.12))}" width="${r2(28 * 0.46)}" height="7" rx="1.5" fill="${DARK}" stroke="${INK}" stroke-width=".6"/>`
      + `<circle cx="120" cy="${r2(Y(4.12) + 3.5)}" r="1.6" fill="${STEEL}" stroke="${INK}" stroke-width=".4"/>`
      + `<rect x="${r2(X(-0.25) - 1)}" y="${r2(Y(2.27) - 2)}" width="16" height="4" fill="${DARK}" stroke="${INK}" stroke-width=".5"/>`;
    // ridelle avant (protège la cabine), plateau vu de bout, longerons, garde-boue
    const body = `<rect x="${X(-1.15)}" y="${Y(2.3)}" width="${r2(28 * 2.3)}" height="${r2(Y(1.38) - Y(2.3))}" fill="${STEEL}" stroke="${INK}" stroke-width=".8"/>`
      + `<path d="M${X(-1.15)} ${r2(Y(2.3) + 4)} H${X(1.15)} M${X(-0.6)} ${Y(2.3)} V${Y(1.38)} M${X(0)} ${Y(2.3)} V${Y(1.38)} M${X(0.6)} ${Y(2.3)} V${Y(1.38)}" stroke="${INK}" stroke-width=".5"/>`
      + `<rect x="${X(-1.225)}" y="${Y(1.38)}" width="${r2(28 * 2.45)}" height="${r2(Y(1.12) - Y(1.38))}" fill="${DECK}" stroke="${INK}" stroke-width=".8"/>`
      + `<path d="M${X(-1.225)} ${Y(1.26)} H${X(1.225)}" stroke="${INK}" stroke-width=".5"/>`
      + [-1, 1].map((s) => `<rect x="${r2(X(s * 0.45) - 1.4)}" y="${Y(1.06)}" width="2.8" height="${r2(Y(0.78) - Y(1.06))}" fill="${GRY}" stroke="${INK}" stroke-width=".5"/>`
        + `<path d="M${X(s * 0.64)} ${Y(1.18)} H${X(s * 1.36)}" stroke="${INK}" stroke-width="1.8"/>`).join('');
    // essieu, différentiel, feux arrière, barre anti-encastrement
    const axle = `<path d="M${X(-0.69)} ${Y(0.52)} H${X(0.69)}" stroke="${GRY}" stroke-width="3.6"/><circle cx="120" cy="${Y(0.52)}" r="6.5" fill="${GRY}" stroke="${INK}" stroke-width=".7"/>`;
    const rear = [-1, 1].map((s) => `<rect x="${r2(X(s * 1.05) - 2.8)}" y="${r2(Y(1.33))}" width="5.6" height="2.6" fill="${RED}" stroke="${INK}" stroke-width=".4"/>`
        + `<rect x="${r2(X(s * 0.86) - 1.1)}" y="${r2(Y(1.33))}" width="2.2" height="2.6" fill="#f28c1a" stroke="${INK}" stroke-width=".4"/>`
        + `<rect x="${r2(X(s * 0.45) - 1.1)}" y="${Y(1.11)}" width="2.2" height="${r2(Y(0.62) - Y(1.11))}" fill="${GRY}"/>`).join('')
      + `<rect x="${X(-1.05)}" y="${Y(0.68)}" width="${r2(28 * 2.1)}" height="3.4" fill="${GRY}" stroke="${INK}" stroke-width=".6"/>`;
    // un stabilisateur arrière : bras (sort du boîtier), tête et corps du vérin ; tige, patin
    const side = (L) => {
      const k = L ? -1 : 1, xh = X(k * 2.87);
      const beam = `<rect x="${L ? xh : X(1.0)}" y="${Y(1.12)}" width="${r2(X(2.87) - X(1.0))}" height="6.7" fill="${DARK}" stroke="${INK}" stroke-width=".6"/>`
        + `<rect x="${r2(xh - 2.5)}" y="${Y(1.55)}" width="5" height="${r2(Y(0.55) - Y(1.55))}" fill="${CRANE}" stroke="${INK}" stroke-width=".6"/>`
        + `<rect x="${r2(xh - 4.75)}" y="${Y(1.2)}" width="9.5" height="9.5" fill="${CRANE}" stroke="${INK}" stroke-width=".6"/>`;
      const rod = `<rect x="${r2(xh - 1.55)}" y="${Y(0.55)}" width="3.1" height="${r2(Y(0.06) - Y(0.55))}" fill="${CHROME}" stroke="${INK}" stroke-width=".5"/>`
        + `<rect x="${r2(xh - 5.6)}" y="${r2(Y(0.08) - 1.7)}" width="11.2" height="1.7" fill="${INK}"/>`;
      return sc(beam + sc(rod, { a: { 3: 'cg-from 1s ease-in-out 1.7s both', 4: 'cg-from 1s ease-in-out 1.7s both', 5: 'cg-to .9s ease-in-out .3s both' }, v: '--fx:0px;--fy:-14px' }),
        { a: { 3: 'cg-from 1.4s ease-in-out .3s both', 4: 'cg-from 1.4s ease-in-out .3s both', 5: 'cg-to 1.4s ease-in-out 1.3s both' }, v: `--fx:${r2(-43.4 * k)}px` });
    };
    // boîtier transversal fixe (dessiné après les bras : il cache leur partie rentrée)
    const box = `<rect x="${X(-1.15)}" y="${Y(1.16)}" width="${r2(28 * 2.3)}" height="${r2(Y(0.84) - Y(1.16))}" fill="${CRANE}" stroke="${INK}" stroke-width=".7"/>`;
    const crib = (z) => `<rect x="${r2(X(z) - 7.7)}" y="${r2(G - 2.2)}" width="15.4" height="2.2" fill="#3f4a52"/>`;
    return svg(sc(cab + crane + body + tires + axle + side(true) + side(false) + box + rear, { a: { 0: 'cg-rock 2.6s ease-in-out .3s both' }, o: `${X(2.87)}px ${G}px`, v: '--sw:5deg' })
      + ground(4, 236, G)
      + sc(crib(-2.87) + crib(2.87), { on: [2], a: { 2: 'cg-from .7s ease-out .4s both' }, v: '--fo:0;--fy:-10px' })
      + sc(`<path d="M166 ${G} l5 14 h14 l5 -14 z" fill="#5b4a3a" stroke="${INK}" stroke-width=".7"/><path d="M164 ${G} h28" stroke="${RED}" stroke-width="1.6" stroke-dasharray="3 2"/>` + no(178, 108, 0.8), { show: 1, a: { 1: 'cg-from .6s ease-out .3s both' }, v: '--fo:0' })
      + sc(`<rect x="170" y="20" width="40" height="9" rx="4.5" fill="#e6f3e8" stroke="${INK}" stroke-width=".8"/><path d="M186 20 v9 M194 20 v9" stroke="${INK}" stroke-width=".5"/>`
        + sc(`<circle cx="190" cy="24.5" r="3" fill="${GRN}"/>`, { a: { 3: 'cg-from 1.8s ease-in-out 3s both' }, v: '--fx:-13px' }), { show: 3 })
      + sc(arrow(X(-2.87), 48, X(-2.87), 74, { c: INK, w: 1.6 }) + txt(4, 42, 'Force', { size: 6.5, weight: 800, upper: false }), { show: 2, a: { 2: 'cg-from .5s ease-out 1.2s both' }, v: '--fo:0' })
      + num(52, 62, 1) + arrow(78, 80, 52, 80, { c: SAE }) + num(212, 64, 2) + arrow(216.5, 80, 216.5, 102, { c: SAE })
      + txt(120, 151, '1. Sortir à l’horizontale · 2. Descendre au sol', { anchor: 'middle', size: 6.8, upper: false, weight: 700 }));
  })(),
  'Capacité du sol et calage': svg(
    [[60, 'Sans calage', 10, true], [180, 'Avec calage', 40, false]].map(([x, t, w, bad]) => `<rect x="${x - 5}" y="30" width="10" height="56" fill="#ccc" stroke="${INK}"/><rect x="${x - 12}" y="86" width="24" height="5" fill="${INK}"/>`
      + (bad ? '' : `<rect x="${x - w}" y="91" width="${w * 2}" height="7" fill="#3f4a52"/>`)
      + arrow(x, 12, x, 28, { c: INK, w: 2 }) + txt(x + 8, 16, '60 kN', { size: 7, weight: 800, upper: false })
      + `<path d="M${x - (bad ? 12 : w)} ${bad ? 91 : 98} q${bad ? 12 : w} ${bad ? 24 : 8} ${bad ? 24 : w * 2} 0" fill="${bad ? '#f3c7c2' : '#d8ecd9'}" stroke="${bad ? RED : GRN}" stroke-width=".8"/>`
      + txt(x, 136, t, { anchor: 'middle', size: 7.5, weight: 800, fill: bad ? RED : GRN })).join('')
    + `<path d="M4 98 H236" stroke="${INK}" stroke-width="1.2"/>`
    + txt(120, 152, '60 000 N ÷ 20 N/cm² = 3 000 cm²', { anchor: 'middle', size: 7, upper: false, weight: 700 })
  ),
  'Vent et météo': (() => {
    const t = truck(2, 136, 10, { a1: 0.8, a2: -0.3, len2: 5.2, drop: 3, hookOn: false });
    const [hx, hy] = t.tip;
    return svg(t.s + ground(2, 238, 136)
      + `<g class="th-wobble" style="transform-origin:${hx}px ${hy}px"><path d="M${hx} ${hy} L${hx + 6} ${hy + 40}" stroke="${GRY}" stroke-width=".8"/><rect x="${hx - 12}" y="${hy + 40}" width="36" height="22" fill="${KRAFT}" stroke="${INK}"/></g>`
      + [40, 56, 72].map((y) => arrow(176, y, 222, y + 4, { c: SAE, w: 1.4 })).join('') + txt(200, 30, 'Vent', { anchor: 'middle', size: 8, weight: 800, fill: SAE })
      + txt(120, 153, 'Limite : manuel du fabricant', { anchor: 'middle', size: 7, upper: false, weight: 700 }));
  })(),
  'Limiteur de moment de charge': svg(
    [['Vert', GRN, 'Dans la capacité'], ['Jaune', YEL, 'Près de la capacité'], ['Rouge', RED, 'Capacité atteinte']].map(([t, c, d], i) =>
      `<circle class="${i === 2 ? 'th-blink' : ''}" cx="36" cy="${36 + i * 42}" r="13" fill="${c}" stroke="${INK}" stroke-width="1.2"/>` + txt(58, 34 + i * 42, t, { size: 9, weight: 800 }) + txt(58, 46 + i * 42, d, { size: 7, upper: false, fill: GRY })).join('')
    + `<rect x="146" y="22" width="90" height="112" fill="${WHT}" stroke="${INK}"/>` + txt(191, 36, 'Charge / capacité', { anchor: 'middle', size: 6, weight: 800 })
    + `<rect x="170" y="46" width="20" height="78" fill="#eee" stroke="${INK}" stroke-width=".7"/><rect x="170" y="54" width="20" height="70" fill="${YEL}"/><path d="M166 53.8 h28" stroke="${RED}" stroke-width="1.2"/>`
    + txt(196, 49, '100 %', { size: 6.5, weight: 800, upper: false })
  ),
  // 0 : les colonnes montent, de la plus courte portée à la plus longue ; 1 : la portée réelle ; 2 : entre deux portées,
  // la plus longue ; 3 à 5 : les témoins du limiteur (4 : vert, jaune, rouge s'allument ; 5 : le rouge)
  'Tableau de charge': svg(
    `<rect x="12" y="14" width="216" height="112" fill="${WHT}" stroke="${INK}"/>` + [[3, 7200], [5, 4500], [7, 3150], [9, 2350], [11, 1800], [13, 1400]].map(([m, kg], i) => {
      const x = 26 + i * 33, h = kg / 7200 * 74;
      return sc(`<rect x="${x}" y="${110 - h}" width="24" height="${h}" fill="${SAE}" opacity="${r2(1 - i * 0.1)}"/>` + txt(x + 12, 106 - h, `${kg}`, { anchor: 'middle', size: 6, weight: 800, upper: false }), { on: i === 2 ? [1, 2] : [], a: { 0: `cg-grow .6s ease-out ${0.2 + i * 0.3}s both` }, v: 'transform-box:fill-box;transform-origin:50% 100%' }) + txt(x + 12, 120, `${m} m`, { anchor: 'middle', size: 6.5, upper: false });
    }).join('')
    + sc(txt(104, 28, 'Portée 7 m', { anchor: 'middle', size: 6.5, weight: 800, fill: RED, upper: false }) + arrow(104, 32, 104, 62, { c: RED }), { show: 1, a: { 1: 'cg-from .6s ease-out .3s both' }, v: '--fo:0;--fy:-8px' })
    + sc(txt(87, 28, 'Portée 6 m', { anchor: 'middle', size: 6.5, weight: 800, fill: RED, upper: false }) + arrow(87, 32, 87, 52, { c: RED })
      + sc(arrow(90, 56, 102, 66, { c: GRN, w: 1.6 }), { a: { 2: 'cg-from .6s ease-out 1.2s both' }, v: '--fo:0' }), { show: 2, a: { 2: 'cg-from .6s ease-out .3s both' }, v: '--fo:0;--fy:-8px' })
    + sc(`<rect x="168" y="18" width="50" height="16" rx="3" fill="${INK}"/>` + [[GRN, 180], [YEL, 193], [RED, 206]].map(([c, x], i) => sc(`<circle cx="${x}" cy="26" r="5" fill="${c}"/>`, { a: { 4: `cg-from .5s ease-out ${0.3 + i * 0.8}s both`, ...(i === 2 ? { 5: 'cg-blinkin 1.2s linear .3s both' } : {}) }, v: '--fo:.15' })).join(''), { show: [3, 4, 5] })
    + arrow(40, 138, 200, 138, { c: INK }) + txt(120, 153, 'Portée plus longue : capacité plus faible', { anchor: 'middle', size: 7, upper: false, weight: 700 })
  ),
  // vue de dessus. 0 : la charge vient vers le poste ; 1 : la charge s'éloigne du poste ; 2 : le chemin libre ; 4 : le signaleur
  'Position du grutier': svg(
    [[60, true], [180, false]].map(([x, good]) => sc(`<rect x="${x - 40}" y="26" width="80" height="26" fill="#8a7458" stroke="${INK}"/>`
      + `<rect x="${x - 8}" y="52" width="16" height="5" fill="${GRY}"/><circle cx="${x}" cy="66" r="5" fill="${VEST}" stroke="${INK}"/><circle cx="${x}" cy="66" r="2.5" fill="${YEL}"/>`
      + (good ? sc(`<path d="M${x} 39 L${x + 46} 70" stroke="${CRANE}" stroke-width="4"/><rect x="${x + 40}" y="68" width="14" height="10" fill="${KRAFT}" stroke="${INK}"/>`, { a: { 1: 'cg-from 2.4s ease-in-out .3s both' }, o: `${x}px 39px`, v: '--fr:50deg' })
          + sc(arrow(x, 74, x, 102, { c: GRN }), { a: { 2: 'cg-from .8s ease-out .3s both' }, v: '--fo:0;--fy:-12px' }) + `${txt(x, 116, 'Chemin libre', { anchor: 'middle', size: 6.5, weight: 700, fill: GRN })}${ok(x + 30, 98)}`
        : `<path d="M${x} 39 L${x - 10} 74" stroke="${CRANE}" stroke-width="4"/><rect x="${x - 18}" y="72" width="14" height="10" fill="${KRAFT}" stroke="${INK}"/>${sc(arrow(x - 24, 70, x - 9, 68, { c: RED }), { a: { 0: 'cg-flash 1.6s ease-in-out .3s both' } })}<rect x="${x - 40}" y="80" width="80" height="6" fill="${GRY}"/>${txt(x, 114, 'Mur derrière', { anchor: 'middle', size: 6.5, weight: 700, fill: RED })}${no(x + 30, 98)}`)
      + `<circle cx="${x}" cy="39" r="5" fill="${CRANE}" stroke="${INK}"/>`, { on: good ? [1, 2, 4] : [0] })).join('')
    + sc(topPerson(128, 84) + txt(128, 98, 'Signaleur', { anchor: 'middle', size: 5.5, weight: 700, upper: false }), { show: 4, a: { 4: 'cg-from .6s ease-out .3s both' }, v: '--fo:0' })
    + txt(120, 145, 'La charge ne vient jamais vers vous', { anchor: 'middle', size: 7, upper: false, weight: 700 })
  ),
  'Personne sous la charge': (() => {
    const t = truck(2, 134, 10, { a1: 0.85, a2: -0.25, len2: 5.2, drop: 1.4, load: [1.4, 0.8, '#9da3a6'] });
    return svg(`<rect x="${t.hook[0] - 14}" y="${t.hook[1]}" width="28" height="${r2(134 - t.hook[1])}" fill="${RED}" opacity=".1"/>` + t.s + ground(2, 238, 134)
      + `<path d="M${t.hook[0] - 14} 134 V${t.hook[1]} M${t.hook[0] + 14} 134 V${t.hook[1]}" stroke="${RED}" stroke-dasharray="3 2"/>`
      + person(212, 134, 30) + ok(224, 96) + txt(120, 153, 'Personne sous la charge, même sur le plateau', { anchor: 'middle', size: 6.4, upper: false, weight: 700 }));
  })(),
  'Fuites hydrauliques': svg(
    `<rect x="20" y="62" width="120" height="16" rx="8" fill="${INK}"/><path class="th-blink" d="M84 62 q2 -6 6 -42" stroke="#b07800" stroke-width=".9"/>`
    + `<g transform="rotate(-8 117 40)"><rect x="100" y="16" width="34" height="46" fill="${KRAFT}" stroke="${INK}"/>${txt(117, 42, 'Carton', { anchor: 'middle', size: 6, weight: 800 })}</g>` + ok(150, 36)
    + `<g transform="translate(176 80)"><path d="M0 0 c6 -14 20 -14 26 0 v16 h-26 z" fill="${SKIN}" stroke="${INK}"/></g>` + no(204, 72)
    + txt(120, 116, 'Un jet fin perce la peau', { anchor: 'middle', size: 7.5, upper: false, weight: 700 })
    + txt(120, 132, 'Injection : à l’hôpital tout de suite', { anchor: 'middle', size: 7.5, upper: false, weight: 800, fill: RED })
  ),
  // 0 à 2 : monter avec trois points d'appui (1 : les trois appuis se marquent) ; 3 à 5 : la cargaison
  // (3 : rangée dans l'ordre ; 4 : pièces bloquées ; 5 : sangles d'arrimage)
  'Accès au plateau': svg(
    sc(`<rect x="40" y="50" width="160" height="12" fill="#8a7458" stroke="${INK}"/><rect x="40" y="62" width="160" height="8" fill="${GRY}"/>`
      + `<path d="M120 62 V128 M138 62 V128" stroke="${INK}" stroke-width="1.6"/><path d="M118 92 h22 M118 118 h22" stroke="${INK}" stroke-width="3"/>`
      + `<path d="M118 16 V62" stroke="${YEL}" stroke-width="3"/>` + ground(4, 236, 128)
      + `<g stroke="${INK}" stroke-linecap="round"><path d="M132 80 L119 30 M132 82 L119 52" stroke-width="2"/><rect x="128" y="64" width="9" height="22" rx="2" fill="${VEST}"/><circle cx="133" cy="58" r="5" fill="${SKIN}"/><path d="M128 56 a5 5 0 0 1 10 0 z" fill="${YEL}"/><path d="M131 86 L121 92 M135 86 L139 118" stroke-width="2.6"/></g>`
      + [[119, 30], [119, 52], [121, 92]].map(([x, y], i) => sc(drawn(`M${x - 5} ${y} a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0`, GRN, 1.4), { a: { 1: `cg-draw .6s ease-out ${0.3 + i * 0.6}s both` } })).join('')
      + sc(txt(160, 92, '3 points', { size: 8.5, weight: 800, fill: GRN }) + txt(160, 103, 'd’appui', { size: 8.5, weight: 800, fill: GRN }), { a: { 1: 'cg-from .5s ease-out 2.2s both' }, v: '--fo:0' }), { hide: [3, 4, 5] })
    + sc(`<rect x="20" y="90" width="200" height="10" fill="#8a7458" stroke="${INK}"/>`
      + sc(`<rect x="150" y="62" width="56" height="28" fill="#9da3a6" stroke="${INK}"/>`, { a: { 3: 'cg-from .7s ease-out .3s both' }, v: '--fo:0;--fy:-20px' })
      + sc(`<rect x="110" y="40" width="20" height="50" fill="${KRAFT}" stroke="${INK}"/>`, { a: { 3: 'cg-from .7s ease-out 1s both' }, v: '--fo:0;--fy:-20px' })
      + sc(`<rect x="40" y="54" width="50" height="36" fill="#9da3a6" stroke="${INK}"/>`, { a: { 3: 'cg-from .7s ease-out 1.7s both' }, v: '--fo:0;--fy:-20px' })
      + sc(`<rect x="103" y="82" width="7" height="8" fill="${INK}"/><rect x="130" y="82" width="7" height="8" fill="${INK}"/>`, { a: { 4: 'cg-from .6s ease-out .3s both' }, v: '--fo:0;--fy:-10px' })
      + sc(drawn('M36 100 L44 54 H86 L94 100', YEL, 2) + drawn('M146 100 L154 62 H202 L210 100', YEL, 2), { hide: 3, a: { 5: 'cg-draw 1.6s ease-in-out .3s both' } })
      + sc([[42, 56, 1], [88, 56, -1], [152, 64, 1], [204, 64, -1]].map(([x, y, s]) => `<path d="M${x} ${y + 7} v-7 h${7 * s}" stroke="${INK}" stroke-width="2.2"/>`).join(''), { hide: 3, a: { 5: 'cg-from .5s ease-out 1.9s both' }, v: '--fo:0' })
      + txt(120, 120, 'Pièces bloquées, sangles et coins de protection', { anchor: 'middle', size: 6.8, upper: false, weight: 700 })
      + txt(120, 134, 'Norme 10, Code canadien de sécurité', { anchor: 'middle', size: 6.5, fill: GRY, upper: false }), { show: [3, 4, 5] })
  ),
  'Cargaison et arrimage': svg(
    `<rect x="20" y="90" width="200" height="10" fill="#8a7458" stroke="${INK}"/>`
    + `<rect x="40" y="54" width="50" height="36" fill="#9da3a6" stroke="${INK}"/><rect x="110" y="40" width="20" height="50" fill="${KRAFT}" stroke="${INK}"/><rect x="103" y="82" width="7" height="8" fill="${INK}"/><rect x="130" y="82" width="7" height="8" fill="${INK}"/>`
    + `<rect x="150" y="62" width="56" height="28" fill="#9da3a6" stroke="${INK}"/>`
    + `<path d="M36 100 L44 54 H86 L94 100" stroke="${YEL}" stroke-width="2"/><path d="M146 100 L154 62 H202 L210 100" stroke="${YEL}" stroke-width="2"/>`
    + [[42, 56, 1], [88, 56, -1], [152, 64, 1], [204, 64, -1]].map(([x, y, s]) => `<path d="M${x} ${y + 7} v-7 h${7 * s}" stroke="${INK}" stroke-width="2.2"/>`).join('')
    + txt(120, 120, 'Pièces bloquées, sangles et coins de protection', { anchor: 'middle', size: 6.8, upper: false, weight: 700 })
    + txt(120, 134, 'Norme 10, Code canadien de sécurité', { anchor: 'middle', size: 6.5, fill: GRY, upper: false })
  ),
  'Déposer la charge': (() => {
    const t = truck(2, 134, 9, { a1: 0.6, a2: -0.25, len2: 5.4, drop: 3.3, load: [1.4, 0.9] });
    return svg(t.s + ground(2, 238, 134) + `<rect x="${t.hook[0] - 10}" y="130" width="6" height="4" fill="${KRAFT}" stroke="${INK}" stroke-width=".5"/><rect x="${t.hook[0] + 4}" y="130" width="6" height="4" fill="${KRAFT}" stroke="${INK}" stroke-width=".5"/>`
      + `<rect x="176" y="50" width="58" height="84" fill="${CONC}" stroke="${INK}"/><path d="M172 50 h66" stroke="${INK}" stroke-width="2"/>` + no(205, 36) + txt(205, 74, 'Toit :', { anchor: 'middle', size: 6.5, weight: 800 }) + txt(205, 84, 'pas sans plan', { anchor: 'middle', size: 6, upper: false })
      + txt(90, 153, 'Au sol, sur des madriers', { anchor: 'middle', size: 7, upper: false, weight: 700, fill: GRN }));
  })(),
  // 0 : un boyau fuit ; 1 : les points se marquent un à un ; 2 : la fiche se remplit ; 3 : le carton contre la fuite ;
  // 4 : le registre de l'inspection périodique
  'Inspection quotidienne': (() => {
    const t = truck(60, 120, 11, { a1: 0.8, a2: -0.45, len2: 4.6, drop: 2.4 });
    const pts = [[t.hook[0], t.hook[1] - 4, 1], [t.axis - 8, 92, 2], [t.axis - 31, 54, 3], [t.axis + 8, 104, 4], [64, 112, 5]];
    const hx = t.axis - 8, hy = 92;
    return svg(t.s + ground(4, 236, 120) + pts.map(([x, y, n], i) => sc(`<circle cx="${x}" cy="${y}" r="7" stroke="${SAE}" stroke-width="1.4"/>` + num(x + 6, y - 15, n), { a: { 1: `cg-from .4s ease-out ${0.2 + i * 0.6}s both` }, v: '--fo:0' })).join('')
      + sc(sc(`<path d="M${hx} ${hy} q-10 -4 -26 -2 M${hx} ${hy} q-10 -1 -24 4" stroke="#b07800" stroke-width=".9"/>`, { a: { 0: 'cg-flash 1.6s ease-in-out .2s both', 3: 'cg-flash 1.6s ease-in-out .2s both' } }), { show: [0, 3] })
      + sc(`<g transform="rotate(-8 ${hx - 32} ${hy - 4})"><rect x="${hx - 40}" y="${hy - 22}" width="14" height="22" fill="${KRAFT}" stroke="${INK}"/></g>` + ok(hx - 40, hy - 30, 0.8), { show: 3, a: { 3: 'cg-from .6s ease-out .3s both' }, v: '--fo:0;--fx:-10px' })
      + sc(`<rect x="184" y="10" width="48" height="62" fill="#fff" stroke="${INK}"/>` + txt(208, 21, 'Fiche', { anchor: 'middle', size: 6.5, weight: 800 })
        + [0, 1, 2, 3].map((i) => `<path d="M190 ${32 + i * 10} h24" stroke="${INK}" stroke-width=".5"/>` + sc(drawn(`M218 ${30 + i * 10} l2.5 2.5 5 -5`, GRN, 1.3), { a: { 2: `cg-draw .4s ease-out ${0.4 + i * 0.5}s both` } })).join(''), { show: 2 })
      + sc(`<rect x="184" y="10" width="48" height="62" fill="${WHT}" stroke="${INK}" stroke-width="1.2"/>` + txt(208, 21, 'Registre', { anchor: 'middle', size: 6.5, weight: 800 })
        + [0, 1, 2, 3].map((i) => `<path d="M190 ${32 + i * 10} h36" stroke="${INK}" stroke-width=".5"/>`).join('')
        + sc(`<circle cx="214" cy="56" r="9" fill="#fff" fill-opacity=".6" stroke="${INK}" stroke-width="1.6"/><path d="M220 63 l7 7" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`, { a: { 4: 'cg-from 1.6s ease-in-out .5s both' }, v: '--fx:-14px;--fy:-20px' }), { show: 4, a: { 4: 'cg-from .5s ease-out .2s both' }, v: '--fo:0' })
      + txt(120, 139, '1 crochet · 2 vérins et boyaux · 3 flèches et axes', { anchor: 'middle', size: 6.2, upper: false, weight: 700 })
      + txt(120, 151, '4 commandes et arrêt d’urgence · 5 stabilisateurs', { anchor: 'middle', size: 6.2, upper: false, weight: 700 }));
  })(),
  'Inspection périodique': svg(
    `<rect x="20" y="22" width="96" height="106" fill="${WHT}" stroke="${INK}"/>` + txt(68, 37, 'Registre', { anchor: 'middle', size: 8, weight: 800 })
    + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M30 ${52 + i * 12} h52" stroke="${INK}" stroke-width=".5"/><path d="M90 ${48 + i * 12} l3 3 5 -5" stroke="${GRN}" stroke-width="1.3"/>`).join('')
    + `<circle cx="170" cy="68" r="30" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M191 89 l20 20" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
    + `<path d="M148 68 h44 M170 46 v44" stroke="${CRANE}" stroke-width="6"/><path d="M163 61 l14 14 M177 61 l-14 14" stroke="${INK}" stroke-width=".8"/>`
    + txt(170, 140, 'Soudures, axes, boulons', { anchor: 'middle', size: 7, upper: false, weight: 700 })
  ),
  'Limiteur de portée': (() => {
    const t = truck(2, 136, 8.5, { a1: 0.9, a2: -0.3, len2: 6.0, drop: 2 });
    return svg(`<path d="M${t.axis} 136 V22 H164 V136" fill="${SAE}" opacity=".12"/><path d="M164 18 V136" stroke="${SAE}" stroke-width="1.4"/>`
      + `<path d="M222 22 V136" stroke="${INK}" stroke-width="3"/><path d="M190 30 H222 M190 35 H222" stroke="${INK}"/>` + bolt(198, 40, 0.8)
      + t.s + ground(2, 238, 136) + txt(164, 14, 'Limite réglée', { anchor: 'middle', size: 7, weight: 800, fill: SAE }));
  })(),
};

// Études d'accidents : dessins des situations (pratique à risque). Demande 283 : chaque élément nommé dans les faits
// paraît dans le dessin (personne, poste, charge, pièce touchée) ; CASE_GOOD : la bonne pratique, montrée avec la réponse.
const cap = (t) => txt(120, 153, t, { anchor: 'middle', size: 6.6, upper: false, weight: 700 });
// télécommande tenue devant la taille (personne de côté, pieds en (x, base), hauteur h)
const remote = (x, base, h) => { const y = base - h * 0.5; return `<rect x="${r2(x + 1)}" y="${r2(y)}" width="5" height="4" rx=".8" fill="${GRY}" stroke="${INK}" stroke-width=".5"/><path d="M${r2(x + 5)} ${r2(y)} v-4" stroke="${INK}" stroke-width=".6"/>`; };
// étoile d'impact (contact)
const hit = (x, y, r = 5) => `<path d="${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = k * Math.PI / 4, rr = k % 2 ? r * 0.45 : r; return `${k ? 'L' : 'M'}${r2(x + Math.cos(a) * rr)} ${r2(y + Math.sin(a) * rr)}`; }).join(' ')} Z" fill="${YEL}" stroke="${RED}" stroke-width=".7"/>`;
// fourche à palettes et paquet sous la tête de flèche (x, y)
const fork = (x, y, d = 14) => `<path d="M${x} ${y} V${y + d} H${x + 20}" stroke="${INK}" stroke-width="1.6"/><rect x="${x + 1}" y="${y + d - 12}" width="18" height="11" fill="#9da3a6" stroke="${INK}"/>`;
// châssis de grue mobile (vu de côté) : x de l'arrière, base au sol
const chassis = (x, base) => `<rect x="${x}" y="${base - 22}" width="44" height="14" fill="${YEL}" stroke="${INK}"/><rect x="${x + 30}" y="${base - 34}" width="14" height="12" fill="${CAB}" stroke="${INK}"/>`
  + [x + 9, x + 35].map((c) => `<circle cx="${c}" cy="${base - 5}" r="5" fill="${INK}"/><circle cx="${c}" cy="${base - 5}" r="2" fill="#b8bec4"/>`).join('');
// pile de panneaux de coffrage (8 panneaux)
const pile = (x, y, rot = 0) => `<g transform="rotate(${rot} ${x + 34} ${y + 13})">${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<rect x="${x}" y="${y + k * 3.2}" width="68" height="3.2" fill="#c9a66b" stroke="${INK}" stroke-width=".5"/>`).join('')}</g>`;
const trailer = (y = 112) => `<rect x="40" y="${y}" width="140" height="8" fill="#7d8389" stroke="${INK}"/><circle cx="60" cy="${y + 14}" r="6" fill="${INK}"/><circle cx="160" cy="${y + 14}" r="6" fill="${INK}"/>`;

export const CASE_ILLUS = {
  // vue de dessus : camion, poste de commande (travailleur), manipulateur et roue qui viennent vers le poste
  poste: svg(
    `<rect x="20" y="40" width="130" height="30" fill="#8a7458" stroke="${INK}"/><circle cx="85" cy="55" r="7" fill="${CRANE}" stroke="${INK}"/>`
    + `<path d="M85 55 L126 102" stroke="${CRANE}" stroke-width="6"/><circle cx="134" cy="110" r="16" fill="${INK}"/><circle cx="134" cy="110" r="7" fill="#b8bec4"/>`
    + `<rect x="96" y="70" width="30" height="6" fill="${GRY}"/>` + topPerson(110, 86)
    + arrow(150, 124, 126, 96, { c: RED, w: 1.6 }) + no(168, 86)
    + txt(26, 52, 'Camion', { size: 6.5, fill: '#fff' }) + txt(94, 66, 'Poste', { size: 6.5, fill: '#fff' }) + txt(102, 100, 'Travailleur', { size: 6, anchor: 'end' }) + txt(154, 134, 'Roue', { size: 6.5 })
    + cap('Vue de dessus : la charge vient vers le poste')
  ),
  // le paquet, levé sur la fourche, accroche la flèche et tombe sur le travailleur resté sur le plateau, sous la charge
  fourches: (() => {
    const t = truck(60, 136, 9, { a1: 1.25, a2: -0.7, len2: 1.6, hookOn: false }), [x, y] = t.tip;
    return svg(t.s + ground(2, 238, 136) + `<g class="cg-fall">${fork(x, y)}</g>` + hit(x + 15, y + 8)
      + person(x + 8, 136 - 1.4 * 9, 22) + remote(x + 8, 136 - 1.4 * 9, 22)
      + arrow(x + 26, y + 18, x + 26, y + 36, { c: RED }) + no(x + 44, y + 20)
      + cap('Sur le plateau, sous la charge : le paquet tombe'));
  })(),
  // contact : le courant passe de la flèche au camion, puis au travailleur qui touche les leviers
  ligne: (() => {
    const t = truck(110, 136, 8.5, { a1: 0.9, a2: -0.25, len2: 6.2, drop: 2.2 }), [x, y] = t.tip, ax = t.axis;
    return svg(lineContact('', { load: [2.4, 1, KRAFT] })
      + `<path d="M${x} ${y} L${ax} ${r2(136 - 3.1 * 8.5)} L${ax - 6} 112" stroke="${YEL}" stroke-width="2.4" stroke-dasharray="4 3"/>`
      + ground(2, 238, 136) + person(ax - 12, 136, 24) + `<path d="M${ax - 10} 120 L${ax - 6} 112" stroke="${INK}" stroke-width="1.2"/>` + bolt(ax - 14, 92, 0.8) + no(226, 98)
      + cap('Contact avec la ligne : le courant atteint le travailleur'));
  })(),
  // crochet décalé : la barge part vers le crochet et coince le travailleur contre le châssis de la grue
  balancier: svg(
    chassis(4, 130) + `<path d="M34 104 L72 24" stroke="${INK}" stroke-width="4"/><path d="M72 24 V66" stroke="${GRY}"/>`
    + `<rect x="68" y="66" width="8" height="6" fill="${YEL}" stroke="${INK}" stroke-width=".6"/>`
    + `<path d="M72 72 L100 96 M72 72 L166 96" stroke="${INK}" stroke-width=".8"/><rect x="96" y="96" width="74" height="22" fill="${KRAFT}" stroke="${INK}"/><circle cx="133" cy="107" r="3.5" fill="${YEL}" stroke="${INK}"/>`
    + `<path d="M72 72 V130" stroke="${BLU}" stroke-dasharray="3 2"/><path d="M133 107 V130" stroke="${RED}" stroke-dasharray="3 2"/>`
    + arrow(126, 124, 84, 124, { c: RED, w: 1.6 }) + ground(2, 236, 130) + person(56, 130, 28) + no(200, 70)
    + txt(2, 86, 'Châssis', { size: 6.5 })
    + cap('Crochet décalé : la barge balance vers le châssis')
  ),
  // élingues qui glissent : la pile tombe sur le plateau et des panneaux sont projetés sur le travailleur
  elingues: svg(
    `<path d="M96 6 V34" stroke="${GRY}"/><rect x="91" y="32" width="10" height="7" fill="${YEL}" stroke="${INK}" stroke-width=".6"/>`
    + `<path d="M96 39 L70 62" stroke="${BLU}" stroke-width="1.6"/><path d="M96 39 L128 50" stroke="${RED}" stroke-width="1.6" stroke-dasharray="3 2"/>`
    + pile(62, 60, -14) + arrow(140, 62, 140, 100, { c: RED, w: 1.6 })
    + `<rect x="162" y="86" width="22" height="3.2" fill="#c9a66b" stroke="${INK}" stroke-width=".5" transform="rotate(28 173 87)"/>` + arrow(168, 80, 192, 98, { c: RED, w: 1.4 })
    + trailer() + ground(4, 236, 132) + person(202, 132, 30) + no(222, 74)
    + cap('Une élingue glisse : la pile tombe, des panneaux sont projetés')
  ),
};

// Bonne pratique de chaque cas (demande 283 : chaque bon geste est montré), affichée avec la réponse
export const CASE_GOOD = {
  // camion placé loin : flèche toute déployée hors de la distance d'approche (bande de 3 m sous les fils)
  ligne: (() => {
    const t = truck(100, 136, 8.5, { a1: 0.6, a2: -0.2, len2: 6.2, drop: 3.4, load: [2.4, 1, KRAFT] }), [x, y] = t.tip;
    return svg(`<rect x="4" y="18" width="232" height="${r2(3 * 8.5)}" fill="${RED}" opacity=".12"/><path d="M4 ${r2(18 + 3 * 8.5)} H236" stroke="${RED}" stroke-width="1" stroke-dasharray="4 3"/>`
      + `<path d="M4 18 H236" stroke="${INK}" stroke-width="1.2"/>` + bolt(14, 6, 0.6)
      + arrow(226, 20, 226, r2(16 + 3 * 8.5), { c: RED, both: true, s: 3.5 }) + txt(222, 36, '3 m', { size: 6.5, anchor: 'end', fill: RED, upper: false })
      + t.s + ground(2, 238, 136) + person(t.axis - 12, 136, 24)
      + arrow(x, y - 4, x, r2(20 + 3 * 8.5), { c: GRN, both: true, s: 3.5 }) + ok(x + 14, y - 12)
      + cap('Flèche toute déployée : hors de la distance d’approche'));
  })(),
  // commander du sol, hors du plateau et de l'espace sous la charge ; essai à 15 cm
  fourches: (() => {
    const t = truck(40, 136, 9, { a1: 0.75, a2: -0.55, len2: 3.4, hookOn: false }), [x, y] = t.tip, top = 136 - 1.4 * 9;
    const d = r2(top - y - 3);
    return svg(t.s + ground(2, 238, 136) + fork(x, y, d)
      + person(196, 136, 28) + remote(196, 136, 28) + ok(214, 92)
      + cap('Au sol, hors du plateau et de l’espace sous la charge'));
  })(),
  // vue de dessus : la charge s'éloigne du poste ; chemin de fuite libre derrière le travailleur
  poste: svg(
    `<rect x="20" y="40" width="130" height="30" fill="#8a7458" stroke="${INK}"/><circle cx="85" cy="55" r="7" fill="${CRANE}" stroke="${INK}"/>`
    + `<path d="M85 55 L62 22" stroke="${CRANE}" stroke-width="6"/><circle cx="56" cy="16" r="12" fill="${INK}"/><circle cx="56" cy="16" r="5" fill="#b8bec4"/>`
    + `<rect x="96" y="70" width="30" height="6" fill="${GRY}"/>` + topPerson(110, 86)
    + arrow(66, 22, 40, 6, { c: GRN, w: 1.6 }) + `<path d="M110 94 V126" stroke="${GRN}" stroke-width="1.4" stroke-dasharray="3 2"/>` + head(110, 130, 0, 1, GRN)
    + txt(116, 120, 'Chemin de fuite', { size: 6, fill: GRN }) + txt(26, 52, 'Camion', { size: 6.5, fill: '#fff' }) + txt(94, 66, 'Poste', { size: 6.5, fill: '#fff' }) + ok(170, 86)
    + cap('La charge s’éloigne du poste')
  ),
  // pile élinguée aux deux bouts, de niveau ; travailleur loin du plateau pendant la descente
  elingues: svg(
    `<path d="M96 6 V34" stroke="${GRY}"/><rect x="91" y="32" width="10" height="7" fill="${YEL}" stroke="${INK}" stroke-width=".6"/>`
    + `<path d="M96 39 L68 62 M96 39 L124 62" stroke="${BLU}" stroke-width="1.6"/>` + pile(62, 62)
    + `<path d="M68 62 V88 M124 62 V88" stroke="${BLU}" stroke-width="1.6"/>`
    + trailer() + ground(4, 236, 132) + person(222, 132, 30) + arrow(206, 116, 190, 116, { c: GRN, both: true, s: 3.5 }) + ok(222, 86)
    + cap('Élingues aux deux bouts ; travailleur loin du plateau')
  ),
  // crochet à la verticale du centre de gravité ; personne hors du trajet possible de la charge
  balancier: svg(
    chassis(4, 130) + `<path d="M34 104 L133 24" stroke="${INK}" stroke-width="4"/><path d="M133 24 V66" stroke="${GRY}"/>`
    + `<rect x="129" y="66" width="8" height="6" fill="${YEL}" stroke="${INK}" stroke-width=".6"/>`
    + `<path d="M133 72 L100 96 M133 72 L166 96" stroke="${INK}" stroke-width=".8"/><rect x="96" y="96" width="74" height="22" fill="${KRAFT}" stroke="${INK}"/><circle cx="133" cy="107" r="3.5" fill="${YEL}" stroke="${INK}"/>`
    + `<path d="M133 72 V130" stroke="${GRN}" stroke-dasharray="3 2"/>` + ground(2, 236, 130) + person(222, 130, 28) + ok(222, 86)
    + cap('Crochet à la verticale du centre de gravité')
  ),
};

// ------------------------------------------------------------------ Signaux à bras (ASME B30.5 et B30.22, CSA Z150 et Z150.3)
// Personne de face, centrée en x = 120, pieds en y = 150 (dessin 240 × 160, cadré sur la personne).
const CX = 120, BASE = 150, SH = BASE - 64 + 18;   // épaules
function fbody(arms = '', extra = '') {
  const top = BASE - 64;
  return `<g stroke="${INK}" stroke-width="1" stroke-linecap="round">`
    + `<path d="M${CX - 5} ${BASE} L${CX - 3} ${top + 38} M${CX + 5} ${BASE} L${CX + 3} ${top + 38}" stroke-width="3.2"/>`
    + `<rect x="${CX - 7}" y="${top + 14}" width="14" height="25" rx="3" fill="${VEST}"/>`
    + `<path d="M${CX - 7} ${top + 24} h14 M${CX - 7} ${top + 30} h14" stroke="#e8e8e8" stroke-width="1.4"/>`
    + `<circle cx="${CX}" cy="${top + 7}" r="5.2" fill="${SKIN}"/>`
    + `<path d="M${CX - 6.5} ${top + 5.5} a6.5 6.2 0 0 1 13 0 z" fill="${YEL}"/><path d="M${CX - 8} ${top + 5.5} h16" stroke-width="1.2"/>`
    + `<g stroke-width="2.8" fill="none">${arms}</g></g>${extra}`;
}
const fist = (x, y) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${SKIN}" stroke="${INK}" stroke-width=".8"/>`;
const circ = (x, y) => `<path d="M${x - 6} ${y} a6 3.5 0 1 0 6 -3.5" stroke="${BLU}" stroke-width="1.2" fill="none"/>` + head(x, y - 3.5, 1, 0, BLU, 4);
const thumb = (x, y, dx, dy) => fist(x, y) + `<path d="M${x} ${y} l${dx} ${dy}" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`;
const L = CX - 7, R = CX + 7;   // épaules (gauche et droite du dessin)
const restL = `<path d="M${L} ${SH} L${L - 5} ${SH + 22}"/>`;
export const SIGNAL_BODY = {
  principal: () => fbody(`<path d="M${R} ${SH} L${R + 10} ${SH - 10} L${CX + 3} ${SH - 25}"/>` + restL, fist(CX + 2, SH - 27) + arrow(CX + 20, SH - 34, CX + 7, SH - 29, { c: BLU }) + txt(CX + 22, SH - 33, '× 2', { size: 7, fill: BLU, upper: false })),
  auxiliaire: () => fbody(`<path d="M${R} ${SH} L${R + 14} ${SH + 8} L${R + 14} ${SH - 14}"/><path d="M${L} ${SH} L${CX} ${SH + 14} L${R + 12} ${SH + 9}"/>`, fist(R + 14, SH - 16) + arrow(R + 30, SH + 16, R + 17, SH + 10, { c: BLU }) + txt(R + 26, SH + 26, '× 2', { size: 7, fill: BLU, upper: false })),
  monter: () => fbody(`<path d="M${R} ${SH} L${R + 14} ${SH + 12} L${R + 14} ${SH - 12}"/>` + restL, `<path d="M${R + 14} ${SH - 12} v-7" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>` + circ(R + 14, SH - 24) + arrow(R + 30, SH, R + 30, SH - 26, { c: GRN })),
  descendre: () => fbody(`<path d="M${R} ${SH} L${R + 16} ${SH + 26}"/>` + restL, `<path d="M${R + 16} ${SH + 26} l2 7" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>` + circ(R + 19, SH + 40) + arrow(R + 34, SH + 8, R + 34, SH + 34, { c: GRN })),
  lentement: () => fbody(`<path d="M${R} ${SH} L${R + 14} ${SH + 12} L${R + 14} ${SH - 12}"/><path d="M${L} ${SH} L${CX + 2} ${SH + 6} L${R + 10} ${SH - 4}"/>`, `<path d="M${R + 14} ${SH - 12} v-7" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/><path d="M${R + 6} ${SH - 4} h14" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` + circ(R + 14, SH - 24) + txt(R + 30, SH - 2, 'Lent', { size: 7, fill: BLU })),
  leverfleche: () => fbody(`<path d="M${R} ${SH} L${R + 34} ${SH}"/>` + restL, thumb(R + 36, SH, 0, -7) + arrow(R + 46, SH - 2, R + 46, SH - 24, { c: GRN })),
  baisserfleche: () => fbody(`<path d="M${R} ${SH} L${R + 34} ${SH}"/>` + restL, thumb(R + 36, SH, 0, 7) + arrow(R + 46, SH - 4, R + 46, SH + 18, { c: GRN })),
  rotation: () => fbody(`<path d="M${R} ${SH} L${R + 34} ${SH}"/>` + restL, fist(R + 36, SH) + `<path d="M${R + 38} ${SH} h7" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>` + arrow(R + 32, SH - 12, R + 58, SH - 12, { c: GRN })),
  sortir: () => fbody(`<path d="M${R} ${SH} L${R + 4} ${SH + 16} L${CX + 7} ${SH + 16}"/><path d="M${L} ${SH} L${L - 4} ${SH + 16} L${CX - 7} ${SH + 16}"/>`, thumb(CX + 8, SH + 16, 7, 0) + thumb(CX - 8, SH + 16, -7, 0) + arrow(CX + 18, SH + 4, CX + 36, SH + 4, { c: GRN }) + arrow(CX - 18, SH + 4, CX - 36, SH + 4, { c: GRN })),
  rentrer: () => fbody(`<path d="M${R} ${SH} L${R + 10} ${SH + 16} L${CX + 13} ${SH + 16}"/><path d="M${L} ${SH} L${L - 10} ${SH + 16} L${CX - 13} ${SH + 16}"/>`, thumb(CX + 14, SH + 16, -7, 0) + thumb(CX - 14, SH + 16, 7, 0) + arrow(CX + 38, SH + 4, CX + 20, SH + 4, { c: GRN }) + arrow(CX - 38, SH + 4, CX - 20, SH + 4, { c: GRN })),
  arret: () => fbody(`<path d="M${R} ${SH} L${R + 34} ${SH}"/>` + restL, arrow(R + 22, SH - 10, R + 46, SH - 10, { c: RED, both: true })),
  urgence: () => fbody(`<path d="M${R} ${SH} L${R + 34} ${SH}"/><path d="M${L} ${SH} L${L - 34} ${SH}"/>`, arrow(R + 20, SH - 10, R + 44, SH - 10, { c: RED, both: true }) + arrow(L - 44, SH - 10, L - 20, SH - 10, { c: RED, both: true })),
  tout: () => fbody(`<path d="M${R} ${SH} L${R + 4} ${SH + 16} L${CX + 2} ${SH + 19}"/><path d="M${L} ${SH} L${L - 4} ${SH + 16} L${CX - 2} ${SH + 19}"/>`, fist(CX, SH + 19) + txt(CX + 22, SH + 22, 'Tout', { size: 7, fill: RED, weight: 800 })),
  distance: () => fbody(`<path d="M${R} ${SH} L${R + 4} ${SH + 14} L${CX + 12} ${SH + 12}"/><path d="M${L} ${SH} L${L - 4} ${SH + 14} L${CX - 12} ${SH + 12}"/>`, `<path d="M${CX + 13} ${SH + 6} v12 M${CX - 13} ${SH + 6} v12" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` + arrow(CX - 10, SH - 2, CX + 10, SH - 2, { c: BLU, both: true, s: 3.5 })),
};
export const signalSVG = (id) => `<svg class="th-svg sig-svg" viewBox="52 74 150 82" fill="none" stroke-linejoin="round"><path d="M56 ${BASE} H198" stroke="${INK}" stroke-width="1.2"/>${SIGNAL_BODY[id]()}</svg>`;

// Dessins des catégories de pièces (tuiles du haut de la page « Le camion », style des vignettes Sécurité).
// Format 2 : 1 (viewBox 240 × 120), ordre de PART_GROUPS.
const csvg = (body, label) => `<svg class="th-svg" viewBox="0 0 240 120" fill="none" stroke-linejoin="round" role="img" aria-label="${label}">${body}</svg>`;
const lead = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width=".6"/><circle cx="${x1}" cy="${y1}" r="1.4" fill="${INK}"/>`;
export const CAT_ILLUS = [
  // Vue d'ensemble : le camion-grue de profil et ses grandes parties
  (() => { const X0 = 64, S = 13.5, G = 108, t = truck(X0, G, S, { a1: 0.75, a2: -0.55, len2: 4.4, drop: 1.6 }), mx = X0 + (5.85 - Math.cos(0.75) * 2.2) * S, my = G - (3.1 + Math.sin(0.75) * 2.2) * S;
    return csvg(ground(6, 234, G) + t.s + lead(r2(mx), r2(my), 150, 22) + txt(152, 22, 'Grue', { size: 9 }) + lead(X0 + 30, G - 19.5, 30, 72) + txt(8, 68, 'Plateau', { size: 9 })
      + lead(X0 + 5.85 * S, G - 3, 162, 112) + txt(164, 118, 'Stabilisateurs', { size: 8 }), "Vue d'ensemble du camion-grue"); })(),
  // Stabilisation : poutre sortie, vérin, patin sur un calage
  csvg(ground(6, 234, 108) + `<rect x="10" y="40" width="90" height="22" fill="${GRY}" stroke="${INK}"/>` + txt(16, 55, 'Châssis', { size: 8, fill: '#fff' })
    + `<rect x="100" y="44" width="92" height="12" fill="${CRANE}" stroke="${INK}"/><rect x="182" y="44" width="12" height="46" fill="${CRANE}" stroke="${INK}"/>`
    + `<rect x="174" y="90" width="28" height="5" fill="${INK}"/><rect x="164" y="95" width="48" height="13" fill="${KRAFT}" stroke="${INK}"/>`
    + arrow(120, 34, 172, 34, { c: GRN, w: 1.6, s: 6 }) + arrow(212, 52, 212, 84, { c: GRN, w: 1.6, s: 6 })
    + txt(104, 24, 'Sortir', { size: 8, fill: GRN }) + lead(186, 101, 150, 84) + txt(96, 84, 'Calage', { size: 9 }), 'Stabilisation'),
  // Commandes et sécurité : leviers, limiteur de moment de charge, arrêt d'urgence
  csvg(`<rect x="12" y="62" width="118" height="44" fill="${CAB}" stroke="${INK}"/>`
    + [30, 54, 78, 102].map((x, i) => `<path d="M${x} 62 L${x + (i % 2 ? 4 : -4)} 30" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x + (i % 2 ? 4 : -4)}" cy="28" r="5" fill="${[RED, BLU, GRN, YEL][i]}" stroke="${INK}"/>`).join('')
    + txt(20, 96, 'Leviers', { size: 9 })
    + `<rect x="146" y="20" width="58" height="40" rx="3" fill="${INK}"/><rect x="151" y="25" width="48" height="22" fill="#cfe8d4"/><path d="M155 42 h14 M155 36 h26" stroke="${GRN}" stroke-width="3"/>`
    + txt(175, 72, 'Limiteur', { size: 8.5, anchor: 'middle' })
    + `<circle cx="214" cy="96" r="12" fill="${YEL}" stroke="${INK}"/><circle cx="214" cy="96" r="8" fill="${RED}" stroke="${INK}"/>` + txt(198, 116, 'Arrêt', { size: 8, anchor: 'middle' }), 'Commandes et sécurité'),
  // Levage : treuil, câble, crochet, élingues, charge
  csvg(ground(6, 234, 112) + `<rect x="28" y="12" width="150" height="9" fill="${CRANE}" stroke="${INK}" stroke-width=".8"/><circle cx="40" cy="16.5" r="7" fill="${WHT}" stroke="${INK}"/><circle cx="40" cy="16.5" r="2.5" fill="${INK}"/>`
    + `<circle cx="170" cy="16.5" r="5" fill="${WHT}" stroke="${INK}"/><path d="M40 9.5 H170 M175 16.5 V48" stroke="${GRY}" stroke-width="1"/>`
    + `<rect x="170" y="48" width="10" height="10" fill="${YEL}" stroke="${INK}" stroke-width=".8"/><path d="M175 58 v4 c0 4 -5 5 -5 9 c0 3 5 4 7.5 1" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
    + `<path d="M175 70 L150 88 M175 70 L200 88" stroke="${INK}" stroke-width=".9"/><rect x="144" y="88" width="62" height="24" fill="${KRAFT}" stroke="${INK}"/>`
    + arrow(218, 96, 218, 64, { c: GRN, w: 1.6, s: 6 }) + lead(40, 24, 30, 40) + txt(8, 50, 'Treuil', { size: 9 }) + lead(170, 62, 126, 58) + txt(86, 62, 'Crochet', { size: 9 })
    + lead(160, 80, 120, 86) + txt(76, 90, 'Élingues', { size: 9 }), 'Levage'),
  // Grue articulée : colonne, flèche principale, flèche secondaire, rotation
  (() => { const t = truck(-12, 146, 20, { a1: 0.7, a2: -0.5, len2: 3.4, hookOn: false }), ax = t.axis;
    return csvg(t.s + `<ellipse cx="${ax}" cy="86" rx="22" ry="5" stroke="${BLU}" stroke-width="1.3"/>` + head(ax + 21, 87.5, 1, 0.4, BLU, 5)
      + txt(ax - 26, 104, 'Colonne', { size: 9, anchor: 'end' }) + txt(232, 16, 'Flèches', { size: 9, anchor: 'end' }) + txt(232, 27, 'articulées', { size: 9, anchor: 'end' }), 'Grue articulée'); })(),
  // Camion porteur : grue repliée, cabine, châssis, plateau
  (() => { const t = truck(40, 104, 18, { a1: 0.06, a2: 3.05, len2: 3.6, stab: false, hookOn: false });
    return csvg(ground(6, 234, 104) + t.s + lead(196, 56, 206, 28) + txt(188, 24, 'Cabine', { size: 9 }) + lead(80, 79, 60, 50) + txt(26, 46, 'Plateau', { size: 9 })
      + lead(120, 84, 130, 112) + txt(134, 116, 'Châssis', { size: 8 }), 'Camion porteur'); })(),
];
