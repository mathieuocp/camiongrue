// Test du simulateur de la grue (Playwright) : page d'entrée (4 cartes, défis par niveau, étoiles), 5 caméras, opérateur au poste,
// exercice « Palette au DÉPÔT A » fait du début à la fin (pilote automatique), démonstration d'une mission (src/pilote.js), gros plans sur chaque bon geste et chaque écart (demande 283), fautes notées (ligne électrique,
// travailleur dans la zone), narration de la démonstration jamais coupée et bandeau compact sur téléphone (demande 282), plan « Objectif » (demande 277, départ seulement ; nouvelle destination : demande 281), mode Classe sans points (demande 276), plan du chantier. Captures : tests/captures/simulateur-*.png
// Usage : node tests/simulateur.js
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
const check = (cond, m, info) => (cond ? ok(m) : fail(`${m}${info ? ' — ' + JSON.stringify(info) : ''}`));

// pilote automatique (dans la page) : place la tête de flèche au-dessus d'un point, fait tourner la physique
const HELPERS = `
  window.__ap = {
    f: app.free, S: app.truck.state,
    run(n) { for (let i = 0; i < n; i++) this.f.update(1 / 30); },
    solve(x, z, h) {
      const f = this.f, s = Math.atan2(z, 0.95 - x);
      let best = null, be = 1e9;
      for (let a1 = -0.2; a1 <= 1.3; a1 += 0.05) for (let a2 = -2.7; a2 <= 0.3; a2 += 0.05) for (let ext = 0; ext <= 1; ext += 0.1) {
        const st = { ...this.S, slew: s, a1, a2, ext }, t = f.tipOf(st), e = Math.hypot(t.x - x, t.z - z) + 0.15 * Math.abs(t.y - h);
        if (e < be) { be = e; best = { slew: s, a1, a2, ext }; }
      }
      return best;
    },
    // va vers l'état st en n images (interpolation), la physique tourne à chaque image
    move(st, n) {
      const S = this.S, T = app.truck.target, a = { ...S };
      for (let i = 1; i <= n; i++) {
        for (const k in st) { S[k] = a[k] + (st[k] - a[k]) * i / n; T[k] = S[k]; }
        this.f.update(1 / 30);
      }
    },
    over(L) { const t = this.f.tipOf(this.S); return Math.hypot(t.x - L.x, t.z - L.z); },
    hookTo(id) {
      const f = this.f, L = f.loads.find((l) => l.def.id === id);
      this.move({ drop: 0.6 }, 30);
      this.move(this.solve(L.x, L.z, L.y + L.h + 4.5), 120);
      const tip = f.tipOf(this.S);
      this.move({ drop: tip.y - (L.y + L.h + 0.15 + 0.73) }, 60);
      this.run(90);
      f.action('hook');
      this.run(2);
      return f.load && f.load.def.id;
    },
    lift(dz = 0.6) { this.move({ drop: this.S.drop - dz }, 60); this.run(30); },
    carry(x, z) { const f = this.f, tip = f.tipOf(this.S); this.move(this.solve(x, z, tip.y), 300); this.run(150); },
    lower() { for (let i = 0; i < 400 && !this.f.loadRest; i++) { this.S.drop += 0.01; app.truck.target.drop = this.S.drop; this.f.update(1 / 30); } this.run(10); },
  };`;

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 810 } });
  await p.addInitScript(() => localStorage.setItem('camiongrue-tourSeen', 'true'));   // visite guidée du simulateur : pas pendant les tests
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(URL);
  await p.waitForFunction(() => window.app && app.mode, null, { timeout: 30000 });
  // ---------------------------------------------------------------- page d'entrée (demande 266, comme le chariot)
  await p.evaluate(() => { app.store.set('freeEx', {}); app.selectTab('grue'); });
  await p.waitForTimeout(600);
  const page = await p.evaluate(() => ({
    mode: app.mode, shown: document.querySelector('#tab-grue').classList.contains('active'),
    kicks: [...document.querySelectorAll('#ex-free .choice-card .free-kick')].map((e) => e.textContent),
    groups: [...document.querySelectorAll('#ex-list .lvl-group .lvl-t')].map((e) => e.textContent),
    defis: [...document.querySelectorAll('#ex-list .defi-card')].map((e) => e.dataset.sim),
    stars: document.querySelectorAll('#ex-list .defi-stars i.on').length,
  }));
  await p.screenshot({ path: path.join(OUT, 'simulateur-page.png') });
  check(page.mode === 'menu' && page.shown, 'page Simulateur : page du menu, la grue n\'est pas ouverte', page);
  check(page.kicks.join('|') === 'Regarder d\'abord|1 · Découvrir|2 · Apprendre|3 · Pratiquer', 'page Simulateur : 4 cartes dans l\'ordre du chariot', page);
  check(page.defis.join(',') === 'inspection,palette,limiteur,livraison,ligne,pieton' && page.groups.length === 2 && /★ 0 \/ 9/.test(page.groups[0]), 'défis par niveau (Débutant, Intermédiaire), ordre de progression gardé, ★ 0 / 9', page);
  // étoiles, mode Individuel seulement (demandes 275 et 276) : défi terminé = 1 ★, 75 = 2 ★, 95 = 3 ★, sans seuil de réussite
  const st = await p.evaluate(() => {
    app.setLevel('decouvre');
    app.store.set('freeEx', { inspection: 96, palette: 86, limiteur: 40, livraison: 70 }); app.markDefis();
    const n = (id) => document.querySelectorAll(`#ex-list [data-sim="${id}"] .defi-stars i.on`).length;
    const vis = (e) => !!e && getComputedStyle(e).display !== 'none';
    const r = { inspection: n('inspection'), palette: n('palette'), limiteur: n('limiteur'), livraison: n('livraison'), lvl: document.querySelector('#ex-list .lvl-t span').textContent,
      starsShown: vis(document.querySelector('#ex-list .defi-stars')) };
    // mode Classe : aucune étoile ni compteur ; le crochet « fait » reste
    app.setLevel('enseignant');
    r.cls = { stars: document.querySelectorAll('#ex-list .defi-stars i.on').length, starsShown: vis(document.querySelector('#ex-list .defi-stars')), countShown: vis(document.querySelector('#ex-list .lvl-t span')),
      mark: vis(document.querySelector('#ex-list [data-sim="palette"] .seen-mark')) };
    app.store.set('freeEx', {}); app.store.set('freeExDone', {}); app.markDefis();
    return r;
  });
  check(st.inspection === 3 && st.palette === 2 && st.limiteur === 1 && st.livraison === 1 && st.lvl === '★ 6 / 9' && st.starsShown, 'mode Individuel : étoiles des défis, sans seuil (défi terminé = 1 ★)', st);
  check(!st.cls.stars && !st.cls.starsShown && !st.cls.countShown && st.cls.mark, 'mode Classe : aucune étoile ni compteur ; crochet sur les défis faits (demande 276)', st.cls);
  // chaque carte lance la bonne chose
  const cards = await p.evaluate(async () => {
    const f = () => app.free, r = {}, back = () => app.selectTab('grue'), click = (sel) => document.querySelector(sel).click();
    app.settings.demoVoice = false;
    click('#ex-free [data-sim="demo"]'); r.demo = app.mode === 'free' && !!f().pilot && f().ex.id === 'palette'; back();
    r.backPage = app.mode === 'menu' && !f().pilot;
    click('#ex-free [data-sim="libre"]'); r.libre = app.mode === 'free' && !f().ex && !f().pilot; back();
    // défi : inspection en cartes (4 par rangée), résultat, fiche de départ en images, puis la grue (demande 270)
    click('#ex-list [data-sim="ligne"]');
    r.insp = app.mode === 'depart' && !document.querySelector('#inspection').classList.contains('hidden');
    click('#insp-submit');
    const tops = [...document.querySelectorAll('#insp-list .ic')].map((c) => Math.round(c.getBoundingClientRect().top));
    r.cards = tops.length; r.rows = new Set(tops).size; r.art = document.querySelectorAll('#insp-list .ic .ic-svg').length;
    // chaque page de cartes : tout conforme, puis Suivant, jusqu'au résultat
    for (let i = 0; i < 6 && !document.querySelector('#insp-list .insp-verdict'); i++) {
      document.querySelectorAll('#insp-list .ic .choice button[data-v="ok"]').forEach((x) => x.click());
      click('#insp-submit');
    }
    r.result = !!document.querySelector('#insp-list .insp-verdict') && !/points?\b|score|\(−/i.test(document.querySelector('#inspection').textContent);
    click('#insp-submit');
    const bf = document.querySelector('#brief');
    r.brief = !bf.classList.contains('hidden') && !!bf.querySelector('#brief-img svg') && !!bf.querySelector('#brief-keys svg') && !bf.querySelector('table') && !/points?\b|score/i.test(bf.textContent);
    click('#brief-go'); r.defi = app.mode === 'free' && f().ex && f().ex.id === 'ligne'; back();
    click('#ex-free [data-goto-defis]'); r.goto = app.mode === 'menu';
    click('#ex-free [data-sim="tour"]');
    await new Promise((res) => setTimeout(res, 400));
    r.tour = app.mode === 'free' && app.tour.on && !f().ex;
    for (let i = 0; i < 8 && app.tour.on; i++) app.tour.go(1);
    r.afterTour = !app.tour.on && f().ex && f().ex.id === 'inspection' && !document.querySelector('#fr-insp');
    back();
    return r;
  });
  check(cards.demo && cards.backPage, 'carte « Regarder d\'abord » : démonstration de la mission ; retour à la page', cards);
  check(cards.tour && cards.afterTour, 'carte « 1 · Découvrir » : visite guidée de l\'écran, puis le premier défi', cards);
  check(cards.insp && cards.cards === 4 && cards.rows === 1 && cards.art === 4 && cards.result, 'défi : inspection avant utilisation en cartes dessinées (4 par rangée), résultat sans points', cards);
  check(cards.brief, 'défi : fiche de départ en images (plan, commandes dessinées, sans tableau de touches ni score)', cards);
  check(cards.goto && cards.libre && cards.defi, 'cartes « 2 · Apprendre » (défile vers les défis), « 3 · Pratiquer » (pratique libre) et carte d\'un défi', cards);

  await p.evaluate(() => app.openSim('libre'));
  await p.waitForTimeout(1200);
  await p.evaluate(HELPERS);

  // ---------------------------------------------------------------- caméras
  await p.evaluate(() => app.free.startEx('palette'));
  const cams = await p.evaluate(() => {
    const f = app.free, out = {};
    Object.assign(__ap.S, { slew: 1.35, a1: 0.7, a2: -0.6, ext: 0.3, drop: 3 }); Object.assign(app.truck.target, __ap.S);
    for (const c of ['cameraman', 'poste', 'crochet', 'orbite', 'dessus']) {
      f.setCam(c); f.cams.blend = null; f.snap = true; __ap.run(60);
      const p = app.camera.position;
      out[c] = { x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2), head: f.site.operator.headG.visible, on: document.querySelector(`#free [data-cam="${c}"]`).classList.contains('on') };
    }
    return out;
  });
  const ks = Object.values(cams);
  check(ks.every((c) => Number.isFinite(c.x + c.y + c.z) && c.on), '5 caméras : position valide, bouton actif', cams);
  check(new Set(ks.map((c) => `${c.x}|${c.z}`)).size === 5, '5 caméras : 5 points de vue différents', cams);
  check(cams.poste.z < -1.5 && cams.poste.y > 2 && !cams.poste.head, 'vue Poste : yeux de l\'opérateur, côté gauche (-z), tête masquée', cams.poste);
  check(cams.dessus.y > 20, 'vue Dessus : au-dessus du chantier', cams.dessus);

  // opérateur : les mains sur les pommeaux de 2 leviers
  const op = await p.evaluate(() => {
    const f = app.free, g = f.site.operator.g, V = app.camera.position.constructor;
    g.updateMatrixWorld(true);
    const hands = [];
    for (const h of f.site.operator.hands) hands.push(h.getWorldPosition(new V()));   // mains du personnage commun (src/personnage.js)
    const knobs = app.truck.levers.map((l) => l.localToWorld(new V(0, 0.4, 0)));
    return hands.map((h) => Math.min(...knobs.map((k) => k.distanceTo(h))));
  });
  check(op.length === 2 && op.every((d) => d < 0.08), 'opérateur au poste : les 2 mains sur des pommeaux de leviers', op);

  // ---------------------------------------------------------------- prochaine destination (demande 273)
  // Caméraman : la destination reste dans la partie libre de la vue (entre les panneaux) ; flèche au-dessus de la
  // cible et chevrons au sol tournés vers elle
  const dest = await p.evaluate(async () => {
    const f = app.free; f.setCam('cameraman'); f.cams.blend = null;
    Object.assign(__ap.S, { slew: -1.2 }); Object.assign(app.truck.target, __ap.S); __ap.run(90);   // crochet loin de la cible
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    __ap.run(30);
    const t = f.targetList[0], v = f.viewRect(), q = new (app.camera.position.constructor)(t.x, (t.y || 0) + 0.2, t.z).project(app.camera);
    const x = v.left + (q.x + 1) / 2 * v.width, y = v.top + (1 - q.y) / 2 * v.height;
    const r = (id) => document.getElementById(id).getBoundingClientRect();
    const covered = ['hud-steps', 'hud-bl', 'hud-tr', 'ctrl-card', 'map-panel', 'hud-dash'].filter((id) => { const b = r(id); return x > b.left && x < b.right && y > b.top && y < b.bottom; });
    return { x: Math.round(x), y: Math.round(y), covered, inView: x > v.left && x < v.left + v.width && y > v.top && y < v.top + v.height, arrow: f.site.targets.items[0].arrow.visible, chev: f.site.targets.chev.visible, d: +Math.hypot(f.focus().x - t.x, f.focus().z - t.z).toFixed(1) };
  });
  check(dest.inView && !dest.covered.length, 'Caméraman : la prochaine destination est dans la vue, hors des panneaux', dest);
  check(dest.arrow && dest.chev, 'prochaine destination : flèche au-dessus de la cible et chevrons au sol', dest);

  // ---------------------------------------------------------------- exercice « Palette au DÉPÔT A »
  const ex = await p.evaluate(() => {
    const f = app.free, out = {};
    f.setCam('cameraman');
    out.hook = __ap.hookTo('blocs'); out.s1 = f.stepI;
    __ap.lift(0.6); out.s2 = f.stepI; out.y = f.load && +f.load.y.toFixed(2);
    __ap.carry(-0.6, 8.8); out.s3 = f.stepI;
    __ap.lower(); f.action('hook'); __ap.run(10);
    out.done = f.done; out.score = f.score(); out.faults = Object.keys(f.faults);
    out.over = !document.querySelector('#fr-over').classList.contains('hidden');
    out.title = document.querySelector('#fr-over-t').textContent;
    out.verdict = /réussi|reprendre|échec|objectif atteint/i.test(document.querySelector('#fr-over').textContent);
    out.stored = (app.store.get('freeEx', {}) || {}).palette !== undefined;
    out.noScore = !document.querySelector('#score') && !/points? sur|score|\(−\d/i.test(document.querySelector('#fr-over').textContent + document.querySelector('#free #hud').textContent);
    return out;
  });
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(OUT, 'simulateur-bilan.png') });
  check(ex.hook === 'blocs' && ex.s1 === 1, 'exercice Palette : palette accrochée, étape 2', ex);
  check(ex.s2 === 2 && ex.y > 0.2, 'exercice Palette : palette levée de plus de 20 cm, étape 3', ex);
  check(ex.s3 === 3, 'exercice Palette : palette au-dessus du DÉPÔT A, étape 4', ex);
  check(ex.done && ex.over && ex.title === 'Défi terminé' && !ex.verdict, 'exercice Palette : terminé, bilan « Défi terminé », sans verdict ni seuil (demande 275)', ex);
  check(!ex.stored, 'mode Classe : aucune note gardée au défi terminé (demande 276)', ex);
  check(ex.noScore, 'simulateur sans score affiché : ni panneau Score, ni points au bilan (demande 271)', ex);

  // ---------------------------------------------------------------- ligne électrique (faute grave)
  const ln = await p.evaluate(() => {
    const f = app.free;
    f.startEx('ligne');
    __ap.move({ drop: 0.5 }, 20);
    __ap.move(__ap.solve(-0.5, -9.2, 8.4), 150);
    return { d: +f.wireD.toFixed(2), fault: !!f.faults.ligne, grave: f.faults.ligne && f.faults.ligne.grave, what: f.cams.what, shot: (f.cams.shots || []).length > 0 };
  });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: path.join(OUT, 'simulateur-ligne.png') });
  check(ln.d < 3 && ln.fault && ln.grave, 'ligne électrique : à moins de 3 m des fils = faute grave', ln);
  check(!ln.shot, 'ligne électrique (défi) : aucun gros plan, la caméra ne bouge pas (demandes 281 et 283)', ln);
  check((ln.what || []).includes('ligne'), 'Caméraman : montre la ligne électrique quand la grue s\'en approche', ln);

  // ---------------------------------------------------------------- travailleur dans la zone
  const pd = await p.evaluate(() => {
    const f = app.free, out = {};
    f.startEx('pieton');
    out.hook = __ap.hookTo('bac');
    __ap.lift(0.6);
    out.mode = f.walker.mode;
    for (let i = 0; i < 900 && !f.walker.inZone(); i++) __ap.run(1);
    __ap.run(60);
    out.inZone = f.walker.inZone(); out.step = f.stepI;
    // la grue bouge pendant que le travailleur est dans la zone : faute
    const tip = f.tipOf(__ap.S); __ap.move(__ap.solve(-2, 9, tip.y), 90);
    out.fault = !!f.faults['pieton-mouv']; out.what = f.cams.what;
    out.shot = (f.cams.shots || []).length > 0;
    // trajet crédible (demande 283) : il va à la vitre du chauffeur, tend le bon de livraison, puis ressort
    for (let i = 0; i < 900 && !f.walker.handing; i++) __ap.run(1);
    const C = { x: -2.95 + 1.85 / 2, z: 4.5 };
    out.hand = f.walker.handing; out.paper = f.walker.paper.visible; out.toCab = +Math.hypot(f.walker.x - (-1.75), f.walker.z - 3.85).toFixed(2);
    out.cabGap = +(C.z - f.walker.z).toFixed(2);
    return out;
  });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: path.join(OUT, 'simulateur-pieton.png') });
  check(pd.hook === 'bac' && pd.mode === 'enter' && pd.inZone && pd.step === 2, 'travailleur : il entre dans la zone quand la charge décolle ; étape « Arrêtez »', pd);
  check(pd.fault, 'travailleur dans la zone : mouvement de la grue = faute', pd);
  check(!pd.shot, 'travailleur dans la zone (défi) : aucun gros plan, la caméra ne bouge pas (demandes 281 et 283)', pd);
  check(pd.hand && pd.paper && pd.toCab < 0.1 && pd.cabGap > 0.3 && pd.cabGap < 1, 'travailleur : trajet crédible, il remet le bon de livraison au chauffeur à la vitre de la cabine (demande 283)', pd);

  // ---------------------------------------------------------------- démonstration d'une mission (src/pilote.js)
  // le pilote fait seul l'exercice « Palette au DÉPÔT A » : aucune faute, aucun contact, palette posée, pas de surcharge
  const demo = await p.evaluate(() => {
    const f = app.free, out = { pct: 0, caps: 0 };
    app.settings.demoVoice = false;
    app.openSim('demo');
    out.on = !!f.pilot && document.body.classList.contains('auto-demo');
    out.holds = f.pilot.plan.filter((a) => a.shot).map((a) => a.hold || 0);
    out.waits = f.pilot.plan.filter((a) => a.wait !== undefined).map((a) => a.wait);
    const cap0 = f.autoCaption.bind(f); f.autoCaption = (a) => { out.caps++; cap0(a); };
    for (let i = 0; i < 9000 && f.pilot; i++) {
      app.truck.update(1 / 30, 0); f.update(1 / 30);
      if (f.load && !f.loadRest) out.pct = Math.max(out.pct, f.evalState(app.truck.state).pct);
    }
    f.autoCaption = cap0;
    const L = f.loads.find((l) => l.def.id === 'blocs'), D = { x: -0.6, z: 8.8 };
    Object.assign(out, { end: !f.pilot, step: f.stepI, score: f.score(), faults: Object.keys(f.faults), hits: f.hits.length, hooked: !!f.load,
      L: [+L.x.toFixed(2), +L.y.toFixed(2), +L.z.toFixed(2)], dist: +Math.hypot(L.x - D.x, L.z - D.z).toFixed(2),
      over: !document.querySelector('#fr-over').classList.contains('hidden') && document.querySelector('#fr-over').classList.contains('demo'),
      best: (app.store.get('freeEx', {}) || {}).palette, pct: +out.pct.toFixed(2),
      shots: (f.cams.shots || []).slice() });
    return out;
  });
  await p.screenshot({ path: path.join(OUT, 'simulateur-demo.png') });
  check(demo.on && demo.end && demo.over, 'démonstration : la grue fait la mission seule, bilan « Démonstration terminée »', demo);
  check(demo.step === 4 && !demo.hooked && demo.L[1] < 0.02 && demo.dist < 1, 'démonstration : palette posée et décrochée dans le DÉPÔT A, toutes les étapes validées', demo);
  check(demo.score === 100 && !demo.faults.length && !demo.hits, 'démonstration : aucun écart, aucun contact', demo);
  check(demo.pct > 0.1 && demo.pct < 0.9, 'démonstration : charge sous 90 % de la capacité (pas de surcharge)', demo);
  check(demo.caps >= 8, 'démonstration : chaque geste est expliqué (phrases)', demo);
  check(['patin', 'crochet', 'essai', 'pose'].every((n, i) => demo.shots[i] === n), 'démonstration : gros plan sur chaque bon geste, dans l\'ordre (patins sur le calage, crochet, essai à 15 cm, pose) — demande 283', demo.shots);
  check(demo.holds.every((h) => h > 0 && h <= 3.5) && demo.waits.every((w) => w <= 1.2), 'démonstration : gros plans de 3,5 s au plus, pauses de 1,2 s au plus (droit au fait)', { holds: demo.holds, waits: demo.waits });

  // ---------------------------------------------------------------- démonstration : narration toujours complète (demande 282)
  // voix lente simulée (12 s par phrase, en temps du simulateur) : aucune phrase n'est coupée sans action de la personne,
  // la fenêtre « Démonstration terminée » attend la fin de la dernière phrase ; Continuer ne fait pas reculer le temps
  const slow = await p.evaluate(() => {
    const f = app.free, nr = app.narrator, out = { cuts: [], said: 0 };
    app.settings.demoVoice = true;
    app.openSim('demo');
    let until = -1, user = false;
    const speak = (t) => { if (f.time < until && !user) out.cuts.push({ t: +f.time.toFixed(1), say: String(t).slice(0, 40) }); until = f.time + 12; out.said++; };
    Object.defineProperty(nr, 'speaking', { configurable: true, get: () => f.time < until });
    nr.prepare = () => {}; nr.sayAll = (ts) => speak(ts[0]); nr.say = (t) => speak(t);
    nr.stop = () => { if (f.time < until && !user) out.cuts.push({ t: +f.time.toFixed(1), stop: true }); until = -1; };
    const end0 = f.autoEnd.bind(f);
    f.autoEnd = () => { if (out.endAt === undefined) { out.endAt = f.time; out.lastUntil = until; } end0(); };
    let caps = 0;
    for (let i = 0; i < 30000 && f.pilot; i++) {
      app.truck.update(1 / 30, 0); f.update(1 / 30);
      const shown = f.pilot && f.pilot.a && f.pilot.a.cap && f.pilot.shown;
      // 3e phrase : la personne touche Continuer pendant que la voix parle
      if (shown && f.pilot.i !== out.capI) { out.capI = f.pilot.i; caps++; }
      if (caps === 3 && out.go === undefined && f.time < until) {
        const b = { t: f.time, i: f.pilot.i, slew: app.truck.state.slew };
        user = true; document.querySelector('#auto-cap-go').click(); user = false;
        for (let k = 0; k < 60; k++) { app.truck.update(1 / 30, 0); f.update(1 / 30); }
        out.go = { dt: +(f.time - b.t).toFixed(2), di: f.pilot.i - b.i, dslew: +(app.truck.state.slew - b.slew).toFixed(3) };
      }
    }
    f.autoEnd = end0;
    for (const k of ['speaking', 'prepare', 'sayAll', 'say', 'stop']) delete nr[k];
    app.settings.demoVoice = false;
    out.over = !document.querySelector('#fr-over').classList.contains('hidden');
    out.end = !f.pilot;
    out.endAt = +(out.endAt || 0).toFixed(2); out.lastUntil = +(out.lastUntil || 0).toFixed(2);
    return out;
  });
  check(slow.end && slow.over && slow.said >= 8, 'démonstration (voix lente) : la mission se termine, bilan affiché', slow);
  check(slow.endAt >= slow.lastUntil, 'démonstration (voix lente) : « Démonstration terminée » attend la fin de la dernière phrase', slow);
  check(!slow.cuts.length, 'démonstration (voix lente) : aucune phrase coupée sans action de la personne', slow.cuts);
  check(slow.go && slow.go.dt > 1.9 && slow.go.di >= 0 && slow.go.dslew >= -0.001, 'démonstration : Continuer reprend de l\'instant présent, sans retour en arrière', slow.go);

  // téléphone à l'horizontale : la phrase est un bandeau compact posé sur le panneau Communication, hors du centre de la scène
  {
    const ctx = await b.newContext({ ...devices['iPhone 13 landscape'] });
    const ph = await ctx.newPage();
    await ph.addInitScript(() => localStorage.setItem('camiongrue-tourSeen', 'true'));
    ph.on('pageerror', (e) => errs.push(e.message));
    await ph.goto(URL);
    await ph.waitForFunction(() => window.app && app.mode, null, { timeout: 30000 });
    await ph.evaluate(() => { app.settings.demoVoice = false; app.openSim('demo'); });
    await ph.waitForFunction(() => app.free && app.free.pilot, null, { timeout: 30000 });
    const cap = await ph.evaluate(() => {
      const f = app.free;
      f.paused = true;
      f.autoCaption(f.pilot.plan.find((a) => a.cap && /tourne la grue/.test(a.cap)));
      return null;
    });
    await ph.waitForTimeout(400);
    const r = await ph.evaluate(() => {
      const e = document.querySelector('#auto-cap'), q = e.getBoundingClientRect(), W = innerWidth, H = innerHeight;
      const mid = { l: W / 3, r: 2 * W / 3, t: H / 3, b: 2 * H / 3 };
      const btn = document.querySelector('#auto-cap-go').getBoundingClientRect();
      return { shown: getComputedStyle(e).display !== 'none', W, H, l: q.left, t: q.top, w: q.width, h: q.height, compact: e.classList.contains('compact'),
        center: q.left < mid.r && q.right > mid.l && q.top < mid.b && q.bottom > mid.t, hpct: +(q.height / H).toFixed(2), btnH: btn.height,
        badge: getComputedStyle(e.querySelector('.auto-badge')).display, dock: getComputedStyle(document.querySelector('#hud-steps')).visibility };
    });
    await ph.screenshot({ path: path.join(OUT, 'simulateur-demo-telephone.png') });
    check(r.shown && r.compact && !r.center && r.hpct < 0.25 && r.btnH <= 40 && r.badge === 'none', 'démonstration sur téléphone : bandeau compact hors du centre de la scène (moins de 25 % de la hauteur), petits boutons', r);
    await ctx.close();
  }

  // ---------------------------------------------------------------- plan « Objectif » (demande 277)
  // au début d'un défi : la caméra cadre ce qui se déplace et la destination dans la partie libre de l'écran (aucun
  // élément affiché dessus), environ 3 s, puis revient à la vue de conduite ; une commande l'interrompt
  const OBJ_CHECK = `(() => {
    const f = app.free, v = f.viewRect(), V = app.camera.position.constructor;
    app.camera.updateMatrixWorld();
    const pts = f.objPts().filter((q, i) => i % 2 === 0).map((q) => { const s = q.clone().project(app.camera); return { x: v.left + (s.x + 1) / 2 * v.width, y: v.top + (1 - s.y) / 2 * v.height }; });
    const els = [...document.querySelectorAll('#free #hud > *'), document.querySelector('#tour .tour-card')].filter((e) => e && e.offsetParent !== null && getComputedStyle(e).display !== 'none' && (e.closest('#tour') ? app.tour.on : true));
    const covered = [];
    for (const q of pts) for (const e of els) { const b = e.getBoundingClientRect(); if (q.x > b.left && q.x < b.right && q.y > b.top && q.y < b.bottom) covered.push(e.id || e.className); }
    const inView = pts.every((q) => q.x > v.left && q.x < v.left + v.width && q.y > v.top && q.y < v.top + v.height);
    return { n: pts.length, inView, covered, k: f.cams.obj ? +f.cams.obj.k.toFixed(2) : null };
  })()`;
  await p.evaluate(() => { app.free.startEx('palette'); app.free.layoutKey = null; });
  await p.waitForTimeout(300);
  const ob1 = await p.evaluate(`(() => { __ap.run(45); return ${OBJ_CHECK}; })()`);
  await p.screenshot({ path: path.join(OUT, 'simulateur-objectif.png') });
  const ob2 = await p.evaluate(() => { __ap.run(120); return { off: !app.free.cams.obj }; });
  const ob3 = await p.evaluate(() => {
    const f = app.free; f.startEx('palette'); __ap.run(20);
    const on = !!f.cams.obj; f.hold = { slew: 1 }; __ap.run(1); f.hold = {};
    const out = f.cams.obj ? f.cams.obj.out !== null : true; __ap.run(35);
    return { on, out, off: !f.cams.obj };
  });
  // étape suivante : nouvelle destination = pas de plan Objectif (demande 281) ; message avec pictogramme, cible du
  // plan qui pulse plus fort, consigne mise en évidence
  const ob4 = await p.evaluate(() => {
    const f = app.free; f.startEx('palette'); __ap.run(130); const before = !!f.cams.obj; __ap.hookTo('blocs'); __ap.lift(0.6);
    // le message peut déjà être passé à l'historique (un conseil le remplace dans l'emplacement unique)
    const m = document.querySelector('#fr-msg'), log = (f.log || []).map((L) => L.t);
    return { before, step: f.stepI, on: !!f.cams.obj, t: f.targetList[0] && f.targetList[0].label,
      msg: [m.textContent.trim(), ...log].find((x) => /Prochaine destination/.test(x)) || m.textContent.trim(),
      ico: f.destIcoShown === 'target',
      hl: !!document.querySelector('#hud .comm-now.dest-new'), cue: f.destCue > performance.now() };
  });
  await p.screenshot({ path: path.join(OUT, 'simulateur-destination.png') });
  // visite guidée ouverte : la carte de la visite ne cache pas l'objectif
  await p.evaluate(() => { app.free.startEx('palette'); app.tour.open(); });
  await p.waitForTimeout(500);
  const ob5 = await p.evaluate(`(() => { app.free.showObjectif(); __ap.run(45); return { tour: app.tour.on, ...${OBJ_CHECK} }; })()`);
  await p.screenshot({ path: path.join(OUT, 'simulateur-objectif-visite.png') });
  await p.evaluate(() => app.tour.close());
  check(ob1.k > 0.9 && ob1.inView && !ob1.covered.length, 'plan Objectif : crochet et destinations dans la vue, hors de tout élément affiché', ob1);
  check(ob2.off, 'plan Objectif : retour à la vue de conduite après environ 4 s', ob2);
  check(ob3.on && ob3.out && ob3.off, 'plan Objectif : une commande l\'interrompt, retour en 1 s', ob3);
  check(!ob4.before && ob4.step === 2 && !ob4.on && ob4.t === 2, 'nouvelle destination (étape suivante) : aucun plan de caméra', ob4);
  check(/Prochaine destination : point 2/.test(ob4.msg) && ob4.ico && ob4.hl && ob4.cue, 'nouvelle destination : message avec pictogramme, plan qui pulse plus fort, consigne mise en évidence', ob4);
  check(ob5.tour && ob5.inView && !ob5.covered.length, 'plan Objectif pendant la visite guidée : hors de la carte et des panneaux', ob5);

  // plan du chantier dessiné
  const map = await p.evaluate(() => { const c = document.querySelector('#fr-map'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return { w: c.width, n }; });
  check(map.w > 50 && map.n > 1000, 'plan du chantier (minicarte) dessiné', map);

  // ---------------------------------------------------------------- Prévention : bonne pratique en image (demande 283)
  const cases = await p.evaluate(() => {
    app.selectTab('accidents');
    const n = document.querySelectorAll('#accidents [data-case]').length, r = [];
    for (let i = 0; i < n; i++) {
      app.showCase(i, true);
      const box = document.querySelector('#case-slide');
      box.querySelector('.cg-ask').click();
      [...box.querySelectorAll('.quiz-a button')].find((b) => b.dataset.k === '0').click();
      const g = box.querySelector('.cg-good svg'), rc = g && g.getBoundingClientRect();
      r.push({ i, risk: !!box.querySelector('.th-fig:not(.cg-good) svg') || !!document.querySelector('#accidents .th-mini svg'), good: !!(rc && rc.width > 150 && rc.height > 80) });
    }
    return r;
  });
  check(cases.length === 5 && cases.every((c) => c.risk && c.good), 'Prévention : chaque cas montre la situation à risque, puis la bonne pratique en image avec la réponse', cases);
  await p.screenshot({ path: path.join(OUT, 'simulateur-prevention-bonne-pratique.png') });

  check(errs.length === 0, 'aucune erreur JavaScript', errs);
  await b.close();
  console.log(fails ? `\n${fails} échec(s)` : '\nTout est correct.');
  process.exit(fails ? 1 : 0);
})();
