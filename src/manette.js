// Manette de jeu dessinée (modèle du chariot élévateur, demande 224) : chaque bouton, manche et gâchette porte
// le dessin de la fonction de la grue qu'il commande. Le dessin suit la disposition choisie (src/padmap.js).
// Noms des commandes en français ; le marquage imprimé sur la manette entre parenthèses (Loi 101).
import { padMap, PAD_MOVES, PAD_INPUTS, PAD_BUTTONS, PAD_ACTIONS, padMapHTML, moveText } from './padmap.js';

// Icônes (grille 24 × 24, trait blanc ; .f = forme pleine)
const IC = {
  // rotation : la colonne et une flèche qui tourne autour
  slew: '<circle cx="12" cy="12" r="3" class="f"/><path d="M20 12a8 8 0 1 1-2.4-5.7" stroke-width="2.6"/><path d="M18.6 2.2l-.9 4.4 4.4.6" stroke-width="2.6"/>',
  // flèche principale (1) et flèche secondaire (2) : le bras qui se lève, la partie qui bouge en trait épais
  a1: '<path d="M2.5 21.5h8"/><path d="M5.5 20.5 13 8" stroke-width="3.4"/><path d="M13 8l7 3" stroke-width="1.6" opacity=".55"/><text x="19.5" y="22" text-anchor="middle" class="f" style="font:700 9px sans-serif">1</text>',
  a2: '<path d="M2.5 21.5h8"/><path d="M5.5 20.5 10 8" stroke-width="1.6" opacity=".55"/><path d="M10 8l10.5 5" stroke-width="3.4"/><text x="18" y="22.5" text-anchor="middle" class="f" style="font:700 9px sans-serif">2</text>',
  // rallonges : le tube intérieur sort du tube extérieur
  ext: '<rect x="1.5" y="8" width="11" height="8" rx="1.2"/><path d="M12.5 12h8" stroke-width="3.6"/><path d="M18.5 8.5 22.5 12l-4 3.5"/>',
  // treuil : le tambour, le câble et le crochet
  drop: '<circle cx="5.5" cy="5.5" r="3.5"/><path d="M9 5.5h6v8.5"/><path d="M15 14v3a3 3 0 1 1-3-3"/><path d="M21 7v14M19 9l2-2 2 2M19 19l2 2 2-2"/>',
  hook: '<path d="M12 1.5v3"/><circle cx="12" cy="6.2" r="1.7"/><path d="M12 8v7a4.5 4.5 0 1 1-4.5-4.5"/>',
  stop: '<path d="M8 2.5h8l5.5 5.5v8L16 21.5H8L2.5 16V8z"/><path d="M7.5 12h9" stroke-width="3"/>',
  // ranger la grue : le bras replié à plat sur le camion
  stow: '<rect x="1.5" y="15.5" width="21" height="4.5" rx="1"/><path d="M5 15.5v-4.5h3.5M8.5 11l12.5 1.6M8.5 11l11.5-3"/><path d="M15 3.5v4M13 5.5l2 2 2-2"/>',
  // stabilisateurs : les pattes sortent et descendent jusqu'aux patins
  stab: '<rect x="7" y="4" width="10" height="6" rx="1"/><path d="M7 7H3v10M17 7h4v10M1 18.5h4M19 18.5h4"/><path d="M12 12v8M9.5 17.5 12 20l2.5-2.5"/>',
  cam: '<rect x="2.5" y="7" width="13.5" height="10" rx="2"/><path d="M16 10.5l5.5-3v9l-5.5-3z"/>',
  camL: '<path d="M7.5 12s2.8-5 8-5 8 5 8 5-2.8 5-8 5-8-5-8-5z"/><circle cx="12.6" cy="12" r="2.7" class="f"/><path d="M5 12H.8M3 9.6.8 12 3 14.4"/>',
  camR: '<path d="M16.5 12s-2.8-5-8-5-8 5-8 5 2.8 5 8 5 8-5 8-5z"/><circle cx="11.4" cy="12" r="2.7" class="f"/><path d="M19 12h4.2M21 9.6l2.2 2.4-2.2 2.4"/>',
  pause: '<path d="M8.5 6v12M15.5 6v12" stroke-width="3"/>',
  // mouvement lent : un escargot (coquille et corps) ; son : le haut-parleur
  slow: '<path d="M2.5 19.5h17.5a2 2 0 0 0 2-2"/><path d="M5 19.5a6.5 6.5 0 0 1 13 0"/><path d="M11.5 19.5a2.6 2.6 0 0 1 5.2 0"/><path d="M19.5 15.5l1.5-4M21.5 16l1-3.5"/>',
  sound: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  // sens d'une commande : ↕ (manche ↑ ↓) et ↔ (manche ← →) ; flèches simples des gâchettes
  vert: '<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4" stroke-width="2.6"/>',
  horz: '<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" stroke-width="2.6"/>',
  aU: '<path d="M12 21V4M6 10l6-6 6 6" stroke-width="3"/>', aD: '<path d="M12 3v17M6 14l6 6 6-6" stroke-width="3"/>',
  aL: '<path d="M21 12H4M10 6l-6 6 6 6" stroke-width="3"/>', aR: '<path d="M3 12h17M14 6l6 6-6 6" stroke-width="3"/>',
};
// couleur de chaque mouvement et de chaque fonction (mêmes couleurs sur le dessin et dans la liste)
const MOVE_COL = { slew: '#2f6fd6', a1: '#d9342b', a2: '#e0700f', ext: '#2e9e4f', drop: '#7b4fd0' };
const ACT = {
  hook: ['hook', '#2e9e4f'], stop: ['stop', '#d9342b'], stow: ['stow', '#7b4fd0'], stab: ['stab', '#f5a300', 1],
  cam: ['cam', '#f2c200', 1], camL: ['camL', '#1f6f8b'], camR: ['camR', '#1f6f8b'], pause: ['pause', '#2a3039'],
};
// sens du côté « pos » de chaque mouvement (flèche dessinée sur la gâchette)
const POS_ARROW = { slew: ['aR', 'aL'], a1: ['aU', 'aD'], a2: ['aU', 'aD'], ext: ['aR', 'aL'], drop: ['aD', 'aU'] };
const MARK = { a: 'A', b: 'B', x: 'X', y: 'Y', lb: 'LB', rb: 'RB', view: '⧉', menu: '☰', ls: 'L3', rs: 'R3' };

