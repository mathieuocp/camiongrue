// Étape 4 : le camion-grue en 3D, pièce par pièce. Liste des pièces regroupées par partie, filtre
// « ★ Essentielles / Toutes », pièce mise en évidence (teinte lumineuse) et nommée, caméra qui s'y place,
// fiche (à quoi elle sert + règle de sécurité). Sur grand écran : catalogue (index | fiche | vue encadrée).
// Quiz en classe : « nommer la pièce » (4 choix).
import * as THREE from 'three';
import { PARTS, PART_GROUPS, stepOf, capacityAt } from './data.js';
import { TRANSPORT, WORK } from './truck.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const INTRO = [
  "Le camion-grue de la formation est un **camion porteur à plateau**. Une **grue articulée** est fixée derrière la cabine.",
  "La grue fait **5 mouvements** : la rotation, la flèche principale, la flèche secondaire, les rallonges et le treuil. Les **stabilisateurs** sortent avant tout levage.",
  "L'opérateur commande la grue avec les **leviers** du poste de commande, sur le côté du camion. Le **limiteur de moment de charge** surveille la capacité.",
  "Utilisez les boutons de mouvement sous la vue : stabilisateurs, rotation, flèches, rallonges et crochet. Le bouton Transport range la grue.",
];
export const partVoice = (p) => `${p.n}. ${p.d} ${p.r}`;

// gros plans : [yaw, pitch, distance] (yaw 0 = côté droit, π/2 = avant, π = côté gauche)
const PART_VIEW = { couronne: [2.3, 0.55, 3.8], reservoir: [0.3, 0.08, 4.2] };

