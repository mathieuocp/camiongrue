// Test d'orientation (Playwright) : le modèle, les vues de la caméra et les commandes de la grue libre
// montrent bien ce que disent leurs libellés (pas de vue inversée ni de gauche / droite en miroir).
// Repère du modèle : x = avant du camion (cabine à +x), y = hauteur, z = côté droit du camion (+z).
// Le conducteur et le poste de commande sont du côté gauche (-z).
// Vérifications par projection à l'écran de points du camion (avant, arrière, côté gauche, côté droit) :
//   Avant : la caméra est devant la cabine ; le côté gauche du camion paraît à DROITE de l'écran.
//   Arrière : la caméra est derrière le plateau ; le côté gauche du camion paraît à GAUCHE de l'écran.
//   Gauche : caméra du côté -z ; la cabine paraît à GAUCHE de l'écran.
//   Droite : caméra du côté +z ; la cabine paraît à DROITE de l'écran.
//   Dessus : caméra au-dessus ; cabine en haut de l'écran, côté droit du camion à droite.
// Grue libre, vue du poste : « Gauche » déplace la tête de flèche vers la gauche de l'écran, « Monter » la
// fait monter, etc. (clavier et boutons à l'écran).
// Usage : node tests/orientation.js   (captures : tests/captures/orientation-*.png)
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
const OUT = path.join(__dirname, 'captures');
fs.mkdirSync(OUT, { recursive: true });

let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);
const check = (cond, m, info) => (cond ? ok(m) : fail(`${m}${info ? ' — ' + JSON.stringify(info) : ''}`));

