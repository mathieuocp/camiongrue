// Test de l'interface (Playwright) : la formation démarre sans erreur, chaque section s'affiche
// (bureau, téléviseur, iPad, iPhone portrait et paysage), aucun débordement horizontal, le modèle 3D
// s'ouvre, les mouvements respectent l'ordre sécuritaire, la grue libre applique l'ordre sécuritaire et le
// limiteur, et les outils des diapositives calculent juste.
// Usage : npm test   (Playwright requis : npm i --no-save playwright)
// Les captures d'écran vont dans tests/captures/ (ignoré par git).
const path = require('path');
const fs = require('fs');
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
const OUT = path.join(__dirname, 'captures');
fs.mkdirSync(OUT, { recursive: true });
const TABS = ['home', 'safety', 'discover', 'accidents', 'signals', 'synth', 'grue', 'help'];
const SCREENS = [
  ['tele', { viewport: { width: 1920, height: 1080 } }],
  ['bureau', { viewport: { width: 1366, height: 768 } }],
  ['ipad', { ...devices['iPad (gen 7) landscape'] }],
  ['iphone', { ...devices['iPhone 13'] }],
  ['iphone-paysage', { ...devices['iPhone 13 landscape'] }],
];

let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const [tag, opt] of SCREENS) {
    const ctx = await b.newContext(opt);
    const p = await ctx.newPage();
    await p.addInitScript(() => localStorage.setItem('camiongrue-tourSeen', 'true'));   // visite guidée du simulateur : pas pendant les tests
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND|fonts\.g/.test(m.text())) errs.push(m.text()); });
    await p.goto(URL);
    await p.waitForFunction(() => window.app && window.app.mode, null, { timeout: 20000 });
    for (const t of TABS) {
      await p.evaluate((t) => app.selectTab(t), t);
      await p.waitForTimeout(t === 'discover' || t === 'grue' ? 900 : 250);
      await p.screenshot({ path: path.join(OUT, `${tag}-${t}.png`) });
      const wide = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      if (wide) fail(`${tag} ${t} : débordement horizontal`);
    }
    ok(`${tag} : ${TABS.length} sections affichées`);
    // accueil : visite guidée du modèle 3D. La caméra bouge, le camion-grue reste entier dans le cadre en plan
    // d'ensemble, des plans rapprochés ont lieu, la rotation reste lente (≤ 10,5°/s) ; après une action de
    // l'apprenant, la visite s'arrête puis reprend après 15 s.
    await p.evaluate(() => app.selectTab('home'));
    await p.waitForTimeout(400);
    const tour = await p.evaluate(() => {
      const h = app.home3d;
      if (!h || !h.rest || !h.shots) return { skip: true };
      const S = { moved: 0, out: 0, close: new Set(), maxRot: 0 }, V = h.cam.position.constructor;
      const save = h.update; h.update = () => {};
      h.resetTour();
      let prevF = null, p0 = null;
      for (let k = 0; k < 30 * 150; k++) {
        const st = h.advance(1 / 30); h.place(st);
        const f = new V(); h.cam.getWorldDirection(f);
        if (prevF) S.maxRot = Math.max(S.maxRot, prevF.angleTo(f) * 30 * 180 / Math.PI);
        prevF = f;
        if (!p0) p0 = h.cam.position.clone(); else S.moved = Math.max(S.moved, p0.distanceTo(h.cam.position));
        if (h.shot.kind === 'close') S.close.add(h.shot.s.id);
        if (h.shot.kind === 'wide' && !h.trans && k % 15 === 0) {
          let out = 0; for (const q of h.pts) { const v = q.clone().project(h.cam); if (Math.abs(v.x) > 1.001 || Math.abs(v.y) > 1.001) out++; }
          S.out = Math.max(S.out, out);
        }
      }
      h.takeOver(); h.advance(5); const paused = h.manual && !h.trans;
      h.advance(11); const resumed = !h.manual;
      h.resetTour(); h.update = save;
      return { moved: S.moved, out: S.out, close: [...S.close], maxRot: S.maxRot, paused, resumed };
    });
    if (!tour.skip) {
      if (tour.moved < 1) fail(`${tag} : accueil : la caméra ne bouge pas`);
      else if (tour.out) fail(`${tag} : accueil : le camion-grue sort du cadre en plan d'ensemble (${tour.out} points)`);
      else if (tour.close.length < 3) fail(`${tag} : accueil : trop peu de plans rapprochés en 150 s (${tour.close.join(', ')})`);
      else if (tour.maxRot > 10.5) fail(`${tag} : accueil : rotation trop rapide (${tour.maxRot.toFixed(1)}°/s)`);
      else if (!tour.paused || !tour.resumed) fail(`${tag} : accueil : la visite doit s'arrêter après une action, puis reprendre après 15 s`);
      else ok(`${tag} : accueil : visite guidée (${tour.close.join(', ')} ; ${tour.maxRot.toFixed(1)}°/s au plus)`);
    }
    // illustration de fiche à regarder (demande du 22 déc. : la vue arrière des stabilisateurs) : capture de la fiche,
    // illustration dans l'écran, animations finies. Sert à la relecture des dessins (docs/qualite/illustrations.md).
    await p.evaluate(() => app.selectTab('safety'));
    const fig = await p.evaluate(() => {
      const t = [...document.querySelectorAll('#safety .sec-thumb[data-slide]')].find((b) => b.title === 'Stabiliser le camion sur un sol ferme');
      if (!t) return false;
      app.showSlide('safety', +t.dataset.slide);
      const f = document.querySelector('#slide-safety .th-fig, #slide-safety svg');
      if (f) f.scrollIntoView({ block: 'center' });
      return !!f;
    });
    if (!fig) fail(`${tag} : fiche « Stabiliser le camion sur un sol ferme » : illustration introuvable`);
    await p.waitForTimeout(3500);
    await p.screenshot({ path: path.join(OUT, `${tag}-fiche-stabilisateurs.png`) });
    // FILMS_IMAGES_LOG=1 (tests automatiques) : l'image aussi dans le journal, pour la relire sans télécharger les captures
    if (process.env.FILMS_IMAGES_LOG) console.log(`=== IMAGE ${tag}-fiche-stabilisateurs.jpg ===\n${(await p.screenshot({ type: 'jpeg', quality: 70 })).toString('base64')}\n=== FIN IMAGE ===`);
    // outils interactifs des diapositives
    await p.evaluate(() => app.selectTab('safety'));
    const tool = await p.evaluate(() => {
      const i = window.app && [...document.querySelectorAll('#safety .sec-thumb[data-slide]')].findIndex((b) => b.title === 'Lever dans la capacité du tableau');
      app.showSlide('safety', i);
      document.querySelector('#slide-safety [data-fig="tool"]').click();
      const r = document.querySelector('#t-r'); r.value = '8.5'; r.dispatchEvent(new Event('input', { bubbles: true }));
      return document.querySelector('#t-res').textContent;
    });
    if (!/2\s?350 kg/.test(tool)) fail(`${tag} : tableau de charge : la portée de 8,5 m doit donner 2 350 kg (${tool.slice(0, 80)})`);
    await p.screenshot({ path: path.join(OUT, `${tag}-outil-tableau.png`) });
    // modèle 3D : l'ordre sécuritaire (stabilisateurs avant la grue)
    const seq = await p.evaluate(() => {
      app.selectTab('discover');
      app.explorer.anim('transport');
      Object.assign(app.truck.state, app.truck.target);
      app.explorer.anim('rotation');
      return { stab: app.truck.target.stabH };
    });
    if (seq.stab !== 1) fail(`${tag} : la rotation doit d'abord sortir les stabilisateurs`);
    // étape 4, bouton Transport : la grue se range avant que les stabilisateurs bougent
    if (tag === 'bureau') {
      const tp = await p.evaluate(() => {
        const tr = app.truck, S = tr.state, T = tr.target;
        Object.assign(S, { stabH: 1, stabV: 1, slew: 1.25, a1: 0.75, a2: -0.55, ext: 0.5, drop: 3.6 }); Object.assign(T, S);
        app.explorer.anim('transport');
        let bad = false;
        for (let i = 0; i < 3000; i++) { tr.update(1 / 60, 0); const stowed = Math.abs(S.a2 + 2.72) < 0.02 && S.ext < 0.01 && Math.abs(S.slew) < 0.01; if (!stowed && S.stabV < 0.999) bad = true; }
        const done = S.stabH < 0.01;
        app.explorer.anim('rallonges');
        let low = 99; for (let i = 0; i < 4000; i++) { tr.update(1 / 60, 0); low = Math.min(low, tr.tipW.y); }
        app.settings.student = true; const help = app.unlocked('help'); app.settings.student = false;
        return { bad, done, low, help };
      });
      if (tp.bad || !tp.done) fail(`${tag} : Transport : la grue doit être rangée avant que les stabilisateurs rentrent (${JSON.stringify(tp)})`);
      else ok('étape 4 : Transport range la grue, puis rentre les stabilisateurs');
      if (tp.low < 1.4) fail(`${tag} : Rallonges depuis Transport : le bout de la flèche descend trop bas (${tp.low.toFixed(2)} m)`);
      if (!tp.help) fail(`${tag} : mode Individuel : les Outils de l'animateur doivent rester ouverts`);
    }
    await p.waitForTimeout(2500);
    await p.screenshot({ path: path.join(OUT, `${tag}-modele-travail.png`) });
    // grue libre : ordre sécuritaire et limiteur
    const fr = await p.evaluate(() => {
      app.openSim('libre');
      const f = app.free, S = app.truck.state, T = app.truck.target;
      f.reset();
      const s0 = S.slew; f.hold.slew = 1; for (let i = 0; i < 20; i++) f.update(1 / 30); f.hold.slew = 0;
      const blockedNoStab = Math.abs(S.slew - s0) < 1e-6;
      f.action('stab-out'); Object.assign(S, { stabH: 1, stabV: 1 });
      f.hold.a2 = 1; for (let i = 0; i < 60; i++) f.update(1 / 30); f.hold.a2 = 0; for (let i = 0; i < 10; i++) f.update(1 / 30);
      const moved = S.a2 > -2.6;
      f.action('stab-in');
      const keptOut = T.stabH === 1;
      // béton (3 000 kg) : levage refusé à sa portée
      const L = f.loads.find((x) => x.def.id === 'beton');
      let best = null;
      for (let s = -3; s <= 3; s += 0.01) for (let e = 0; e <= 1; e += 0.02) { const t = f.tipOf({ ...S, slew: s, ext: e, a1: 0.7, a2: -0.55 }); const d = Math.hypot(t.x - L.x, t.z - L.z); if (!best || d < best.d) best = { d, s, e }; }
      Object.assign(S, { slew: best.s, ext: best.e, a1: 0.7, a2: -0.55, drop: 0.5 }); Object.assign(T, S); f.update(1 / 30);
      for (let i = 0; i < 600 && !f.hk.rest; i++) { f.hold.drop = 1; f.update(1 / 30); }
      f.hold.drop = 0; f.update(1 / 30); f.action('hook');
      const hooked = f.load === L;
      for (let i = 0; i < 90; i++) { f.hold.drop = -1; f.update(1 / 30); } f.hold.drop = 0;
      // limiteur : ni le treuil ni les flèches ne doivent décoller une charge au-delà de la capacité
      for (let i = 0; i < 120; i++) { f.hold.a2 = 1; f.hold.a1 = 1; f.update(1 / 60); } f.hold.a2 = 0; f.hold.a1 = 0;
      for (let i = 0; i < 120; i++) { f.hold.drop = -1; f.update(1 / 60); } f.hold.drop = 0;
      return { blockedNoStab, moved, keptOut, hooked, stillDown: f.loadRest && L.y < 0.001 };
    });
    if (!fr.blockedNoStab) fail(`${tag} : grue libre : la rotation doit être bloquée sans stabilisateurs`);
    if (!fr.moved) fail(`${tag} : grue libre : la flèche secondaire doit bouger avec les stabilisateurs sortis`);
    if (!fr.keptOut) fail(`${tag} : grue libre : les stabilisateurs ne doivent pas rentrer quand la grue est dépliée`);
    if (!fr.hooked || !fr.stillDown) fail(`${tag} : grue libre : le bloc de béton doit s'accrocher, puis le limiteur doit refuser le levage (${JSON.stringify(fr)})`);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, `${tag}-grue-surcharge.png`) });
    // visite guidée de l'écran du simulateur : s'ouvre, grue immobile, au plus 6 étapes, se ferme
    const vt = await p.evaluate(() => {
      const f = app.free, t = app.tour;
      f.startEx('libre');
      // téléphone à la verticale : « Tournez votre appareil », aucun panneau à l'écran ; la visite attend
      const shown = t.rects(['#hud-steps', '#ctrl-card', '#hud-bl', '#hud-dash', '#hud-tr', '#map-panel', '#free .fr-pad']).length;
      t.open();
      const r = { shown, on: t.on, n: t.list ? t.list.length : 0, paused: f.paused, card: !!document.querySelector('#tour:not(.hidden) .tour-card') };
      for (let i = 0; i < 8 && t.on; i++) t.go(1);
      r.closed = !t.on && !f.paused;
      return r;
    });
    if (!vt.shown) { if (vt.on) fail(`${tag} : visite guidée du simulateur : ouverte sans panneau à l'écran`); else ok(`${tag} : visite guidée du simulateur : aucun panneau à l'écran, pas de visite`); }
    else if (!vt.on || !vt.card || vt.n < 1 || vt.n > 6 || !vt.paused || !vt.closed) fail(`${tag} : visite guidée du simulateur (${JSON.stringify(vt)})`);
    else ok(`visite guidée du simulateur : ${vt.n} étapes`);
    if (errs.length) fail(`${tag} : erreurs de la page :\n  ${errs.join('\n  ')}`);
    await ctx.close();
  }
  // Mode participant (téléphone à la verticale, comme le chariot) : un seul point de la fiche visible, le dessin au-dessus du texte
  {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
    const p = await c.newPage();
    await p.goto(URL, { timeout: 180000 }); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => {
      const a = window.app; a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('safety'); a.showSlide('safety', 1);
      const box = document.querySelector('#slide-safety');
      const vis = () => [...box.querySelectorAll('.sec-text [data-pt]')].filter((e) => e.offsetParent !== null).map((e) => +e.dataset.pt);
      const fig = box.querySelector('.th-fig'), txt = box.querySelector('.sec-text');
      const o = { v0: vis(), above: !!fig && fig.getBoundingClientRect().bottom <= txt.getBoundingClientRect().top + 1 };
      a.deckStep('safety', 1); o.v1 = vis(); return o;
    });
    if (r.v0.join() !== '0' || r.v1.join() !== '1' || !r.above) fail(`iPhone à la verticale : mode participant (${JSON.stringify(r)})`); else ok('iPhone à la verticale : mode participant, un point par écran, dessin au-dessus');
    await c.close();
  }
  await b.close();
  if (fails) { console.error(`${fails} problème(s).`); process.exit(1); }
  console.log('Interface conforme.');
})();
