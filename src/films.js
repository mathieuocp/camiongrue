// Films de prévention (section 3, Prévention ; partie E de docs/signature-formation.md, comme le chariot élévateur
// et le pont roulant). Chaque film reprend un cas de la CNESST (ACCIDENTS de src/data.js) dans la scène 3D du
// simulateur : d'abord « Ce qui peut arriver » (rouge), jusqu'à l'incident sans s'y attarder, puis « Le bon geste »
// (vert). Titre = le bon geste ; sous-titre « Risque : … » (E2). La question du cas reste la question du film (E4) :
// test de classement, quiz de la Prévention et bouton « Répondre à la question » de la fin du film.
// Pas de ralenti ni de reprise (demande de Mathieu, 18 déc. 2026 : la grue bouge déjà lentement).
// Les gestes sont faits par le pilote automatique du simulateur (src/pilote.js) : même grue, même physique, même
// limiteur que les défis. Lecteur : une seule ligne du temps (E6), barre rouge puis barre verte, petits traits
// rouges aux moments clés ; Revoir, étape précédente, lecture et pause (Espace), étape suivante, Quitter (Échap).
import * as THREE from 'three';
import { SITE, setLineZ, LINE_Z0 } from './chantier.js';
import { Pilot } from './pilote.js';
import { icon } from './phone-ui.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const WA1 = 0.75, WA2 = -0.75;   // flèches à la position de travail (comme src/pilote.js)

// ------------------------------------------------------------------ scènes
// Palette de blocs (FREE_LOADS « blocs ») posée au sol, du côté du poste de commande ; les autres charges sont
// rangées hors de la scène. Dépôt : DÉPÔT C (sol).
const P0 = [-3.6, -3.6];
const DC = SITE.depots.C;
// contact : un point de la grue (flèches, crochet, charge) à moins de 18 cm d'un fil
const touch = (F) => F.wireD < 0.18;
// plans de caméra : vue d'ensemble (camion et ligne) ; gros plan (FreeCrane.cams.gros)
const truckPts = () => [V(-5.3, 0, -1.3), V(4.9, 3.6, 1.3)];
const linePts = (dx = 5) => [V(-dx, SITE.line.y, SITE.line.z - 0.6), V(dx, SITE.line.y + 0.4, SITE.line.z + 0.6)];
const wide = (pts, hold = 4, o = {}) => (F) => F.cams.gros(pts, { name: 'film', hold, wide: true, ...o });
const close = (pts, hold = 3, o = {}) => (F) => F.cams.gros(pts, { name: 'film', hold, ...o });

