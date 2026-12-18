// Dessins de l'inspection avant utilisation (comme le chariot et le pont roulant, src/inspection-art.js) : un par
// point de vérification, en version conforme ou défectueuse. La défectuosité est dessinée sans être nommée : c'est
// au participant de la repérer. Style : dessin technique de manuel (traits d'encre, angles droits, sol hachuré).
// Repère : viewBox 200 × 130, sol à y = 118.

const INK = '#23272b', MUTE = '#4a4f55', Y = '#f5b800', STEEL = '#d6d6d0', PAPER = '#fbfaf7', DARK = '#4a4f55',
  RED = '#c62828', GRN = '#2e7d32', AMB = '#f0a000', OIL = '#5a3d12', SLING = '#5b3fa0', WOOD = '#c9a16a';

const svg = (body) => `<svg class="ic-svg" viewBox="0 0 200 130" aria-hidden="true" stroke-linejoin="miter" stroke-linecap="butt">${body}</svg>`;

// Sol : trait d'encre et hachures à 45° (identifiant unique par dessin et par variante).
const ground = (u, y = 118) => `<defs><pattern id="ic-h-${u}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="${INK}" stroke-width=".6"/></pattern></defs>
  <rect x="0" y="${y}" width="200" height="${130 - y}" fill="url(#ic-h-${u})"/><line x1="0" y1="${y}" x2="200" y2="${y}" stroke="${INK}" stroke-width="1.4"/>`;

// Étiquette technique : texte en capitales, ligne de rappel et point sur la pièce.
const tag = (t, x, y, anchor = 'start') => `<text x="${x}" y="${y}" fill="${INK}" font-size="7.5" font-weight="600" letter-spacing=".04em" text-anchor="${anchor}">${t}</text>`;
const lead = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width=".75" fill="none"/><circle cx="${x2}" cy="${y2}" r="1.5" fill="${INK}"/>`;
const head = (x, y, deg, s = 1) => `<path d="M0 0 L${-6 * s} ${-2.6 * s} L${-6 * s} ${2.6 * s} Z" fill="${INK}" transform="translate(${x} ${y}) rotate(${deg})"/>`;
const arrow = (x1, y1, x2, y2, w = 2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="${w}" fill="none"/>${head(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, 1.2)}`;
const dim = (x1, x2, y) => `<path d="M${x1 + 5} ${y} H${x2 - 5}" stroke="${INK}" stroke-width=".8"/>${head(x2, y, 0, 0.8)}${head(x1, y, 180, 0.8)}<path d="M${x1} ${y - 5} v10 M${x2} ${y - 5} v10" stroke="${INK}" stroke-width=".6"/>`;
// gouttes d'huile qui tombent
const drops = (x, y) => `<g fill="${OIL}" stroke="${INK}" stroke-width=".6">${[[0, 0], [2, 11], [-1, 21]].map(([dx, dy]) => `<path d="M${x + dx} ${y + dy} q3 5 0 7 q-3 -2 0 -7z"/>`).join('')}</g>`;
// doigt qui appuie (vu de côté, vers le bas) au point x, y
const finger = (x, y) => `<path d="M${x - 5} ${y - 30} V${y - 4} Q${x - 5} ${y} ${x} ${y} Q${x + 5} ${y} ${x + 5} ${y - 4} V${y - 30}" fill="#e8c4a0" stroke="${INK}" stroke-width="1.1"/>
  <path d="M${x - 3} ${y - 6} H${x + 3}" stroke="${INK}" stroke-width=".6"/>`;

// Stabilisateur vu de côté : boîtier du bras, vérin vertical, patin. x : axe du vérin ; pad : bas du patin.
function stabilizer(x, pad, { pin = true, leak = false } = {}) {
  return `<rect x="0" y="22" width="${x + 14}" height="18" fill="${Y}" stroke="${INK}" stroke-width="1.4"/>
    <rect x="${x - 12}" y="18" width="24" height="44" fill="${Y}" stroke="${INK}" stroke-width="1.4"/>
    <rect x="${x - 6}" y="62" width="12" height="${pad - 70}" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    <rect x="${x - 18}" y="${pad - 8}" width="36" height="8" fill="${DARK}" stroke="${INK}" stroke-width="1.2"/>
    <circle cx="${x - 30}" cy="31" r="4.5" fill="${pin ? DARK : PAPER}" stroke="${INK}" stroke-width="1.1"/>
    ${pin ? `<path d="M${x - 30} 31 h-12" stroke="${INK}" stroke-width="2"/><circle cx="${x - 43}" cy="31" r="2.2" fill="none" stroke="${INK}" stroke-width="1"/>` : ''}
    ${leak ? `<path d="M${x - 6} 64 q-4 6 -2 12 q2 5 0 10" stroke="${OIL}" stroke-width="2.4" fill="none"/>${drops(x - 8, pad - 30)}` : ''}`;
}

