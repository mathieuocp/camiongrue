// Images des cartes des défis (assets/cartes/ex-<id>.jpg, 800 × 450) et des cartes « 3 · Pratiquer »
// (assets/cartes/ex-libre.jpg) à partir de la scène 3D actuelle (édition 1.0 bêta, demande 290 : rendus 3D au lieu
// des plans numérotés, comme le chargeur sur roues).
// Chaque image est prise pendant le plan « Objectif » du défi (src/libre-cam.js) : le camion-grue, la charge et la
// destination dans le même cadre, sans le poste de commande.
// À relancer après toute modification de l'environnement 3D (chantier, camion, charges, personnages) :
// critère « Images des cartes à jour » de la grille de parité.
// Usage : npm run build && node tools/cartes.js [id …]   (Playwright requis : npm i --no-save playwright)
const path = require('path');
const http = require('http');
const fs = require('fs');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const ROOT = path.resolve(__dirname, '..');

// moment de la prise (s) après le départ du défi : le plan Objectif dure environ 4 s
const T = { inspection: 0.6 };

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
const server = http.createServer((q, s) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); s.end(); return; }
  s.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(s);
});

(async () => {
  await new Promise((r) => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/index.html`;
  const only = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 800, height: 450 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.error('Erreur de la page :', e.message));
  await p.addInitScript(() => {
    try {
      localStorage.setItem('camiongrue-tourSeen', 'true');
      localStorage.setItem('camiongrue-settings', JSON.stringify({ look: 'nuit', lookChosen: true, voice: false, demoVoice: false }));
    } catch (e) { /* */ }
  });
  await p.goto(url);
  await p.waitForFunction(() => window.app && window.app.free && window.app.mode);
  await p.addStyleTag({ content: '#free #hud, #free .panel, #free .fr-pad, #side-nav, #menu, #narr-ctl, #narr-dock, #toast, .tour-pop, .tour-card, #m-tabbar, #nav-toggle, .phone-bar { display: none !important; }' });
  const ids = [...(await p.evaluate(() => [...document.querySelectorAll('#ex-list [data-sim]')].map((e) => e.dataset.sim))), 'libre'];
  for (const id of ids) {
    if (only.length && !only.includes(id)) continue;
    await p.evaluate((id) => { const a = window.app; a.settings.demoVoice = false; if (id === 'libre') { a.selectTab('grue'); document.querySelector('#ex-free [data-sim="libre"]').click(); } else a.enterSim(id); }, id);
    await p.waitForTimeout((T[id] || 3.2) * 1000);
    const file = `assets/cartes/ex-${id}.jpg`;
    await p.screenshot({ path: path.join(ROOT, file), type: 'jpeg', quality: 84 });
    console.log('✔', file);
    await p.evaluate(() => window.app.selectTab('grue'));
    await p.waitForTimeout(300);
  }
  await b.close();
  server.close();
})();