// Panneau Commandes pendant la conduite (comme fnIcon du chariot) : le dessin de la fonction, en trait
export const fnIcon = (k) => `<svg class="fn-ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || ''}</svg>`;
const ic = (k, x, y, s, cls = '') => `<g class="pi ${cls}" transform="translate(${x - 12 * s} ${y - 12 * s}) scale(${s})">${IC[k] || ''}</g>`;
const low = (t) => t.charAt(0).toLowerCase() + t.slice(1);
const cross = (x, y, w, L) => `M${x - w},${y - L} h${2 * w} v${L - w} h${L - w} v${2 * w} h${w - L} v${L - w} h${-2 * w} v${w - L} h${w - L} v${-2 * w} h${L - w} Z`;
const BODY = 'M300,166 Q450,148 600,166 Q662,176 684,232 L734,384 Q748,446 702,452 Q662,456 630,402 L600,352 Q450,336 300,352 L270,402 Q238,456 198,452 Q152,446 166,384 L216,232 Q238,176 300,166 Z';

// Fonction de chaque bouton et mouvement de chaque commande analogique, selon la disposition choisie
const actionOf = (btn) => { const e = Object.entries(padMap().buttons).find(([, b]) => b === btn); return e ? e[0] : null; };
const moveOf = (inp) => { const e = Object.entries(padMap().moves).find(([, v]) => v[0] === inp); return e ? e[0] : null; };
const moveTip = (mv) => { const t = moveText(mv); return `${PAD_MOVES[mv].n} (${t.how})`; };

