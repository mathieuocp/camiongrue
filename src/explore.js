// Étape 4 : le camion-grue en 3D, pièce par pièce. Liste des pièces regroupées par partie, filtre
// « ★ Pièces clés / Toutes », pièce mise en évidence (teinte lumineuse) et nommée, caméra qui s'y place,
// fiche (à quoi elle sert + règle de sécurité). Sur grand écran : catalogue (index | fiche | vue encadrée).
// Quiz en classe : « nommer la pièce » (4 choix).
import * as THREE from 'three';
import { CAT_ILLUS as CAT_ART } from './illustrations.js';   // dessins des catégories (style des vignettes Sécurité)
import { PARTS, PART_GROUPS, stepOf, capacityAt } from './data.js';
import { TRANSPORT, WORK } from './truck.js';
import { freeRect, silhouettePoints, setFrameOffset, clearFrameOffset, fitDistance, visibility, screenHits, dirFrom, ease, reducedMotion } from './cadrage.js';
import { icon } from './phone-ui.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const INTRO = [
  "Le camion-grue de la formation est un **camion porteur à plateau** muni d'une **grue articulée**, fixée derrière la cabine.",
  "La grue fait **cinq mouvements** : la rotation, la flèche principale, la flèche secondaire, les rallonges et le treuil. Avant tout levage, les **stabilisateurs** sortent.",
  "Les **leviers** du poste de commande, sur le côté du camion, commandent la grue. Le **limiteur de moment de charge** surveille la capacité.",
  "Les boutons de mouvement, sous la vue, font bouger les stabilisateurs, la colonne, les flèches, les rallonges et le crochet. Le bouton Transport range la grue.",
];
// noms courts des tuiles de catégorie (le nom complet est dans l'infobulle)
const CAT_SHORT = [null, null, 'Commandes', null, null, null];
export const partVoice = (p) => `${p.n}. ${p.d} ${p.r}`;
// Quiz 3D « trouver la pièce » (comme le chariot et le chargeur) : la voix nomme la pièce à toucher
export const touchVoice = (p) => `Touchez la pièce : ${p.n}.`;

// Caméra : yaw 0 = côté droit (+z), π/2 = avant (cabine), π = côté gauche (-z, poste de commande), −π/2 = arrière.
// Vue d'ensemble : trois quarts avant droit, légèrement plongeante.
const OVERVIEW = { yaw: 0.75, pitch: 0.3, fill: 0.76 };   // vue d'ensemble : place laissée sous la barre des catégories (catalogue)
// pièces du poste de commande : vues par l'opérateur debout du côté gauche du camion
const POSTE = new Set(['poste', 'leviers', 'urgence', 'limiteur', 'temoins', 'tableau']);
// angle de départ propre à certaines pièces (le lancer de rayon corrige ensuite si la pièce est masquée)
const VIEW_HINT = { reservoir: { yaw: 0.3 }, leviers: { yaw: Math.PI + 0.5, pitch: 0.45 } };   // leviers : de l'arrière gauche, un peu en hauteur (la flèche se voit derrière)
// pièces en 4 exemplaires (un à chaque coin) : le gros plan montre celle de l'avant gauche, du côté du poste
const FOCUS = new Set(['stab', 'verinstab', 'patins', 'calage']);
// Commande présentée avec son effet (comme le chariot, demande 164) : le gros plan des leviers réunit dans le même
// cadre les leviers et les flèches qu'ils font bouger ; les flèches descendent, puis remontent (les leviers penchent
// pendant le mouvement). LEVER_POSES : positions de la démonstration, toutes dans le cadre.
// Plan serré (0.8.27) : d'abord les leviers seuls, en gros plan ; puis le cadre s'élargit un peu au pied de la flèche
// principale (EFFECT_LEN mètres depuis son axe) le temps du mouvement (this.leverWide), puis revient sur les leviers.
const WITH = { leviers: ['fleche1'] };
const EFFECT_LEN = { leviers: 0.9 };
const WIDE_FILL = 0.62;   // plan élargi : leviers et pied de la flèche remplissent un peu plus que la moitié de la zone
const WIDE_K = 1.6;       // … sans reculer de plus de 1,6 fois la distance du gros plan (les leviers restent gros)
const LEVER_LOW = { a1: 0.25, a2: -0.05 };
const EYE = 1.6;          // hauteur des yeux d'une personne debout (m)
const PART_FILL = 0.5;    // la pièce occupe environ la moitié de la partie libre de la vue
const TWEEN = 0.8;        // durée du déplacement de la caméra (s)