// Crochet (vue de face) : tige, bec ; open = bec ouvert (déformé) ; latch : 'ok', 'gap' ou 'broken'.
function hook(open, latch) {
  const tip = open ? 'L160 56' : 'V62';
  const shape = `M100 22 V80 A21 21 0 0 0 142 80 ${tip}`;
  let s = `<rect x="84" y="4" width="32" height="18" fill="${Y}" stroke="${INK}" stroke-width="1.3"/>
    <path d="${shape}" stroke="${INK}" stroke-width="14" fill="none"/><path d="${shape}" stroke="${STEEL}" stroke-width="11" fill="none"/>`;
  if (latch === 'ok') s += `<path d="M108 42 L${open ? 150 : 140} 58" stroke="${INK}" stroke-width="4.2"/><path d="M108 42 L${open ? 150 : 140} 58" stroke="${Y}" stroke-width="2.2"/>`;
  else if (latch === 'gap') s += `<path d="M108 42 L138 54" stroke="${INK}" stroke-width="4.2"/><path d="M108 42 L138 54" stroke="${Y}" stroke-width="2.2"/>`;
  else s += `<path d="M108 42 L118 64" stroke="${INK}" stroke-width="4.2"/><path d="M108 42 L118 64" stroke="${Y}" stroke-width="2.2"/>
    <path d="M118 64 l-3 4 l4 1 l-2 4" stroke="${INK}" stroke-width=".9" fill="none"/>`;
  return s;
}

// Poste de commande vu de face : 5 leviers ; tilt : indice du levier resté penché ; press : arrêt enfoncé
function levers(tilt = -1, press = false) {
  let s = `<rect x="10" y="62" width="128" height="40" fill="${Y}" stroke="${INK}" stroke-width="1.4"/>
    <rect x="10" y="102" width="128" height="10" fill="${DARK}" stroke="${INK}" stroke-width="1.2"/>`;
  for (let i = 0; i < 5; i++) {
    const x = 26 + i * 24, a = i === tilt ? 24 : 0;
    s += `<g transform="rotate(${a} ${x} 62)"><path d="M${x} 62 V28" stroke="${INK}" stroke-width="3.2"/><circle cx="${x}" cy="24" r="6" fill="${DARK}" stroke="${INK}" stroke-width="1.2"/></g>`;
  }
  s += `<circle cx="164" cy="80" r="${press ? 11 : 13}" fill="${RED}" stroke="${INK}" stroke-width="1.4"/><rect x="150" y="92" width="28" height="20" fill="${Y}" stroke="${INK}" stroke-width="1.2"/>`;
  return s;
}
// petite grue vue de côté (mouvement : flèche courbe autour de la colonne)
const miniCrane = (moving) => `<g transform="translate(146 0) scale(.48)">
    <rect x="10" y="80" width="100" height="18" fill="${STEEL}" stroke="${INK}" stroke-width="1.8"/>
    <rect x="40" y="40" width="14" height="40" fill="${Y}" stroke="${INK}" stroke-width="1.8"/>
    <path d="M47 42 L100 14" stroke="${INK}" stroke-width="9"/><path d="M47 42 L100 14" stroke="${Y}" stroke-width="6"/>
    ${moving ? `<path d="M20 30 q27 -22 54 0" stroke="${INK}" stroke-width="3" fill="none"/>${head(74, 30, 40, 1.8)}` : `<path d="M22 26 H72 M22 34 H72" stroke="${INK}" stroke-width="3"/>`}
  </g>`;