// Petite manette dessinée : chaque commande montre la fonction de la grue (gris et marquage seul si libre)
export function padIconsSVG() {
  const btnTip = (id) => { const a = actionOf(id); return `${PAD_BUTTONS[id].n} : ${a ? low(PAD_ACTIONS[a]) : 'libre'}`; };
  const face = (id, x, y, r, s) => {
    const a = actionOf(id), A = a && ACT[a];
    const inner = A ? ic(A[0], x, y, s, A[2] ? 'dark' : '') : `<text x="${x}" y="${y + 6}" text-anchor="middle" style="fill:#e3e8ee;font:700 ${r > 18 ? 18 : 12}px sans-serif">${MARK[id]}</text>`;
    return `<g class="pbtn" data-b="${id}"><title>${btnTip(id)}</title><circle cx="${x}" cy="${y}" r="${r + 7}" class="pd-halo"/><circle cx="${x}" cy="${y}" r="${r}" fill="${A ? A[1] : '#5b6470'}" class="pd-face"/>${inner}</g>`;
  };
  const bump = (id, x) => {
    const a = actionOf(id), A = a && ACT[a];
    return `<g class="pbtn" data-b="${id}"><title>${btnTip(id)}</title><rect x="${x - 7}" y="131" width="152" height="48" rx="22" class="pd-halo"/><rect x="${x}" y="138" width="138" height="34" rx="15" class="pd-bump" style="fill:${A ? A[1] : '#5b6470'}"/>${A ? ic(A[0], x + 69, 155, 1.3, A[2] ? 'dark' : '') : `<text x="${x + 69}" y="161" text-anchor="middle" style="fill:#e3e8ee;font:700 17px sans-serif">${MARK[id]}</text>`}</g>`;
  };
  // gâchettes : un mouvement en deux sens (gauche = sens « neg » de l'entrée, droite = sens « pos »)
  const tm = moveOf('trig'), inv = tm ? padMap().moves[tm][1] : false;
  const trig = (id, x, side) => {
    if (!tm) return `<g class="pbtn" data-b="${id}"><title>Gâchette ${id === 'rt' ? 'droite (RT)' : 'gauche (LT)'} : libre</title><rect x="${x}" y="80" width="94" height="56" rx="18" class="pd-trig" style="fill:#5b6470"/></g>`;
    const posMove = (side === 'pos') !== inv, M = PAD_MOVES[tm], arrow = POS_ARROW[tm][posMove ? 0 : 1];
    return `<g class="pbtn" data-b="${id}"><title>${PAD_INPUTS.trig[side].replace(/^g/, 'G')} : ${low(M.n)}, ${posMove ? M.pos : M.neg}</title><rect x="${x - 7}" y="73" width="108" height="70" rx="25" class="pd-halo"/><rect x="${x}" y="80" width="94" height="56" rx="18" class="pd-trig" style="fill:${MOVE_COL[tm]}"/>${ic(tm, x + 33, 108, 1.45)}${ic(arrow, x + 72, 108, 1.05)}</g>`;
  };
  // manche : le mouvement ↑ ↓ en haut, le mouvement ← → en bas, chacun sur une pastille de sa couleur
  const stk = (s, x, y) => {
    const id = s === 'l' ? 'ls' : 'rs', vm = moveOf(s + 'y'), hm = moveOf(s + 'x'), press = actionOf(id);
    const pill = (mv, dy, ax) => (mv ? `<rect x="${x - 26}" y="${y + dy - 13}" width="52" height="26" rx="12" style="fill:${MOVE_COL[mv]}"/>${ic(mv, x - 9, y + dy, 1.0)}${ic(ax, x + 15, y + dy, 0.7)}` : '');
    const tip = `Manche ${s === 'l' ? 'gauche' : 'droit'} : ${[vm && `↑ ↓ ${moveTip(vm)}`, hm && `← → ${moveTip(hm)}`].filter(Boolean).join(' ; ') || 'libre'}${press ? ` ; enfoncé (${MARK[id]}) : ${low(PAD_ACTIONS[press])}` : ''}`;
    const P = press && ACT[press];
    return `<g class="pbtn" data-b="${id}"><title>${tip}</title><circle cx="${x}" cy="${y}" r="51" class="pd-halo"/><circle cx="${x}" cy="${y}" r="44" class="pd-well"/><circle cx="${x}" cy="${y}" r="38" class="pd-stick"/>${pill(vm, -14, 'vert')}${pill(hm, 14, 'horz')}${P ? `<circle cx="${x + 38}" cy="${y + 32}" r="12" fill="${P[1]}" class="pd-face"/>${ic(P[0], x + 38, y + 32, 0.7, P[2] ? 'dark' : '')}` : ''}</g>`;
  };
  // croix : chaque flèche attribuée porte l'icône de sa fonction
  const [dx, dy] = [392, 312];
  const arm = (id, x, y, tri) => { const a = actionOf(id), A = a && ACT[a]; return A ? `<g class="pbtn" data-b="${id}"><title>${btnTip(id)}</title><circle cx="${x}" cy="${y}" r="18" class="pd-halo"/><circle cx="${x}" cy="${y}" r="13" fill="${A[1]}" class="pd-face"/>${ic(A[0], x, y, 0.85, A[2] ? 'dark' : '')}</g>` : `<path class="pd-tri" d="${tri}"/>`; };
  return `<svg class="pad-icons" viewBox="190 74 520 312" role="img" aria-label="Manette : chaque commande montre le mouvement ou la fonction de la grue">
    ${trig('lt', 288, 'neg')}${trig('rt', 518, 'pos')}
    <path class="pd-body" d="${BODY}"/>
    ${bump('lb', 262)}${bump('rb', 500)}
    ${stk('l', 322, 232)}${stk('r', 515, 296)}
    <g class="pbtn" data-b="dpad"><title>Pavé directionnel (la croix)</title><circle cx="${dx}" cy="${dy}" r="49" class="pd-well"/><path class="pd-dpad" d="${cross(dx, dy, 15, 43)}"/></g>
    ${arm('up', dx, dy - 28, `M${dx},${dy - 37} l7,10 h-14 Z`)}${arm('down', dx, dy + 28, `M${dx},${dy + 37} l7,-10 h-14 Z`)}${arm('left', dx - 28, dy, `M${dx - 37},${dy} l10,-7 v14 Z`)}${arm('right', dx + 28, dy, `M${dx + 37},${dy} l-10,-7 v14 Z`)}
    ${face('view', 424, 224, 16, 1.0)}${face('menu', 476, 224, 16, 1.0)}
    ${face('y', 582, 196, 23, 1.45)}${face('b', 626, 240, 23, 1.45)}${face('x', 538, 240, 23, 1.45)}${face('a', 582, 284, 23, 1.45)}
  </svg>`;
}

