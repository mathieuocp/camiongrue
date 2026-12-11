// Test des gros plans des pièces (Playwright) : pour chaque pièce du catalogue, sur bureau (1366 × 768) et
// sur iPhone 13 (paysage et portrait), le centre de la pièce tombe au centre de la partie de la vue 3D que
// les panneaux ne couvrent pas, la pièce occupe une part raisonnable de cette zone et elle n'est pas masquée
// par une autre pièce. Après une rotation et un zoom, la pièce reste au centre (centre de rotation).
// Vue d'ensemble : le camion-grue entier est centré et remplit la zone.
// Usage : node tests/pieces.js
const { chromium, devices } = require('playwright');
const path = require('path');

const URL = 'file://' + path.join(path.resolve(__dirname, '..'), 'index.html');
const SCREENS = [
  ['bureau', { viewport: { width: 1366, height: 768 } }],
  ['iphone-paysage', { ...devices['iPhone 13 landscape'] }],
  ['iphone', { ...devices['iPhone 13'] }],
];
let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);

// mesure dans la page : écart du centre de la pièce au centre de la partie libre (px), part de la zone
// occupée par la boîte de la pièce, part visible
const MEASURE = `(() => {
  const e = app.explorer, id = e.partId(), F = e.frame(), cam = app.camera;
  cam.updateMatrixWorld();
  const b = e.viewBox(id), V = cam.position.constructor;
  const c = b.getCenter(new V()).project(cam);
  const sx = (c.x * 0.5 + 0.5) * F.vw, sy = (-c.y * 0.5 + 0.5) * F.vh;
  let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
  for (let k = 0; k < 8; k++) { const v = new V(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
  const fill = Math.max((x1 - x0) / 2 * F.vw / F.fr.w, (y1 - y0) / 2 * F.vh / F.fr.h);
  return { id, dx: sx - (F.fr.x + F.fr.w / 2), dy: sy - (F.fr.y + F.fr.h / 2), fw: F.fr.w, fh: F.fr.h, fill, vis: id === 'camion' ? 1 : e.visibleShare(), hits: id === 'camion' ? 99 : e.visibleHits() };
})()`;
const settle = `(() => { const e = app.explorer; Object.assign(app.truck.state, app.truck.target); app.truck.update(0, 0); for (let k = 0; k < 40; k++) e.update(1 / 30); })()`;

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const [tag, opt] of SCREENS) {
    const ctx = await b.newContext(opt);
    const p = await ctx.newPage();
    await p.addInitScript(() => localStorage.setItem('camiongrue-tourSeen', 'true'));   // visite guidée du simulateur : pas pendant les tests
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(URL);
    await p.waitForFunction(() => window.app && window.app.mode, null, { timeout: 30000 });
    await p.evaluate(() => { app.selectTab('discover'); app.explorer.setFilter('all'); });
    await p.waitForTimeout(800);
    const order = await p.evaluate(() => app.explorer.order());
    const bad = [];
    for (const i of [-1, ...order]) {
      await p.evaluate((i) => { const e = app.explorer; if (i < 0) e.overview(); else e.select(i); e.snap = true; }, i);
      await p.evaluate(settle);
      const m = await p.evaluate(MEASURE);
      const tol = Math.max(6, 0.06 * Math.min(m.fw, m.fh));
      const whole = m.id === 'camion';
      if (Math.abs(m.dx) > tol || Math.abs(m.dy) > tol) bad.push(`${m.id} : pas au centre (${Math.round(m.dx)}, ${Math.round(m.dy)} px)`);
      if (m.fill < (whole ? 0.55 : 0.2) || m.fill > (whole ? 1.3 : 0.75)) bad.push(`${m.id} : taille ${m.fill.toFixed(2)} de la zone libre`);
      // masquée : moins de la moitié des points de la pièce visibles ET presque aucun rayon de l'écran ne la touche
      // (les pièces minces, câble et boyaux, se vérifient par les points)
      if (m.vis < 0.5 && m.hits < 6) bad.push(`${m.id} : masquée (${Math.round(m.vis * 100)} % des points, ${m.hits} rayons)`);
      if (m.fw < 120 || m.fh < 80) bad.push(`${m.id} : zone libre trop petite (${Math.round(m.fw)} × ${Math.round(m.fh)})`);
      // rotation et zoom : la pièce reste au centre
      if (i === order[Math.floor(order.length / 2)] || whole) {
        await p.evaluate(() => { const o = app.explorer.orbit; o.yaw += 0.6; o.pitch += 0.15; o.dist *= 0.7; app.explorer.userZoom = true; app.explorer.userRot = true; });
        await p.evaluate(settle);
        const r = await p.evaluate(MEASURE);
        if (Math.abs(r.dx) > tol || Math.abs(r.dy) > tol) bad.push(`${r.id} : après rotation et zoom, pas au centre (${Math.round(r.dx)}, ${Math.round(r.dy)} px)`);
      }
    }
    if (bad.length) bad.forEach((x) => fail(`${tag} ${x}`));
    else ok(`${tag} : ${order.length} pièces et vue d'ensemble centrées, bien cadrées, non masquées`);
    if (errs.length) fail(`${tag} : erreurs ${errs.join(' | ')}`);
    await ctx.close();
  }
  await b.close();
  console.log(fails ? `\n${fails} problème(s).` : '\nPièces : cadrage correct.');
  process.exit(fails ? 1 : 0);
})();