// Extincteur sur son support, avec le manomètre agrandi à droite. state : 'ok', 'low' (aiguille dans le rouge),
// 'empty' (support vide).
function extinguisher(state) {
  const plate = `<rect x="40" y="14" width="16" height="104" fill="${DARK}" stroke="${INK}" stroke-width="1.2"/>`;
  const straps = (open) => [44, 86].map((y) => open
    ? `<path d="M56 ${y} h10 l8 -6" stroke="${INK}" stroke-width="3" fill="none"/>`
    : `<rect x="54" y="${y - 3}" width="42" height="6" fill="${DARK}" stroke="${INK}" stroke-width="1"/>`).join('');
  let s = plate;
  if (state === 'empty') return s + straps(true) + tag('SUPPORT', 70, 112);
  s += `<rect x="58" y="34" width="34" height="80" rx="8" fill="${RED}" stroke="${INK}" stroke-width="1.4"/>
    <rect x="63" y="56" width="24" height="30" fill="${PAPER}" stroke="${INK}" stroke-width=".8"/>
    <text x="75" y="74" fill="${INK}" font-size="9" font-weight="800" text-anchor="middle">ABC</text>
    <rect x="67" y="24" width="16" height="11" fill="${DARK}" stroke="${INK}" stroke-width="1.1"/>
    <path d="M70 24 L58 16 M80 22 L96 14" stroke="${INK}" stroke-width="3"/>
    <path d="M92 40 q14 20 4 44" stroke="${INK}" stroke-width="2.6" fill="none"/>
    <circle cx="84" cy="28" r="4" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>${straps(false)}`;
  // manomètre agrandi : zone rouge à gauche, verte au centre, rouge à droite ; aiguille
  const cx = 150, cy = 62, r = 30, pt = (a, rr = r) => `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy - rr * Math.sin(a)).toFixed(1)}`;
  const arc = (a0, a1, c) => `<path d="M${pt(a0, r - 6)} A${r - 6} ${r - 6} 0 0 1 ${pt(a1, r - 6)}" stroke="${c}" stroke-width="8" fill="none"/>`;
  const needle = state === 'low' ? Math.PI * 0.9 : Math.PI / 2;
  s += `<path d="M88 28 L${cx - r} ${cy - 8}" stroke="${INK}" stroke-width=".75" stroke-dasharray="3 2"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${PAPER}" stroke="${INK}" stroke-width="1.6"/>
    ${arc(Math.PI, Math.PI * 0.7, RED)}${arc(Math.PI * 0.7, Math.PI * 0.3, GRN)}${arc(Math.PI * 0.3, 0, RED)}
    <path d="M${cx} ${cy} L${pt(needle, r - 9)}" stroke="${INK}" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="3" fill="${INK}"/>
    ${tag('MANOMÈTRE', cx, cy + r + 12, 'middle')}`;
  return s;
}