export const FILMS = [
  {
    id: 'ligne', caseId: 'ligne',
    title: 'Garder la flèche loin des lignes électriques',
    risk: 'Risque : électrisation',
    predict: "Le camion-grue est garé tout près d'une ligne électrique sous tension. Que peut-il arriver ?",
    lesson: [
      "Garez le camion-grue pour que la flèche, même toute déployée, reste à plus de 3 m des fils.",
      "Une erreur de levier ne peut alors pas amener la flèche dans la zone de 3 m.",
      "Si la tension est inconnue, appelez le distributeur d'électricité avant de lever.",
    ],
    load: 'blocs', at: P0,
    // le dépôt est juste derrière la ligne : la flèche travaille sous les fils ; au-dessus du dépôt, le mauvais
    // levier monte la flèche secondaire jusqu'au fil (rapport EN004204 : déchargement directement sous la ligne)
    bad: {
      line: -5.0, dur: 34, keys: [0.62, 0.86],
      plan: (film) => [
        { do: wide(() => [...truckPts(), ...linePts(), V(DC.x, 0, DC.z)], 4.5) },
        { cap: 'La ligne passe juste au-dessus du chemin de la palette.', say: 'Le camion-grue est garé tout près de la ligne électrique. La ligne passe juste au-dessus du chemin de la palette.' },
        { loadY: 0.4, v: 0.5 }, { settle: 2 },
        { cap: 'Il tourne vers le dépôt, de l\'autre côté de la ligne.', say: 'Il tourne vers le dépôt, de l\'autre côté de la ligne. La flèche travaille sous les fils.' },
        { over: [DC.x, DC.z], only: 'slew', v: 0.5 }, { settle: 3 },
        { over: [DC.x, DC.z], only: 'ext', v: 0.6 }, { settle: 3 },
        { key: true, cap: 'Il actionne le mauvais levier : la flèche monte vers les fils.', say: 'Au-dessus du dépôt, il actionne le mauvais levier. La flèche monte vers les fils.' },
        { do: close(() => film.F.shotPts('ligne'), 5, { min: 4 }) },
        { move: { a2: 0.3 }, v: 0.55, stopIf: touch },
        { move: { a1: 1.3 }, v: 0.5, stopIf: touch },
        { key: true, do: () => film.contact() },
        { wait: 1.4 },
        { cap: 'La flèche touche un fil : le courant passe dans la grue et le camion, jusqu\'à l\'opérateur.', bad: true },
        { wait: 1.2 },
      ],
    },
    good: {
      line: -15.0, dur: 52, keys: [0.12],
      plan: () => [
        { do: wide(() => [...truckPts(), ...linePts(7), V(DC.x, 0, DC.z)], 5.5) },
        { key: true, cap: 'Avant de lever, il gare le camion loin de la ligne électrique.', say: 'Avant de sortir les stabilisateurs, il gare le camion loin de la ligne électrique.' },
        { cap: 'Même toute déployée, la flèche ne peut pas entrer dans la zone de 3 m autour des fils.', say: 'Même toute déployée, la flèche ne peut pas entrer dans la zone de 3 mètres autour des fils. Une erreur de levier ne pourrait pas l\'y amener.' },
        { wait: 0.8 },
        { cap: 'Il lève la palette d\'environ 15 cm, puis il arrête.', say: 'Il lève la palette d\'environ 15 centimètres, puis il arrête. Il vérifie les élingues.' },
        { shot: 'essai', hold: 3 }, { loadY: 0.15, v: 0.5 }, { settle: 3 }, { wait: 0.5 },
        { loadY: 0.5, v: 0.5 },
        { cap: 'Il tourne lentement vers le dépôt, palette basse.' },
        { over: [DC.x, DC.z], only: 'slew', v: 0.45 }, { settle: 4 },
        { over: [DC.x, DC.z], only: 'ext', v: 0.6 }, { settle: 5 },
        { cap: 'Il pose la palette dans le dépôt, puis il la décroche.' },
        { lower: true, v: 0.4 }, { wait: 0.5 }, { act: 'hook' }, { wait: 0.4 },
        { move: { drop: -0.8 }, rel: true, v: 0.6 },
        { do: wide(() => [...truckPts(), ...linePts(7)], 4) },
        { cap: 'La flèche est restée loin des fils pendant tout le levage.', good: true },
        { wait: 0.6 },
      ],
    },
  },
];

// toutes les phrases dites (tools/narration-texts.mjs)
export const FILM_VOICE = {
  bad: (f, i) => `Situation ${i + 1} : ${f.title}. ${f.predict}`,
  good: (f) => `La scène reprend, cette fois avec le bon geste : ${f.title.charAt(0).toLowerCase()}${f.title.slice(1)}.`,
  end: (f) => `Le bon geste : ${f.lesson.join(' ')}`,
};
const planOf = (f, k) => f[k].plan({ F: null, contact() {} });
export const filmTexts = () => [...new Set(FILMS.flatMap((f, i) => [FILM_VOICE.bad(f, i), FILM_VOICE.good(f), FILM_VOICE.end(f),
  ...['bad', 'good'].flatMap((k) => planOf(f, k).filter((a) => a.cap).map((a) => a.say || a.cap))]))];
export const filmOf = (caseId) => FILMS.findIndex((f) => f.caseId === caseId);