export class Explorer {
  constructor(app) {
    this.app = app;
    this.idx = -1;
    this.seen = new Set(app.store.get('partsSeen', []));
    this.filter = app.store.get('partsFilter', 'key');
    this.orbit = { yaw: 0.7, pitch: 0.35, dist: 18, target: new THREE.Vector3(0, 2.5, 0) };
    this.cam = { yaw: 0.7, pitch: 0.35, dist: 18, target: new THREE.Vector3(0, 2.5, 0) };
    this.zoomLim = [1, 60];
    this.baseFov = app.camera.fov;
    app.camera.userData.baseFov = this.baseFov;
    this.buildHomeBtn();
    this.buildAnim();
    this.buildList();
    this.bindPointer();
    $('#xp-side').addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (!a) return;
      if (a.dataset.act === 'xp-prev') this.step(-1);
      if (a.dataset.act === 'xp-next') this.step(1);
      if (a.dataset.act === 'xq-start') this.startQuiz();
      if (a.dataset.act === 'xq-touch') this.startQuiz(true);
      if (a.dataset.act === 'xp-reset') { this.resetSeen(); if (this.app.flash) this.app.flash('Pièces remises à « non vue ».'); }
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
      <ol class="xp-steps"><li>Commencez par les pièces <span class="star">★</span> <b>clés</b>.</li><li>Choisissez une pièce : elle <b>s'allume</b> sur le camion-grue.</li><li>Lisez <b>à quoi elle sert</b> et sa <b>règle de sécurité</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pièces affichées"><button data-filter="key"><span class="star">★</span> Pièces clés <small>${nKey}</small></button><button data-filter="all">Toutes <small>${PARTS.length}</small></button></div>`;
    PART_GROUPS.forEach((cat, gi) => {
      const items = PARTS.map((p, i) => [p, i]).filter(([p]) => p.g === gi);
      html += `<section class="xp-sec${items.some(([p]) => p.s) ? ' has-key' : ''}" data-cat="${gi}"><div class="xp-cat"><span>${esc(cat)}</span><span class="xp-cat-n"></span></div>`;
      for (const [p, i] of items) html += `<button class="xp-item${p.s ? ' key' : ''}${this.seen.has(p.id) ? ' seen' : ''}" data-part="${i}"><span class="xp-star">${p.s ? '<span class="star" title="Pièce clé">★</span>' : ''}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(i)}</span>${esc(p.n)}</span><span class="xp-ck" aria-label="vue">✔</span></button>`;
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
    this.buildTop();
  }

  // Catalogue (ordinateur, comme le chariot) : en haut, une tuile par catégorie (dessin, nom, pièces vues), la
  // catégorie choisie soulignée, puis la tuile Quiz. Cliquer sur une tuile montre la première pièce de la
  // catégorie (la voix la lit). Option « toutes les pièces » : premier bloc du bandeau du bas.
  buildTop() {
    const top = $('#xp-top');
    if (!top) return;
    const nKey = PARTS.filter((p) => p.s).length;
    // en-tête de la section (numéro, titre, objectif) au-dessus des catégories, comme les autres sections et le chariot
    const st = stepOf('discover');
    const headIn = `<svg class="sec-ico" aria-hidden="true"><use href="#ic-${st.icon}"/></svg><span class="step-num" aria-hidden="true">${String(st.n).padStart(2, '0')}</span><div><h2 class="tab-title">${esc(st.head || st.title)}</h2><p class="lead">${esc(st.lead)}</p></div>`;
    if (!top.querySelector('.sec-head')) top.insertAdjacentHTML('afterbegin', `<header class="sec-head mode-head${st.n % 2 === 0 ? ' teal' : ''}">${headIn}</header>`);
    // téléphone à la verticale : le même en-tête, en haut de l'écran (#xp-head, comme le chariot)
    const ph = $('#xp-head');
    if (ph && !ph.innerHTML) ph.innerHTML = headIn;
    top.querySelector('.xt-cats').innerHTML = PART_GROUPS.map((c, k) => `<button class="xt-cat" role="tab" data-cat="${k}" title="${esc(c)}"><span class="xt-pic">${CAT_ART[k] || ''}</span><span class="xt-word">${esc(CAT_SHORT[k] || c)}</span><span class="xt-n"></span></button>`).join('')
      + `<button class="xt-cat xt-qz" data-act="xq-start" title="Quiz : une pièce s'allume, choisissez son nom parmi quatre noms"><span class="xt-pic"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="xt-word">Quiz : nommer la pièce</span></button>`
      + `<button class="xt-cat xt-qz" data-act="xq-touch" title="Le nom de la pièce s'affiche. Touchez la pièce sur le camion-grue."><span class="xt-pic"><svg class="sec-ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><use href="#i-target"/></svg></span><span class="xt-word">Quiz 3D : trouver la pièce</span></button>`;
    const side = document.createElement('div');
    side.className = 'xt-side';
    side.innerHTML = `<label class="xt-all"><input type="checkbox" id="xt-all"${this.filter === 'all' ? ' checked' : ''}><span>Afficher toutes les pièces</span><small>(${PARTS.length} au lieu de ${nKey} pièces clés)</small></label>`;
    side.querySelector('input').addEventListener('change', (e) => this.setFilter(e.target.checked ? 'all' : 'key'));
    this.sideEl = side;
    top.addEventListener('click', (e) => {
      const q = e.target.closest('[data-act="xq-start"], [data-act="xq-touch"]');
      if (q) { this.startQuiz(q.dataset.act === 'xq-touch'); return; }
      const c = e.target.closest('[data-cat]');
      if (c) { const o = this.order().filter((i) => PARTS[i].g === +c.dataset.cat); if (o.length) { this.select(o[0]); this.say(); } else { this.topCat = +c.dataset.cat; this.syncTop(); } }
    });
    this.syncTop();
  }
  syncTop() {
    const top = $('#xp-top');
    if (!top) return;
    const cur = this.idx >= 0 ? PARTS[this.idx].g : (this.topCat ?? 0);
    this.topCat = cur;
    top.querySelectorAll('.xt-cat[data-cat]').forEach((b) => {
      const k = +b.dataset.cat, items = PARTS.filter((p) => p.g === k && (this.filter !== 'key' || p.s));
      const n = items.filter((p) => this.seen.has(p.id)).length;
      const on = k === cur && this.idx >= 0;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', String(on));
      b.classList.toggle('done', n === items.length && n > 0);
      b.querySelector('.xt-n').textContent = `${n} / ${items.length}`;
    });
  }
  // Option « toutes les pièces » : premier bloc du bandeau du bas
  placeSide() {
    const row = $('#xp-foot .xs-row');
    if (row && this.sideEl) row.prepend(this.sideEl);
  }
  // Fiche et bandeau du bas : tout le texte visible, sans ascenseur (le texte réduit juste assez, au plus
  // jusqu'à 65 % de sa taille de lecture)
  fitSheet() {
    if (!document.body.classList.contains('xp-catalog')) return;
    for (const el of [$('#xp-sheet'), $('#xp-foot')]) {
      if (!el) continue;
      el.style.fontSize = '';
      const base = parseFloat(getComputedStyle(el).fontSize);
      const over = () => {
        if (el.scrollHeight > el.clientHeight + 1) return true;
        const lim = el.getBoundingClientRect().bottom - parseFloat(getComputedStyle(el).paddingBottom) * 0.5;
        return [...el.querySelectorAll('p, h2, h4, .xs-text')].some((x) => x.scrollHeight > x.clientHeight + 1 || x.getBoundingClientRect().bottom > lim + 1);
      };
      if (!over()) continue;
      let lo = base * 0.65, hi = base;
      for (let n = 0; n < 7; n++) { const m = (lo + hi) / 2; el.style.fontSize = m + 'px'; if (over()) hi = m; else lo = m; }
      el.style.fontSize = lo + 'px';
      const nv = el.querySelector('.xs-nav');
      if (nv) nv.style.fontSize = (base * 0.8) + 'px';
    }
  }

  setFilter(f, silent = false) {
    this.filter = f;
    if (!silent) this.app.store.set('partsFilter', f);
    $('#xp-list').classList.toggle('only-key', f === 'key');
    $$('.xp-filter [data-filter]').forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    const all = document.getElementById('xt-all');
    if (all) all.checked = f === 'all';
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
    $('#xp-prog-txt').innerHTML = `<span class="star">★</span> <b>${seenKey} / ${key.length}</b> pièces clés vues · ${this.seen.size} / ${PARTS.length} en tout`;
    $('#xp-bar').style.width = `${(seenKey / key.length) * 100}%`;
    $$('.xp-sec').forEach((sec) => {
      const items = PARTS.filter((p) => p.g === +sec.dataset.cat && (this.filter !== 'key' || p.s));
      const n = items.filter((p) => this.seen.has(p.id)).length;
      const el = sec.querySelector('.xp-cat-n');
      el.textContent = `${n} / ${items.length}`; el.classList.toggle('done', n === items.length && n > 0);
    });
    const o = this.order(), k = o.indexOf(this.idx);
    $('#xp-count').textContent = k >= 0 ? `${k + 1} / ${o.length}` : `– / ${o.length}`;
    this.syncTop();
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
    this.frameKey = null;
    if (partId === null) { this.overview(); return; }
    this.select(Math.max(0, PARTS.findIndex((p) => p.id === partId)));
  }
  exit(tab) {
    const app = this.app;
    app.closeQuizInvite();
    $('#explore').classList.add('hidden');
    document.body.classList.remove('xp-catalog', 'xp-quiz', 'xp-phone');
    this.phoneKey = null;
    $('#xp-label').style.display = 'none';
    app.truck.highlight(null);
    this.idx = -1;
    $('#xp-home').hidden = true;
    clearFrameOffset(app.camera, this.baseFov, innerWidth / innerHeight);
    app.mode = 'menu';
    app.showScreen('#menu');
    if (tab) app.selectTab(tab);
  }
  catalog() { return !document.body.classList.contains('xp-quiz') && !document.body.classList.contains('mobile') && window.innerWidth > 1000; }

  overview() {
    this.idx = -1;
    this.userZoom = false;
    this.app.truck.highlight(null);
    this.viewMode = 'iso';
    this.goal();
    $('#xp-label').style.display = 'none';
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.remove('active'));
    this.syncProgress();
    this.syncViewBtns();
    if (this.catalog()) this.fillSheet();
  }

  select(i) {
    this.hideLabel = false;
    this.userZoom = false;
    const n = PARTS.length, prev = this.idx >= 0 ? PARTS[this.idx] : null;
    this.idx = (i + n) % n;
    const p = PARTS[this.idx], crane = this.app.truck;
    clearTimeout(this.leverT);
    // démonstration du levier interrompue (autre pièce choisie) : la flèche reprend sa position de travail
    if (prev && WITH[prev.id] && Math.abs(crane.target.a1 - LEVER_LOW.a1) < 0.01) crane.setTarget({ a1: WORK.a1, a2: WORK.a2 });
    this.leverWide = false;
    this.leverAim = null;
    if (p.anim && !document.body.classList.contains('xp-quiz')) this.anim(p.anim, true);
    if (WITH[p.id] && !document.body.classList.contains('xp-quiz')) this.leverDemo();
    crane.highlight(p.id);
    // pièce choisie : vue « à hauteur d'humain » (gros plan) ; vue d'ensemble pour le camion entier
    this.viewMode = p.id === 'camion' ? 'iso' : 'proche';
    this.goal();
    $('#xp-label').textContent = p.n;
    $$('.xp-detail').forEach((d) => d.remove());
    $$('.xp-item').forEach((b) => b.classList.toggle('active', +b.dataset.part === this.idx));
    if (!document.body.classList.contains('xp-quiz')) this.markSeen(p);
    const act = $('.xp-item.active');
    if (this.catalog()) {
      this.syncProgress();
      this.syncViewBtns();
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

  // ---------------------------------------------------------- cadrage de la caméra
  // Le point visé (centre de rotation et du zoom) est le centre de la pièce choisie, ou du camion-grue entier.
  // La projection est décalée pour que ce point tombe au centre de la partie de la vue 3D que les panneaux ne
  // couvrent pas (cadrage.js). La distance vient de la boîte de la pièce : petite pièce = proche, grosse
  // pièce = plus loin. La boîte est mesurée dans la position finale du mouvement en cours.
  partId() { return this.idx < 0 ? 'camion' : PARTS[this.idx].id; }
  poseBox(id) {
    const tr = this.app.truck, keep = { ...tr.state };
    Object.assign(tr.state, tr.target); tr.update(0, 0);
    const b = this.viewBox(id);
    if (WITH[id] && this.leverWide && this.viewMode === 'proche') for (const pose of [LEVER_LOW, { a1: WORK.a1, a2: WORK.a2 }]) { Object.assign(tr.state, tr.target, pose); tr.update(0, 0); b.union(this.viewBox(id)); }
    if (id === 'camion') b.min.y = Math.max(0, b.min.y);
    Object.assign(tr.state, keep); tr.update(0, 0);
    return b;
  }
  posePoints() {
    const tr = this.app.truck, keep = { ...tr.state };
    Object.assign(tr.state, tr.target); tr.update(0, 0);
    const pts = silhouettePoints(tr.root).filter((q) => q.y > -0.05);
    Object.assign(tr.state, keep); tr.update(0, 0);
    return pts;
  }
  // boîte de la pièce telle que la vue la montre (un seul exemplaire en gros plan pour FOCUS)
  viewBox(id) {
    const tr = this.app.truck, all = tr.partBox(id);
    if (WITH[id] && this.leverWide && this.viewMode === 'proche') {
      const len = EFFECT_LEN[id];
      if (len && tr.boom1) {
        // pied de la flèche : points du début de la flèche principale, dans son repère (suit la flèche quand elle bouge)
        tr.boom1.updateMatrixWorld(true);
        for (const x of [-0.1, len]) for (const y of [-0.2, 0.2]) for (const z of [-0.2, 0.2]) all.expandByPoint(tr.boom1.localToWorld(new THREE.Vector3(x, y, z)));
        return all;
      }
      for (const k of WITH[id]) all.union(tr.partBox(k));
      return all;
    }
    if (!FOCUS.has(id) || this.viewMode !== 'proche' || all.isEmpty()) return all;
    const c = all.getCenter(new THREE.Vector3()), b = new THREE.Box3(), mb = new THREE.Box3(), mc = new THREE.Vector3();
    for (const m of tr.parts[id]) { mb.setFromObject(m).getCenter(mc); if (mc.z < c.z && mc.x > c.x) b.union(mb); }
    return b.isEmpty() ? all : b;
  }
  setView(mode) { this.viewMode = mode; this.goal(); }
  applyView() { this.goal(); }
  // nouvelle position visée de la caméra ; keepZoom : garder le zoom choisi par l'utilisateur
  goal(keepZoom = false, smooth = true) {
    const F = this.frame();
    const id = this.partId(), whole = id === 'camion';
    const box = this.poseBox(id);
    if (box.isEmpty()) return;
    const target = box.getCenter(new THREE.Vector3());
    const cam = this.app.camera, o = this.orbit;
    const fill = whole ? OVERVIEW.fill : WITH[id] && this.leverWide && this.viewMode === 'proche' ? WIDE_FILL : PART_FILL;
    // camion entier : silhouette (coins de chaque maillage), plus juste que la grande boîte
    const shape = whole ? this.posePoints() : box;
    const fit = (yaw, pitch) => fitDistance(cam, shape, target, dirFrom(yaw, pitch), F.vw, F.vh, F.fr, fill, whole ? 4 : 1.1);
    const V = { iso: [OVERVIEW.yaw, OVERVIEW.pitch], avant: [Math.PI / 2, 0.12], arriere: [-Math.PI / 2, 0.15], gauche: [Math.PI, 0.12], droite: [0, 0.12], dessus: [-Math.PI / 2, 1.35] };
    let yaw, pitch, dist;
    const wideLever = WITH[id] && this.leverWide && this.viewMode === 'proche' && this.leverAim;
    // plan élargi des leviers : même angle que le gros plan, la caméra recule seulement
    if (wideLever) { [yaw, pitch] = this.leverAim; dist = Math.min(fit(yaw, pitch), this.leverAim[2] * WIDE_K); }
    else if (this.viewMode === 'proche' && !whole) {
      [yaw, pitch, dist] = this.humanView(id, box, target, fit);
      if (WITH[id]) this.leverAim = [yaw, pitch, dist];
    }
    else { [yaw, pitch] = V[this.viewMode] || V.iso; dist = fit(yaw, pitch); }
    if (this.viewMode === 'proche' && whole) this.viewMode = 'iso';
    o.target.copy(target);
    o.yaw = yaw; o.pitch = pitch;
    this.userRot = false;
    this.fitDist = dist;
    this.zoomLim = [Math.max(0.5, dist * 0.35), Math.min(80, Math.max(dist * 3, 12))];
    if (!(keepZoom && this.userZoom)) { o.dist = dist; this.userZoom = false; }
    this.tween(smooth);
    this.syncViewBtns();
    const hb = $('#xp-home');
    if (hb) hb.hidden = this.app.mode !== 'explore' || this.idx < 0 || !!this.quiz;
  }
  // Vue d'une personne qui regarde la pièce : debout (yeux à 1,6 m), du côté de la pièce, plus haut pour les
  // pièces hautes ; poste de commande vu du côté gauche, où se tient l'opérateur. Si une autre pièce masque
  // la pièce choisie (lancer de rayon), l'angle change.
  humanView(id, box, target, fit) {
    const h = VIEW_HINT[id] || {};
    let y0 = h.yaw;
    if (y0 === undefined && FOCUS.has(id)) y0 = Math.PI - 0.6;
    if (y0 === undefined) y0 = POSTE.has(id) ? Math.PI : target.z > 0.6 ? 0.45 : target.z < -0.6 ? Math.PI - 0.45 : OVERVIEW.yaw;
    const pitchFor = (d) => {
      if (h.pitch !== undefined) return h.pitch;
      const eye = Math.max(EYE, target.y + 0.25 * d);
      return clamp(Math.asin(clamp((eye - target.y) / d, -1, 1)), POSTE.has(id) ? 0.05 : -0.2, 0.75);
    };
    const tr = this.app.truck, { meshes, own } = this.occluders(id);
    const keep = { ...tr.state };
    Object.assign(tr.state, tr.target); tr.update(0, 0); tr.root.updateMatrixWorld(true);
    // la caméra ne se place jamais dans une pièce (dans la cabine, à travers une paroi)
    const solids = meshes.filter((m) => !own.has(m)).map((m) => new THREE.Box3().setFromObject(m).expandByScalar(0.08));
    const inside = (p) => solids.some((b) => b.containsPoint(p));
    let best = null;
    const tries = [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.6, -1.6, Math.PI];
    outer: for (const dp of [0, 0.35, 0.7]) for (const dy of tries) {
      const yaw = y0 + dy;
      let d = fit(yaw, pitchFor(4));
      let pitch = clamp(pitchFor(d) + dp, -0.2, 1.2);
      d = fit(yaw, pitch);
      const eye = target.clone().addScaledVector(dirFrom(yaw, pitch), d);
      if (eye.y < 0.25 || inside(eye)) continue;
      const vis = visibility(eye, box, meshes, own);
      if (!best || vis > best[3] + 0.05) best = [yaw, pitch, d, vis];
      if (vis >= 0.75) break outer;
    }
    Object.assign(tr.state, keep); tr.update(0, 0);
    return best ? best.slice(0, 3) : [y0, 0.3, fit(y0, 0.3)];
  }
  // maillages qui peuvent masquer la pièce ; own = ceux de la pièce (poste de commande : tout le poste, ses
  // leviers, boutons et étiquettes en font partie)
  occluders(id) {
    const tr = this.app.truck, meshes = [], own = new Set(tr.parts[id] || []);
    if (POSTE.has(id)) for (const k of POSTE) for (const m of tr.parts[k] || []) own.add(m);
    for (const k of (this.viewMode === 'proche' && WITH[id]) || []) for (const m of tr.parts[k] || []) own.add(m);
    for (const list of Object.values(tr.parts)) for (const m of list) if (m.isMesh) meshes.push(m);
    return { meshes, own };
  }
  // part de la pièce visible depuis la caméra (vérifications et tests)
  visibleShare() {
    const id = this.partId(), { meshes, own } = this.occluders(id);
    this.app.truck.root.updateMatrixWorld(true);
    return visibility(this.app.camera.position.clone(), this.viewBox(id), meshes, own);
  }
  visibleHits() {
    const id = this.partId(), { meshes, own } = this.occluders(id);
    return screenHits(this.app.camera, this.viewBox(id), meshes, own);
  }
  // déplacement en douceur de la caméra vers la position visée (≈ 0,8 s ; immédiat si mouvement réduit)
  tween(smooth = true) {
    const c = this.cam;
    this.tw = smooth && !this.snap && !reducedMotion() ? { t: 0, from: { yaw: c.yaw, pitch: c.pitch, dist: c.dist, target: c.target.clone() } } : null;
    if (!this.tw) this.snap = true;
  }
  // zone de rendu et partie libre (px, relatifs à la zone de rendu)
  frame() {
    const cat = document.body.classList.contains('xp-catalog');
    let view, covers = [];
    // un élément en position fixe (en-tête du téléphone) n'a pas d'offsetParent : on le compte s'il est affiché
    const shown = (e) => e.offsetParent !== null || (e === $('#xp-head') && getComputedStyle(e).display !== 'none');
    const rect = (e) => (e && shown(e) && getComputedStyle(e).visibility !== 'hidden' ? e.getBoundingClientRect() : null);
    if (cat) {
      const r = $('#xp-view').getBoundingClientRect();
      view = { left: r.left, top: r.top, width: r.width, height: r.height };
      covers = ['#xp-view .xv-views', '#xp-anim', '#xp-view .xv-hint', '#narr-dock'].map((s) => rect($(s)));
    } else {
      view = { left: 0, top: 0, width: innerWidth, height: innerHeight };
      covers = ['#side-nav', '#m-tabbar', '#xp-right', '#xp-anim', '#narr-dock', '#xp-help', '#xp-head'].map((s) => rect($(s)))
        .filter((r) => r && !(r.width > innerWidth * 0.9 && r.height > innerHeight * 0.9));
    }
    if (view.width < 40 || view.height < 40) view = { left: 0, top: 0, width: Math.max(40, innerWidth), height: Math.max(40, innerHeight) };
    const fr = freeRect(view, covers.filter(Boolean));
    // petite marge pour que la pièce ne touche pas le bord d'un panneau
    const m = Math.min(10, fr.w * 0.04, fr.h * 0.04);
    return { view, vw: view.width, vh: view.height, fr: { x: fr.x + m, y: fr.y + m, w: fr.w - 2 * m, h: fr.h - 2 * m }, cat };
  }
  buildHomeBtn() {
    const b = document.createElement('button');
    b.id = 'xp-home'; b.type = 'button'; b.hidden = true;
    b.title = "Revenir à la vue d'ensemble du camion-grue";
    b.setAttribute('aria-label', "Vue d'ensemble");
    b.innerHTML = `${icon('fullscreen')}<span>Vue d'ensemble</span>`;
    b.addEventListener('click', (e) => { e.stopPropagation(); if (!this.quiz) this.overview(); });
    document.getElementById('explore').appendChild(b);
  }
  syncViewBtns() { $$('#xp-view [data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === this.viewMode)); }

  // Téléphone à la verticale (comme le chariot) : l'en-tête de la section (02, titre, objectif) reste en haut de
  // l'écran (#xp-head) ; les boutons de mouvement passent sous la vue 3D, juste au-dessus de la liste des pièces
  placePhone() {
    const B = document.body, an = $('#xp-anim');
    const on = !B.classList.contains('xp-catalog') && !B.classList.contains('xp-quiz') && innerWidth <= 800 && innerHeight > innerWidth;
    if (B.classList.contains('xp-phone') !== on) B.classList.toggle('xp-phone', on);
    if (!on || !an) { if (this.phoneKey && an) { an.style.top = ''; an.style.bottom = ''; } this.phoneKey = null; return; }
    const R = $('#xp-right'), r = R && R.offsetParent !== null ? R.getBoundingClientRect() : null;
    const b = r && r.height > 0 ? Math.round(innerHeight - r.top + 8) : null;
    const key = `${innerWidth}x${innerHeight}:${b}`;
    if (key === this.phoneKey) return;
    this.phoneKey = key;
    if (b !== null) Object.assign(an.style, { top: 'auto', bottom: `${b}px` });
  }
  // Catalogue : index | fiche + vue encadrée ; sécurité en bas, sur toute la largeur
  layoutCatalog() {
    const on = this.app.mode === 'explore' && this.catalog();
    document.body.classList.toggle('xp-catalog', on);
    if (!on) {
      // retour au mode ordinaire : effacer les positions en ligne du catalogue
      if (this.layoutKey) { for (const sel of ['#xp-right', '#xp-sheet', '#xp-view', '#xp-foot', '#xp-anim', '#xp-top']) { const e = $(sel); if (e) for (const k of ['left', 'top', 'width', 'height', 'bottom']) e.style[k] = ''; } this.layoutKey = null; }
      return;
    }
    const W = window.innerWidth, H = window.innerHeight, g = 12;
    const navR = this.app.navWidth();
    const k = this.app.uiScale || 1;
    const key = `${W}x${H}x${navR}x${k}`;
    if (key === this.layoutKey) return;
    this.layoutKey = key;
    // mêmes marges que les autres pages (48 px à gauche et à droite, 22 px en haut, 18 px en bas, × taille du texte)
    const mx = Math.round(48 * k), mt = Math.round(22 * k), mb = Math.round(18 * k);
    const x1 = navR + mx, rest = W - x1 - mx;
    const put = (sel, l, t, w, h) => Object.assign($(sel).style, { left: `${l}px`, top: `${t}px`, width: `${w}px`, height: `${h}px` });
    // barre du haut : agrandie avec le texte (zoom), donc placée en unités de la page agrandie
    const top = $('#xp-top');
    const head = top.querySelector('.mode-head');
    const low = H / k < 600;   // fenêtre basse : titre et objectif sur une ligne (comme le chariot), boutons du bas plus serrés
    if (head) head.classList.toggle('one-line', low);
    $('#xp-foot').classList.toggle('low', low);
    top.classList.toggle('low', low);
    Object.assign(top.style, { left: `${x1 / k}px`, top: `${mt / k}px`, width: `${rest / k}px`, height: 'auto' });
    const barH = Math.round(top.getBoundingClientRect().height);
    const y1 = mt + g + barH, avail = H - y1 - mb;
    // deux rangées de cartes (4 + 4, demande 268) : un peu plus de place au bandeau du bas, dont le texte reste entier
    const viewW = Math.round(rest * 0.6), sheetW = rest - viewW - g, upH = Math.round((avail - g) * (low ? 0.62 : 0.64));
    put('#xp-sheet', x1, y1, sheetW, upH);
    put('#xp-view', x1 + sheetW + g, y1, viewW, upH);
    put('#xp-foot', x1, y1 + upH + g, rest, avail - upH - g);
    const vb = { l: x1 + sheetW + g, t: y1, w: viewW, h: upH };
    // largeur d'abord : la hauteur des boutons de mouvement (1 ou 2 rangées) en dépend
    const an = $('#xp-anim');
    Object.assign(an.style, { left: `${vb.l + 8}px`, width: `${vb.w - 16}px` });
    // ancré par le bas : si un message allonge le bloc, il grandit vers le haut, dans la vue
    Object.assign(an.style, { top: 'auto', bottom: `${an.offsetParent ? an.offsetParent.getBoundingClientRect().bottom - (vb.t + vb.h) + 8 : 8}px` });
    requestAnimationFrame(() => this.fitSheet());
    if (document.fonts) document.fonts.ready.then(() => this.fitSheet());
  }

  fillSheet() {
    const sh = $('#xp-sheet'), ft = $('#xp-foot');
    const p = PARTS[this.idx];
    const nav = `<div class="xs-nav"><button data-act="xp-prev">◀ Précédente</button><span>${esc($('#xp-count').textContent)}</span><button data-act="xp-next" class="primary">Suivante ▶</button></div>`;
    if (!p) {
      sh.innerHTML = `<div class="xs-ref">Catalogue des pièces</div><h2>Le camion-grue</h2>${INTRO.slice(0, 3).map((t) => `<p>${md(t)}</p>`).join('')}`;
      ft.innerHTML = `<div class="xs-row"><div class="xs-text"><h4>Présentation</h4>${INTRO.slice(3).map((t) => `<p>${md(t)}</p>`).join('')}<p>Choisissez une catégorie en haut de l'écran, puis passez d'une pièce à l'autre avec <b>Suivante</b>. Vous pouvez aussi cliquer sur une pièce du camion-grue : elle s'éclaire.</p></div>${nav}</div>`;
      this.placeSide();
      this.fitSheet();
      return;
    }
    sh.innerHTML = `<div class="xs-ref">Réf. ${this.ref.get(this.idx)} · ${esc(PART_GROUPS[p.g])}${p.s ? ' · <span class="star">★</span> Pièce clé' : ''}</div>
      <h2>${esc(p.n)}</h2><h4>Fonction</h4><p>${md(p.d)}</p>`;
    ft.innerHTML = `<div class="xs-row"><div class="xs-text xs-safe"><h4>⚠ Sécurité</h4><p>${md(p.r)}</p></div>${nav}</div>`;
    this.placeSide();
    this.fitSheet();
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
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-anim]'); if (b) { e.stopPropagation(); this.anim(b.dataset.anim); this.goal(true); } });
  }
  // leviers : gros plan sur les leviers ; le levier penche et la flèche descend, le cadre s'élargit un peu pour
  // montrer le pied de la flèche qui bouge, la flèche remonte, puis le cadre revient sur les leviers
  leverDemo() {
    const tr = this.app.truck, msg = (t) => { const m = $('#xa-msg'); if (m) m.textContent = t; };
    const fast = reducedMotion(), here = () => this.partId() === 'leviers' && this.viewMode === 'proche';
    const step = (ms, f) => { this.leverT = setTimeout(() => { if (here()) f(); }, ms); };
    const wide = (on) => { this.leverWide = on; this.goal(true); };
    clearTimeout(this.leverT);
    tr.setTarget({ stabH: 1, stabV: 1, ...LEVER_LOW });
    msg('Le levier de la flèche penche : la flèche descend. Relâché, il revient au neutre et la flèche s’arrête.');
    step(fast ? 300 : 1200, () => {
      wide(true);
      step(fast ? 600 : 2600, () => {
        tr.setTarget({ a1: WORK.a1, a2: WORK.a2 });
        msg('Le levier penche dans l’autre sens : la flèche monte.');
        step(fast ? 600 : 3400, () => wide(false));
      });
    });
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
    if (!stabOut) { tr.setTarget({ stabH: 1, stabV: 1 }); msg('Les stabilisateurs sortent d’abord : la grue bouge seulement quand ils sont au sol.'); }
    const unfold = () => { if (Math.abs(T.a2 - TRANSPORT.a2) < 0.01) tr.setTarget({ a1: WORK.a1, a2: WORK.a2 }); };
    if (k === 'rotation') { unfold(); tr.setTarget({ slew: (!auto && Math.abs(T.slew - WORK.slew) < 0.01) ? -WORK.slew : WORK.slew }); if (stabOut) msg('La colonne tourne sur la couronne d’orientation.'); }
    if (k === 'fleches') {
      const low = !auto && Math.abs(T.a2 - TRANSPORT.a2) > 0.01 && Math.abs(T.a1 - 0.25) > 0.01;
      tr.setTarget(low ? { a1: 0.25, a2: -0.05 } : { a1: WORK.a1, a2: WORK.a2 });
      if (stabOut) msg(low ? 'Quand les flèches descendent, la portée augmente et la capacité diminue.' : 'La flèche principale monte, la flèche secondaire se déplie.');
    }
    if (k === 'rallonges') { unfold(); tr.setTarget({ ext: (!auto && T.ext > 0.9) ? 0 : 1 }); if (stabOut) msg('Chaque mètre de rallonge sortie réduit la capacité.'); }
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

  // Pour un nouveau groupe : toutes les pièces reviennent à « non vue » (bouton xp-reset, comme le chariot et le chargeur)
  resetSeen() {
    this.seen.clear();
    this.app.store.set('partsSeen', []);
    $$('.xp-item.seen, .xt-part.seen').forEach((b) => b.classList.toggle('seen', false));
    this.syncProgress();
    this.syncTop();
  }

  // ---------------------------------------------------------- quiz « nommer la pièce » ; touch : « Quiz 3D :
  // trouver la pièce » (le nom s'affiche, on touche la pièce sur le camion-grue), comme le chariot et le chargeur
  startQuiz(touch = false) {
    const app = this.app;
    app.narrator.stop();   // un quiz commence : la narration se tait
    app.closeQuizInvite();
    document.body.classList.add('xp-quiz');
    document.body.classList.remove('xp-catalog');
    this.layoutKey = null;
    const pool = shuffle(PARTS.filter((p) => p.s && p.id !== 'camion')).slice(0, 10);
    this.quiz = { pool, k: 0, good: 0, touch: !!touch };
    $('#xp-home').hidden = true;
    this.askQuiz();
  }
  askQuiz() {
    const Q = this.quiz;
    if (Q.k >= Q.pool.length) {
      this.app.progressSet('partsQuiz');   // un quiz ne bloque jamais (comme le chariot)
      $('#xq-body').innerHTML = `<div class="xq-head">${this.app.settings.student ? 'Quiz des pièces' : 'Quiz en classe'} · Identification des pièces</div>
        ${this.app.settings.student ? `<h2>Votre résultat</h2><div class="rep-score">${Q.good}<small> / ${Q.pool.length}</small></div>` : '<h2>Quiz terminé</h2>'}
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`;
      $('#xq-again').onclick = () => this.startQuiz(Q.touch);
      $('#xq-end').onclick = () => { this.quiz = null; document.body.classList.remove('xp-quiz'); this.layoutKey = null; this.overview(); };
      return;
    }
    const p = Q.pool[Q.k];
    if (Q.touch) {
      // vue d'ensemble, rien d'allumé : la personne trouve la pièce sur le camion-grue
      // consigne selon l'appareil : écran tactile (glisser, pincer) ou souris (glisser, molette), comme le pont roulant 0.9.56
      const tactile = document.body.classList.contains('touch') || document.body.classList.contains('mobile') || matchMedia('(pointer: coarse)').matches;
      this.overview();
      $('#xp-label').style.display = 'none';
      this.hideLabel = true;
      $('#xq-body').innerHTML = `<div class="xq-head">${this.app.settings.student ? 'Quiz des pièces' : 'Quiz en classe'} · Question ${Q.k + 1} / ${Q.pool.length}${this.app.settings.student ? ` · Score : ${Q.good}` : ''}</div>
        <h2>Touchez la pièce&nbsp;: <span class="xq-target">${esc(p.n)}</span></h2>
        <p class="note">Touchez-la directement sur le camion-grue. ${tactile ? 'Glissez un doigt pour tourner autour du camion, et pincez avec deux doigts pour zoomer.' : 'Glissez pour tourner autour du camion, et utilisez la molette pour zoomer.'}</p>
        <div class="xp-nav"><button id="xq-skip">Je ne sais pas</button></div><div id="xq-fb"></div>`;
      $('#xq-skip').onclick = () => this.touchAnswer(-1);
      this.app.speakPage(touchVoice(p));
      return;
    }
    this.select(PARTS.indexOf(p));
    $('#xp-label').style.display = 'none';
    this.hideLabel = true;
    const opts = shuffle([p, ...shuffle(PARTS.filter((x) => x !== p && x.id !== 'camion')).slice(0, 3)]);
    $('#xq-body').innerHTML = `<div class="xq-head">${this.app.settings.student ? 'Quiz des pièces' : 'Quiz en classe'} · Question ${Q.k + 1} / ${Q.pool.length}${this.app.settings.student ? ` · Score : ${Q.good}` : ''}</div>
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

  // Quiz 3D : réponse (pièce touchée, ou -1 pour « Je ne sais pas ») ; la bonne pièce s'allume ensuite
  touchAnswer(j) {
    const Q = this.quiz;
    if (!Q || Q.answered === Q.k) return;
    Q.answered = Q.k;
    const p = Q.pool[Q.k], i = PARTS.indexOf(p), ok = j === i;
    if (ok) Q.good++;
    this.select(i);
    this.hideLabel = false;
    const sk = $('#xq-skip'); if (sk) sk.parentElement.style.display = 'none';
    const miss = (j >= 0 ? `Vous avez touché : ${esc(PARTS[j].n)}. ` : '') + "La bonne pièce s'allume maintenant sur le camion-grue.";
    $('#xq-fb').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b>' : `<b class="bad">${miss}</b>`} ${md(p.d)}</div>
      <div class="modal-actions"><button class="primary" id="xq-next">Suivante ▶</button></div>`;
    $('#xq-next').onclick = () => { Q.k++; this.askQuiz(); };
  }

  // ---------------------------------------------------------- caméra en orbite, sélection à la souris
  bindPointer() {
    const el = this.app.renderer.domElement;
    const pts = new Map();
    let drag = null, pinch = null;
    const zoomTo = (d) => { this.userZoom = true; this.tw = null; this.orbit.dist = clamp(d, this.zoomLim[0], this.zoomLim[1]); };
    el.addEventListener('pointerdown', (e) => {
      if (this.app.mode !== 'explore') return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 1) drag = { x: e.clientX, y: e.clientY, moved: 0 };
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), dist: this.orbit.dist }; if (drag) drag.moved = 99; }
    });
    window.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId) || this.app.mode !== 'explore') return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pts.size >= 2) {
        // pincement : zoom vers le centre de la pièce
        const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > 10) zoomTo(pinch.dist * pinch.d / d);
        return;
      }
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      drag.x = e.clientX; drag.y = e.clientY;
      if (drag.moved < 6) return;
      this.endTween();
      this.userRot = true;
      this.orbit.yaw -= dx * 0.006; this.orbit.pitch = clamp(this.orbit.pitch + dy * 0.005, -0.6, 1.35);
    });
    const up = (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (pts.size === 0) {
        const touchQ = this.quiz && this.quiz.touch && this.quiz.answered !== this.quiz.k;
        if (drag && drag.moved < 6 && this.app.mode === 'explore' && (!this.quiz || touchQ) && e.type === 'pointerup') this.pick(e);
        drag = null;
      }
    };
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    el.addEventListener('wheel', (e) => { if (this.app.mode !== 'explore') return; zoomTo(this.orbit.dist * (e.deltaY > 0 ? 1.1 : 0.9)); }, { passive: true });
  }
  // l'utilisateur prend la main : la caméra reste où elle est rendue
  endTween() {
    if (!this.tw) return;
    const c = this.cam, o = this.orbit;
    this.tw = null;
    o.yaw = c.yaw; o.pitch = c.pitch; o.dist = c.dist; o.target.copy(c.target);
  }
  placeHomeBtn(F) {
    const b = $('#xp-home');
    if (!b || b.hidden) return;
    const r = b.getBoundingClientRect();
    b.style.left = `${Math.round(F.view.left + F.fr.x + F.fr.w - r.width - 4)}px`;
    b.style.top = `${Math.round(F.view.top + F.fr.y + 4)}px`;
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
    if (this.quiz && this.quiz.touch) { if (i >= 0) this.touchAnswer(i); return; }
    if (i >= 0) { if (this.filter === 'key' && !PARTS[i].s) this.setFilter('all'); this.select(i); this.say(); }
  }

  update(dt) {
    const c = this.cam, o = this.orbit;
    // la pièce bouge (mouvement de la grue) : le point visé la suit
    if (this.app.mode === 'explore' && this.frameKey) {
      const id = this.partId(), b = this.viewBox(id);
      if (id === 'camion') b.min.y = Math.max(0, b.min.y);
      if (!b.isEmpty()) b.getCenter(o.target);
    }
    if (this.snap) { this.tw = null; this.snap = false; c.yaw = o.yaw; c.pitch = o.pitch; c.dist = o.dist; c.target.copy(o.target); }
    else if (this.tw) {
      const T = this.tw;
      T.t += dt;
      const u = ease(T.t / TWEEN), f = T.from;
      let dy = o.yaw - f.yaw;
      while (dy > Math.PI) dy -= 2 * Math.PI;
      while (dy < -Math.PI) dy += 2 * Math.PI;
      c.yaw = f.yaw + dy * u; c.pitch = f.pitch + (o.pitch - f.pitch) * u;
      // distance : interpolation géométrique (le zoom paraît régulier)
      c.dist = f.dist * Math.pow(o.dist / f.dist, u);
      c.target.copy(f.target).lerp(o.target, u);
      if (T.t >= TWEEN) this.tw = null;
    } else { c.yaw = o.yaw; c.pitch = o.pitch; c.dist = o.dist; c.target.copy(o.target); }
    const cam = this.app.camera;
    this.layoutCatalog();
    this.placePhone();
    // projection : le point visé au centre de la partie libre de la vue ; nouveau cadrage si la mise en page change
    const F = this.frame();
    const key = `${F.cat}|${Math.round(F.vw)}x${Math.round(F.vh)}|${Math.round(F.fr.x)},${Math.round(F.fr.y)},${Math.round(F.fr.w)},${Math.round(F.fr.h)}`;
    if (key !== this.frameKey) {
      const first = !this.frameKey;
      this.frameKey = key;
      if (first || !this.userRot) this.goal(!first, false);
    }
    setFrameOffset(cam, F.vw, F.vh, F.fr, this.baseFov);
    const t = c.target;
    cam.position.set(t.x + Math.sin(c.yaw) * Math.cos(c.pitch) * c.dist, Math.max(0.3, t.y + Math.sin(c.pitch) * c.dist), t.z + Math.cos(c.yaw) * Math.cos(c.pitch) * c.dist);
    cam.up.set(0, 1, 0);
    cam.lookAt(t);
    cam.updateMatrixWorld();
    this.placeHomeBtn(F);
    this.syncAnim();
    // étiquette flottante au-dessus de la pièce
    const lab = $('#xp-label');
    if (this.idx < 0 || this.hideLabel) { lab.style.display = 'none'; return; }
    const id = PARTS[this.idx].id;
    const box = this.viewBox(id);
    if (box.isEmpty()) return;
    const ctr = box.getCenter(new THREE.Vector3());
    cam.updateMatrixWorld();
    const p = new THREE.Vector3(ctr.x, box.max.y, ctr.z).project(cam);
    // l'étiquette reste dans la partie libre de la vue (pas sous la barre du haut ni sous un panneau)
    const V = F.view, fx = V.left + F.fr.x, fy = V.top + F.fr.y, lw = lab.offsetWidth || 120, lh = lab.offsetHeight || 28;
    const x = clamp(V.left + (p.x * 0.5 + 0.5) * F.vw, fx + lw / 2, fx + F.fr.w - lw / 2);
    const y = clamp(V.top + (-p.y * 0.5 + 0.5) * F.vh, fy + lh * 1.35, fy + F.fr.h);
    lab.style.left = `${x}px`;
    lab.style.top = `${y}px`;
    lab.style.display = p.z < 1 ? 'block' : 'none';
  }
}
