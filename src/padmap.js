// Disposition de la manette de la grue, modifiable dans les Outils et dans la pause de la pratique.
// Chaque mouvement de la grue est relié à une commande analogique (un sens d'un manche, ou les gâchettes),
// avec une case « Inverser » ; chaque fonction est reliée à un bouton (un bouton par fonction : choisir un
// bouton déjà pris échange les deux). Règle commune aux formations : tirer le manche vers soi = lever.
// Noms des commandes en français ; le marquage imprimé sur la manette entre parenthèses (Loi 101).
const KEY = 'camiongrue.padMap2';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };
const save = (m) => { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch { /* stockage indisponible */ } };

// Commandes analogiques : valeur de -1 à 1 (sens positif donné par « pos »)
export const PAD_INPUTS = {
  lx: { n: 'Manche gauche ← →', pos: 'à droite', neg: 'à gauche' },
  ly: { n: 'Manche gauche ↑ ↓', pos: 'tiré vers vous', neg: 'poussé' },
  rx: { n: 'Manche droit ← →', pos: 'à droite', neg: 'à gauche' },
  ry: { n: 'Manche droit ↑ ↓', pos: 'tiré vers vous', neg: 'poussé' },
  trig: { n: 'Gâchettes (LT · RT)', pos: 'gâchette droite (RT)', neg: 'gâchette gauche (LT)' },
};
// Mouvements : « pos » = ce que fait le sens positif du mouvement dans la grue
export const PAD_MOVES = {
  slew: { n: 'Rotation', pos: 'droite', neg: 'gauche', sign: -1 },   // dans la grue, + = gauche
  a1: { n: 'Flèche principale', pos: 'monter', neg: 'descendre' },
  a2: { n: 'Flèche secondaire', pos: 'monter', neg: 'descendre' },
  ext: { n: 'Rallonges', pos: 'sortir', neg: 'rentrer' },
  drop: { n: 'Treuil (câble)', pos: 'descendre', neg: 'monter' },
};
// Boutons qu'on peut attribuer (index de la manette « standard » du navigateur)
export const PAD_BUTTONS = {
  a: { idx: 0, n: 'Bouton du bas (A)' }, b: { idx: 1, n: 'Bouton de droite (B)' },
  x: { idx: 2, n: 'Bouton de gauche (X)' }, y: { idx: 3, n: 'Bouton du haut (Y)' },
  lb: { idx: 4, n: 'Bouton supérieur gauche (LB)' }, rb: { idx: 5, n: 'Bouton supérieur droit (RB)' },
  view: { idx: 8, n: 'Bouton Affichage ⧉' }, menu: { idx: 9, n: 'Bouton Menu ☰' },
  ls: { idx: 10, n: 'Manche gauche enfoncé (L3)' }, rs: { idx: 11, n: 'Manche droit enfoncé (R3)' },
  up: { idx: 12, n: 'Pavé directionnel ↑' }, down: { idx: 13, n: 'Pavé directionnel ↓' },
  left: { idx: 14, n: 'Pavé directionnel ←' }, right: { idx: 15, n: 'Pavé directionnel →' },
};
export const PAD_ACTIONS = {
  hook: 'Accrocher · décrocher', stop: 'Arrêt', stow: 'Ranger la grue', stab: 'Stabilisateurs (sortir · rentrer)',
  inspect: 'Inspection avant usage', cam: 'Vue suivante', camL: 'Tourner la vue à gauche (maintenir)', camR: 'Tourner la vue à droite (maintenir)', pause: 'Pause',
};
// tirer vers vous = monter (comme la levée du chariot élévateur et du chargeur) ; manche à gauche = rotation à gauche
export const PAD_DEFAULT = {
  moves: { slew: ['lx', false], a1: ['ly', false], a2: ['ry', false], ext: ['rx', false], drop: ['trig', false] },
  buttons: { hook: 'a', stop: 'b', stow: 'x', stab: 'y', inspect: 'up', cam: 'view', camL: 'lb', camR: 'rb', pause: 'menu' },
};
const clone = (o) => JSON.parse(JSON.stringify(o));