const LABEL = { bad: 'Ce qui peut arriver', good: 'Le bon geste' };
const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`;
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

// ------------------------------------------------------------------ lecteur
export class FilmPlayer {
  constructor(app) {
    this.app = app;
    this.on = false;
    this.seen = app.store.get('filmsSeen', {}) || {};
    this.onKey = (e) => this.key(e);
  }
  get F() { return this.app.free; }
  voiceOn() { return this.app.settings.demoVoice !== false; }

  // ouvre le film i (index dans FILMS) : la scène du simulateur, sans ses panneaux
  open(i) {
    const app = this.app;
    app.ensure3D();
    if (!this.F) return;
    if (app.mode === 'explore') app.explorer.exit(null);
    app.narrator.stop();
    this.i = i; this.film = FILMS[i];
    const F = this.F;
    if (!F.on) F.start();
    F.film = this;
    this.on = true;
    document.body.classList.add('film-on');
    this.buildUI();
    addEventListener('keydown', this.onKey, true);
    this.run('bad');
  }

  // passage (bad : ce qui peut arriver ; good : le bon geste) : la scène repart de zéro
  run(ph) {
    const F = this.F, f = this.film, P = f[ph];
    this.ph = ph; this.t = 0; this.gap = 0; this.paused = false; this.ended = false;
    this.cap = null;
    this.app.narrator.stop();
    $('#demo-end').classList.add('hidden');
    F.stopDemo();
    F.ex = null;
    F.reset(true);   // stabilisateurs sortis sur leur calage
    this.zapOff();
    this.scene(P);
    F.wireD = 99;   // distance aux fils recalculée à la prochaine image (FreeCrane.rules)
    F.cams.reset(); F.cam = 'cameraman'; F.setCam('cameraman', true);
    const intro = ph === 'bad' ? { cap: f.predict, say: FILM_VOICE.bad(f, this.i) } : { cap: `Cette fois, le bon geste : ${f.title.charAt(0).toLowerCase()}${f.title.slice(1)}.`, say: FILM_VOICE.good(f) };
    F.pilot = new Pilot(F, [intro, ...P.plan(this)]);
    this.syncUI(true);
  }

  // décor du passage : ligne électrique, charge accrochée au-dessus de sa place, autres charges rangées
  scene(P) {
    const F = this.F, f = this.film, site = F.site, tr = F.app.truck;
    setLineZ(site, P.line ?? LINE_Z0);
    site.lineZone.visible = P.line !== undefined;
    for (const L of F.loads) {
      const mine = L.def.id === f.load;
      L.obj.visible = mine;
      if (mine) { L.x = f.at[0]; L.z = f.at[1]; L.y = 0; }
      else { L.x = 60; L.z = 60; L.y = -40; }   // hors de la scène (et sous le sol : aucun plancher)
      L.obj.position.set(L.x, L.y, L.z);
    }
    site.operator.remettre();
    // grue dépliée au-dessus de la palette, crochet descendu sur elle, palette accrochée (le film commence au levage)
    const L = F.loads.find((l) => l.def.id === f.load);
    const p = new Pilot(F, [{ wait: 0 }]), t = p.solve(L.x, L.z);
    Object.assign(tr.state, { slew: t.slew, a1: WA1, a2: WA2, ext: t.ext });
    const tip = F.tipOf(tr.state);
    tr.state.drop = tip.y - (L.y + L.h + 0.15 + 0.73);
    Object.assign(tr.target, tr.state);
    tr.update(0, 0);
    Object.assign(F.hk, { x: L.x, y: tip.y - tr.state.drop, z: L.z, vx: 0, vz: 0, rest: false });
    F.autoActing = true;
    try { F.action('hook'); } finally { F.autoActing = false; }
    F.updateHook(0);
  }

  // ---------------------------------------------------------------- phrases (comme FreeCrane.autoCaption)
  // La phrase s'affiche et se dit ; la suivante attend la fin de la voix (ou le temps de lecture, son coupé).
  // Temps du film (this.t) : la pause arrête aussi l'attente.
  caption(a) {
    const spoken = a.say || a.cap;
    const dur = navigator.webdriver ? 0.2 : Math.max(1.8, a.cap.length / 15);
    const rate = this.app.narrator.rate || 1;
    this.cap = { end: this.t + dur, max: this.t + Math.max(dur, 8 + spoken.length / (8 * rate)) };
    const box = $('#film-now');
    box.classList.remove('hidden');
    box.classList.toggle('alert', !!a.bad);
    box.classList.toggle('win', !!a.good);
    $('#film-line').textContent = a.cap;
    if (this.voiceOn()) { this.app.narrator.prepare([spoken]); this.app.narrator.sayAll([spoken]); }
  }
  busy() {
    const c = this.cap;
    if (!c) return false;
    return this.t < c.max && (this.t < c.end || (this.voiceOn() && this.app.narrator.speaking));
  }

  // fin d'un passage (appelé par FreeCrane.update) : le bon geste suit après une courte respiration ; à la fin, le résumé
  phaseDone() {
    if (this.ended) return;
    this.ended = true;
    this.F.pilot = null;
    this.F.stopAll();
    if (this.ph === 'bad') this.gap = 1.0;
    else this.end();
  }

  // ---------------------------------------------------------------- contact avec un fil (film 1)
  contact() {
    const F = this.F, site = F.site, L = SITE.line, p = F.wireP.clone();
    let wz = L.z, best = 1e9;
    for (const dz of L.dz) { const d = Math.abs(p.z - (L.z + dz)); if (d < best) { best = d; wz = L.z + dz; } }
    const w = V(p.x, L.y, wz);
    const g = new THREE.Group();
    const mat = new THREE.LineBasicMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.95 });
    const arcs = [0, 1, 2].map(() => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([p, w]), mat); g.add(l); return l; });
    const light = new THREE.PointLight(0x9fd0ff, 0, 22, 1.6);
    light.position.copy(p.clone().lerp(w, 0.5)); g.add(light);
    site.group.add(g);
    this.zap = { t: 0, p, w, g, arcs, light };
    const fl = $('#film-flash');
    fl.classList.remove('on'); void fl.offsetWidth; fl.classList.add('on');
    // l'arc et l'opérateur dans le même plan : le courant va du fil jusqu'à la personne aux leviers
    const O = SITE.operator;
    F.cams.gros(() => [p, w, V(O.x - 0.8, 0, O.z - 0.8), V(O.x + 0.8, 2, O.z + 0.4)], { name: 'film', hold: 4, min: 6 });
  }
  zapTick(dt) {
    const Z = this.zap;
    if (!Z) return;
    Z.t += dt;
    const on = Z.t < 1.5, site = this.F.site;
    Z.g.visible = on;
    if (on) {
      // arc qui grésille : lignes brisées tirées au hasard à chaque image
      for (const l of Z.arcs) {
        const pts = [];
        for (let k = 0; k <= 6; k++) {
          const u = k / 6, q = Z.p.clone().lerp(Z.w, u), j = k && k < 6 ? 0.18 : 0;
          q.x += (Math.random() - 0.5) * j; q.y += (Math.random() - 0.5) * j; q.z += (Math.random() - 0.5) * j;
          pts.push(q);
        }
        l.geometry.setFromPoints(pts);
      }
      // lumière qui s'éteint en douceur, sans clignoter (personnes sensibles aux éclairs)
      Z.light.intensity = 70 * (1 - Z.t / 1.5);
      site.wireMat.color.setHex(0xe8f4ff); site.wireMat.emissive.setHex(0x4f8fd0);
    }
    // l'opérateur, qui touche les leviers, est électrisé : il tombe du marchepied
    if (Z.t > 0.25 && !Z.fell) {
      Z.fell = true;
      site.operator.tomber({ x: 0.15, z: -1 });
    }
    site.operator.majChute(dt);
  }
  zapOff() {
    const Z = this.zap;
    if (Z) { Z.g.parent && Z.g.parent.remove(Z.g); Z.arcs.forEach((l) => l.geometry.dispose()); }
    this.zap = null;
    const fl = $('#film-flash'); if (fl) fl.classList.remove('on');
  }

  // ---------------------------------------------------------------- boucle (FreeCrane.update, après la physique)
  tick(dt) {
    if (!this.on) return;
    this.t += dt;
    this.zapTick(dt);
    if (this.gap > 0 && (this.gap -= dt) <= 0) { this.gap = 0; this.run('good'); return; }
    this.syncUI();
  }

  // ---------------------------------------------------------------- lecteur (même barre que le chariot : #demo-cap)
  buildUI() {
    const hud = $('#free #hud');
    if (!$('#film-now')) {
      hud.insertAdjacentHTML('beforeend', `<div id="film-now" class="hidden" aria-live="polite">
          <div class="fn-head"><span class="fn-tag bad" id="film-tag">${LABEL.bad}</span><b id="film-title"></b><span class="fn-risk" id="film-risk"></span></div>
          <p class="fn-line" id="film-line"></p></div>
        <div id="demo-cap" class="hidden" role="group" aria-label="Lecteur du film"><div id="demo-tl" class="dtl"></div>
          <div class="demo-btns"><button type="button" data-film="quit" class="dc-ico dc-quit" title="Quitter le film (Échap)" aria-label="Quitter le film">✕</button></div></div>`);
      document.body.insertAdjacentHTML('beforeend', '<div id="film-flash" aria-hidden="true"></div>');
      document.body.insertAdjacentHTML('beforeend', `<div id="demo-end" class="screen hidden" role="dialog" aria-modal="true" aria-labelledby="de-title"><div class="modal">
          <div id="demo-end-body"></div>
          <div class="modal-actions">
            <button type="button" data-film="replay">${icon('replay')} Revoir</button>
            <button type="button" data-film="question">Répondre à la question</button>
            <button type="button" data-film="menu">Retour à la Prévention</button>
            <button type="button" data-film="next" class="primary">Film suivant ${icon('forward')}</button>
          </div></div></div>`);
      const click = (e) => { const b = e.target.closest('[data-film]'); if (b) this.act(b.dataset.film); };
      $('#demo-cap').addEventListener('click', click);
      $('#demo-end').addEventListener('click', click);
    }
    const f = this.film, P = [f.bad, f.good];
    $('#film-title').textContent = f.title;
    $('#film-risk').textContent = f.risk;
    const ticks = (p) => (p.keys || []).map((k) => `<b class="dtl-stop" style="left:${(100 * k).toFixed(1)}%"></b>`).join('');
    const total = P[0].dur + P[1].dur;
    $('#demo-tl').innerHTML = `<div class="dtl-trans" role="group" aria-label="Lecture">
        <button type="button" class="dtl-btn" data-film="replay" title="Revoir depuis le début" aria-label="Revoir">${svg('M12 5a7 7 0 1 1-6.6 4.7l1.9.7A5 5 0 1 0 12 7v3L7.5 6 12 2z')}</button>
        <button type="button" class="dtl-btn" data-film="prev" title="Passage précédent" aria-label="Passage précédent">${svg('M6 5h2v14H6zM20 5v14L9 12z')}</button>
        <button type="button" class="dtl-btn dtl-play" data-film="play" title="Pause (Espace)" aria-label="Pause"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z" fill="currentColor"/></svg></button>
        <button type="button" class="dtl-btn" data-film="next-ph" title="Passage suivant" aria-label="Passage suivant">${svg('M16 5h2v14h-2zM4 5v14l11-7z')}</button>
      </div>
      <div class="dtl-track">
        <div class="dtl-segs">${['bad', 'good'].map((k, r) => `<button type="button" class="dtl-seg ${k}" data-film="seg-${k}" style="flex:${P[r].dur}" title="${r + 1}. ${LABEL[k]}"><i>${ticks(P[r])}</i><span>${LABEL[k]}</span></button>`).join('')}</div>
        <input type="range" id="dtl-range" min="0" max="${total}" step="0.05" value="0" tabindex="-1" aria-hidden="true">
      </div>
      <span id="dtl-time" class="dtl-time">0:00 / ${mmss(total)}</span>
      <span class="dtl-dn" title="${esc(f.title)}">Film ${this.i + 1} / ${FILMS.length}</span>`;
    $('#film-now').classList.add('hidden');
    $('#demo-cap').classList.remove('hidden');
    this.uiKey = null;
  }

  // curseur : temps écoulé du passage, gardé dans sa barre (la durée réelle varie un peu avec la physique)
  syncUI(force = false) {
    const f = this.film, d0 = f.bad.dur, P = f[this.ph];
    const pos = (this.ph === 'good' ? d0 : 0) + (this.ended && this.ph === 'good' ? P.dur : Math.min(this.t, P.dur * 0.97));
    const r = $('#dtl-range');
    if (r) { const v = pos.toFixed(2); if (r.value !== v) r.value = v; }
    const tt = `${mmss(pos)} / ${mmss(d0 + f.good.dur)}`, te = $('#dtl-time');
    if (te && te.textContent !== tt) te.textContent = tt;
    const key = `${this.ph}|${this.paused}`;
    if (!force && key === this.uiKey) return;
    this.uiKey = key;
    document.querySelectorAll('#demo-tl .dtl-seg').forEach((b) => b.classList.toggle('on', b.classList.contains(this.ph)));
    $('#demo-tl').classList.toggle('paused', !!this.paused);
    const tag = $('#film-tag');
    tag.textContent = LABEL[this.ph]; tag.className = `fn-tag ${this.ph}`;
    $('#film-now').classList.toggle('good', this.ph === 'good');
    const b = $('#demo-tl [data-film="play"]');
    if (b) { b.title = this.paused ? 'Lecture (Espace)' : 'Pause (Espace)'; b.setAttribute('aria-label', this.paused ? 'Lecture' : 'Pause'); }
  }

  setPaused(p) {
    if (!this.on || this.paused === p) return;
    this.paused = p;
    if (p) this.app.narrator.pause(); else this.app.narrator.resume();
    this.syncUI(true);
  }

  act(a) {
    if (a === 'play') { if ($('#demo-end').classList.contains('hidden')) this.setPaused(!this.paused); return; }
    if (a === 'replay' || a === 'seg-bad') { this.run('bad'); return; }
    if (a === 'seg-good') { this.run('good'); return; }
    if (a === 'prev') { this.run(this.ph === 'good' && this.t < 2 ? 'bad' : this.ph); return; }
    if (a === 'next-ph') { if (this.ph === 'bad') this.run('good'); else { this.app.narrator.stop(); this.end(); } return; }
    if (a === 'quit' || a === 'menu') { this.close(); return; }
    if (a === 'question') { this.close(true); return; }
    if (a === 'next') { const n = this.i + 1; if (FILMS[n]) { this.cleanupScene(); this.open(n); } else this.close(); }
  }
  key(e) {
    if (!this.on || /INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return;
    const endOn = !$('#demo-end').classList.contains('hidden');
    if (e.code === 'Space' && !endOn && !(e.target && e.target.closest && e.target.closest('button'))) { e.preventDefault(); e.stopPropagation(); this.setPaused(!this.paused); return; }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.close(); return; }
    // les touches de la grue ne font rien pendant le film
    if (!endOn && !(e.target && e.target.closest && e.target.closest('button'))) e.stopPropagation();
  }

  // fin du film : le bon geste en résumé ; vu (coche de la vignette du cas)
  end() {
    this.ended = true;
    this.F.pilot = null;
    this.paused = false;
    this.syncUI(true);
    const f = this.film;
    this.seen[f.id] = true; this.app.store.set('filmsSeen', this.seen);
    if (this.app.syncFilms) this.app.syncFilms();
    $('#demo-end-body').innerHTML = `<p class="de-num">Film ${this.i + 1} sur ${FILMS.length}</p>
      <h2 id="de-title">${esc(f.title)}</h2><p class="cg-risk">${esc(f.risk)}</p>
      <h4>Le bon geste</h4><ul class="cg-lessons">${f.lesson.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      <p class="de-next">Répondez ensuite à la question du cas.</p>`;
    $('#demo-end [data-film="next"]').hidden = !FILMS[this.i + 1];
    $('#demo-end').classList.remove('hidden');
    const q = $('#demo-end [data-film="question"]'); if (q) q.focus({ preventScroll: true });
    if (this.voiceOn()) this.app.narrator.sayAll([FILM_VOICE.end(f)]);
  }

  // retour à la page Prévention (toQuestion : la question du cas est ouverte)
  close(toQuestion = false) {
    const f = this.film, F = this.F;
    if (F && F.on) F.exit();   // exit() remet aussi la scène comme avant (cleanup)
    else this.cleanup();
    const app = this.app;
    app.backToMenu('accidents');
    const ci = app.caseIndex ? app.caseIndex(f.caseId) : -1;
    if (ci >= 0) {
      app.showCase(ci, false);
      if (toQuestion) { const b = document.querySelector('#case-slide .cg-ask'); if (b) b.click(); }
    }
  }
  // la scène du simulateur revient comme avant (ligne à sa place, charges, opérateur) ; le simulateur repartira à neuf
  cleanupScene() {
    const F = this.F;
    this.zapOff();
    if (F) {
      F.pilot = null;
      F.stopDemo();
      setLineZ(F.site, LINE_Z0);
      F.site.lineZone.visible = false;
      for (const L of F.loads) L.obj.visible = true;
      F.site.operator.remettre();
      F.started = false; F.saved = null;
      F.film = null;
    }
    this.on = false;
    this.cap = null;
    removeEventListener('keydown', this.onKey, true);
    document.body.classList.remove('film-on');
    for (const s of ['#film-now', '#demo-cap', '#demo-end']) { const e = $(s); if (e) e.classList.add('hidden'); }
  }
  cleanup() {
    if (!this.on) return;
    this.app.narrator.stop();
    this.cleanupScene();
  }
}