const ART = {
  // sol et calage : sol ferme et plaque sous le patin, ou bord de tranchée et sol mou, sans plaque
  sol: (bad, u) => svg(`${ground(u)}
    ${bad ? `<rect x="118" y="117" width="48" height="13" fill="${PAPER}"/><path d="M118 118 V130 M166 118 V130" stroke="${INK}" stroke-width="1.4"/>
      <path d="M58 118 q7 -4 14 0 q7 4 14 0 q7 -4 14 0 q7 4 14 0" stroke="${INK}" stroke-width="1.1" fill="${PAPER}"/>
      ${tag('TRANCHÉE', 196, 108, 'end')}${lead(170, 105, 150, 124)}`
    : `<rect x="56" y="110" width="60" height="8" fill="${WOOD}" stroke="${INK}" stroke-width="1.2"/>${tag('CALAGE', 150, 104)}${lead(148, 101, 114, 112)}`}
    ${stabilizer(86, bad ? 122 : 110)}
    ${tag('PATIN', 150, 84)}${lead(148, 81, 104, bad ? 116 : 104)}`),

  // stabilisateur : goupille en place, ou absente
  goupille: (bad, u) => svg(`${ground(u)}${stabilizer(140, 110, { pin: !bad })}
    <rect x="122" y="110" width="36" height="8" fill="${WOOD}" stroke="${INK}" stroke-width="1.2"/>
    ${tag('GOUPILLE', 70, 60, 'middle')}${lead(78, 54, 108, 34)}`),
  // stabilisateur : vérin sec, ou fuite d'huile
  verin: (bad, u) => svg(`${ground(u)}${stabilizer(140, 110, { leak: bad })}
    <rect x="122" y="110" width="36" height="8" fill="${WOOD}" stroke="${INK}" stroke-width="1.2"/>
    ${tag('VÉRIN', 60, 82, 'middle')}${lead(76, 80, 134, 82)}`),

  // boyau hydraulique de la grue : intact, ou fissuré avec de l'huile
  boyau: (bad) => svg(`
    <rect x="20" y="40" width="120" height="22" fill="${Y}" stroke="${INK}" stroke-width="1.4"/>
    <rect x="36" y="66" width="90" height="14" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    <path d="M150 50 C180 50 186 96 150 100 H40" stroke="${INK}" stroke-width="8" fill="none"/><path d="M150 50 C180 50 186 96 150 100 H40" stroke="${DARK}" stroke-width="5" fill="none"/>
    <rect x="140" y="44" width="10" height="12" fill="${STEEL}" stroke="${INK}" stroke-width="1"/><rect x="30" y="94" width="10" height="12" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
    ${bad ? `<path d="M168 70 l4 3 l-3 3 l4 3" stroke="${PAPER}" stroke-width="1.4" fill="none"/>${drops(176, 82)}` : ''}
    ${tag('BOYAU', 120, 122, 'middle')}${lead(120, 114, 120, 101)}${tag('VÉRIN', 80, 30, 'middle')}${lead(80, 33, 80, 44)}`),

  // crochet : ouverture du bec
  crochet: (bad) => svg(`${hook(bad, bad ? 'gap' : 'ok')}
    ${dim(107, bad ? 160 : 135, 116)}${tag('OUVERTURE', 30, 119)}
    ${tag('LINGUET', 160, 40)}${lead(158, 38, 126, 50)}`),
  // crochet : linguet fermé sur le bec, ou cassé et ouvert
  linguet: (bad) => svg(`${hook(false, bad ? 'broken' : 'ok')}
    ${tag('LINGUET', 160, 40)}${lead(158, 38, bad ? 113 : 126, bad ? 52 : 50)}${tag('CROCHET', 40, 110)}${lead(74, 107, 101, 98)}`),

  // élingue (sangle) : intacte avec étiquette, ou coupée
  coupure: (bad) => sling(bad ? 'cut' : ''),
  // élingue : sans nœud, ou nouée
  noeud: (bad) => sling(bad ? 'knot' : ''),

  // tableau de charge au poste : lisible, ou absent
  tableau: (bad) => svg(`
    <rect x="6" y="14" width="188" height="96" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>
    ${tag('POSTE DE COMMANDE', 100, 124, 'middle')}
    ${bad ? `<rect x="40" y="24" width="120" height="76" fill="none" stroke="${MUTE}" stroke-width="1" stroke-dasharray="4 3"/>
      ${[[45, 29], [155, 29], [45, 95], [155, 95]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${INK}"/>`).join('')}`
    : `<rect x="40" y="24" width="120" height="76" fill="${PAPER}" stroke="${INK}" stroke-width="1.4"/>
      <path d="M52 88 V34 M52 88 H150" stroke="${INK}" stroke-width="1.2"/>
      <path d="M56 40 C80 44 100 58 116 74 S140 84 148 86" stroke="${INK}" stroke-width="1.6" fill="none"/>
      ${[[66, 48, '5 t'], [100, 62, '3 t'], [134, 80, '2 t']].map(([x, y, t]) => `<text x="${x}" y="${y - 4}" fill="${INK}" font-size="8" font-weight="800">${t}</text>`).join('')}
      ${[[45, 29], [155, 29], [45, 95], [155, 95]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${MUTE}"/>`).join('')}`}`),

  // levier relâché : il revient au neutre (la grue s'arrête), ou il reste penché (la grue continue)
  levier: (bad) => svg(`${levers(bad ? 2 : -1)}${miniCrane(bad)}
    ${tag('LEVIERS', 74, 124, 'middle')}`),
  // arrêt d'urgence enfoncé : la grue s'arrête, ou elle continue
  urgence: (bad) => svg(`${levers(-1, true)}${finger(164, 68)}${miniCrane(bad)}
    ${tag("ARRÊT D'URGENCE", 196, 124, 'end')}`),

  // essai du limiteur : le témoin passe au rouge et le mouvement est bloqué, ou les témoins restent éteints
  ext_charge: (bad) => svg(extinguisher(bad ? 'low' : 'ok')),
  ext_absent: (bad) => svg(extinguisher(bad ? 'empty' : 'ok')),
  limiteur: (bad) => svg(`
    <rect x="30" y="16" width="140" height="56" rx="6" fill="${DARK}" stroke="${INK}" stroke-width="1.4"/>
    ${[[64, GRN], [100, AMB], [136, RED]].map(([x, c], i) => `<circle cx="${x}" cy="44" r="14" fill="${!bad && i === 2 ? c : '#6b7077'}" stroke="${INK}" stroke-width="1.4"/>
      ${!bad && i === 2 ? `<circle cx="${x}" cy="44" r="19" fill="none" stroke="${c}" stroke-width="2" opacity=".6"/>` : ''}`).join('')}
    ${tag('TÉMOINS DU LIMITEUR', 100, 86, 'middle')}
    <rect x="70" y="94" width="60" height="22" fill="${Y}" stroke="${INK}" stroke-width="1.2"/>
    ${arrow(100, 112, 100, 98, 1.6)}${bad ? '' : `<path d="M86 96 L114 114 M114 96 L86 114" stroke="${RED}" stroke-width="2.4"/>`}
    ${tag('ESSAI', 136, 110)}`),
};

