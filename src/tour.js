// Visite guidée de l'écran du simulateur (guide de la signature du chariot, A8) : cinq étapes, dans l'ordre de l'écran.
// Chaque panneau s'éclaire à son tour ; la carte montre un titre et une ligne ; la voix porte le reste.
// L'élément que la voix nomme s'éclaire pendant sa phrase (repère secondaire). La grue est immobile pendant la visite.
// Au premier exercice ; se revoit depuis la Pause. Suivant : bouton, Entrée ou flèche droite ; Passer : Échap.
// Case « Ne plus afficher » : mémorisée (store 'tourOff'). Au clavier, la voix nomme la touche.
// Style : app/style-chariot.css (#tour, copie exacte du chariot). Modèle : simulateur de pont roulant (src/tour.js).

const S = (hl, say) => ({ hl, say });
const LIM = 'Le témoin du limiteur passe au jaune à 90 % de la capacité. Au rouge, le limiteur bloque le mouvement.';

// dev : 'kb', 'pad' ou 'touch'. Texte pur : tourTexts() le donne à l'enregistrement des voix.
export function tourSteps(dev) {
  const kb = dev === 'kb', pad = dev === 'pad', touch = dev === 'touch';
  const key = (k) => (kb ? `, touche ${k}` : '');
  const keyIn = (k) => (kb ? `, touche ${k},` : '');   // au milieu de la phrase : virgule fermante
  return [
    { title: 'À faire maintenant', text: "L'action en cours.", sel: ['#hud-steps'], segs: [
      S(null, 'La visite présente les panneaux du simulateur.'),
      S('#fr-now', "En haut à gauche, le panneau indique l'action à faire maintenant."),
      S('#hud-steps .progress', "La barre montre où vous en êtes dans l'exercice."),
    ] },
    touch
      ? { title: 'Poste de commande', text: 'Maintenir pour bouger.', sel: ['#free .fr-pad'], segs: [
        S(null, "Le poste de commande est à l'écran."),
        S('#free .fr-pad .fr-hold', 'Maintenez un bouton pour faire bouger la grue, et relâchez-le pour l\'arrêter.'),
      ] }
      : { title: 'Commandes', text: 'Maintenir pour bouger.', sel: ['#ctrl-card'], segs: [
        S(null, 'Juste dessous, un panneau montre les commandes de la grue.'),
        S('#ctrl-body', pad ? 'Il présente les boutons de la manette.' : 'Il présente les touches à utiliser.'),
        S('=', pad ? 'Poussez un manche pour faire bouger la grue, et relâchez-le pour l\'arrêter.' : 'Maintenez une touche pour faire bouger la grue, et relâchez-la pour l\'arrêter.'),
      ] },
    { title: 'État de la grue', text: 'Capacité à cette portée.', sel: ['#hud-bl'], segs: [
      S(null, "En bas à gauche, un schéma montre l'état de la grue."),
      S('#fr-etat', 'La capacité change avec la portée. Comparez-la avec la charge au crochet.'),
      ...(touch ? [S('#hud-bl .fr-meas', LIM)] : []),
    ] },
    { title: 'Console de la grue', text: 'Stabilisateurs avant la grue.', sel: ['#hud-dash'], segs: [
      S(null, 'En bas, la console regroupe les boutons de la grue.'),
      S('#dv-stab', `Sortez les stabilisateurs${keyIn('S')} avant de déplier la grue.`),
      S('#dv-hook', `Le bouton du crochet${keyIn('Espace')} accroche ou décroche la charge.`),
      ...(touch ? [] : [S('#dv-lim', LIM)]),
      S('#dv-stop', `En cas de doute, appuyez sur Arrêt${key('Échap')} : tous les mouvements s'arrêtent.`),
    ] },
    { title: 'Évaluation et plan', text: '100 points au départ. 70 pour réussir.', sel: ['#hud-tr', '#map-panel'], segs: [
      S('#hud-tr .score-line', 'À droite se trouvent le score et le plan.'),
      S('#fr-map', 'Le plan montre la zone balisée, la ligne électrique et le travailleur.'),
      S('#hud-tr .btn-row', `Le bouton Vue${keyIn('C')} change la caméra. Les deux autres boutons règlent la narration et la pause${key('Pause')}.`),
      S('#hud-tr .fr-acts', "Le bouton Exercices ouvre la liste des exercices. La première carte montre une démonstration : la grue fait une mission seule."),
      S(null, 'Choisissez Commencer.'),
    ] },
  ];
}
// toutes les phrases dites, pour tous les appareils (tools/narration-texts.mjs)
export function tourTexts() {
  return [...new Set(['kb', 'pad', 'touch'].flatMap((d) => tourSteps(d).flatMap((st) => st.segs.map((s) => s.say))))];
}

