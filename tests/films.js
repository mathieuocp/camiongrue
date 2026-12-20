// Test des films de prévention (partie E, src/films.js ; film 4 : src/film-panneaux.js) : le bouton « Voir le film » du cas, le passage
// « Situation dangereuse » (contact avec la ligne électrique), le passage « Méthode sécuritaire » (la grue reste loin
// des fils, la palette est posée au dépôt C), l'écran de fin, le retour à la question du cas, la pause (Espace),
// la sortie (Échap) et le simulateur remis comme avant.
// Usage : node tests/films.js   (Playwright requis : npm i --no-save playwright)
// Les captures d'écran vont dans tests/captures/films-*.png (ignoré par git).
const path = require('path');
const fs = require('fs');
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
const OUT = path.join(__dirname, 'captures');
fs.mkdirSync(OUT, { recursive: true });

let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);
const check = (c, m) => (c ? ok(m) : fail(m));

// fait tourner la scène (1/30 s par pas) jusqu'à la condition, en notant la plus petite distance aux fils du passage
async function stepUntil(p, cond, max = 6000) {
  return p.evaluate(([cond, max]) => {
    const F = app.free, film = app.films, done = new Function('F', 'film', 'return ' + cond);
    const s = window.__fs || (window.__fs = { min: {}, contact: null, fell: false });
    let i = 0;
    for (; i < max && !done(F, film); i++) {
      app.truck.update(1 / 30, 0); F.update(1 / 30);
      if (film.on && film.ph && film.t > 0.3) s.min[film.ph] = Math.min(s.min[film.ph] ?? 99, F.wireD);   // après la mise en place de la scène
      if (film.zap && !s.contact) s.contact = { t: +film.t.toFixed(2), d: +F.wireD.toFixed(3) };
      if (film.zap && film.zap.fell) s.fell = true;
      // charge suspendue : distance au sol jusqu'à l'opérateur (personne sous la charge)
      const L = F.load, O = F.site.operator.g.position;
      if (film.on && film.ph && L && !F.loadRest) s['op_' + film.ph] = Math.min(s['op_' + film.ph] ?? 99, Math.hypot(L.x - O.x, L.z - O.z));
      if (film.fall && film.fall.done) s.landed = { y: +film.fall.L.y.toFixed(2), fell: !!F.site.operator.fallen };
      if (film.on && film.ph) s['t_' + film.ph] = +film.t.toFixed(2);
    }
    return { steps: i, reached: done(F, film), ph: film.ph, t: film.t && +film.t.toFixed(2), s };
  }, [cond, max]);
}
// une image : le film est mis en pause le temps de la capture (la boucle de la page continue de dessiner)
async function shot(p, name) {
  await p.evaluate(() => { if (app.films.on) app.films.paused = true; });
  await p.waitForTimeout(350);
  await p.screenshot({ path: path.join(OUT, `films-${name}.png`) });
  await logImage(p, name);
  await p.evaluate(() => { if (app.films.on) app.films.paused = false; });
}
// FILMS_IMAGES_LOG=1 (tests automatiques) : l'image aussi dans le journal, en JPEG base64 entre deux repères,
// pour la relire sans télécharger les captures
async function logImage(p, name) {
  if (!process.env.FILMS_IMAGES_LOG) return;
  const buf = await p.screenshot({ type: 'jpeg', quality: 55 });
  console.log(`=== IMAGE films-${name}.jpg ===\n${buf.toString('base64')}\n=== FIN IMAGE ===`);
}

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 1366, height: 768 } });
  const p = await ctx.newPage();
  await p.addInitScript(() => localStorage.setItem('camiongrue-tourSeen', 'true'));
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND|fonts\.g|mp3|audio/i.test(m.text())) errs.push(m.text()); });
  await p.goto(URL);
  await p.waitForFunction(() => window.app && window.app.mode, null, { timeout: 20000 });
  // Sécurité en quatre groupes : titres et courts quiz au-dessus des vignettes (images relues dans le journal)
  await p.evaluate(() => { app.selectTab('safety'); app.showSlide('safety', 0); });
  await p.waitForTimeout(500);
  const sg = await p.evaluate(() => ({ g: document.querySelectorAll('#safety .sec-grp').length, t: document.querySelectorAll('#safety .sec-thumb[data-slide]').length, q: document.querySelectorAll('#safety .sec-grp-quiz').length }));
  check(sg.g === 4 && sg.t === 10 && sg.q === 4, `Sécurité : 4 groupes, 10 vignettes, 4 courts quiz (${JSON.stringify(sg)})`);
  await logImage(p, 'securite');
  await p.click('#safety .sec-grp:nth-child(2) .sec-grp-quiz');
  await p.waitForTimeout(300);
  const gq = await p.evaluate(() => app.quiz && app.quiz.qs.length);
  check(gq >= 2 && gq <= 4, `Sécurité : court quiz du groupe « Avant de commencer » (${gq} questions)`);
  await logImage(p, 'securite-quiz');
  await p.evaluate(() => app.backToMenu('safety'));
  await p.evaluate(() => { app.ensure3D(); app.settings.demoVoice = false; app.selectTab('accidents'); app.showCase(app.caseIndex('ligne')); });
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(OUT, 'films-cas.png') });
  await logImage(p, 'films-cas.png'.replace('films-', '').replace('.png', ''));
  check(await p.locator('#case-slide .cg-film').isVisible(), 'Prévention : bouton « Voir le film » dans le cas de la ligne électrique');

  // ---------------------------------------------------------------- passage « Situation dangereuse »
  await p.click('#case-slide .cg-film');
  await p.waitForTimeout(300);
  const st = await p.evaluate(() => ({
    film: document.body.classList.contains('film-on') && !!app.films.on && app.mode === 'free',
    ph: app.films.ph, cap: !document.querySelector('#demo-cap').classList.contains('hidden'),
    hud: getComputedStyle(document.querySelector('#hud-steps')).display,
    segs: document.querySelectorAll('#demo-tl .dtl-seg').length, stops: document.querySelectorAll('#demo-tl .dtl-stop').length,
    lineZ: app.free.site.lineG.position.z, zone: app.free.site.lineZone.visible,
    hooked: !!app.free.load,
  }));
  check(st.film && st.ph === 'bad' && st.cap, 'film ouvert sur « Situation dangereuse », lecteur en bas');
  check(st.hud === 'none', 'panneaux du simulateur cachés pendant le film');
  check(st.segs === 2 && st.stops >= 2, `barre du film : 2 passages, ${st.stops} moments clés`);
  check(st.zone && st.hooked, 'zone de 3 m autour des fils visible, palette accrochée');
  console.log('  début', JSON.stringify(st));
  // films en 1/3 – 2/3 (20 déc. 2026) : à l'horizontale, la phrase et le lecteur à gauche de la scène, sans chevauchement
  await p.waitForTimeout(200);
  const sp = await p.evaluate(() => { const v = app.free.viewRect(), a = document.querySelector('#film-now').getBoundingClientRect(), c = document.querySelector('#demo-cap').getBoundingClientRect(); return { split: document.body.classList.contains('film-split'), view: [v.left, v.width], now: [a.right, a.bottom, a.width], cap: [c.right, c.top] }; });
  check(sp.split && sp.now[0] <= sp.view[0] + 1 && sp.cap[0] <= sp.view[0] + 1 && sp.now[1] <= sp.cap[1] + 1 && sp.view[1] > 1.5 * sp.now[2], `film en 1/3 – 2/3 : texte et lecteur à gauche de la scène (${JSON.stringify(sp)})`);
  let r = await stepUntil(p, 'film.t > 2.5');
  await shot(p, '1-debut');
  r = await stepUntil(p, "film.F.pilot && film.F.pilot.a && /mauvais levier/.test(film.F.pilot.a.cap || '')");
  await stepUntil(p, 'film.t > ' + (r.t + 2.5));
  await shot(p, '1-levier');
  r = await stepUntil(p, 'film.zap && film.zap.t > 0.4');
  await shot(p, '1-contact');
  r = await stepUntil(p, 'film.zap && film.zap.t > 2.2');
  await shot(p, '1-operateur');
  r = await stepUntil(p, "film.ph === 'good'");
  console.log('  passage 1', JSON.stringify(r.s));
  check(r.s.contact && r.s.contact.d < 0.18, `contact avec un fil (${JSON.stringify(r.s.contact)})`);
  check(r.s.fell, 'opérateur électrisé : il tombe du marchepied');

  // ---------------------------------------------------------------- passage « Méthode sécuritaire »
  r = await stepUntil(p, 'film.t > 3');
  await shot(p, '1-bon-debut');
  r = await stepUntil(p, "film.F.pilot && film.F.pilot.a && /pose la palette/.test(film.F.pilot.a.cap || '')");
  await shot(p, '1-bon-depot');
  r = await stepUntil(p, 'film.ended', 9000);
  console.log('  passage 2', JSON.stringify(r.s));
  check(r.reached, 'le bon geste va jusqu\'au bout');
  check(r.s.min.good > 3, `bon geste : la grue reste à plus de 3 m des fils (au plus près ${r.s.min.good && r.s.min.good.toFixed(2)} m)`);
  const pal = await p.evaluate(() => {
    const L = app.free.loads.find((l) => l.def.id === 'plateau-ar');
    return { x: L.x, z: L.z, y: L.y, hooked: !!app.free.load };
  });
  check(Math.abs(pal.x - -1.5) < 2.6 && Math.abs(pal.z - -7.2) < 1.2 && !pal.hooked, `palette posée au dépôt C et décrochée (${pal.x.toFixed(2)}, ${pal.z.toFixed(2)})`);
  await p.waitForTimeout(300);
  check(await p.locator('#demo-end').isVisible(), 'écran de fin : la méthode de travail sécuritaire en résumé');
  await p.screenshot({ path: path.join(OUT, 'films-1-fin.png') });
  await logImage(p, 'films-1-fin.png'.replace('films-', '').replace('.png', ''));
  console.log(`  durées (sans voix, phrases de 0,2 s) : passage 1 ${r.s.t_bad} s, passage 2 ${r.s.t_good} s`);

  // ---------------------------------------------------------------- retour à la question du cas, simulateur remis
  await p.click('#demo-end [data-film="question"]');
  await p.waitForTimeout(400);
  const back = await p.evaluate(() => ({
    off: !document.body.classList.contains('film-on') && !app.films.on && app.mode === 'menu',
    asked: !!document.querySelector('#case-slide.cg-asked'),
    lineZ: app.free.site.lineG.position.z, zone: app.free.site.lineZone.visible,
    seen: !!(app.films.seen && app.films.seen.ligne),
  }));
  check(back.off && back.asked, 'retour à la page Prévention, question du cas ouverte');
  check(back.lineZ === 0 && !back.zone, 'ligne électrique remise à sa place');
  check(back.seen, 'film marqué comme vu');
  await p.screenshot({ path: path.join(OUT, 'films-question.png') });
  await logImage(p, 'films-question.png'.replace('films-', '').replace('.png', ''));
  await p.evaluate(() => app.openSim('libre'));
  await p.waitForTimeout(500);
  const sim = await p.evaluate(() => ({ free: app.mode === 'free' && !app.films.on, loads: app.free.loads.every((l) => l.obj.visible && l.y > -1), hud: getComputedStyle(document.querySelector('#hud-steps')).display }));
  check(sim.free && sim.loads && sim.hud !== 'none', 'simulateur : charges et panneaux revenus');
  await p.evaluate(() => app.selectTab('accidents'));

  // ---------------------------------------------------------------- film 2 : sur le plateau, sous la charge
  await p.evaluate(() => { window.__fs = null; app.showCase(app.caseIndex('fourches')); });
  await p.waitForTimeout(300);
  check(await p.locator('#case-slide .cg-film').isVisible(), 'Prévention : bouton « Voir le film » dans le cas de la fourche à palettes');
  await p.click('#case-slide .cg-film');
  await p.waitForTimeout(300);
  const s2 = await p.evaluate(() => ({ i: app.films.i, ph: app.films.ph, hooked: !!app.free.load, opY: +app.free.site.operator.g.position.y.toFixed(2), lineZ: app.free.site.lineG.position.z, zone: app.free.site.lineZone.visible }));
  check(s2.i === 1 && s2.ph === 'bad' && s2.hooked, 'film 2 ouvert, palette du plateau accrochée');
  check(Math.abs(s2.opY - 1.38) < 0.05, `film 2 : le travailleur est debout sur le plateau (${s2.opY} m)`);
  check(s2.lineZ === 0 && !s2.zone, 'film 2 : ligne à sa place, sans zone');
  await stepUntil(p, 'film.t > 2.5');
  await shot(p, '2-debut');
  r = await stepUntil(p, "film.F.pilot && film.F.pilot.a && /passe au-dessus de lui/.test(film.F.pilot.a.cap || '')");
  await stepUntil(p, 'film.t > ' + (r.t + 3));
  await shot(p, '2-dessus');
  r = await stepUntil(p, 'film.fall && film.fall.t > 0.45');
  await shot(p, '2-chute');
  r = await stepUntil(p, 'film.fall && film.fall.done');
  await stepUntil(p, 'film.t > ' + (r.t + 1.5));
  await shot(p, '2-tombee');
  r = await stepUntil(p, "film.ph === 'good'");
  check(r.reached, 'film 2 : le passage au bon geste arrive');
  console.log('  film 2, passage 1', JSON.stringify(r.s));
  check(r.s.op_bad !== undefined && r.s.op_bad < 0.6, `film 2 : la palette passe au-dessus du travailleur (${r.s.op_bad && r.s.op_bad.toFixed(2)} m)`);
  check(r.s.landed && Math.abs(r.s.landed.y - 1.38) < 0.05 && r.s.landed.fell, `film 2 : la palette accroche le mât et tombe sur le plateau, le travailleur tombe (${JSON.stringify(r.s.landed)})`);
  r = await stepUntil(p, 'film.t > 3');
  const g2 = await p.evaluate(() => ({ opY: +app.free.site.operator.g.position.y.toFixed(2), up: !app.free.site.operator.fallen }));
  check(g2.opY < 0.05 && g2.up, 'film 2, bon geste : l\'opérateur est debout au sol');
  await shot(p, '2-bon-debut');
  r = await stepUntil(p, "film.F.pilot && film.F.pilot.a && /pose la palette/.test(film.F.pilot.a.cap || '')");
  await shot(p, '2-bon-depot');
  r = await stepUntil(p, 'film.ended', 9000);
  console.log('  film 2, passage 2', JSON.stringify(r.s));
  check(r.reached, 'film 2 : le bon geste va jusqu\'au bout');
  check(r.s.op_good > 3, `film 2, bon geste : la palette reste à plus de 3 m de l'opérateur (au plus près ${r.s.op_good && r.s.op_good.toFixed(2)} m)`);
  const pal2 = await p.evaluate(() => { const L = app.free.loads.find((l) => l.def.id === 'plateau-ar'); return { x: L.x, z: L.z, hooked: !!app.free.load }; });
  check(Math.abs(pal2.x - -1.5) < 2.6 && Math.abs(pal2.z - -7.2) < 1.2 && !pal2.hooked, `film 2 : palette posée au dépôt C et décrochée (${pal2.x.toFixed(2)}, ${pal2.z.toFixed(2)})`);
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(OUT, 'films-2-fin.png') });
  await logImage(p, '2-fin');
  console.log(`  film 2, durées (sans voix) : passage 1 ${r.s.t_bad} s, passage 2 ${r.s.t_good} s`);
  await p.click('#demo-end [data-film="menu"]');
  await p.waitForTimeout(300);
  const back2 = await p.evaluate(() => { const O = app.free.site.operator.g.position; return { off: !app.films.on && app.mode === 'menu', rot: app.free.loads.every((l) => !l.obj.rotation.x), opZ: +O.z.toFixed(2) }; });
  check(back2.off && back2.rot && back2.opZ === -1.62, 'film 2 fermé : charges droites, opérateur remis au poste de commande');

  // ---------------------------------------------------------------- film 3 : au poste de commande, la charge vient vers lui
  await p.evaluate(() => { window.__fs = null; app.showCase(app.caseIndex('poste')); });
  await p.waitForTimeout(300);
  check(await p.locator('#case-slide .cg-film').isVisible(), 'Prévention : bouton « Voir le film » dans le cas du poste de commande');
  await p.click('#case-slide .cg-film');
  await p.waitForTimeout(300);
  const s3 = await p.evaluate(() => { const O = app.free.site.operator.g.position; return { i: app.films.i, ph: app.films.ph, hooked: !!app.free.load, opY: +O.y.toFixed(2), opZ: +O.z.toFixed(2) }; });
  check(s3.i === 2 && s3.ph === 'bad' && s3.hooked, 'film 3 ouvert, palette au sol accrochée');
  check(Math.abs(s3.opY - 0.35) < 0.05 && s3.opZ === -1.62, `film 3 : l'opérateur est au poste de commande (${s3.opY} m)`);
  await stepUntil(p, 'film.t > 2.5');
  await shot(p, '3-debut');
  r = await stepUntil(p, "film.F.pilot && film.F.pilot.a && /vient droit sur lui/.test(film.F.pilot.a.cap || '')");
  await stepUntil(p, 'film.t > ' + (r.t + 2.5));
  await shot(p, '3-approche');
  r = await stepUntil(p, "film.F.site.operator.g.rotation.x > 0.1");
  check(r.reached, 'film 3 : la palette coince l\'opérateur contre le poste');
  await stepUntil(p, 'film.t > ' + (r.t + 1.5));
  await shot(p, '3-coince');
  r = await stepUntil(p, "film.ph === 'good'");
  check(r.reached, 'film 3 : le passage à la méthode sécuritaire arrive');
  console.log('  film 3, passage 1', JSON.stringify(r.s));
  check(r.s.op_bad !== undefined && r.s.op_bad < 0.9, `film 3 : la palette arrive sur l'opérateur (${r.s.op_bad && r.s.op_bad.toFixed(2)} m)`);
  r = await stepUntil(p, 'film.t > 3');
  const g3 = await p.evaluate(() => { const O = app.free.site.operator.g.position; return { opY: +O.y.toFixed(2), up: !app.free.site.operator.fallen, rx: app.free.site.operator.g.rotation.x }; });
  check(g3.opY < 0.05 && g3.up && !g3.rx, 'film 3, méthode sécuritaire : l\'opérateur est debout au sol, à l\'avant du camion');
  await shot(p, '3-bon-debut');
  r = await stepUntil(p, "film.F.pilot && film.F.pilot.a && /sur le plateau, puis il la décroche/.test(film.F.pilot.a.cap || '')");
  await shot(p, '3-bon-pose');
  r = await stepUntil(p, 'film.ended', 9000);
  console.log('  film 3, passage 2', JSON.stringify(r.s));
  check(r.reached, 'film 3 : la méthode sécuritaire va jusqu\'au bout');
  check(r.s.op_good > 3, `film 3, méthode sécuritaire : la palette reste à plus de 3 m de l'opérateur (au plus près ${r.s.op_good && r.s.op_good.toFixed(2)} m)`);
  const pal3 = await p.evaluate(() => { const L = app.free.loads.find((l) => l.def.id === 'blocs'); return { x: L.x, y: L.y, z: L.z, hooked: !!app.free.load }; });
  check(Math.abs(pal3.y - 1.38) < 0.06 && pal3.x > -4.9 && pal3.x < 0.25 && Math.abs(pal3.z) < 1.22 && !pal3.hooked, `film 3 : palette posée sur le plateau et décrochée (${pal3.x.toFixed(2)}, ${pal3.y.toFixed(2)}, ${pal3.z.toFixed(2)})`);
  await p.waitForTimeout(300);
  await logImage(p, '3-fin');
  console.log(`  film 3, durées (sans voix) : passage 1 ${r.s.t_bad} s, passage 2 ${r.s.t_good} s`);
  await p.click('#demo-end [data-film="menu"]');
  await p.waitForTimeout(300);
  const back3 = await p.evaluate(() => { const O = app.free.site.operator.g.position; return { off: !app.films.on, rx: app.free.site.operator.g.rotation.x, opZ: +O.z.toFixed(2) }; });
  check(back3.off && !back3.rx && back3.opZ === -1.62, 'film 3 fermé : opérateur remis droit au poste de commande');

  // ---------------------------------------------------------------- film 4 : pile de panneaux, élingue qui glisse (cas « elingues »)
  await p.evaluate(() => { window.__fs = null; app.showCase(app.caseIndex('elingues')); });
  await p.waitForTimeout(300);
  check(await p.locator('#case-slide .cg-film').isVisible(), 'Prévention : bouton « Voir le film » dans le cas des élingues');
  await p.click('#case-slide .cg-film');
  await p.waitForTimeout(300);
  const s4 = await p.evaluate(() => {
    const E = app.films.extra, W = app.free.walker;
    return { i: app.films.i, ph: app.films.ph, hooked: !!E && app.free.load === E.L, y: E && +E.L.y.toFixed(2), deck: E && E.g.visible,
      line: app.free.site.lineG.visible, slings: app.free.slings.some((m) => m.visible), wk: [+W.x.toFixed(2), +W.z.toFixed(2)] };
  });
  check(s4.i === 3 && s4.ph === 'bad' && s4.hooked && s4.y === 0.1, `film 4 ouvert : pile de panneaux accrochée, sur ses madriers (${JSON.stringify(s4)})`);
  check(s4.deck && !s4.line, 'film 4 : semi-remorque en place, ligne électrique cachée');
  await stepUntil(p, 'film.t > 2.5');
  check(!(await p.evaluate(() => app.free.slings.some((m) => m.visible))), 'film 4 : les deux courroies remplacent les 4 brins du simulateur');
  await shot(p, '4-debut');
  r = await stepUntil(p, "film.F.pilot && film.F.pilot.a && /descend la pile vers le plateau/.test(film.F.pilot.a.cap || '')");
  await stepUntil(p, 'film.t > ' + (r.t + 1));
  await shot(p, '4-descente');
  r = await stepUntil(p, 'film.extra.fall');
  check(r.reached, 'film 4 : l\'élingue du bout glisse pendant la descente');
  r = await stepUntil(p, 'film.extra.fall && film.extra.fall.t > 0.6');
  await shot(p, '4-chute');
  r = await stepUntil(p, 'film.extra.hit && film.F.walker.fig.fallen > 0.9');
  await shot(p, '4-projetes');
  const f4 = await p.evaluate(() => {
    const E = app.films.extra;
    return { y: +E.L.y.toFixed(2), turn: +Math.abs(E.pile.rotation.y).toFixed(2), panels: E.flying.map((P) => ({ y: +P.p.position.y.toFixed(2), z: +P.p.position.z.toFixed(2) })), fell: app.free.walker.fig.fallen };
  });
  check(Math.abs(f4.y - 1.45) < 0.03 && f4.turn > 0.2, `film 4 : la pile tombe sur le plateau et tourne (${JSON.stringify(f4)})`);
  check(f4.panels.length === 2 && f4.panels.every((q) => q.y < 0.1 && q.z < -6.65) && f4.fell >= 0.9, 'film 4 : deux panneaux projetés au sol, le travailleur tombe');
  r = await stepUntil(p, "film.ph === 'good'");
  check(r.reached, 'film 4 : le passage à la méthode sécuritaire arrive');
  r = await stepUntil(p, 'film.t > 3');
  const g4 = await p.evaluate(() => { const W = app.free.walker, E = app.films.extra; return { up: !W.fig.fallen, wk: [W.x, W.z], panels: E.panels.every((q) => q.parent === E.pile), x: E.slings.map((s) => s.x) }; });
  check(g4.up && g4.wk[0] < -10.5 && g4.panels && g4.x[0] === -0.6 && g4.x[1] === 0.6, `film 4, méthode sécuritaire : pile refaite, élingues de chaque côté du centre, travailleur hors de la zone (${JSON.stringify(g4)})`);
  await shot(p, '4-bon-debut');
  r = await stepUntil(p, "film.F.pilot && film.F.pilot.a && /se pose droite/.test(film.F.pilot.a.cap || '')");
  await shot(p, '4-bon-descente');
  r = await stepUntil(p, 'film.ended', 9000);
  check(r.reached, 'film 4 : la méthode sécuritaire va jusqu\'au bout');
  const pal4 = await p.evaluate(() => { const E = app.films.panneaux, L = E.L; return { x: L.x, y: L.y, z: L.z, rx: L.obj.rotation.x, ry: L.obj.rotation.y, rz: L.obj.rotation.z, hooked: !!app.free.load }; });
  check(Math.abs(pal4.y - 1.45) < 0.03 && Math.abs(pal4.x - -2.2) < 0.4 && Math.abs(pal4.z - -5.4) < 0.4 && !pal4.rx && !pal4.ry && !pal4.rz && !pal4.hooked, `film 4 : pile posée droite sur le plateau et décrochée (${JSON.stringify(pal4)})`);
  await p.waitForTimeout(300);
  await logImage(p, '4-fin');
  await p.click('#demo-end [data-film="menu"]');
  await p.waitForTimeout(300);
  const back4 = await p.evaluate(() => ({ off: !app.films.on, loads: app.free.loads.every((l) => l.def.id !== 'panneaux'), line: app.free.site.lineG.visible, walker: !app.free.walker.fig.fallen && !Object.prototype.hasOwnProperty.call(app.free.walker, 'update') }));
  check(back4.off && back4.loads && back4.line && back4.walker, `film 4 fermé : semi-remorque et pile retirées, ligne et travailleur remis (${JSON.stringify(back4)})`);

  // ---------------------------------------------------------------- pause (Espace) et sortie (Échap)
  await p.evaluate(() => { app.showCase(app.caseIndex('ligne')); });
  await p.click('#case-slide .cg-film');
  await p.waitForTimeout(300);
  await p.mouse.click(683, 300);
  await p.keyboard.press('Space');
  const paused = await p.evaluate(() => app.films.paused);
  await p.keyboard.press('Escape');
  await p.waitForTimeout(300);
  const closed = await p.evaluate(() => !app.films.on && app.mode === 'menu');
  check(paused, 'Espace met le film en pause');
  check(closed, 'Échap ferme le film');
  await ctx.close();

  // ---------------------------------------------------------------- téléphone à l'horizontale
  const c2 = await b.newContext({ ...devices['iPhone 13 landscape'] });
  const p2 = await c2.newPage();
  await p2.addInitScript(() => localStorage.setItem('camiongrue-tourSeen', 'true'));
  p2.on('pageerror', (e) => errs.push('iPhone : ' + e.message));
  await p2.goto(URL);
  await p2.waitForFunction(() => window.app && window.app.mode, null, { timeout: 20000 });
  await p2.evaluate(() => { app.ensure3D(); app.settings.demoVoice = false; app.films.open(0); });
  await stepUntil(p2, 'film.t > 2.5');
  await shot(p2, 'iphone-paysage');
  const c3 = await b.newContext({ ...devices['iPhone 13'] });
  const p3 = await c3.newPage();
  await p3.addInitScript(() => localStorage.setItem('camiongrue-tourSeen', 'true'));
  await p3.goto(URL);
  await p3.waitForFunction(() => window.app && window.app.mode, null, { timeout: 20000 });
  await p3.evaluate(() => { app.selectTab('safety'); app.showSlide('safety', 4); });
  await p3.waitForTimeout(500);
  await logImage(p3, 'securite-iphone');
  await c3.close();
  const wide = await p2.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  check(!wide, 'iPhone à l\'horizontale : aucun débordement');
  await c2.close();

  // Vérification avant publication (partie G1 de la signature des formations) : Sécurité et Prévention à
  // 1366 × 768 à 150 % dans les trois apparences, à 1920 × 1080, et sur iPhone 13 à la verticale et à l'horizontale.
  // Seulement quand les images vont au journal (FILMS_IMAGES_LOG).
  if (process.env.FILMS_IMAGES_LOG) {
    const G = [['1366-150', { viewport: { width: 1366, height: 768 } }, '1.5', ['nuit', 'classique', 'clair']],
      ['1920', { viewport: { width: 1920, height: 1080 } }, 'auto', ['nuit']],
      ['iphone', { ...devices['iPhone 13'] }, 'auto', ['nuit']],
      ['iphone-paysage', { ...devices['iPhone 13 landscape'] }, 'auto', ['nuit']]];
    for (const [tag, opts, scale, looks] of G) {
      const c = await b.newContext(opts), q = await c.newPage();
      await q.addInitScript(() => localStorage.setItem('camiongrue-tourSeen', 'true'));
      await q.goto(URL);
      await q.waitForFunction(() => window.app && window.app.mode, null, { timeout: 20000 });
      for (const look of looks) {
        for (const tab of ['safety', 'accidents']) {
          await q.evaluate(([look, scale, tab]) => { const a = app; a.settings.look = look; a.settings.scale = scale; a.applyLook(); a.selectTab(tab); if (tab === 'safety') a.showSlide('safety', 1); }, [look, scale, tab]);
          await q.waitForTimeout(500);
          await logImage(q, `g1-${tag}-${look}-${tab}`);
        }
      }
      await c.close();
    }
  }
  await b.close();
  if (errs.length) fail('erreurs dans la page : ' + errs.slice(0, 5).join(' | '));
  console.log(fails ? `\n${fails} échec(s)` : '\nFilms de prévention : tout est bon');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