// élingue en sangle : étiquette de capacité ; cut : coupure au bord ; knot : nœud
function sling(defect) {
  let st = '';
  for (let x = 18; x < 184; x += 8) st += `<path d="M${x} 46 h4 M${x} 72 h4" stroke="${PAPER}" stroke-width=".9"/>`;
  const knot = defect === 'knot' ? `<ellipse cx="140" cy="59" rx="16" ry="22" fill="${SLING}" stroke="${INK}" stroke-width="1.4"/>
    <path d="M128 44 Q140 60 152 74 M152 44 Q140 60 128 74" stroke="${INK}" stroke-width="1.2" fill="none"/>` : '';
  const cut = defect === 'cut' ? `<path d="M128 76 L136 58 L144 76 Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.1"/><path d="M131 70 l-2 3 M141 70 l2 3 M134 64 l-2 -2 M138 64 l2 -2" stroke="${INK}" stroke-width=".7"/>` : '';
  return svg(`
    <path d="M10 42 H190 V76 H10 Z" fill="${SLING}" stroke="${INK}" stroke-width="1.4"/>${st}${knot}${cut}
    <rect x="52" y="76" width="40" height="28" fill="${PAPER}" stroke="${INK}" stroke-width="1.1"/>
    <text x="72" y="88" fill="${INK}" font-size="8" font-weight="800" text-anchor="middle">2000 kg</text><path d="M57 94 H87 M57 99 H80" stroke="${INK}" stroke-width=".8"/>
    ${tag('ÉTIQUETTE', 100, 120)}${lead(112, 113, 88, 100)}${tag('SANGLE', 150, 34)}`);
}

// Cartes (INSPECTION, src/data.js) → dessins. Une carte qui réunit plusieurs vérifications a un dessin par
// défectuosité possible (variante v, dans l'ordre de bad) ; la variante est tirée au hasard pour chaque carte,
// conforme ou non : le dessin choisi ne trahit pas la réponse.
const CARDS = {
  stab: ['goupille', 'verin'],
  crochet: ['crochet', 'linguet'],
  elingue: ['coupure', 'noeud'],
  commandes: ['levier', 'urgence'],
  extincteur: ['ext_charge', 'ext_absent'],
};

export function inspectionViews(id) { return (CARDS[id] || [id]).length; }

export function inspectionArt(id, bad, v = 0) {
  const views = CARDS[id] || [id], key = views[v % views.length];
  const f = ART[key];
  return f ? f(!!bad, `${key}-${bad ? 'd' : 'c'}`) : '';
}