// Réglage de la manette (Outils, pause) : le dessin suit la disposition, puis le tableau de réglage
export function padMapBoxHTML() {
  return `<div class="pad-draw">${padIconsSVG()}</div>${padMapHTML()}`;
}

// Commandes de l'appareil utilisé, en dessin (fiche de départ d'un défi, src/depart.js ; comme le pont roulant) :
// clavier (chaque touche porte le dessin de sa fonction), poste de commande à l'écran (tactile) ou manette ; puis la
// légende des couleurs. Les marques des touches font partie du dessin (aucun nom de touche dans une phrase).
const FN = [
  ['slew', MOVE_COL.slew, 'Rotation'], ['a1', MOVE_COL.a1, 'Flèche principale'], ['a2', MOVE_COL.a2, 'Flèche secondaire'],
  ['ext', MOVE_COL.ext, 'Rallonges'], ['drop', MOVE_COL.drop, 'Treuil'], ['stab', ACT.stab[1], 'Stabilisateurs'],
  ['hook', ACT.hook[1], 'Accrocher · décrocher'], ['stow', ACT.stow[1], 'Ranger la grue'], ['stop', ACT.stop[1], 'Arrêt'],
];
const legendHTML = (ks) => `<ul class="cg-leg">${FN.filter(([k]) => ks.includes(k)).map(([k, c, n]) => `<li><svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5" fill="${c}"/>${ic(k, 12, 12, 0.8, k === 'stab' ? 'dark' : '')}</svg>${n}</li>`).join('')}</ul>`;