export class Explorer {
  constructor(app) {
    this.app = app;
    this.idx = -1;
    this.seen = new Set(app.store.get('partsSeen', []));
    this.filter = app.store.get('partsFilter', 'key');
    this.orbit = { yaw: 0.7, pitch: 0.35, dist: 18, target: new THREE.Vector3(0, 2.5, 0) };
    this.cam = { yaw: 0.7, pitch: 0.35, dist: 18, target: new THREE.Vector3(0, 2.5, 0) };
    this.buildAnim();
    this.buildList();
    this.bindPointer();
    $('#xp-side').addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (!a) return;
      if (a.dataset.act === 'xp-prev') this.step(-1);
      if (a.dataset.act === 'xp-next') this.step(1);
      if (a.dataset.act === 'xq-start') this.startQuiz();
    });
    $('#xp-foot').addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (a && a.dataset.act === 'xp-prev') this.step(-1);
      if (a && a.dataset.act === 'xp-next') this.step(1);
    });
    $$('#xp-view [data-view]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); this.setView(b.dataset.view); }));
  }

  // numéro de référence et ordre de la liste (par partie)
  buildList() {
    const nKey = PARTS.filter((p) => p.s).length;
    this.ref = new Map();
    let rn = 0;
    PART_GROUPS.forEach((g, gi) => PARTS.forEach((p, i) => { if (p.g === gi) this.ref.set(i, String(++rn).padStart(2, '0')); }));
    let html = `<div class="xp-guide">
      <p class="xp-goal"><b>Objectif :</b> ${esc(stepOf('discover').lead.replace(/^Objectif : /, ''))}</p>
      <ol class="xp-steps"><li>Commencez par les pièces <span class="star">★</span> <b>essentielles</b>.</li><li>Choisissez une pièce : elle <b>s'allume</b> sur le camion-grue.</li><li>Lisez <b>à quoi elle sert</b> et sa <b>règle de sécurité</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pièces affichées"><button data-filter="key"><span class="star">★</span> Essentielles <small>${nKey}</small></button><button data-filter="all">Toutes <small>${PARTS.length}</small></button></div>`;
    PART_GROUPS.forEach((cat, gi) => {
      const items = PARTS.map((p, i) => [p, i]).filter(([p]) => p.g === gi);
      html += `<section class="xp-sec${items.some(([p]) => p.s) ? ' has-key' : ''}" data-cat="${gi}"><div class="xp-cat"><span>${esc(cat)}</span><span class="xp-cat-n"></span></div>`;
      for (const [p, i] of items) html += `<button class="xp-item${p.s ? ' key' : ''}${this.seen.has(p.id) ? ' seen' : ''}" data-part="${i}"><span class="xp-star">${p.s ? '<span class="star" title="Pièce essentielle">★</span>' : ''}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(i)}</span>${esc(p.n)}</span><span class="xp-ck" aria-label="vue">✔</span></button>`;
      html += '</section>';
    });
    $('#xp-list').innerHTML = html;
    $('#xp-list').addEventListener('click', (e) => {
      const f = e.target.closest('[data-filter]');
      if (f) { this.setFilter(f.dataset.filter); return; }
      const b = e.target.closest('[data-part]');
      if (b) { this.select(+b.dataset.part); this.say(); }
    });
    this.setFilter(this.filter, true);
  }

  setFilter(f, silent = false) {
    this.filter = f;
    if (!silent) this.app.store.set('partsFilter', f);
    $('#xp-list').classList.toggle('only-key', f === 'key');
    $$('.xp-filter [data-filter]').forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    if (!silent && this.idx >= 0 && this.order().indexOf(this.idx) < 0) this.select(this.order()[0]);
    this.syncProgress();
  }
  order() {
    const out = [];
    PART_GROUPS.forEach((g, gi) => PARTS.forEach((p, i) => { if (p.g === gi && (this.filter !== 'key' || p.s)) out.push(i); }));
    return out;
  }
  step(d) {
    const o = this.order(), k = o.indexOf(this.idx);
    this.select(k < 0 ? (d > 0 ? o[0] : o[o.length - 1]) : o[((k + d) % o.length + o.length) % o.length]);
    this.say();
  }
  syncProgress() {
    const key = PARTS.filter((p) => p.s), seenKey = key.filter((p) => this.seen.has(p.id)).length;
    $('#xp-prog-txt').innerHTML = `<span class="star">★</span> <b>${seenKey} / ${key.length}</b> essentielles vues · ${this.seen.size} / ${PARTS.length} en tout`;
    $('#xp-bar').style.width = `${(seenKey / key.length) * 100}%`;
    $$('.xp-sec').forEach((sec) => {
      const items = PARTS.filter((p) => p.g === +sec.dataset.cat && (this.filter !== 'key' || p.s));
      const n = items.filter((p) => this.seen.has(p.id)).length;
      const el = sec.querySelector('.xp-cat-n');
      el.textContent = `${n} / ${items.length}`; el.classList.toggle('done', n === items.length && n > 0);
    });
    const o = this.order(), k = o.indexOf(this.idx);
    $('#xp-count').textContent = k >= 0 ? `${k + 1} / ${o.length}` : `– / ${o.length}`;
  }
  allKeySeen() { return PARTS.every((p) => !p.s || this.seen.has(p.id)); }

  start(partId = null) {
    const app = this.app;
    this.quiz = null;
    document.body.classList.remove('xp-quiz');
    app.mode = 'explore';
    app.showScreen(null);
    $('#explore').classList.remove('hidden');
    this.snap = true;
    this.layoutKey = null;
    if (partId === null) { this.overview(); return; }
    this.select(Math.max(0, PARTS.findIndex((p) => p.id === partId)));
  }
  exit(tab) {
    const app = this.app;
    app.closeQuizInvite();
    $('#explore').classList.add('hidden');
    document.body.classList.remove('xp-catalog', 'xp-quiz');
    $('#xp-label').style.display = 'none';
    app.truck.highlight(null);
    this.idx = -1;
    app.mode = 'menu';
    app.showScreen('#menu');
    if (tab) app.selectTab(tab);
  }
  catalog() { return !document.body.classList.contains('xp-quiz') && !document.body.classList.contains('mobile') && window.innerWidth > 1000; }

  overview() {
    this.idx = -1;
    this.userZoom = false;
    this.app.truck.highlight(null);
    Object.assign(this.orbit, { yaw: 0.75, pitch: 0.3, dist: 19 });
    this.orbit.target.set(-0.5, 2.6, 0);
    $('#xp-label').style.display = 'none';
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.remove('active'));
    this.syncProgress();
    if (this.catalog()) { this.viewMode = 'iso'; this.syncViewBtns(); this.fillSheet(); }
  }

  select(i) {
    this.hideLabel = false;
    this.userZoom = false;
    const n = PARTS.length;
    this.idx = (i + n) % n;
    const p = PARTS[this.idx], crane = this.app.truck;
    if (p.anim && !document.body.classList.contains('xp-quiz')) this.anim(p.anim, true);
    crane.highlight(p.id);
    const size = crane.partSize(p.id);
    this.orbit.target.copy(crane.partCenter(p.id));
    this.orbit.dist = clamp(size * 1.5, 2.2, 30);
    if (p.id === 'camion') { this.orbit.target.set(-0.5, 2.6, 0); this.orbit.dist = 19; }
    // pièces du poste de commande : vues du côté gauche du camion, où se tient l'opérateur
    if (['poste', 'leviers', 'urgence', 'limiteur', 'temoins', 'tableau'].includes(p.id)) { this.orbit.yaw = Math.PI; this.orbit.pitch = 0.15; this.orbit.dist = Math.max(this.orbit.dist, 2.6); }
    this.closeView(p.id);
    $('#xp-label').textContent = p.n;
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.toggle('active', +b.dataset.part === this.idx));
    if (!document.body.classList.contains('xp-quiz')) this.markSeen(p);
    const act = $('.xp-item.active');
    if (this.catalog()) {
      this.syncProgress();
      this.viewMode = size < 2.2 ? 'proche' : (this.viewMode && this.viewMode !== 'proche' ? this.viewMode : 'iso');
      this.applyView();
      this.fillSheet();
      if (act) requestAnimationFrame(() => act.scrollIntoView({ block: 'nearest' }));
      return;
    }
    if (act) {
      const d = document.createElement('div');
      d.className = 'xp-detail';
      d.innerHTML = `<h4>À quoi ça sert</h4><p>${md(p.d)}</p><div class="xp-safe"><h4>⚠ Sécurité</h4><p>${md(p.r)}</p></div>`;
      act.after(d);
      requestAnimationFrame(() => { act.scrollIntoView({ block: 'nearest' }); d.scrollIntoView({ block: 'nearest' }); });
    }
    this.syncProgress();
  }

  say() { if (this.idx >= 0) this.app.speakPage(partVoice(PARTS[this.idx])); }

  markSeen(p) {
    if (this.seen.has(p.id)) return;
    this.seen.add(p.id);
    this.app.store.set('partsSeen', [...this.seen]);
    const b = $(`.xp-item[data-part="${PARTS.indexOf(p)}"]`);
    if (b) b.classList.add('seen');
    this.syncProgress();
    if (this.app.settings.student) this.app.syncSteps();
    if (p.s && this.allKeySeen()) setTimeout(() => { if (this.app.mode === 'explore' && !this.quiz) this.app.inviteQuiz($('#explore'), 'xq-start', 'discover'); }, 1200);
  }

  // gros plan propre à certaines pièces cachées par le reste du camion (angle choisi d'après des captures)
  closeView(id) {
    const v = PART_VIEW[id];
    if (!v) return;
    this.orbit.yaw = v[0]; this.orbit.pitch = v[1]; this.orbit.dist = v[2];
  }
  setView(mode) { this.viewMode = mode; this.userZoom = false; this.applyView(); }
  applyView() {
    // Caméra : position = cible + (sin(yaw), …, cos(yaw)) × distance. yaw = 0 : caméra du côté +z (côté droit
    // du camion) ; yaw = π/2 : caméra à l'avant (+x, cabine) ; yaw = π : côté gauche (-z, conducteur et
    // poste de commande) ; yaw = -π/2 : arrière. Vérifié par des captures (avant : pare-brise et calandre ;
    // arrière : bout du plateau ; gauche : poste de commande ; dessus : cabine en haut, côté droit à droite).
    const V = { iso: [0.75, 0.3], avant: [Math.PI / 2, 0.12], arriere: [-Math.PI / 2, 0.15], gauche: [Math.PI, 0.12], droite: [0, 0.12], dessus: [-Math.PI / 2, 1.35] };
    if (this.viewMode !== 'proche') {
      const [y, p] = V[this.viewMode] || V.iso;
      this.orbit.yaw = y; this.orbit.pitch = p;
      if (this.idx < 0 || PARTS[this.idx].id === 'camion') { this.orbit.dist = 19; this.orbit.target.set(-0.5, 2.6, 0); }
      else this.orbit.dist = Math.max(this.orbit.dist, 9);
    } else if (this.idx >= 0) {
      this.orbit.pitch = 0.2;
      this.orbit.dist = clamp(this.app.truck.partSize(PARTS[this.idx].id) * 1.6, 1.8, 6);
      this.closeView(PARTS[this.idx].id);
    }
    this.syncViewBtns();
  }
  syncViewBtns() { $$('#xp-view [data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === this.viewMode)); }

  // Catalogue : index | fiche + vue encadrée ; sécurité en bas, sur toute la largeur
  layoutCatalog() {
    const on = this.app.mode === 'explore' && this.catalog();
    document.body.classList.toggle('xp-catalog', on);
    if (!on) {
      // retour au mode ordinaire : effacer les positions en ligne du catalogue
      if (this.layoutKey) { for (const sel of ['#xp-right', '#xp-sheet', '#xp-view', '#xp-foot', '#xp-anim']) { const e = $(sel); if (e) for (const k of ['left', 'top', 'width', 'height']) e.style[k] = ''; } this.layoutKey = null; }
      return;
    }
    const W = window.innerWidth, H = window.innerHeight, g = 12;
    const navR = this.app.navWidth();
    const key = `${W}x${H}x${navR}`;
    if (key === this.layoutKey) return;
    this.layoutKey = key;
    const x0 = navR + g, listW = clamp(W * 0.19, 290, 380), x1 = x0 + listW + g, rest = W - x1 - g;
    const viewW = Math.round(rest * 0.6), sheetW = rest - viewW - g, topH = Math.round((H - 3 * g) * 0.74);
    const put = (sel, l, t, w, h) => Object.assign($(sel).style, { left: `${l}px`, top: `${t}px`, width: `${w}px`, height: `${h}px` });
    put('#xp-right', x0, g, listW, H - 2 * g);
    put('#xp-sheet', x1, g, sheetW, topH);
    put('#xp-view', x1 + sheetW + g, g, viewW, topH);
    put('#xp-foot', x1, 2 * g + topH, rest, H - 3 * g - topH);
    const vb = { l: x1 + sheetW + g, t: g, w: viewW, h: topH };
    Object.assign($('#xp-anim').style, { left: `${vb.l + 8}px`, top: `${vb.t + vb.h - $('#xp-anim').offsetHeight - 8}px`, width: `${vb.w - 16}px` });
  }

  fillSheet() {
    const sh = $('#xp-sheet'), ft = $('#xp-foot');
    const p = PARTS[this.idx];
    const nav = `<div class="xs-nav"><button data-act="xp-prev">◀ Précédente</button><span>${esc($('#xp-count').textContent)}</span><button data-act="xp-next" class="primary">Suivante ▶</button></div>`;
    if (!p) {
      sh.innerHTML = `<div class="xs-ref">Catalogue des pièces</div><h2>Le camion-grue</h2>${INTRO.slice(0, 2).map((t) => `<p>${md(t)}</p>`).join('')}`;
      ft.innerHTML = `<div class="xs-row"><div class="xs-text"><h4>Présentation</h4>${INTRO.slice(2).map((t) => `<p>${md(t)}</p>`).join('')}<p>Choisissez une pièce dans l'index. La pièce s'éclaire sur le camion-grue.</p></div>${nav}</div>`;
      return;
    }
    sh.innerHTML = `<div class="xs-ref">Réf. ${this.ref.get(this.idx)} · ${esc(PART_GROUPS[p.g])}${p.s ? ' · <span class="star">★</span> Pièce essentielle' : ''}</div>
      <h2>${esc(p.n)}</h2><h4>Fonction</h4><p>${md(p.d)}</p>`;
    ft.innerHTML = `<div class="xs-row"><div class="xs-text xs-safe"><h4>⚠ Sécurité</h4><p>${md(p.r)}</p></div>${nav}</div>`;
  }

  // ---------------------------------------------------------- mouvements du camion-grue
  // Boutons : chaque mouvement bascule entre 2 positions. L'ordre sécuritaire est respecté :
  // la grue ne quitte la position de transport qu'avec les stabilisateurs sortis.
  buildAnim() {
    const el = document.createElement('div');
    el.id = 'xp-anim'; el.className = 'xp-anim'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Mouvements du camion-grue');
    el.innerHTML = `<div class="xa-btns">${[['stab', 'Stabilisateurs'], ['rotation', 'Rotation'], ['fleches', 'Flèches'], ['rallonges', 'Rallonges'], ['crochet', 'Crochet'], ['transport', 'Transport']].map(([k, t]) => `<button data-anim="${k}">${t}</button>`).join('')}</div>
      <div class="xa-read"><span>Portée <b id="xa-reach">–</b></span><span>Capacité <b id="xa-cap">–</b></span><span class="xa-lim" id="xa-lim"></span></div><div class="xa-msg" id="xa-msg"></div>`;
    document.getElementById('explore').appendChild(el);
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-anim]'); if (b) { e.stopPropagation(); this.anim(b.dataset.anim); } });
  }
  anim(k, auto = false) {
    const tr = this.app.truck, T = tr.target, msg = (t) => { $('#xa-msg').textContent = t; };
    const stabOut = T.stabH > 0.99 && T.stabV > 0.99;
    if (k === 'transport') { tr.setTarget({ ...TRANSPORT }); msg('La grue se replie d’abord : rallonges, rotation, puis flèches. Les stabilisateurs rentrent en dernier.'); return; }
    if (k === 'stab') {
      if (stabOut && !auto) {
        if (Math.abs(T.a1 - TRANSPORT.a1) > 0.01 || Math.abs(T.a2 - TRANSPORT.a2) > 0.01) { msg('Rangez la grue avant de rentrer les stabilisateurs.'); return; }
        tr.setTarget({ stabH: 0, stabV: 0 }); msg('Les vérins remontent, puis les bras rentrent.');
      } else { tr.setTarget({ stabH: 1, stabV: 1 }); msg('Les bras sortent à l’horizontale, puis les vérins descendent sur le calage.'); }
      return;
    }
    if (!stabOut) { tr.setTarget({ stabH: 1, stabV: 1 }); msg('Les stabilisateurs sortent d’abord : aucun mouvement de grue sans stabilisateurs.'); }
    const unfold = () => { if (Math.abs(T.a2 - TRANSPORT.a2) < 0.01) tr.setTarget({ a1: WORK.a1, a2: WORK.a2 }); };
    if (k === 'rotation') { unfold(); tr.setTarget({ slew: (!auto && Math.abs(T.slew - WORK.slew) < 0.01) ? -WORK.slew : WORK.slew }); if (stabOut) msg('La colonne tourne sur la couronne d’orientation.'); }
    if (k === 'fleches') {
      const low = !auto && Math.abs(T.a2 - TRANSPORT.a2) > 0.01 && Math.abs(T.a1 - 0.25) > 0.01;
      tr.setTarget(low ? { a1: 0.25, a2: -0.05 } : { a1: WORK.a1, a2: WORK.a2 });
      if (stabOut) msg(low ? 'Flèches basses : la portée augmente, la capacité diminue.' : 'La flèche principale monte, la flèche secondaire se déplie.');
    }
    if (k === 'rallonges') { unfold(); tr.setTarget({ ext: (!auto && T.ext > 0.9) ? 0 : 1 }); if (stabOut) msg('Chaque mètre de rallonge réduit la capacité.'); }
    if (k === 'crochet') { unfold(); tr.setTarget({ drop: (!auto && T.drop > 3) ? 1 : 4.5 }); if (stabOut) msg('Le treuil déroule le câble : le moufle descend.'); }
  }
  syncAnim() {
    const tr = this.app.truck, S = tr.state;
    const folded = Math.abs(S.a2 - TRANSPORT.a2) < 0.05;
    const r = tr.reach(), cap = capacityAt(r);
    const fr = (n) => n.toFixed(1).replace('.', ',');
    $('#xa-reach').textContent = folded ? '–' : `${fr(r)} m`;
    $('#xa-cap').textContent = folded ? '–' : `${cap.toLocaleString('fr-CA')} kg`;
    // charge d'exemple de 1 800 kg : témoins du limiteur
    const pct = folded || !cap ? 0 : 1800 / cap;
    tr.limit = folded ? 'off' : pct >= 1 ? 'rouge' : pct >= 0.9 ? 'jaune' : 'vert';
    const lim = $('#xa-lim');
    lim.className = `xa-lim ${tr.limit}`;
    lim.textContent = folded ? 'Grue rangée' : `Charge 1 800 kg : ${Math.round(pct * 100)} %`;
  }

  // Catalogue : le centre de la silhouette (coins de la boîte projetés à l'écran) va au centre de la partie
  // visible du cadre, sous la barre des vues et au-dessus du panneau des mouvements. Sans zoom choisi par
  // l'utilisateur, la silhouette occupe environ 80 % de cette zone. (Comme le simulateur de chariot élévateur.)
  centerInFrame(cam, dist, k) {
    const view = $('#xp-view');
    if (!view) return;
    const r = view.getBoundingClientRect();
    if (r.height < 40) return;
    const bar = view.querySelector('.xv-views'), anim = $('#xp-anim'), hint = view.querySelector('.xv-hint');
    const top = bar ? bar.getBoundingClientRect().bottom - r.top + 6 : 0;
    let lowTop = r.bottom;
    for (const e of [anim, hint]) if (e && e.offsetParent !== null) { const b = e.getBoundingClientRect(); if (b.height && b.top > r.top + r.height * 0.4) lowTop = Math.min(lowTop, b.top); }
    const bot = r.bottom - lowTop + 4;
    const y1 = 1 - 2 * top / r.height, y0 = -1 + 2 * bot / r.height;   // zone utile en coordonnées écran (−1…1)
    if (y1 - y0 < 0.3) return;
    const id = this.idx < 0 ? 'camion' : PARTS[this.idx].id;
    const b = this.app.truck.partBox(id);
    if (b.isEmpty()) return;
    const v = new THREE.Vector3();
    let minX = 9, maxX = -9, minY = 9, maxY = -9;
    for (let i = 0; i < 8; i++) {
      v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(cam);
      if (v.z > 1) return;   // un coin derrière la caméra : pas de correction
      minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x); minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y);
    }
    const ex = (minX + maxX) / 2, ey = (minY + maxY) / 2 - (y0 + y1) / 2;
    // écart à l'écran → déplacement du point visé dans le plan de l'image (droite et haut de la caméra)
    const th = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
    const g = Math.min(1, k * 1.5);
    this.frameAdj.addScaledVector(right, ex * dist * th * cam.aspect * g).addScaledVector(up, ey * dist * th * g);
    if (this.frameAdj.length() > 6) this.frameAdj.setLength(6);
    // échelle : silhouette ≈ 80 % de la zone utile (sauf zoom de l'utilisateur)
    if (this.userZoom) return;
    const sc = Math.max((maxX - minX) / 2, (maxY - minY) / (y1 - y0)) / 0.8;
    if (Number.isFinite(sc) && sc > 0.05) this.fitScale = clamp((this.fitScale || 1) * (1 + (sc - 1) * g * 0.6), 0.25, 3);
  }

  // ---------------------------------------------------------- quiz « nommer la pièce »
  startQuiz() {
    const app = this.app;
    app.closeQuizInvite();
    document.body.classList.add('xp-quiz');
    document.body.classList.remove('xp-catalog');
    this.layoutKey = null;
    const pool = shuffle(PARTS.filter((p) => p.s && p.id !== 'camion')).slice(0, 10);
    this.quiz = { pool, k: 0, good: 0 };
    this.askQuiz();
  }
  askQuiz() {
    const Q = this.quiz;
    if (Q.k >= Q.pool.length) {
      const pct = Math.round((Q.good / Q.pool.length) * 100);
      if (pct >= 80) this.app.progressSet('partsQuiz');
      $('#xq-body').innerHTML = `<div class="xq-head">Quiz en classe · Identification des pièces</div>
        <h2>Résultat de la classe</h2><div class="rep-score">${Q.good}<small> / ${Q.pool.length}</small></div>
        <p class="quiz-verdict ${pct >= 80 ? 'good' : 'bad'}">${pct >= 80 ? '✔ Objectif atteint' : '↺ Objectif pas encore atteint'} (${pct} %).</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`;
      $('#xq-again').onclick = () => this.startQuiz();
      $('#xq-end').onclick = () => { this.quiz = null; document.body.classList.remove('xp-quiz'); this.layoutKey = null; this.overview(); };
      return;
    }
    const p = Q.pool[Q.k];
    this.select(PARTS.indexOf(p));
    $('#xp-label').style.display = 'none';
    this.hideLabel = true;
    const opts = shuffle([p, ...shuffle(PARTS.filter((x) => x !== p && x.id !== 'camion')).slice(0, 3)]);
    $('#xq-body').innerHTML = `<div class="xq-head">Quiz en classe · Question ${Q.k + 1} / ${Q.pool.length} · Score : ${Q.good}</div>
      <p class="xq-q">Quelle est la pièce allumée en bleu ?</p>
      <div class="xq-opts quiz-a">${opts.map((o) => `<button data-xq="${PARTS.indexOf(o)}">${esc(o.n)}</button>`).join('')}</div><div id="xq-fb"></div>`;
    $$('#xq-body [data-xq]').forEach((b) => b.addEventListener('click', () => {
      if (Q.answered === Q.k) return;
      Q.answered = Q.k;
      const ok = +b.dataset.xq === PARTS.indexOf(p);
      if (ok) Q.good++;
      $$('#xq-body [data-xq]').forEach((x) => { if (+x.dataset.xq === PARTS.indexOf(p)) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      $('#xq-body .xq-opts').classList.add('answered');
      this.hideLabel = false;
      $('#xq-fb').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b>' : `<b class="bad">C'est : ${esc(p.n)}.</b>`} ${md(p.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante ▶</button></div>`;
      $('#xq-next').onclick = () => { Q.k++; this.askQuiz(); };
    }));
  }

  // ---------------------------------------------------------- caméra en orbite, sélection à la souris
  bindPointer() {
    const el = this.app.renderer.domElement;
    let drag = null;
    el.addEventListener('pointerdown', (e) => { if (this.app.mode !== 'explore') return; drag = { x: e.clientX, y: e.clientY, moved: 0 }; });
    window.addEventListener('pointermove', (e) => {
      if (!drag || this.app.mode !== 'explore') return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      drag.x = e.clientX; drag.y = e.clientY;
      this.orbit.yaw -= dx * 0.006; this.orbit.pitch = clamp(this.orbit.pitch + dy * 0.005, -0.6, 1.35);
    });
    window.addEventListener('pointerup', (e) => {
      if (drag && drag.moved < 6 && this.app.mode === 'explore' && !this.quiz) this.pick(e);
      drag = null;
    });
    el.addEventListener('wheel', (e) => { if (this.app.mode !== 'explore') return; this.userZoom = true; this.orbit.dist = clamp(this.orbit.dist * (e.deltaY > 0 ? 1.1 : 0.9), 1.5, 40); }, { passive: true });
  }
  pick(e) {
    const app = this.app;
    const fr = document.body.classList.contains('xp-catalog') ? $('#xp-view').getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    const m = new THREE.Vector2(((e.clientX - fr.left) / fr.width) * 2 - 1, -((e.clientY - fr.top) / fr.height) * 2 + 1);
    if (Math.abs(m.x) > 1 || Math.abs(m.y) > 1) return;
    const rc = new THREE.Raycaster();
    rc.setFromCamera(m, app.camera);
    const meshes = []; const owner = new Map();
    for (const [id, list] of Object.entries(app.truck.parts)) for (const o of list) { meshes.push(o); owner.set(o, id); }
    const hit = rc.intersectObjects(meshes, false)[0];
    if (!hit) return;
    const id = owner.get(hit.object);
    const i = PARTS.findIndex((p) => p.id === id);
    if (i >= 0) { if (this.filter === 'key' && !PARTS[i].s) this.setFilter('all'); this.select(i); this.say(); }
  }

  update(dt) {
    const c = this.cam, o = this.orbit, k = this.snap ? 1 : Math.min(1, dt * 4);
    this.snap = false;
    let dy = o.yaw - c.yaw;
    while (dy > Math.PI) dy -= 2 * Math.PI;
    while (dy < -Math.PI) dy += 2 * Math.PI;
    c.yaw += dy * k; c.pitch += (o.pitch - c.pitch) * k; c.dist += (o.dist - c.dist) * k;
    c.target.lerp(o.target, k);
    const cam = this.app.camera;
    // catalogue : correction de cadrage (centre de la silhouette au centre de la vue, environ 80 % de la zone)
    const framed = document.body.classList.contains('xp-catalog');
    if (!this.frameAdj) this.frameAdj = new THREE.Vector3();
    if (!framed) { this.frameAdj.set(0, 0, 0); this.fitScale = 1; }
    const t = c.target.clone().add(this.frameAdj), dist = c.dist * (this.fitScale || 1);
    cam.position.set(t.x + Math.sin(c.yaw) * Math.cos(c.pitch) * dist, Math.max(0.3, t.y + Math.sin(c.pitch) * dist), t.z + Math.cos(c.yaw) * Math.cos(c.pitch) * dist);
    cam.lookAt(t);
    if (framed) {
      const vr = $('#xp-view').getBoundingClientRect();
      if (vr.height > 40) { cam.aspect = vr.width / vr.height; cam.updateProjectionMatrix(); }
      cam.updateMatrixWorld();
      this.centerInFrame(cam, dist, this.snapFrame ? 1 : Math.min(1, dt * 4));
      this.snapFrame = false;
    }
    this.layoutCatalog();
    this.syncAnim();
    // étiquette flottante au-dessus de la pièce
    const lab = $('#xp-label');
    if (this.idx < 0 || this.hideLabel) { lab.style.display = 'none'; return; }
    const id = PARTS[this.idx].id;
    const box = this.app.truck.partBox(id);
    if (box.isEmpty()) return;
    const ctr = box.getCenter(new THREE.Vector3());
    cam.updateMatrixWorld();
    const p = new THREE.Vector3(ctr.x, box.max.y, ctr.z).project(cam);
    const fr = document.body.classList.contains('xp-catalog') ? $('#xp-view').getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    lab.style.left = `${fr.left + (p.x * 0.5 + 0.5) * fr.width}px`;
    lab.style.top = `${fr.top + (-p.y * 0.5 + 0.5) * fr.height}px`;
    lab.style.display = p.z < 1 && Math.abs(p.x) < 0.98 && Math.abs(p.y) < 0.98 ? 'block' : 'none';
  }
}