let map = null;
export function padMap() {
  if (map) return map;
  const s = load(), m = clone(PAD_DEFAULT);
  for (const k of Object.keys(PAD_MOVES)) { const v = s.moves && s.moves[k]; if (v && PAD_INPUTS[v[0]]) m.moves[k] = [v[0], !!v[1]]; }
  for (const k of Object.keys(PAD_ACTIONS)) { const v = s.buttons && s.buttons[k]; if (PAD_BUTTONS[v]) m.buttons[k] = v; }
  // fonction ajoutée après l'enregistrement (ex. Inspection) : son bouton par défaut, sinon le premier bouton libre
  for (const k of Object.keys(PAD_ACTIONS)) {
    if (s.buttons && PAD_BUTTONS[s.buttons[k]]) continue;
    if (Object.keys(m.buttons).some((o) => o !== k && m.buttons[o] === m.buttons[k])) {
      const used = new Set(Object.entries(m.buttons).filter(([o]) => o !== k).map(([, b]) => b));
      m.buttons[k] = Object.keys(PAD_BUTTONS).find((b) => !used.has(b)) || m.buttons[k];
    }
  }
  // une commande par mouvement et un bouton par fonction : sinon, disposition par défaut
  const mi = Object.values(m.moves).map((v) => v[0]), bi = Object.values(m.buttons);
  map = new Set(mi).size === mi.length && new Set(bi).size === bi.length ? m : clone(PAD_DEFAULT);
  return map;
}
// relier un mouvement à une commande : le mouvement qui l'avait prend l'ancienne commande (échange)
export function setPadMove(move, input, invert) {
  const m = padMap(), cur = m.moves[move];
  if (!cur || !PAD_INPUTS[input]) return;
  if (input !== cur[0]) { const other = Object.keys(m.moves).find((k) => m.moves[k][0] === input); if (other) m.moves[other][0] = cur[0]; }
  m.moves[move] = [input, invert === undefined ? cur[1] : !!invert];
  save(m);
}
export function setPadButton(action, btn) {
  const m = padMap();
  if (!PAD_ACTIONS[action] || !PAD_BUTTONS[btn]) return;
  const other = Object.keys(m.buttons).find((k) => m.buttons[k] === btn);
  if (other && other !== action) m.buttons[other] = m.buttons[action];
  m.buttons[action] = btn;
  save(m);
}
export function resetPadMap() { map = clone(PAD_DEFAULT); save(map); }

// valeur d'une commande analogique (zone morte au centre)
export function inputValue(gp, id) {
  const dz = (x) => (Math.abs(x) < 0.15 ? 0 : x), ax = gp.axes;
  const B = (i) => (gp.buttons[i] ? gp.buttons[i].value || (gp.buttons[i].pressed ? 1 : 0) : 0);
  switch (id) {
    case 'lx': return dz(ax[0] || 0);
    case 'ly': return dz(ax[1] || 0);       // l'axe vertical est positif quand on tire le manche vers soi
    case 'rx': return dz(ax[2] || 0);
    case 'ry': return dz(ax[3] || 0);
    case 'trig': return dz(B(7)) - dz(B(6));
    default: return 0;
  }
}
export const buttonIndex = (action) => PAD_BUTTONS[padMap().buttons[action]].idx;

// texte d'une commande : « Manche gauche ↑ ↓ : tiré vers vous = monter »
export function moveText(move) {
  const [inp, inv] = padMap().moves[move], I = PAD_INPUTS[inp], M = PAD_MOVES[move];
  return { input: I.n, how: `${I.pos} = ${inv ? M.neg : M.pos} ; ${I.neg} = ${inv ? M.pos : M.neg}` };
}