function keyboardSVG() {
  // [marque, x, y, largeur, fonction, sens]
  const K = [
    ['Échap', 8, 8, 58, 'stop'],
    ['R', 168, 62, 44, 'a2', 'aU'], ['T', 216, 62, 44, 'ext', 'aR'], ['Y', 264, 62, 44, 'drop', 'aU'], ['P', 456, 62, 44, 'stow'],
    ['S', 98, 110, 44, 'stab'], ['F', 194, 110, 44, 'a2', 'aD'], ['G', 242, 110, 44, 'ext', 'aL'], ['H', 290, 110, 44, 'drop', 'aD'],
    ['Espace', 150, 158, 220, 'hook'],
    ['↑', 600, 110, 44, 'a1', 'aU'], ['←', 552, 158, 44, 'slew', 'aL'], ['↓', 600, 158, 44, 'a1', 'aD'], ['→', 648, 158, 44, 'slew', 'aR'],
  ];
  const col = (f) => (MOVE_COL[f] || (ACT[f] && ACT[f][1]) || '#5b6470');
  // touches inutilisées : le clavier reste reconnaissable
  const blank = [];
  for (let i = 0; i < 10; i++) { const x = 24 + i * 48; if (![168, 216, 264, 456].includes(x)) blank.push([x, 62]); }
  for (let i = 0; i < 9; i++) { const x = 50 + i * 48; if (![98, 194, 242, 290].includes(x)) blank.push([x, 110]); }
  const keys = K.map(([m, x, y, w, f, a]) => `<g class="kb-k"><rect x="${x}" y="${y}" width="${w}" height="42" rx="7" fill="${col(f)}" stroke="#11161c" stroke-width="2"/>
    <text x="${x + 5}" y="${y + 14}" style="fill:#fff;font:700 14px sans-serif">${m}</text>
    ${ic(f, x + w / 2 - (a ? 6 : 0) + (m.length > 1 && m.length < 4 ? 0 : 0), y + 28, 0.62, f === 'stab' ? 'dark' : '')}${a ? ic(a, x + w / 2 + 13, y + 28, 0.45) : ''}</g>`).join('');
  return `<svg class="cg-kb" viewBox="0 0 700 208" role="img" aria-label="Clavier : chaque touche montre le mouvement ou la fonction de la grue">
    <rect x="1" y="1" width="508" height="206" rx="12" fill="#2b3038"/><rect x="540" y="96" width="159" height="111" rx="12" fill="#2b3038"/>
    ${blank.map(([x, y]) => `<rect x="${x}" y="${y}" width="44" height="42" rx="7" fill="#454c57"/>`).join('')}
    <rect x="98" y="158" width="48" height="42" rx="7" fill="#454c57"/><rect x="374" y="158" width="128" height="42" rx="7" fill="#454c57"/>
    ${keys}</svg>`;
}

function touchSVG() {
  // poste de commande à l'écran : un groupe par commande, deux boutons
  const G = [['stab', ['aD', 'aU']], ['slew', ['aL', 'aR']], ['a1', ['aU', 'aD']], ['a2', ['aU', 'aD']], ['ext', ['aR', 'aL']], ['drop', ['aU', 'aD']], ['hook', null]];
  const col = (f) => (MOVE_COL[f] || ACT[f][1]);
  return `<svg class="cg-touch" viewBox="0 0 700 120" role="img" aria-label="Poste de commande à l'écran : maintenez un bouton pour bouger la grue">
    ${G.map(([f, ar], i) => { const x = 6 + i * 99;
      return `<g><rect x="${x}" y="4" width="92" height="112" rx="10" fill="#2b3038"/><rect x="${x}" y="4" width="8" height="112" rx="3" fill="${col(f)}"/>
        ${ic(f, x + 50, 26, 0.9, '')}
        ${(ar || [null]).map((a, j) => `<rect x="${x + 16}" y="${46 + j * 34}" width="68" height="28" rx="6" fill="${col(f)}"/>${a ? ic(a, x + 50, 60 + j * 34, 0.7) : ''}`).join('')}</g>`; }).join('')}
  </svg>`;
}

export function controlsArt(dev) {
  if (dev === 'pad') return `<figure class="cg-ctl cg-ctl-pad">${padIconsSVG()}</figure>`;
  if (dev === 'touch') return `<figure class="cg-ctl cg-ctl-touch">${touchSVG()}</figure>${legendHTML(['stab', 'slew', 'a1', 'a2', 'ext', 'drop', 'hook'])}`;
  return `<figure class="cg-ctl cg-ctl-kb">${keyboardSVG()}</figure>${legendHTML(FN.map(([k]) => k))}`;
}