export class GuidedTour {
  constructor(app, store) {
    this.app = app; this.store = store; this.on = false;
    const el = document.createElement('div');
    el.id = 'tour'; el.className = 'screen hidden'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'tour-t');
    el.innerHTML = `<svg class="tour-dim" aria-hidden="true"><path fill-rule="evenodd"/></svg><div class="tour-rings" aria-hidden="true"></div><div class="tour-hls" aria-hidden="true"><i></i></div>
      <div class="tour-card">
        <div class="tour-top"><span class="tour-n" id="tour-n"></span></div>
        <h3 id="tour-t"></h3>
        <p id="tour-p"></p>
        <div class="tour-acts"><button type="button" id="tour-prev">Précédent</button><button type="button" id="tour-next" class="primary">Suivant</button></div>
        <div class="tour-foot"><label class="tour-off"><input type="checkbox" id="tour-off"> Ne plus afficher</label><button type="button" id="tour-skip" class="tour-skip">Passer la visite</button></div>
      </div>`;
    document.body.appendChild(el);
    this.el = el;
    el.querySelector('#tour-next').addEventListener('click', () => this.go(1));
    el.querySelector('#tour-prev').addEventListener('click', () => this.go(-1));
    el.querySelector('#tour-skip').addEventListener('click', () => this.close());
    el.querySelector('#tour-off').addEventListener('change', (e) => this.store.set('tourOff', e.target.checked));
    // avant les touches de la grue (src/libre.js) : pendant la visite, aucune touche ne la commande
    document.addEventListener('keydown', (e) => {
      if (!this.on || (e.target.closest && e.target.closest('input'))) return;
      e.stopPropagation();
      if (e.key === 'Escape') this.close();
      else if (e.key === 'Enter' || e.key === 'ArrowRight') this.go(1);
      else if (e.key === 'ArrowLeft') this.go(-1);
      else return;
      e.preventDefault();
    }, true);
    addEventListener('resize', () => { if (this.on) this.place(); });
  }
  // premier exercice : la visite s'ouvre seule, une fois
  auto() { if (!this.on && !this.store.get('tourOff', false) && !this.store.get('tourSeen', false)) this.open(); }
  open() {
    const a = this.app, f = a.free;
    if (!f || !f.on) return;
    this.list = tourSteps(f.device());
    // étape sans panneau à l'écran (téléphone : panneaux repliés ou masqués) : passée
    this.list = this.list.filter((st) => this.rects(st.sel).length);
    if (!this.list.length) return;
    this.i = 0; this.on = true;
    // la grue est immobile (comme la pause, sans sa fenêtre)
    if (f.paused) f.setPaused(false);
    f.stopAll(); f.paused = true;
    this.el.classList.remove('hidden');
    document.body.classList.add('tour-on');
    this.el.querySelector('#tour-off').checked = !!this.store.get('tourOff', false);
    a.narrator.prepare(this.list.flatMap((st) => st.segs.map((s) => s.say)));
    this.show();
  }
  close() {
    if (!this.on) return;
    this.on = false;
    this.store.set('tourSeen', true);
    this.app.narrator.stop();
    this.el.classList.add('hidden');
    document.body.classList.remove('tour-on');
    const f = this.app.free;
    if (f) f.paused = false;
    if (this.app.markDefis) this.app.markDefis();
    // carte « 1 · Découvrir » (comme le chariot) : la fin de la visite ouvre le premier défi
    if (f && f.on && f.discovery) { const id = f.discovery; f.discovery = null; f.startEx(id, false, true); }
  }
  go(d) {
    const n = this.i + d;
    if (n < 0) return;
    if (n >= this.list.length) { this.close(); return; }
    this.i = n; this.show();
  }
  show() {
    const st = this.list[this.i], el = this.el, last = this.i === this.list.length - 1;
    el.querySelector('#tour-n').textContent = `${this.i + 1} / ${this.list.length}`;
    el.querySelector('#tour-t').textContent = st.title;
    const p = el.querySelector('#tour-p'); p.textContent = st.text; p.hidden = !st.text;
    el.querySelector('#tour-prev').disabled = this.i === 0;
    el.querySelector('#tour-next').textContent = last ? 'Commencer' : 'Suivant';
    this.mark(null);
    this.place();
    // l'élément nommé s'éclaire pendant sa phrase ; '=' : le repère précédent reste
    const nr = this.app.narrator;
    let cur = null;
    const lit = (k) => { const s = st.segs[k]; if (!s) return; if (s.hl !== '=') cur = s.hl; this.mark(cur); };
    // la voix attend un premier geste de la personne (règle des navigateurs, comme le chariot)
    const active = !navigator.userActivation || navigator.userActivation.hasBeenActive;
    if (nr.enabled && active) nr.sayAll(st.segs.map((s) => s.say), (k) => { if (this.on && this.list[this.i] === st) lit(k); });
    else { const s = st.segs.find((x) => x.hl && x.hl !== '='); this.mark(s ? s.hl : null); }
    el.querySelector('#tour-next').focus({ preventScroll: true });
  }
  // zones à l'écran ; un panneau sans taille donne celles de ses enfants
  rects(sels) {
    const ok = (r) => r.width > 2 && r.height > 2;
    const of = (e) => { const r = e.getBoundingClientRect(); return ok(r) ? [r] : [...e.children].flatMap(of); };
    return sels.flatMap((s) => [...document.querySelectorAll(s)]).flatMap((e) => (getComputedStyle(e).display === 'none' || getComputedStyle(e).visibility === 'hidden' ? [] : of(e))).filter(ok);
  }
  mark(sel) {
    const i = this.el.querySelector('.tour-hls i');
    const r = sel ? this.rects([sel]) : [];
    if (!r.length) { i.classList.remove('on'); return; }
    const u = this.union(r), m = 4;
    Object.assign(i.style, { left: `${u.left - m}px`, top: `${u.top - m}px`, width: `${u.width + 2 * m}px`, height: `${u.height + 2 * m}px` });
    i.classList.add('on');
  }
  union(rs) {
    const l = Math.min(...rs.map((r) => r.left)), t = Math.min(...rs.map((r) => r.top));
    const r = Math.max(...rs.map((x) => x.right)), b = Math.max(...rs.map((x) => x.bottom));
    return { left: l, top: t, right: r, bottom: b, width: r - l, height: b - t };
  }
  // voile percé d'un trou par panneau ; carte à côté des panneaux, sans les couvrir
  place() {
    const st = this.list[this.i], W = innerWidth, H = innerHeight, m = 6;
    const holes = this.rects(st.sel);
    const path = `M0 0H${W}V${H}H0Z` + holes.map((r) => `M${r.left - m} ${r.top - m}h${r.width + 2 * m}v${r.height + 2 * m}h${-(r.width + 2 * m)}Z`).join('');
    const svg = this.el.querySelector('.tour-dim'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.querySelector('path').setAttribute('d', path);
    this.el.querySelector('.tour-rings').innerHTML = holes.map((r) => `<i style="left:${r.left - m}px;top:${r.top - m}px;width:${r.width + 2 * m}px;height:${r.height + 2 * m}px"></i>`).join('');
    const card = this.el.querySelector('.tour-card');
    card.style.left = card.style.top = '';
    this.el.classList.toggle('center', !holes.length);
    if (!holes.length) return;
    const cw = card.offsetWidth, ch = card.offsetHeight;
    const lit = holes.map((r) => ({ l: r.left - 10, t: r.top - 10, r: r.right + 10, b: r.bottom + 10 }));
    const others = ['#hud-steps', '#hud-tr', '#ctrl-card', '#map-panel', '#hud-bl', '#hud-dash', '#free .fr-pad'].flatMap((s) => this.rects([s]))
      .map((r) => ({ l: r.left, t: r.top, r: r.right, b: r.bottom }));
    const u = this.union(holes), cx = (u.left + u.right) / 2, cy = (u.top + u.bottom) / 2;
    const hit = (a, x, y) => x < a.r && x + cw > a.l && y < a.b && y + ch > a.t;
    let best = null;
    for (const mode of [0, 1]) {
      for (let y = 8; y + ch <= H - 8; y += 12) {
        for (let x = 8; x + cw <= W - 8; x += 12) {
          if (lit.some((a) => hit(a, x, y))) continue;
          const cover = others.filter((a) => hit(a, x, y)).length;
          if (mode === 0 && cover) continue;
          const d = Math.hypot(x + cw / 2 - cx, y + ch / 2 - cy) + cover * 3000;
          if (!best || d < best.d) best = { x, y, d };
        }
      }
      if (best) break;
    }
    if (!best) { this.el.classList.add('center'); return; }
    card.style.left = `${Math.round(best.x)}px`; card.style.top = `${Math.round(best.y)}px`;
  }
}