// fonctions évaluées dans la page
const HELPERS = `
  window.__or = {
    V: app.camera.position.constructor,
    scr(x, y, z, cam) { cam = cam || app.camera; cam.updateMatrixWorld(); const v = new this.V(x, y, z).project(cam); return { x: v.x, y: v.y }; },
    pts() { return { avant: [4.6, 1.6, 0], arriere: [-4.9, 1.4, 0], gauche: [0.5, 1.6, -1.3], droite: [0.5, 1.6, 1.3] }; },
    shot() {
      const P = this.pts(), s = {};
      for (const k in P) s[k] = this.scr(...P[k]);
      const c = app.camera.position;
      return { cam: { x: c.x, y: c.y, z: c.z }, s };
    },
  };`;

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 1366, height: 768 } });
  const p = await ctx.newPage();
  await p.addInitScript(() => localStorage.setItem('camiongrue-tourSeen', 'true'));   // visite guidée du simulateur : pas pendant les tests
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(URL);
  await p.waitForFunction(() => window.app && window.app.mode, null, { timeout: 20000 });
  await p.evaluate(HELPERS);

  // ---------------------------------------------------------------- modèle
  const m = await p.evaluate(() => {
    const t = app.truck, c = (id) => { const v = t.partCenter(id); return { x: v.x, y: v.y, z: v.z }; };
    const wheel = t.parts.cabine.find((o) => o.geometry && o.geometry.type === 'TorusGeometry');
    const w = wheel.getWorldPosition(new __or.V());
    // flèche à slew > 0 : vers quel côté ?
    const S = t.state, s0 = { ...S };
    Object.assign(S, { stabH: 1, stabV: 1, slew: 0, a1: 0.3, a2: 0, ext: 0.5 }); t.update(0, 0);
    const tip0 = t.tipW.clone();
    Object.assign(S, { slew: Math.PI / 2 }); t.update(0, 0);
    const tip90 = t.tipW.clone();
    Object.assign(S, s0); t.update(0, 0);
    return { cab: c('cabine'), deck: c('plateau'), poste: c('poste'), wheel: { x: w.x, z: w.z }, tip0: { x: tip0.x, z: tip0.z }, tip90: { x: tip90.x, z: tip90.z } };
  });
  check(m.cab.x > m.deck.x + 2, 'modèle : la cabine est à l\'avant (+x), le plateau derrière', m);
  check(m.poste.z < -0.5, 'modèle : le poste de commande est du côté gauche du camion (-z)', m.poste);
  check(m.wheel.z < 0, 'modèle : le volant est à gauche (-z), comme au Canada', m.wheel);
  check(m.tip0.x < 0, 'modèle : à slew = 0, la flèche pointe vers l\'arrière', m.tip0);
  check(m.tip90.z > 1, 'modèle : slew positif = flèche vers le côté droit du camion (+z)', m.tip90);

  // ---------------------------------------------------------------- vues du catalogue des pièces
  await p.evaluate(() => app.selectTab('discover'));
  await p.waitForTimeout(800);
  const views = {};
  for (const v of ['iso', 'avant', 'arriere', 'gauche', 'droite', 'dessus']) {
    await p.evaluate((v) => {
      const e = app.explorer;
      e.overview(); e.setView(v); e.snap = true; e.snapFrame = true;
      for (let i = 0; i < 40; i++) e.update(0.05);
    }, v);
    await p.waitForTimeout(500);
    views[v] = await p.evaluate(() => __or.shot());
    const el = await p.$('#xp-view');
    await (el || p).screenshot({ path: path.join(OUT, `orientation-vue-${v}.png`) });
  }
  const label = { avant: 'Avant', arriere: 'Arrière', gauche: 'Gauche', droite: 'Droite', dessus: 'Dessus', iso: 'Isométrique' };
  const btns = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('#xp-view [data-view]')].map((b) => [b.dataset.view, b.textContent.trim()])));
  for (const k of Object.keys(label)) check(btns[k] === label[k], `catalogue : bouton « ${label[k]} » présent (data-view="${k}")`, btns);
  let V = views.avant;
  check(V.cam.x > 4.6 && V.s.gauche.x > V.s.droite.x, 'vue Avant : caméra devant la cabine ; le côté gauche du camion paraît à droite de l\'écran', V);
  V = views.arriere;
  check(V.cam.x < -4.9 && V.s.gauche.x < V.s.droite.x, 'vue Arrière : caméra derrière le plateau ; le côté gauche du camion paraît à gauche de l\'écran', V);
  V = views.gauche;
  check(V.cam.z < -2 && V.s.avant.x < V.s.arriere.x, 'vue Gauche : caméra du côté gauche (-z, poste de commande) ; cabine à gauche de l\'écran', V);
  V = views.droite;
  check(V.cam.z > 2 && V.s.avant.x > V.s.arriere.x, 'vue Droite : caméra du côté droit (+z) ; cabine à droite de l\'écran', V);
  V = views.dessus;
  check(V.cam.y > 10 && V.s.avant.y > V.s.arriere.y && V.s.droite.x > V.s.gauche.x, 'vue Dessus : cabine en haut de l\'écran, côté droit du camion à droite', V);
  V = views.iso;
  check(V.cam.x > 0 && V.cam.z > 0 && V.s.avant.x > V.s.arriere.x, 'vue Isométrique : trois quarts avant droit, cabine à droite de l\'écran', V);

  // gros plan du poste de commande : vu du côté de l'opérateur (-z)
  const gp = await p.evaluate(() => {
    const e = app.explorer, i = [...document.querySelectorAll('.xp-item')].findIndex((b) => /Poste de commande/.test(b.textContent));
    e.select(+document.querySelectorAll('.xp-item')[i].dataset.part); e.snap = true; e.snapFrame = true;
    for (let k = 0; k < 40; k++) e.update(0.05);
    const c = app.camera.position, pc = app.truck.partCenter('poste');
    return { cam: { x: c.x, z: c.z }, poste: { x: pc.x, z: pc.z }, mode: e.viewMode };
  });
  await p.waitForTimeout(500);
  await ((await p.$('#xp-view')) || p).screenshot({ path: path.join(OUT, 'orientation-vue-poste.png') });
  check(gp.cam.z < gp.poste.z - 0.5, 'gros plan du poste de commande : vu du côté de l\'opérateur (côté gauche, -z)', gp);

  // ---------------------------------------------------------------- grue libre
  await p.evaluate(() => app.selectTab('grue'));
  await p.waitForTimeout(800);
  const free = await p.evaluate(() => {
    const f = app.free, t = app.truck, S = t.state, out = {};
    f.reset(); f.action('stab-out'); Object.assign(S, { stabH: 1, stabV: 1 }); Object.assign(t.target, { stabH: 1, stabV: 1 });
    // grue dépliée vers l'arrière droit du camion, devant l'opérateur qui regarde la charge
    Object.assign(S, { slew: 0.8, a1: 0.45, a2: -0.3, ext: 0.3, drop: 2 }); Object.assign(t.target, S);
    f.setCam('poste'); f.snap = true; for (let i = 0; i < 90; i++) f.update(1 / 30);
    const cam0 = app.camera.clone(); cam0.updateMatrixWorld();
    const tip = () => t.tipW.clone();
    const hook = () => new __or.V(f.hk.x, f.hk.y, f.hk.z);
    const scr = (v) => __or.scr(v.x, v.y, v.z, cam0);
    const btn = (ax, re) => [...document.querySelectorAll(`#free .fr-hold[data-ax="${ax}"]`)].find((b) => re.test(b.textContent));
    const pressBtn = (b, n = 45) => {
      b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 7 }));
      for (let i = 0; i < n; i++) f.update(1 / 30);
      b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 7 }));
      for (let i = 0; i < 20; i++) f.update(1 / 30);
    };
    const pressKey = (key, n = 45) => {
      dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      for (let i = 0; i < n; i++) f.update(1 / 30);
      dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true }));
      for (let i = 0; i < 20; i++) f.update(1 / 30);
    };
    const meas = (fn) => { const a = tip(), ha = hook(), s0 = { ...S }; fn(); const bb = tip(), hb = hook();
      const r = { dx: scr(bb).x - scr(a).x, dy: scr(bb).y - scr(a).y, wy: bb.y - a.y, reach: Math.hypot(bb.x - 0.95, bb.z) - Math.hypot(a.x - 0.95, a.z), hookY: hb.y - ha.y, slew: S.slew - s0.slew };
      return r; };
    out.cam = { x: cam0.position.x, z: cam0.position.z };
    out.left = meas(() => pressBtn(btn('slew', /Gauche/)));
    out.right = meas(() => pressBtn(btn('slew', /Droite/)));
    out.kLeft = meas(() => pressKey('ArrowLeft'));
    out.kRight = meas(() => pressKey('ArrowRight'));
    out.up1 = meas(() => pressBtn(btn('a1', /Monter/)));
    out.down1 = meas(() => pressBtn(btn('a1', /Descendre/)));
    out.up2 = meas(() => pressBtn(btn('a2', /Monter/)));
    out.down2 = meas(() => pressBtn(btn('a2', /Descendre/)));
    out.extOut = meas(() => pressBtn(btn('ext', /Sortir/)));
    out.extIn = meas(() => pressBtn(btn('ext', /Rentrer/)));
    out.winchDown = meas(() => pressBtn(btn('drop', /Descendre/)));
    out.winchUp = meas(() => pressBtn(btn('drop', /Monter/)));
    out.kUp = meas(() => pressKey('ArrowUp'));
    out.kWinchDown = meas(() => pressKey('h'));
    out.kWinchUp = meas(() => pressKey('y'));
    out.msg = document.querySelector('#fr-msg').textContent;
    return out;
  });
  await p.waitForTimeout(600);
  await p.screenshot({ path: path.join(OUT, 'orientation-grue-poste.png') });
  check(free.cam.z < -2, 'grue libre, vue Poste : caméra du côté gauche du camion (-z), au poste de commande', free.cam);
  check(free.left.dx < -0.02, 'grue libre : bouton « ◀ Gauche » = la flèche va vers la gauche de l\'écran (vue du poste)', free.left);
  check(free.right.dx > 0.02, 'grue libre : bouton « Droite ▶ » = la flèche va vers la droite de l\'écran (vue du poste)', free.right);
  check(free.kLeft.dx < -0.02 && free.kRight.dx > 0.02, 'grue libre : touches ← et → = rotation à gauche et à droite (vue du poste)', { l: free.kLeft, r: free.kRight });
  check(free.up1.wy > 0.05 && free.down1.wy < -0.05, 'grue libre : flèche principale Monter / Descendre', { u: free.up1, d: free.down1 });
  check(free.up2.wy > 0.05 && free.down2.wy < -0.05, 'grue libre : flèche secondaire Monter / Descendre', { u: free.up2, d: free.down2 });
  check(free.extOut.reach > 0.05 && free.extIn.reach < -0.05, 'grue libre : rallonges Sortir (portée +) / Rentrer (portée −)', { o: free.extOut, i: free.extIn });
  check(free.winchDown.hookY < -0.1 && free.winchUp.hookY > 0.1, 'grue libre : treuil Descendre / Monter (crochet)', { d: free.winchDown, u: free.winchUp });
  check(free.kUp.wy > 0.05 && free.kWinchDown.hookY < -0.1 && free.kWinchUp.hookY > 0.1, 'grue libre : touches ↑, H et Y', { u: free.kUp, h: free.kWinchDown, y: free.kWinchUp });

  // vue de dessus de la grue libre : avant du camion en haut, côté droit à droite
  const top = await p.evaluate(() => { const f = app.free; f.setCam('dessus'); f.snap = true; for (let i = 0; i < 10; i++) f.update(1 / 30); return __or.shot(); });
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(OUT, 'orientation-grue-dessus.png') });
  check(top.s.avant.y > top.s.arriere.y && top.s.droite.x > top.s.gauche.x, 'grue libre, vue Dessus : avant du camion en haut, côté droit à droite', top);
  await p.evaluate(() => { const f = app.free; f.setCam('poste'); f.snap = true; for (let i = 0; i < 10; i++) f.update(1 / 30); });
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(OUT, 'orientation-grue-poste.png') });

  // accueil : camion-grue qui tourne (capture seulement ; la grue est dépliée du côté droit, slew > 0)
  await p.evaluate(() => app.selectTab('home'));
  await p.waitForTimeout(1500);
  const fig = await p.$('#home-fig');
  if (fig) await fig.screenshot({ path: path.join(OUT, 'orientation-accueil.png') });

  if (errs.length) fail('erreurs JavaScript : ' + errs.join(' | '));
  await b.close();
  console.log(fails ? `\n${fails} échec(s)` : '\nOrientation : tout est correct.');
  process.exit(fails ? 1 : 0);
})();
