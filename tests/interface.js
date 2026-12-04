// Test de l'interface (Playwright) : la formation démarre sans erreur, chaque section s'affiche
// (bureau, téléviseur, iPad, iPhone portrait et paysage), aucun débordement horizontal, le modèle 3D
// s'ouvre, les mouvements respectent l'ordre sécuritaire, et les outils des diapositives calculent juste.
// Usage : npm test   (Playwright requis : npm i --no-save playwright)
// Les captures d'écran vont dans tests/captures/ (ignoré par git).
const path = require('path');
const fs = require('fs');
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
const OUT = path.join(__dirname, 'captures');
fs.mkdirSync(OUT, { recursive: true });
const TABS = ['home', 'theory', 'accidents', 'safety', 'discover', 'signals', 'synth', 'help'];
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
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND|fonts\.g/.test(m.text())) errs.push(m.text()); });
    await p.goto(URL);
    await p.waitForFunction(() => window.app && window.app.mode, null, { timeout: 20000 });
    for (const t of TABS) {
      await p.evaluate((t) => app.selectTab(t), t);
      await p.waitForTimeout(t === 'discover' ? 900 : 250);
      await p.screenshot({ path: path.join(OUT, `${tag}-${t}.png`) });
      const wide = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      if (wide) fail(`${tag} ${t} : débordement horizontal`);
    }
    ok(`${tag} : ${TABS.length} sections affichées`);
    // outils interactifs des diapositives
    await p.evaluate(() => app.selectTab('safety'));
    const tool = await p.evaluate(() => {
      const i = window.app && [...document.querySelectorAll('#safety .sec-thumb[data-slide]')].findIndex((b) => b.title === 'Tableau de charge');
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
    await p.waitForTimeout(2500);
    await p.screenshot({ path: path.join(OUT, `${tag}-modele-travail.png`) });
    if (errs.length) fail(`${tag} : erreurs de la page :\n  ${errs.join('\n  ')}`);
    await ctx.close();
  }
  await b.close();
  if (fails) { console.error(`${fails} problème(s).`); process.exit(1); }
  console.log('Interface conforme.');
})();