// Consignes : commande de la manette à utiliser (pastille + nom français, marquage entre parenthèses)
const MARK = { a: 'A', b: 'B', x: 'X', y: 'Y', lb: 'LB', rb: 'RB', view: '⧉', menu: '☰', ls: 'L3', rs: 'R3', up: '↑', down: '↓', left: '←', right: '→' };
const low = (t) => t.charAt(0).toLowerCase() + t.slice(1);
// bouton d'une fonction : { mark, cls, say }
export function padButtonCmd(action) {
  const id = padMap().buttons[action], B = PAD_BUTTONS[id];
  const cls = /^[abxy]$/.test(id) ? `pb pb-face pb-${id}` : /^[lr]b$/.test(id) ? 'pb pb-bump' : 'pb pb-misc';
  return { mark: MARK[id], cls, say: low(B.n) };
}
// commande d'un mouvement : dir = 'pos' | 'neg' (sens du mouvement dans PAD_MOVES), ou null pour les deux sens
export function padMoveCmd(move, dir) {
  const [inp, inv] = padMap().moves[move], I = PAD_INPUTS[inp];
  const side = dir ? ((dir === 'pos') !== inv ? 'pos' : 'neg') : null;
  if (inp === 'trig') return side ? { mark: side === 'pos' ? 'RT' : 'LT', cls: 'pb pb-trig', say: I[side] } : { mark: 'LT RT', cls: 'pb pb-trig', say: 'gâchettes (LT · RT)' };
  const s = inp[0] === 'l' ? 'gauche' : 'droit', vert = inp[1] === 'y';
  const arrow = side ? (vert ? (side === 'pos' ? '↓' : '↑') : (side === 'pos' ? '→' : '←')) : (vert ? '↑↓' : '←→');
  return { mark: inp[0] === 'l' ? 'G' : 'D', arrow, cls: 'pb pb-stick', say: side ? `manche ${s} ${I[side]}` : `manche ${s} ${vert ? '↑ ↓' : '← →'}` };
}

// Tableau de réglage (Outils et pause) : un menu par mouvement, une case Inverser, un menu par bouton
export function padMapHTML() {
  const m = padMap(), esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const sel = (opts, cur) => Object.entries(opts).map(([id, o]) => `<option value="${id}"${id === cur ? ' selected' : ''}>${esc(o.n)}</option>`).join('');
  const rows = Object.entries(PAD_MOVES).map(([k, M]) => {
    const t = moveText(k);
    return `<tr><td>${esc(M.n)}<small>${esc(t.how)}</small></td><td><select data-pad-move="${k}" aria-label="Commande : ${esc(M.n)}">${sel(PAD_INPUTS, m.moves[k][0])}</select></td>`
      + `<td><label class="chk"><input type="checkbox" data-pad-inv="${k}"${m.moves[k][1] ? ' checked' : ''}> Inverser</label></td></tr>`;
  }).join('');
  const btns = Object.entries(PAD_ACTIONS).map(([k, n]) => `<tr><td>${esc(n)}</td><td colspan="2"><select data-pad-btn="${k}" aria-label="Bouton : ${esc(n)}">${sel(PAD_BUTTONS, m.buttons[k])}</select></td></tr>`).join('');
  return `<table class="rules-table pad-map"><tr><th>Mouvement</th><th>Commande</th><th></th></tr>${rows}<tr><th colspan="3">Boutons</th></tr>${btns}</table>`
    + '<p><button type="button" data-pad-reset>Disposition par défaut</button></p>';
}
// branche un conteneur : chaque changement est enregistré, puis onChange() met à jour l'affichage
export function bindPadMap(el, onChange) {
  if (!el || el.dataset.padBound) return;
  el.dataset.padBound = '1';
  el.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.padMove) setPadMove(t.dataset.padMove, t.value);
    else if (t.dataset.padInv) setPadMove(t.dataset.padInv, padMap().moves[t.dataset.padInv][0], t.checked);
    else if (t.dataset.padBtn) setPadButton(t.dataset.padBtn, t.value);
    onChange();
  });
  el.addEventListener('click', (e) => { if (e.target.closest('[data-pad-reset]')) { resetPadMap(); onChange(); } });
}
