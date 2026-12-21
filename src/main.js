// Formation : utilisation sécuritaire d'un camion-grue (grue articulée).
// Application : menus et étapes, diapositives (lois, sécurité), études d'accidents, pièces en 3D,
// signaux à bras et radio, quiz en classe, révision. Même interface que la formation chariot élévateur
// (app/style-chariot.css, copie synchronisée) ; ajouts propres au camion-grue dans app/style.css.
import * as THREE from 'three';
import { installPhoneUI } from './phone-ui.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { VERSION } from './version.js';
import { Truck, WORK } from './truck.js';
import { Explorer, partVoice } from './explore.js';
import { FreeCrane } from './libre.js';
import { HomeTurntable } from './home3d.js';
import { clean as cleanVoice, forVoice } from './voice-text.js';
import { Narrator, NARR_RATES } from './narrator.js';
import { startTypo } from './typo.js';
import { THEORY_ILLUS, SAFETY_ILLUS, CASE_ILLUS, CASE_GOOD, signalSVG } from './illustrations.js';
import { icon } from './phone-ui.js';
import { padMap, padMapHTML, bindPadMap, moveText, PAD_BUTTONS } from './padmap.js';
import { padIconsSVG } from './manette.js';
import { GuidedTour } from './tour.js';
import { Depart } from './depart.js';
import { exercises } from './libre-ex.js';
import { hasDemo } from './pilote.js';
import { FilmPlayer, filmOf } from './films.js';
import { PROCEDURES, procMinutes } from './procedures.js';
import {
  STEPS, THEORY_STEPS, stepOf, THEORY, SAFETY, SAFETY_GROUPS, PLACEMENT_VOICE, ACCIDENTS, SIGNALS, SIGNAL_RULES, RADIO, QUIZ, QUIZ_INVITE, QUIZ_INVITE_PARTS,
  GOLDEN_RULES, READY, NEXT_PATH, WELCOME_VOICE, VOICE_TEST, HOME_MARKS, LOAD_CHART, capacityAt, LEVELS, levelOf, PARTS,
  FREE_LOADS,
  FREE_FAULTS,
} from './data.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strong = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const fr = (n, d = 1) => n.toFixed(d).replace('.', ',');
const kg = (n) => `${Math.round(n).toLocaleString('fr-CA')} kg`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// Étoiles des défis, mode Individuel seulement (demandes 275 et 276) : un petit défi, sans seuil de réussite ;
// défi terminé = 1 étoile, 75 et plus = 2, 95 et plus = 3 (note interne, jamais affichée)
const starsFor = (score) => (score >= 95 ? 3 : score >= 75 ? 2 : 1);
const starRow = (k) => [0, 1, 2].map((i) => `<i class="${i < k ? 'on' : 'off'}">★</i>`).join('');
const store = {
  get(k, d) { try { const v = localStorage.getItem('camiongrue-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('camiongrue-' + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
};
// voix d'une vignette : une partie par point (le point lu est encadré), puis la fin de page dite (comme le chariot)
const SLIDE_NEXT = 'Appuyez sur Suivant pour continuer.';
// phrase clé (r, comme le chariot) : dite après les points, avant la fin de page ; affichée dans la zone du bas
const slideVoice = (s) => [`${s.t}. ${s.d}`, ...s.p, ...(s.r ? [s.r] : []), SLIDE_NEXT];
// paliers des boutons A− / A+ (taille de toute l'interface), comme le simulateur de chariot élévateur
const UI_STEPS = [0.8, 0.9, 1, 1.15, 1.3, 1.5];   // 150 % au plus, comme le chariot
const NAV_BIG = 1.15;   // menu de gauche : une seule taille pour 130 % et 150 % (il ne grossit pas avec le contenu)
const ico = (id, cls = '') => `<svg class="sec-ico${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#ic-${id}"/></svg>`;

// Durée estimée de chaque section pour le participant seul (édition 1.0 bêta, demande 290, les quatre formations),
// en minutes, arrondie à 5 min. Calcul : mots narrés de la section (texte de la narration, narrSheet) ÷ 130 mots par
// minute, plus la durée des films, plus 30 s par question de quiz (et par étape à remettre en ordre) ; Simulateur :
// somme des durées des défis (libre-ex.js). Relevé du 18 déc. 2026 :
// - Sécurité : 1970 mots (15 min) + quiz 10 questions (5 min) + 4 courts quiz, 14 questions (5 min) = 25 min
// - Camion-grue : 1048 mots (8 min) + deux quiz des pièces, 10 questions chacun (10 min) = 18 → 20 min
// - Prévention : 873 mots (6,7 min) + 4 films (5,5 min, relevé du 20 déc. 2026) + quiz 5 questions (2,5 min) = 14,7 → 15 min
// - Signaux : 476 mots (3,7 min) + quiz 11 questions (5,5 min) = 9,2 → 10 min
// - Révision : 148 mots (1,1 min) + quiz 10 questions (5 min) + 3 procédures à remettre en ordre,
//   29 choix (21 étapes et 8 pièges) comptés comme des questions (14,5 min) = 20,6 → 20 min
// - Simulateur : défis 3 + 4 + 5 + 5 + 5 + 3 = 25 min
// À recalculer après un ajout de texte, de film, de quiz ou de défi.
// Participants qui lisent en langue seconde (demande du propriétaire, 20 déc. 2026, les quatre formations) : les valeurs
// ci-dessus valent pour une lecture dans sa langue ; lecture, écoute et quiz sont comptés une fois et demie plus lents.
// Le simulateur garde sa durée. Arrondi à 5 min.
const DUREES_BASE = { safety: 25, discover: 20, accidents: 15, signals: 10, synth: 20, grue: 25 }, LENT = 1.5;
const DUREES = Object.fromEntries(Object.entries(DUREES_BASE).map(([k, v]) => [k, k === 'grue' ? v : Math.round((v * LENT) / 5) * 5]));
// affichage commun aux quatre formations (comme le chariot, dureeTxt de src/course.js) : « 25 min », « 1 h 50 »
const dureeTxt = (m) => (m < 60 ? `${m}\u00a0min` : `${Math.floor(m / 60)}\u00a0h${m % 60 ? '\u00a0' + String(m % 60).padStart(2, '0') : ''}`);

// Diapositives : 2 jeux (étape 1 et étape 3), même mise en page (vignettes + diapositive)
// Mode participant (téléphone ou iPad à la verticale, un point par écran) : glisser la fiche vers la gauche ou
// la droite passe au point suivant ou précédent (comme le chariot élévateur). Bords de l'écran laissés au geste
// « retour » de Safari ; boutons, champs et outils interactifs gardent leurs propres gestes.
const swipePoints = (el, step) => {
  let t0 = null;
  el.addEventListener('touchstart', (e) => {
    const x = e.touches.length === 1 ? e.touches[0].clientX : -1;
    t0 = x > 24 && x < innerWidth - 24 && !e.target.closest('button, a, input, select, canvas, .cg-tool') ? { x, y: e.touches[0].clientY } : null;
  }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (!t0) return;
    const t = e.changedTouches && e.changedTouches[0], dx = t ? t.clientX - t0.x : 0, dy = t ? t.clientY - t0.y : 0;
    t0 = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < 1.5 * Math.abs(dy) || !matchMedia('(orientation: portrait) and (max-width: 1000px)').matches) return;
    step(dx < 0 ? 1 : -1);
  }, { passive: true });
  el.addEventListener('touchcancel', () => { t0 = null; }, { passive: true });
};
const DECKS = {
  // Sécurité : les fiches des lois et responsabilités d'abord (comme le cadre légal du chariot), puis la sécurité générale
  // trois groupes (SAFETY_GROUPS, champ g de chaque fiche), chacun avec un court quiz ; le quiz de la section à la fin
  safety: { list: [...THEORY, ...SAFETY], illus: { ...THEORY_ILLUS, ...SAFETY_ILLUS }, quiz: 'safety', groups: SAFETY_GROUPS },
};
// clé stable d'une vignette (coche « lue », « À revoir », QUIZ.r) : son id s'il existe, sinon son titre
// (le titre affiché peut changer sans effacer la progression des participants)
const sheetKey = (s) => s.id || s.t;
// Sol (outil « calage ») : capacités portantes indicatives, en N/cm²
const SOILS = [
  ['Remblai frais, non compacté', 0],
  ['Argile molle', 4],
  ['Argile ferme', 10],
  ['Sable et gravier compactés', 20],
  ['Argile dure', 30],
  ['Roc sain', 100],
];
// Distances d'approche minimales des lignes électriques (CSTC, art. 5.2.1)
const LINES = [
  ['Moins de 125 000 V', 3],
  ['125 000 V à 250 000 V', 5],
  ['250 000 V à 550 000 V', 8],
  ['Plus de 550 000 V', 12],
];

// ----------------------------------------------------------------- outils interactifs des diapositives
const TOOLS = {
  // Tableau de charge : poids de la charge + accessoires, portée → capacité, pourcentage, témoin
  tableau(el) {
    el.innerHTML = `<div class="cg-tin">
        <label>Poids de la charge <span><input type="range" id="t-load" min="200" max="6000" step="50" value="1500"><b id="t-load-t"></b></span></label>
        <label>Accessoires (élingues, fourche, moufle) <span><input type="range" id="t-acc" min="0" max="600" step="10" value="150"><b id="t-acc-t"></b></span></label>
        <label>Portée (axe de rotation → crochet) <span><input type="range" id="t-r" min="2" max="12" step="0.25" value="8.5"><b id="t-r-t"></b></span></label>
      </div>
      <div class="cg-tout"><table class="cg-chart"><caption>${esc(LOAD_CHART.title)}</caption><thead><tr><th>Portée</th><th>Capacité</th></tr></thead><tbody>${LOAD_CHART.rows.map(([m, c]) => `<tr data-m="${m}"><td>${m} m</td><td>${kg(c)}</td></tr>`).join('')}</tbody></table>
      <div id="t-res" class="cg-res"></div></div>
      <p class="note">${esc(LOAD_CHART.note)}</p>`;
    const upd = () => {
      const L = +$('#t-load').value, A = +$('#t-acc').value, r = +$('#t-r').value, tot = L + A, cap = capacityAt(r), pct = cap ? tot / cap : 9;
      $('#t-load-t').textContent = kg(L); $('#t-acc-t').textContent = kg(A); $('#t-r-t').textContent = `${fr(r, 2)} m`;
      const row = LOAD_CHART.rows.find(([m]) => m >= r - 1e-6);
      el.querySelectorAll('tr[data-m]').forEach((tr) => tr.classList.toggle('on', !!row && +tr.dataset.m === row[0]));
      const lvl = pct >= 1 ? 'rouge' : pct >= 0.9 ? 'jaune' : 'vert';
      $('#t-res').innerHTML = `<div class="calc-key"><span>Charge totale</span><b>${kg(tot)}</b></div>
        <div class="calc-key"><span>Capacité à ${row ? row[0] : '–'} m</span><b>${cap ? kg(cap) : 'hors tableau'}</b></div>
        <div class="calc-key"><span>Utilisation</span><b>${cap ? Math.round(pct * 100) + ' %' : '–'}</b></div>
        <p class="cg-lamp ${lvl}"><i></i><b>${!cap ? '✖ Cette portée dépasse le tableau : réduisez la portée.' : lvl === 'rouge' ? '✖ Surcharge : réduisez la portée ou la charge.' : lvl === 'jaune' ? '⚠ La charge approche de la capacité : ralentissez et gardez la même portée.' : '✔ La charge est dans la capacité de la grue.'}</b></p>
        ${row && row[0] !== r ? `<p class="note">Pour une portée de ${fr(r, 2)} m, lisez la ligne de ${row[0]} m : la portée plus grande du tableau.</p>` : ''}`;
    };
    el.addEventListener('input', upd); upd();
  },
  // Calage : surface nécessaire = force sur le patin ÷ capacité portante du sol
  calage(el) {
    el.innerHTML = `<div class="cg-tin">
        <label>Force sur le patin (manuel du fabricant) <span><input type="range" id="c-f" min="20" max="200" step="5" value="60"><b id="c-f-t"></b></span></label>
        <label>Type de sol <span><select id="c-s">${SOILS.map(([n, v], i) => `<option value="${i}"${v === 20 ? ' selected' : ''}>${n}${v ? ` (${v} N/cm²)` : ''}</option>`).join('')}</select></span></label>
      </div><div class="cg-tout"><svg id="c-svg" class="cg-pad" viewBox="0 0 220 150" aria-hidden="true"></svg><div id="c-res" class="cg-res"></div></div>
      <p class="note">Les capacités du sol sont indicatives. En cas de doute, faites évaluer le sol par une personne compétente. Le fabricant de la grue donne la force sur le patin.</p>`;
    const upd = () => {
      const F = +$('#c-f').value, q = SOILS[+$('#c-s').value][1];
      $('#c-f-t').textContent = `${F} kN`;
      if (!q) {
        $('#c-svg').innerHTML = `<rect x="10" y="100" width="200" height="40" fill="#d9c9a6"/><path d="M60 40 L160 90 M160 40 L60 90" stroke="#c62828" stroke-width="10" stroke-linecap="round"/>`;
        $('#c-res').innerHTML = `<p class="cg-lamp rouge"><i></i><b>✖ Ce sol peut céder sous le patin. Déplacez le camion sur un sol ferme.</b></p>`;
        return;
      }
      const area = F * 1000 / q, side = Math.sqrt(area), pad = 40 * 40;
      const px = clamp(side / 160 * 180, 18, 190);
      $('#c-svg').innerHTML = `<rect x="10" y="100" width="200" height="40" fill="#d9c9a6"/><rect x="${110 - px / 2}" y="88" width="${px}" height="12" fill="#c8a36a" stroke="#5b4a2e"/>
        <rect x="94" y="78" width="32" height="10" fill="#4590b7" stroke="#1e516d"/><rect x="104" y="22" width="12" height="56" fill="#2b7399"/>
        <path d="M110 4 V20 M104 14 L110 21 L116 14" stroke="#1e516d" stroke-width="2" fill="none"/><text x="122" y="14" font-size="11" font-weight="700" fill="#1e516d">${F} kN</text>
        <text x="110" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#3b2f1c">${Math.round(side)} cm × ${Math.round(side)} cm</text>`;
      $('#c-res').innerHTML = `<div class="calc-key"><span>Calcul</span><b>${(F * 1000).toLocaleString('fr-CA')} N ÷ ${q} N/cm²</b></div>
        <div class="calc-key"><span>Surface de calage</span><b>${Math.round(area).toLocaleString('fr-CA')} cm²</b></div>
        <div class="calc-key"><span>Calage carré</span><b>${Math.round(side)} cm × ${Math.round(side)} cm</b></div>
        <p class="cg-lamp ${area > pad ? 'jaune' : 'vert'}"><i></i><b>${area > pad ? `⚠ Le patin de 40 cm × 40 cm est trop petit : placez un calage d'au moins ${Math.round(side)} cm de côté.` : '✔ Le patin suffit pour ce sol. Placez un calage sous chaque patin, comme à chaque levage.'}</b></p>`;
    };
    el.addEventListener('input', upd); el.addEventListener('change', upd); upd();
  },
  // Lignes électriques : tension → distance d'approche ; la grue peut-elle l'atteindre ?
  lignes(el) {
    el.innerHTML = `<div class="cg-tin">
        <label>Tension de la ligne <span><select id="l-v">${LINES.map(([n], i) => `<option value="${i}">${n}</option>`).join('')}</select></span></label>
        <label>Distance entre la ligne et le point le plus proche que la grue peut atteindre (flèche, câble, charge) <span><input type="range" id="l-d" min="0" max="15" step="0.5" value="4"><b id="l-d-t"></b></span></label>
      </div><div class="cg-tout"><table class="cg-chart"><thead><tr><th>Tension</th><th>Distance minimale</th></tr></thead><tbody>${LINES.map(([n, d], i) => `<tr data-i="${i}"><td>${n}</td><td>${d} m</td></tr>`).join('')}</tbody></table><div id="l-res" class="cg-res"></div></div>
      <p class="note">Code de sécurité pour les travaux de construction, art. 5.2.1. Si la tension est inconnue, communiquez avec le distributeur d'électricité.</p>`;
    const upd = () => {
      const i = +$('#l-v').value, need = LINES[i][1], d = +$('#l-d').value, ok = d >= need;
      $('#l-d-t').textContent = `${fr(d)} m`;
      el.querySelectorAll('tr[data-i]').forEach((tr) => tr.classList.toggle('on', +tr.dataset.i === i));
      $('#l-res').innerHTML = `<div class="calc-key"><span>Distance minimale</span><b>${need} m</b></div><div class="calc-key"><span>Distance possible</span><b>${fr(d)} m</b></div>
        <p class="cg-lamp ${ok ? 'vert' : 'rouge'}"><i></i><b>${ok ? '✔ La grue reste hors de la distance d\'approche.' : '✖ La grue peut entrer dans la distance d\'approche. Déplacez le camion, réglez le limiteur de portée ou faites mettre la ligne hors tension.'}</b></p>`;
    };
    el.addEventListener('input', upd); el.addEventListener('change', upd); upd();
  },
};
const TOOL_NAMES = { tableau: 'Calculer la capacité', calage: 'Calculer le calage', lignes: 'Vérifier la distance' };

// ----------------------------------------------------------------- application
class App {
  // le mode courant ; chaque changement met à jour le zoom aux doigts (syncZoom)
  get mode() { return this._mode; }
  set mode(v) { this._mode = v; this.syncZoom(); }

  constructor() {
    this.settings = Object.assign({ quality: 'high', scale: 'auto', narrSlides: false, student: false, look: 'nuit', inspection: true, readFocus: true }, store.get('settings', {}));
    // apparence : Nuit par défaut ; seule une apparence choisie dans les réglages (lookChosen) est gardée (comme le chariot)
    if (!this.settings.lookChosen) this.settings.look = 'nuit';
    this.store = store;
    this.mode = 'menu';
    this.progress = store.get('progress', {}) || {};
    this.read = { safety: { ...(store.get('read-theory', {}) || {}), ...(store.get('read-safety', {}) || {}) } };   // read-theory : ancienne section Lois
    this.casesDone = store.get('casesDone', {}) || {};
    this.deckIdx = {};
    // Démarrage en deux temps : l'interface (menus, accueil) d'abord, puis la 3D après la première image.
    // Toute action de l'utilisateur termine la préparation de la 3D avant d'être traitée (ensure3D).
    this.narrator = new Narrator();
    this.tour = new GuidedTour(this, store);   // visite guidée de l'écran du simulateur (src/tour.js)
    this.depart = new Depart(this);   // départ d'un défi : inspection en cartes, puis fiche de départ (src/depart.js)
    this.narrator.setEnabled(true);
    this.bindUI();
    this.applyLook();
    this.applyTouch();
    this.buildMenu();
    // téléphone : barre d'application, onglets en bas, feuilles, commande de la narration au même endroit (comme le chariot)
    this.phone = installPhoneUI(this, { kicker: 'Camion-grue', title: 'Utilisation sécuritaire d\'un camion-grue', machine: 'discover', machineLabel: 'Le camion', practice: 'grue', practiceTabs: ['grue'],
      slide: (d) => { const k = this.currentTab; if (this.mode === 'menu' && DECKS[k]) { this.deckUser = true; this.showSlide(k, this.deckIdx[k] + d); } } });
    this.applyLook();
    $('#loading').classList.add('hidden');
    this.syncNav();
    addEventListener('resize', () => { if (this.settings.scale === 'auto') this.applyLook(); this.fitHome(); requestAnimationFrame(() => this.fitSlideText()); });
    if (document.fonts) document.fonts.ready.then(() => { this.fitHome(); this.fitSlideText(); });
    requestAnimationFrame(() => this.fitHome());
    const early = () => { if (!this.ready3D) this.ensure3D(); };
    for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click', 'wheel']) addEventListener(ev, early, { capture: true, passive: true });
    requestAnimationFrame(() => setTimeout(() => this.ensure3D(), 0));
    setTimeout(() => this.ensure3D(), 250);
    this.initHistory();
  }
  ensure3D() {
    if (this.ready3D) return;
    this.ready3D = true;
    try {
      this.initRenderer();
      this.truck = new Truck(this.scene, LOAD_CHART.rows);
      this.explorer = new Explorer(this);
      this.free = new FreeCrane(this);
      this.films = new FilmPlayer(this);   // films de prévention (partie E, comme au chariot élévateur)
      this.home3d = new HomeTurntable(this);
      this.homePicture();
      this.truck.setTarget({ ...WORK });
      const img = $('#home-fig img');
      if (img && this.homeImg) img.src = this.homeImg;
      this.syncSteps();
      this.clock = new THREE.Clock();
      this.loop();
    } catch (e) {
      console.error(e);
      $('#home-fig').classList.add('fallback');
      const l = $('#loading');
      l.textContent = 'Erreur : impossible de démarrer la 3D. La formation exige WebGL. ' + e.message;
      l.classList.remove('hidden');
    }
  }

  // ------------------------------------------------------------- rendu 3D
  initRenderer() {
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    r.setSize(innerWidth, innerHeight);
    r.shadowMap.enabled = this.settings.quality !== 'low';
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.1;
    $('#app').appendChild(r.domElement);
    const s = this.scene = new THREE.Scene();
    // éclairage du chariot : ciel gris-bleu, brouillard lointain, ombres nettes sur tout le chantier
    s.background = new THREE.Color(0xc9d3dd);
    s.fog = new THREE.Fog(0xc9d3dd, 50, 120);
    const pm = new THREE.PMREMGenerator(r);
    s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    s.environmentIntensity = 0.8;
    s.add(new THREE.HemisphereLight(0xffffff, 0x7a8088, 1.0));
    const sun = new THREE.DirectionalLight(0xffffff, 1.7);
    sun.position.set(14, 30, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 24, bottom: -24, near: 1, far: 80 });
    sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02;
    s.add(sun);
    // sol : aire de travail en gravier, bande d'asphalte sous le camion
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: 0xa79f8f, roughness: 0.95 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; s.add(ground);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(40, 7), new THREE.MeshStandardMaterial({ color: 0x5f6266, roughness: 0.9 }));
    road.rotation.x = -Math.PI / 2; road.position.set(-1, 0.005, 0); road.receiveShadow = true; s.add(road);
    this.camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.05, 200);
    this.camera.position.set(-14, 6, 12);
    this.camera.lookAt(0, 2.5, 0);
    addEventListener('resize', () => {
      r.setSize(innerWidth, innerHeight);
      this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix();
      if (this.settings.scale === 'auto') this.applyLook();
      this.fitSlideText();
    });
  }

  // Image de l'accueil : capture du modèle 3D en position de travail
  homePicture() {
    const tr = this.truck, keep = { ...tr.state };
    Object.assign(tr.state, WORK); Object.assign(tr.target, WORK);
    tr.limit = 'vert';
    tr.update(0, 0);
    const w = 960, h = 640, r = this.renderer, cam = new THREE.PerspectiveCamera(40, w / h, 0.1, 200);
    cam.position.set(9, 8, 17); cam.lookAt(-1.6, 2.0, 2.4);
    const old = new THREE.Vector2(); r.getSize(old);
    const pr = r.getPixelRatio();
    r.setPixelRatio(1); r.setSize(w, h, false);
    r.render(this.scene, cam);
    let url = '';
    try { url = r.domElement.toDataURL('image/jpeg', 0.88); } catch (e) { url = ''; }
    r.setPixelRatio(pr); r.setSize(old.x, old.y);
    Object.assign(tr.state, keep); Object.assign(tr.target, keep); tr.limit = 'off'; tr.update(0, 0);
    this.homeImg = url;
  }

  // ------------------------------------------------------------- boucle
  loop() {
    requestAnimationFrame(() => this.loop());
    const dt = Math.min(0.05, this.clock.getDelta());
    const t = this.clock.elapsedTime;
    this.histSync();
    this.truck.update(dt, t);
    if (this.mode === 'explore') this.explorer.update(dt);
    else if (this.mode === 'free') this.free.update(dt);
    else this.idleCamera(t);
    // accueil : le camion-grue seul, en 3D, qui tourne (dessiné dans le cadre de l'image de l'accueil)
    this.home3d.update(dt);
    this.render();
  }

  render() {
    const r = this.renderer;
    if (this.mode === 'explore' && document.body.classList.contains('xp-catalog')) {
      const el = $('#xp-view').getBoundingClientRect();
      const H = innerHeight;
      r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H);
      r.setClearColor(this.paperHex(), 1); r.clear();
      r.setViewport(el.left, H - el.bottom, el.width, el.height); r.setScissor(el.left, H - el.bottom, el.width, el.height); r.setScissorTest(true);
      r.render(this.scene, this.camera);
      r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H);
      return;
    }
    if (this.mode === 'free') {
      // grue libre : la vue occupe l'espace à droite du menu (ou sous la barre du téléphone)
      if (this.camera.view && this.camera.view.enabled) { this.camera.clearViewOffset(); this.camera.fov = this.explorer.baseFov; this.camera.updateProjectionMatrix(); }
      const v = this.free.viewRect(), H = innerHeight;
      r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H); r.setClearColor(this.paperHex(), 1); r.clear();
      const asp = v.width / Math.max(1, v.height);
      if (Math.abs(this.camera.aspect - asp) > 1e-4) { this.camera.aspect = asp; this.camera.updateProjectionMatrix(); }
      const vy = Math.max(0, H - v.top - v.height);   // film en haut (à la verticale) : la vue part du bas de la fenêtre
      r.setViewport(v.left, vy, v.width, v.height); r.setScissor(v.left, vy, v.width, v.height); r.setScissorTest(true);
      r.render(this.scene, this.camera);
      r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H);
      return;
    }
    // vue des pièces : la projection est réglée par explore.js (point visé au centre de la partie libre)
    if (this.mode !== 'explore' && this.camera.view && this.camera.view.enabled) { this.camera.clearViewOffset(); this.camera.fov = this.explorer.baseFov; this.camera.updateProjectionMatrix(); }
    if (this.mode !== 'explore' && this.camera.aspect !== innerWidth / innerHeight) { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); }
    r.render(this.scene, this.camera);
  }

  // menu : la caméra tourne lentement autour du camion-grue (arrière-plan des pages)
  idleCamera(t) {
    const a = t * 0.05;
    this.camera.position.set(-1 + Math.sin(a) * 17, 7, Math.cos(a) * 15);
    this.camera.lookAt(-1, 2.6, 0);
  }

  // ------------------------------------------------------------- interface : écrans, navigation
  showScreen(sel) {
    $$('.screen').forEach((s) => s.classList.add('hidden'));
    if (sel) $(sel).classList.remove('hidden');
    this.syncNav();
  }
  syncNav() {
    document.body.classList.add('with-nav');
    document.body.classList.remove('in-play', 'demo');
    this.syncZoom();
  }
  // accessibilité (demande 196 du chariot) : on peut agrandir les pages avec deux doigts, sauf pendant la
  // conduite de la grue (le geste gênerait les commandes tactiles)
  syncZoom() {
    const driving = this._mode === 'free';
    const vp = document.querySelector('meta[name="viewport"]');
    const c = `width=device-width, initial-scale=1${driving ? ', maximum-scale=1, user-scalable=no' : ''}, viewport-fit=cover`;
    if (vp && vp.content !== c) vp.content = c;
  }
  navWidth() {
    if (!document.body.classList.contains('with-nav') || document.body.classList.contains('phone-ui')) return 0;
    return $('#side-nav').getBoundingClientRect().right;
  }

  // Nouveautés (Réglages › Avancé, comme le chariot) : l'entrée de la version en cours ; les 2 précédentes dans
  // « Versions précédentes ». app/nouveautes.json : produit par « npm run build » à partir du README (tools/nouveautes.mjs)
  loadChangelog() {
    if (this.chgDone || !$('#chg-now')) return;
    this.chgDone = true;
    $('#chg-ver').textContent = VERSION;
    const html = (t) => esc(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
    // une entrée : ses phrases en liste, chaque idée (en gras au début) sur sa ligne
    const block = (e) => `<p class="chg-v"><b>${e.v}</b></p><ul>${e.t.split(/(?<=[.;])\s+(?=\*\*)/).map((p) => `<li>${html(p)}</li>`).join('')}</ul>`;
    const none = () => { $('#chg-now').textContent = 'Liste des changements : voir le fichier README du projet.'; };
    // page ouverte comme fichier (index.html sur le disque) : le navigateur refuse fetch, sans essayer
    if (location.protocol === 'file:') { none(); return; }
    fetch(`app/nouveautes.json?v=${VERSION}`).then((r) => (r.ok ? r.json() : Promise.reject(new Error('nouveautes')))).then(({ list: L }) => {
      if (!L || !L.length) throw new Error('vide');
      $('#chg-now').innerHTML = block(L[0]);
      const old = L.slice(1, 3);
      if (old.length) { $('#chg-old .chg-text').innerHTML = old.map(block).join(''); $('#chg-old').classList.remove('hidden'); }
    }).catch(() => { none(); this.chgDone = false; });
  }

  selectTab(t) {
    // Réglages (engrenage) : on retient d'où l'on vient pour le bouton Retour (comme le chariot)
    if (t === 'help') this.loadChangelog();
    if (t === 'help' && (this.currentTab !== 'help' || this.mode !== 'menu')) {
      const xp = this.mode === 'explore', fr = this.mode === 'free';
      this.helpFrom = { tab: xp ? 'discover' : fr ? 'grue' : (this.quizFrom && this.mode === 'quiz' ? this.quizFrom : this.currentTab || 'home'), free: fr };
    }
    if (!this.unlocked(t)) {
      const i = STEPS.findIndex((s) => s.tab === t);
      const prev = STEPS.slice(1, i).find((s) => !this.stepReq(s.tab).done);
      if (prev) { this.flash(`Section verrouillée. Terminez d'abord la section ${prev.n}, ${prev.title} : ${this.stepReq(prev.tab).text}.`); return; }
      if (this.usesAlready()) {
        const p = this.progress, n = this.todoList().length;
        this.flash(!p.placement ? 'Le simulateur s\'ouvre après le test de l\'accueil.' : !p.partsQuiz ? 'Le simulateur s\'ouvre après le quiz des pièces (section 2).'
          : `Le simulateur s'ouvre quand les notions « À revoir » sont revues (${n} ${n > 1 ? 'restantes' : 'restante'}).`);
        return;
      }
    }
    this.setNavOpen(false);
    this.closeQuizInvite();
    if (t === 'discover') {
      this.ensure3D();
      $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
      this.syncNavToggle();
      this.currentTab = t;
      if (this.mode === 'free') this.free.exit();
      if (this.mode !== 'explore') this.explorer.start(null);
      this.enterStep(t);
      return;
    }
    // Simulateur (demande 266, comme le chariot) : page d'entrée à 4 cartes ; la grue s'ouvre au choix d'une carte (openSim)
    if (t === 'grue') this.markDefis();
    if (this.mode === 'explore') this.explorer.exit(null);
    if (this.mode === 'free') this.free.exit();
    this.mode = 'menu';
    this.showScreen('#menu');
    this.currentTab = t;
    $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    this.syncNavToggle();
    $$('.tab').forEach((s) => s.classList.toggle('active', s.id === 'tab-' + t));
    const main = $('.menu-main');
    if (main) main.scrollTop = 0;
    this.fitHome();
    this.enterStep(t);
    if (DECKS[t] || t === 'accidents' || t === 'signals') requestAnimationFrame(() => { this.fitSlideText(); if (DECKS[t]) this.syncStrip(t); });
  }
  enterStep(t) {
    const st = stepOf(t);
    this.stepsSeen = this.stepsSeen || store.get('stepsSeen', {});
    if (st && (st.n || st.practice)) { this.stepsSeen[t] = true; store.set('stepsSeen', this.stepsSeen); }
    this.syncSteps();
    // changement de page : la voix de la page précédente se tait (comme le chariot)
    this.narrator.stop();
    if (st) this.speakPage(t === 'home' ? WELCOME_VOICE : st.voice);
  }
  // ------------------------------------------------------------- Historique du navigateur (comme le chariot)
  // Chaque section, et chaque fenêtre qui couvre la page (quiz, quiz des pièces, départ d'un défi, grue,
  // film, feuilles du téléphone), ajoute une entrée d'historique : le bouton Précédent du navigateur (ou le
  // geste de retour du téléphone) ferme la fenêtre ou revient à la section précédente, au lieu de quitter la
  // formation. La section est aussi dans l'adresse (#safety…) : un rechargement y revient.
  histState() {
    const b = document.body.classList, m = this.mode;
    let ov = '';
    if (m === 'quiz') ov = 'quiz';
    else if (m === 'proc') ov = 'proc';
    else if (m === 'free' && b.contains('film-on')) ov = 'film';
    else if (m === 'depart' || m === 'free') ov = 'drive';
    else if (m === 'explore' && b.contains('xp-quiz')) ov = 'xq';
    else if (b.contains('phone-ui') && b.contains('nav-open')) ov = 'nav';
    else if (b.contains('sheet-open')) ov = 'more';
    else if ($('#narr-sheet') && !$('#narr-sheet').classList.contains('hidden')) ov = 'narr';
    const tab = m === 'explore' ? 'discover' : (m === 'free' || m === 'depart') ? 'grue' : (this.currentTab || 'home');
    return { tab, ov };
  }

  // section connue (Le camion-grue n'a pas de page #tab-… : c'est la vue 3D des pièces)
  histTab(t) { return t === 'discover' || !!$('#tab-' + t); }
  initHistory() {
    this.hist = null;
    this.histBusy = false;
    const want = (location.hash || '').slice(1);
    if (want && want !== 'home' && this.histTab(want) && this.unlocked(want)) this.selectTab(want);
    this.hist = this.histState();
    try { history.replaceState(this.hist, '', '#' + this.hist.tab); } catch (e) { /* adresse non modifiable */ }
    addEventListener('popstate', (e) => this.histPop(e.state));
    // la boucle 3D appelle aussi histSync ; ce relais couvre l'accueil avant la 3D (ou sans WebGL)
    setInterval(() => this.histSync(), 250);
  }

  histSync() {
    if (!this.hist || this.histBusy) return;
    const w = this.histState(), h = this.hist;
    if (w.tab === h.tab && w.ov === h.ov) return;
    try {
      if (h.ov && !w.ov) {
        // fenêtre fermée par son propre bouton : on retire son entrée (sinon Précédent ne ferait rien)
        this.histBusy = true;
        history.back();
        setTimeout(() => { if (this.histBusy) { this.histBusy = false; this.hist = this.histState(); history.replaceState(this.hist, '', '#' + this.hist.tab); } }, 600);
        return;
      }
      if ((h.ov && w.ov) || (w.ov && w.tab !== h.tab && h.ov)) history.replaceState(w, '', '#' + w.tab);
      else history.pushState(w, '', '#' + w.tab);
    } catch (e) { /* historique indisponible */ }
    this.hist = w;
  }

  histPop(st) {
    if (this.histBusy) {
      // retour lancé par histSync : la section a peut-être changé en même temps (ex. quiz → section)
      this.histBusy = false;
      this.hist = st || { tab: 'home', ov: '' };
      this.histSync();
      return;
    }
    const to = st || { tab: 'home', ov: '' }, cur = this.histState();
    this.hist = to;   // pendant les changements ci-dessous, aucune nouvelle entrée
    this.histBusy = true;
    try {
      if (cur.ov && cur.ov !== to.ov) {
        const F = this.free;
        if (cur.ov === 'drive' && this.mode === 'free' && F && !F.paused && !F.done && !(this.tour && this.tour.on)) {
          // pendant la conduite : Précédent ouvre la pause, comme le bouton Pause (le défi n'est pas perdu)
          F.action('pause');
          this.histBusy = false;
          this.hist = to;
          try { history.pushState(cur, '', '#' + cur.tab); } catch (e) { /* */ }
          this.hist = cur;
          return;
        }
        this.closeOverlay(cur.ov);
      }
      if (this.mode === 'menu' || this.mode === 'explore') {
        const t = to.tab || 'home';
        if (t !== this.histState().tab && this.histTab(t) && this.unlocked(t)) this.selectTab(t);
      }
    } finally {
      this.histBusy = false;
      this.hist = this.histState();
      try { history.replaceState(this.hist, '', '#' + this.hist.tab); } catch (e) { /* */ }
    }
  }

  closeOverlay(ov) {
    if (ov === 'nav') this.setNavOpen(false);
    else if (ov === 'more') { if (this.phone && this.phone.setSheet) this.phone.setSheet(false); }
    else if (ov === 'narr') this.closeNarrSheet();
    else if (ov === 'quiz') this.backToMenu(this.quizFrom || 'synth');
    else if (ov === 'proc') this.closeProcedure();
    else if (ov === 'xq') this.explorer.start(null);
    else if (ov === 'film') { if (this.films) this.films.close(); }
    else if (ov === 'drive') {
      if (this.tour && this.tour.on) this.tour.close();
      // pause, défi terminé ou départ d'un défi : retour aux défis (comme le bouton « Défis »)
      if (this.mode === 'free') this.selectTab('grue'); else this.backToMenu('grue');
    }
  }

  setNavOpen(on) {
    document.body.classList.toggle('nav-open', on);
    const tg = $('#nav-toggle'); if (tg) tg.setAttribute('aria-expanded', String(on));
  }
  syncNavToggle() { const cur = $('#nav-toggle .nt-cur'), act = $('.tabs button.active'); if (cur && act) cur.innerHTML = act.innerHTML; }

  // Mode individuel : chaque étape s'ouvre quand la précédente est terminée
  stepReq(tab) {
    const p = this.progress, read = (k) => DECKS[k].list.every((s) => this.read[k][sheetKey(s)]);
    // J'utilise déjà : le test sur toute la matière remplace la lecture des sections ; les notions manquées sont « À revoir »
    if (this.usesAlready() && p.placement) {
      if (tab === 'discover') return { done: !!p.partsQuiz, text: `faire le quiz des pièces${p.partsQuiz ? ' ✔' : ''}` };
      const st = stepOf(tab);
      if (st && st.n) return { done: true, text: '' };
    }
    if (tab === 'accidents') return { done: ACCIDENTS.every((c) => this.casesDone[c.id]), text: 'répondre à la question de chaque situation' };
    if (tab === 'safety') return { done: read('safety') && !!p.safetyQuiz, text: 'voir toutes les vignettes et faire le quiz de la section' };
    if (tab === 'discover') return { done: !!this.explorer && this.explorer.allKeySeen() && !!p.partsQuiz, text: 'voir les pièces clés et faire le quiz des pièces' };
    if (tab === 'signals') return { done: !!p.signalsQuiz, text: 'faire le quiz des signaux' };
    if (tab === 'synth') return { done: !!p.review, text: 'faire le quiz de révision' };
    return { done: true, text: '' };
  }
  unlocked(tab) {
    if (!this.settings.student) return true;
    // J'utilise déjà (comme le chariot) : les sections sont ouvertes ; le simulateur s'ouvre après le test,
    // le quiz des pièces et les notions « À revoir » revues
    if (this.usesAlready()) return tab !== 'grue' || (!!this.progress.placement && !!this.progress.partsQuiz && !this.todoList().length);
    const i = STEPS.findIndex((s) => s.tab === tab);
    if (i < 0) return true;   // Outils de l'animateur (engrenage) : jamais verrouillé
    return STEPS.slice(1, i).every((s) => this.stepReq(s.tab).done);
  }
  progressSet(k) { if (!k) return; this.progress[k] = true; store.set('progress', this.progress); this.syncSteps(); }
  usesAlready() { return ['experimente', 'connais'].includes(this.settings.level); }
  syncSteps() {
    this.syncTodo();   // vignettes et accidents « À revoir »
    for (const st of STEPS) {
      const b = $(`.tabs button[data-tab="${st.tab}"]`);
      if (!b) continue;
      const done = (st.n || st.practice) && (this.settings.student && !st.practice ? this.stepReq(st.tab).done && st.tab !== 'synth' : (this.stepsSeen || {})[st.tab]);
      b.classList.toggle('done', !!done);
      b.classList.toggle('visited', !!done);
      b.classList.toggle('locked', !this.unlocked(st.tab));
      const li = $(`#course-path li[data-step="${st.tab}"]`);
      if (li) { li.classList.toggle('done', !!done); li.classList.toggle('visited', !!done); li.classList.toggle('locked', !this.unlocked(st.tab)); }
    }
    document.body.classList.toggle('student', !!this.settings.student);
  }

  // ------------------------------------------------------------- niveaux d'expérience
  // Même contenu pour tous ; le niveau change le chemin (ordre, déverrouillage, quiz d'abord).
  setLevel(id) {
    const l = levelOf(id);
    if (!l) return;
    this.settings.level = id;
    this.settings.student = id !== 'enseignant';
    store.set('settings', this.settings);
    $$('input[name="opt-mode"]').forEach((r) => { r.checked = (r.value === 'student') === this.settings.student; });
    this.syncLevel();
    this.syncMode();
    this.markDefis();   // étoiles du mode Individuel ; mode Classe : crochet « fait » seulement (demande 276)
  }
  syncLevel() {
    const lv = this.settings.student ? this.settings.level : 'enseignant', l = levelOf(lv);
    $$('#level-row [data-level]').forEach((b) => { const on = b.dataset.level === lv; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    const p = $('#level-path'), go = $('#level-go');
    // mode classe (demande 238) : les deux choix sont désactivés ; une mention dit comment passer au mode individuel
    const cls = !this.settings.student;
    $$('#level-row [data-level]').forEach((b) => { b.disabled = cls; b.setAttribute('aria-disabled', String(cls)); });
    $$('.level-pick').forEach((e) => e.classList.toggle('lv-class', cls));
    if (p && cls) p.innerHTML = '<b>Mode classe activé.</b> Toutes les sections sont ouvertes. Le mode individuel suit la progression de chaque participant. <button type="button" class="lv-link" data-act="mode-toggle" title="Aussi dans le menu : bouton En classe">Passer au mode individuel</button>';
    else if (p) p.textContent = l ? '' : 'Choisissez votre parcours.';  // le parcours choisi n'est pas répété sous les cartes (consigne du propriétaire, 14 déc.)
    // reprise (progression mémorisée sur le poste) : première section pas encore terminée
    const r = this.resumeStep();
    if (go) go.textContent = r ? `Reprendre la section ${r.n} : ${r.title}` : l ? l.start : 'Débuter';
    document.body.dataset.level = lv || '';
    document.body.classList.toggle('student', !!this.settings.student);   // mode classe : cartes de parcours cachées (app/style.css)
  }
  resumeStep() {
    if (!this.settings.student) return null;
    const p = this.progress || {};
    // J'utilise déjà : le test d'abord
    if (this.usesAlready() && !p.placement) return null;
    // la première vignette s'affiche à l'ouverture : la reprise commence après une deuxième vignette, un cas ou un quiz
    const started = Object.keys(p).some((k) => k !== 'todo') || Object.keys(this.read.safety || {}).length > 1 || Object.keys(this.casesDone || {}).length > 0;
    if (!started) return null;
    return STEPS.find((st) => st.n && !st.practice && !this.stepReq(st.tab).done) || null;
  }
  // bouton « En classe / Individuel » et choix des Réglages : garde le niveau cohérent (demande 238)
  setStudent(on) {
    const lv = this.settings.level;
    this.setLevel(on ? (lv && lv !== 'enseignant' ? lv : 'decouvre') : 'enseignant');
  }
  levelGo() {
    if (!this.settings.student) { this.selectTab('safety'); return; }
    if (!this.settings.level) this.setLevel('decouvre');
    const r = this.resumeStep();
    if (r) { this.selectTab(r.tab); return; }
    if (this.usesAlready()) this.startQuiz('placement', 'home');
    else this.selectTab('safety');
  }

  // ------------------------------------------------------------- texte de la narration (bouton document)
  narrSheet() {
    const t = this.currentTab || 'home', st = stepOf(t);
    const sec = [];
    const slide = (s) => ({ h: s.t, p: [s.d, ...s.p, s.r, s.img].filter(Boolean) });
    if (t === 'home') {
      sec.push({ h: 'Bienvenue', p: [WELCOME_VOICE] });
      sec.push({ h: 'Votre parcours', p: STEPS.filter((x) => x.voice).map((x) => x.voice) });
    }
    if (DECKS[t]) { if (st.voice) sec.push({ h: 'Présentation', p: [st.voice] }); DECKS[t].list.forEach((s) => sec.push(slide(s))); }
    if (t === 'accidents') { sec.push({ h: 'Présentation', p: [st.voice] }); ACCIDENTS.forEach((c) => sec.push({ h: c.title, p: [{ sub: 'Ce qui s\'est passé' }, ...c.facts, { sub: 'Question' }, c.q, { sub: 'Réponse' }, c.e, { sub: 'Mesures de prévention' }, ...c.lessons] })); }
    if (t === 'signals') { sec.push({ h: 'Présentation', p: [st.voice] }); sec.push({ h: 'Les signaux à bras', p: SIGNALS.map((g) => `**${g.t}** : ${g.d}`) }); sec.push({ h: 'Règles des signaux', p: SIGNAL_RULES }); sec.push({ h: 'Guider par radio', p: RADIO.rules }); }
    if (t === 'synth') { sec.push({ h: 'Présentation', p: [st.voice] }); sec.push({ h: 'Les 10 règles d\'or', p: GOLDEN_RULES.map((g) => g.v) }); }
    if (t === 'discover') { sec.push({ h: 'Présentation', p: [st.voice] }); sec.push({ h: 'Les pièces', p: PARTS.map(partVoice) }); }
    const title = t === 'home' ? 'Accueil' : t === 'help' ? 'Réglages' : st ? (st.practice ? st.title : `${st.n}. ${st.title}`) : '';
    return { title, sections: sec };
  }
  openNarrSheet() {
    const { title, sections } = this.narrSheet();
    $('#ns-sub').textContent = title;
    const html = sections.length ? sections.map((sc) => `<section class="ns-sec"><h3>${esc(sc.h)}</h3>${sc.p.map((x) => (typeof x === 'object' ? `<h4>${esc(x.sub)}</h4>` : `<p>${strong(x)}</p>`)).join('')}</section>`).join('')
      : '<p>Cette page n\'a pas de narration.</p>';
    const body = $('#ns-body');
    const len = html.replace(/<[^>]+>/g, '').length, wide = innerWidth > 800;
    const grid = wide && sections.length > 2;
    body.className = 'ns-body' + (grid ? ' ns-grid' : '');
    body.innerHTML = grid ? html : `<div class="ns-flow">${html}</div>`;
    const flow = body.querySelector('.ns-flow');
    if (flow) flow.style.columnCount = !wide ? '1' : len > 2600 ? '3' : len > 900 ? '2' : '1';
    $('#narr-sheet').classList.remove('hidden');
    body.scrollTop = 0;
    $('#narr-sheet .ns-close').focus();
  }
  closeNarrSheet() { $('#narr-sheet').classList.add('hidden'); }

  // Boutons A− / A+ de la barre du haut : taille de toute l'interface, par paliers.
  // dir = 0 : retour à la taille automatique (selon l'écran)
  stepScale(dir) {
    const k = this.uiScale || 1;
    let v = 'auto';
    if (dir > 0) v = String(UI_STEPS.find((x) => x > k + 0.001) ?? UI_STEPS[UI_STEPS.length - 1]);
    else if (dir < 0) v = String([...UI_STEPS].reverse().find((x) => x < k - 0.001) ?? UI_STEPS[0]);
    this.settings.scale = v;
    store.set('settings', this.settings);
    const sel = $('#opt-scale');
    if (sel) {
      if (![...sel.options].some((o) => o.value === v)) sel.add(new Option(`${Math.round(parseFloat(v) * 100)} %`, v));
      sel.value = v;
    }
    this.applyLook();
    this.fitHome();
    this.fitNav();
    requestAnimationFrame(() => this.fitSlideText());
  }

  flash(t) {
    let el = $('#flash');
    if (!el) { el = document.createElement('div'); el.id = 'flash'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = t; el.classList.add('on');
    clearTimeout(this.flashT); this.flashT = setTimeout(() => el.classList.remove('on'), 4200);
  }

  // Pendant la narration d'une page, l'élément nommé s'éclaire (narr-hl) ; le contenu affiché ne change pas.
  // Accueil (demandes 114 et 142 du chariot, 234) : la section que la voix nomme s'éclaire dans le menu de gauche
  // (moment estimé par N.progress()), jusqu'au mot repère suivant. Téléphone : seulement si le menu déroulant est ouvert.
  // Sécurité (demande 243, comme le chariot) : chaque thème nommé dans la présentation éclaire sa vignette.
  // Révision (demande 243) : la règle d'or lue s'éclaire.
  watchNarrHL() {
    clearInterval(this.narrHLT);
    const off = (keep) => $$('.narr-hl').forEach((e) => { if (e !== keep) e.classList.remove('narr-hl'); });
    const home = cleanVoice(WELCOME_VOICE), hv = forVoice(home).toLowerCase();
    const marks = HOME_MARKS.map(([w, tab]) => ({ at: hv.indexOf(w), tab })).filter((m) => m.at >= 0);
    const endAt = (k) => (k + 1 < marks.length ? marks[k + 1].at : (hv.indexOf('.', marks[k].at) + 1 || hv.length));
    const sec = stepOf('safety'), sc = cleanVoice(sec.voice), sv = forVoice(sc).toLowerCase(), slides = DECKS.safety.list;
    // mots cherchés dans l'ordre, après « vignettes du haut » (un mot dit plus tôt dans la phrase ne compte pas)
    let sFrom = Math.max(0, sv.indexOf('vignettes du haut'));
    const smarks = (sec.cards || []).map(([w, t]) => { const at = sv.indexOf(w, sFrom); if (at >= 0) sFrom = at + w.length; return { at, i: slides.findIndex((s) => s.t === t) }; }).filter((m) => m.at >= 0 && m.i >= 0);
    const sEnd = (k) => (k + 1 < smarks.length ? smarks[k + 1].at : (sv.indexOf('.', smarks[k].at) + 1 || sv.length));
    const golds = GOLDEN_RULES.map((g) => cleanVoice(g.v));
    const hl = { k: -1, t: 0 };
    // un repère nommé en fin de phrase reste éclairé au moins 1,5 s (le temps de le voir)
    const hold = (k, key) => { if (k >= 0 && (k !== hl.k || key !== hl.key)) { hl.k = k; hl.key = key; hl.t = Date.now(); } else if (k < 0 && hl.k >= 0 && hl.key === key && Date.now() - hl.t < 1500) k = hl.k; return k; };
    this.narrHLT = setInterval(() => {
      const N = this.narrator, b = document.body, txt = N.current && N.curClean;
      let el = null;
      if (txt === home && (!this.currentTab || this.currentTab === 'home')
        && !(b.classList.contains('phone-ui') && !b.classList.contains('nav-open'))) {
        const pos = N.progress() * hv.length;
        const k = hold(marks.findIndex((m, j) => pos >= m.at - 2 && pos < endAt(j)), 'home');
        if (k >= 0) el = $(`#side-nav .tabs button[data-tab="${marks[k].tab}"]`);
      } else if (txt === sc && this.currentTab === 'safety') {
        const pos = N.progress() * sv.length;
        const k = hold(smarks.findIndex((m, j) => pos >= m.at - 2 && pos < sEnd(j)), 'safety');
        if (k >= 0) el = $(`#safety .sec-thumb[data-slide="${smarks[k].i}"]`);
      } else if (txt && this.currentTab === 'synth') {
        const g = golds.indexOf(txt);
        if (g >= 0) el = $(`#gold-grid .gold[data-gold="${g}"]`);
      }
      off(el);
      if (el && !el.classList.contains('narr-hl')) {
        el.classList.add('narr-hl');
        // vignette hors de la bande visible : la bande défile pour la montrer
        if (el.classList.contains('sec-thumb')) el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
      }
      if (!N.current && !N.paused) { off(null); clearInterval(this.narrHLT); }
    }, 100);
  }

  // narration des pages (option) : la voix lit la page affichée
  // La voix ne démarre qu'après une première action de la personne (règle des navigateurs, comme le chariot)
  speakPage(text, onitem = null) {
    if (!this.settings.narrSlides || !text) return;
    const active = !navigator.userActivation || navigator.userActivation.hasBeenActive;
    if (!active) return;
    this.narrator.sayAll(Array.isArray(text) ? text : [text], onitem);
    this.watchNarrHL();
  }
  // voix déclenchée par un événement (étape réussie, bilan, conseil) : elle attend la fin de la phrase en cours,
  // jamais coupée (demande 282) ; seule une action de la personne coupe la voix (speakPage)
  speakNext(text) {
    if (!this.settings.narrSlides || !text) return;
    const active = !navigator.userActivation || navigator.userActivation.hasBeenActive;
    if (!active) return;
    this.narrator.say(text);
    this.watchNarrHL();
  }
  // vignette lue : le point lu (le risque, puis chaque règle) est encadré pendant la lecture ; -1 : fin
  // from : point où la lecture commence (point touché dans la liste)
  speakSlide(k, s, from = 0) {
    const parts = slideVoice(s);
    this.speakPage(parts.slice(from), (j) => {
      const i = j < 0 ? -1 : j + from;
      const box = $(`#slide-${k} .sec-text`);
      if (!box) return;
      const items = [box.querySelector('.th-danger'), ...box.querySelectorAll('ul > li')];
      items.forEach((el, n) => el && el.classList.toggle('reading', n === i));
      // lecture guidée (comme le chariot, réglage readFocus) : pendant la narration, le point lu reste net, les autres pâlissent
      box.classList.toggle('reading', i >= 0 && this.settings.readFocus !== false);
      if (i >= 0 && i <= s.p.length) this.setPoint(k, i);
    });
  }
  // Illustration de la fiche : data-pt = point lu (0 : le risque, puis chaque règle). Chaque point qui se dessine a
  // sa petite scène (app/style.css, « scènes des illustrations »), jouée une fois (runIllus).
  setPoint(k, pt) {
    this.deckPt = this.deckPt || {};
    this.deckPt[k] = pt;
    this.syncFoot(k, pt);
    const fig = $(`#slide-${k} .th-fig`);
    if (!fig) return;
    if (fig.dataset.pt === String(pt) && fig.illusAnims) return;
    fig.dataset.pt = String(pt);
    this.tapIllus(fig);
    this.runIllus(fig);
  }
  tapIllus(fig) {
    if (fig.dataset.tap) return;
    fig.dataset.tap = '1';
    fig.title = "Toucher l'image pour revoir l'animation";
    fig.addEventListener('click', () => this.runIllus(fig, true));
  }
  // Animations des illustrations (comme le chariot, demandes 162 et 168) : le dessin reste immobile 3 s à
  // l'ouverture de la fiche (0,8 s à un nouveau point), puis l'animation du point lu joue une fois, finit son
  // cycle et s'arrête. Une boucle s'arrête à la fin de son premier cycle. Toucher l'image la rejoue (force).
  runIllus(fig, force = false) {
    if (!fig || !fig.getAnimations) return;
    const known = this.illusIt || (this.illusIt = new WeakMap());
    requestAnimationFrame(() => {
      const first = !fig.illusAnims, mine = fig.illusAnims || (fig.illusAnims = new Set());
      const all = fig.getAnimations({ subtree: true });
      const an = force ? [...new Set([...all, ...[...mine].filter((a) => a.playState !== 'idle' && a.effect && fig.contains(a.effect.target))])] : all.filter((a) => !known.has(a));
      all.forEach((a) => mine.add(a));
      for (const a of this.illusPend || []) if (a.playState === 'paused' && a.effect && fig.contains(a.effect.target) && !an.includes(a)) an.push(a);
      if (!an.length) return;
      this.illusPend = an;
      clearTimeout(this.illusT); clearTimeout(this.illusGo);
      const wait = force ? 0 : first ? 3000 : 800;
      let T = 0;
      for (const a of an) {
        if (!known.has(a)) known.set(a, a.effect.getTiming().iterations);
        const it = known.get(a), t = a.effect.getTiming();
        a.effect.updateTiming({ iterations: it });
        a.currentTime = 0;
        if (wait) a.pause(); else a.play();
        T = Math.max(T, (t.delay || 0) + (+t.duration || 0) * (it === Infinity ? 1 : it));
      }
      const go = () => {
        if (wait) an.forEach((a) => { if (a.playState === 'paused') a.play(); });
        this.illusT = setTimeout(() => {
          for (const a of fig.getAnimations({ subtree: true })) {
            if (known.get(a) !== Infinity || a.playState !== 'running') continue;
            a.effect.updateTiming({ iterations: (a.effect.getComputedTiming().currentIteration || 0) + 1 });
          }
        }, T);
      };
      if (wait) this.illusGo = setTimeout(go, wait); else go();
    });
  }
  syncVoiceBtn() {
    // accueil : invitation à écouter la narration (demande 255, comme le pont) : visible, sans obligation ; une touche l'active ou la coupe
    const hv = document.getElementById('home-voice');
    if (hv) {
      const on = !!this.settings.narrSlides;
      hv.classList.toggle('off', !on);
      hv.setAttribute('aria-pressed', String(on));
      hv.querySelector('span').textContent = on ? 'Narration activée' : 'Écouter la narration';
      hv.title = on ? 'La voix lit chaque page. Touchez pour la couper.' : 'Une voix lit chaque page. Vous pouvez la couper à tout moment.';
    }
    const b = $('#voice-btn');
    if (!b) return;
    b.classList.toggle('off', !this.settings.narrSlides);
    b.setAttribute('aria-pressed', String(!!this.settings.narrSlides));
    b.title = this.settings.narrSlides ? 'Narration activée : la voix lit les pages et les diapositives. Cliquez pour la couper.' : 'Narration coupée : cliquez pour que la voix lise les pages et les diapositives.';
  }

  // ------------------------------------------------------------- construction du menu
  buildMenu() {
    $$('.app-version').forEach((e) => { e.textContent = `v${VERSION}`; });
    const blank = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22960%22 height=%22640%22/%3E';
    $('#home-fig').innerHTML = `<img src="${this.homeImg || blank}" width="960" height="640" decoding="async" alt="Le camion-grue de la formation, stabilisateurs sortis et grue dépliée"><canvas id="home-3d" role="img" aria-label="Le camion-grue de la formation, en 3D : stabilisateurs sortis, grue dépliée sur le côté droit du camion."></canvas>`;
    // niveaux d'expérience (accueil)
    $('#level-row').innerHTML = LEVELS.filter((l) => !l.hidden).map((l) => `<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${l.id}"><b>${l.badge ? `<i class="lv-badge" aria-hidden="true">${l.badge}</i>` : ''}${esc(l.t)}</b><span>${esc(l.d)}</span></button>`).join('');
    $$('#level-row [data-level]').forEach((b) => b.addEventListener('click', () => this.setLevel(b.dataset.level)));
    this.syncLevel();
    // durées estimées (DUREES, demande 290) : sous le bouton Débuter, comme le chariot (1.99.97) : le total, puis chaque
    // section avec son dessin ; le Guide de séance (Réglages) lit les mêmes valeurs (une seule source)
    const hd = $('#home-dur');
    if (hd) {
      const tot = STEPS.reduce((t, st) => t + (DUREES[st.tab] || 0), 0);
      hd.innerHTML = `<p class="hd-tot">Environ ${dureeTxt(tot)}</p><ul class="hd-list">${STEPS.filter((st) => DUREES[st.tab]).map((st) => `<li>${ico(st.icon)}<span class="hd-t">${st.practice ? '' : st.n + '. '}${esc(st.title)}</span><span class="hd-d">≈\u00a0${dureeTxt(DUREES[st.tab])}</span></li>`).join('')}</ul>`;
    }
    $$('#tab-help [data-dur]').forEach((td) => { const m = DUREES[td.dataset.dur]; td.textContent = m ? dureeTxt(m) : ''; });
    for (const st of STEPS) {
      const head = $(`#tab-${st.tab} .sec-head`);
      if (!head) continue;
      // Simulateur : à part, c'est la pratique (en-tête mince, sans numéro, comme le chariot)
      if (st.practice) { head.classList.add('slim'); head.innerHTML = `${ico(st.icon)}<div><h2 class="tab-title">${st.title}</h2><p class="lead">${st.obj}</p></div>`; continue; }
      const num = `<span class="step-num" aria-hidden="true">${String(st.n).padStart(2, '0')}</span>`;
      const extra = DECKS[st.tab] ? `<div class="sec-tools"><button class="sec-reset" aria-label="Tout décocher" data-reset="${st.tab}" title="Pour un nouveau groupe, remettez toutes les vignettes à « non consultée »"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout décocher</button></div>` : '';
      head.classList.toggle('teal', st.n % 2 === 0);
      head.innerHTML = `${ico(st.icon)}${num}<div><h2 class="tab-title">${st.head || st.title}</h2><p class="lead">${st.lead}</p></div>${extra}`;
    }
    $$('[data-reset]').forEach((b) => b.addEventListener('click', () => this.resetDeck(b.dataset.reset)));
    this.buildDeck('safety');
    this.buildAccidents();
    this.buildSignals();
    this.buildSynth();
    this.buildSim();
    this.syncSteps();
    this.syncVoiceBtn();
    this.selectTab('home');
  }

  // ------------------------------------------------------------- diapositives
  thumbHTML(D, s, i, read) {
    return `<button class="sec-thumb${read[sheetKey(s)] ? ' read' : ''}" role="tab" data-slide="${i}" title="${esc(s.t)}">
        <span class="th-mini">${D.illus[s.fig || s.t] || ''}</span><span class="th-word">${esc(s.w)}</span><i class="seen" aria-hidden="true">${icon('check')}</i></button>`;
  }
  buildDeck(k) {
    const D = DECKS[k], read = this.read[k];
    $('#' + k).innerHTML = `<div class="sec-deck">
      <div class="sec-strip-wrap">
      <div class="sec-strip${D.groups ? ' sec-grouped' : ''}" role="tablist">${D.groups ? D.groups.map((name, g) => {
        const items = D.list.map((s, i) => [s, i]).filter(([s]) => s.g === g + 1);
        return `<div class="sec-grp" style="--n:${items.length}"><div class="sec-grp-h"><span>${esc(name)}</span><button type="button" class="sec-grp-quiz" data-act="quiz" data-kind="${D.quiz}-${g + 1}" data-from="${k}" title="Court quiz : ${esc(name)}">Quiz</button></div>
          <div class="sec-grp-row">${items.map(([s, i]) => this.thumbHTML(D, s, i, read)).join('')}</div></div>`;
      }).join('') : D.list.map((s, i) => this.thumbHTML(D, s, i, read)).join('')}
        <button class="sec-thumb sec-quiz" data-act="quiz" data-kind="${D.quiz}" data-from="${k}" title="Quiz de la section"><span class="th-mini">${ico('quiz')}</span><span class="th-word">Quiz</span><i class="seen" aria-hidden="true">${icon('check')}</i></button></div>
      <button type="button" class="ss-arrow ss-l" tabindex="-1" aria-label="Fiches précédentes">${icon('back')}</button>
      <button type="button" class="ss-arrow ss-r" tabindex="-1" aria-label="Fiches suivantes">${icon('forward')}</button>
      </div>
      <div class="sec-slide" id="slide-${k}"></div>
      <div class="sec-foot" id="sec-foot-${k}">
        <button type="button" class="sf-btn sf-prev" aria-label="Point précédent" title="Point précédent">${icon('back')}</button>
        <div class="sf-body"><div class="sf-pos"></div><p class="sf-text" aria-live="polite"></p></div>
        <button type="button" class="sf-btn sf-next primary" aria-label="Point suivant" title="Point suivant">${icon('forward')}</button>
      </div>
    </div>`;
    // rangée des vignettes plus large que l'écran : flèches aux bords et fondu du côté des vignettes cachées (comme le chariot)
    const strip = $(`#${k} .sec-strip`);
    strip.addEventListener('scroll', () => this.syncStrip(k), { passive: true });
    addEventListener('resize', () => this.syncStrip(k));
    $$(`#${k} .ss-arrow`).forEach((b) => b.addEventListener('click', () => {
      strip.scrollBy({ left: (b.classList.contains('ss-l') ? -1 : 1) * strip.clientWidth * 0.75, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }));
    $(`#sec-foot-${k} .sf-prev`).addEventListener('click', () => this.deckStep(k, -1));
    $(`#sec-foot-${k} .sf-next`).addEventListener('click', () => this.deckStep(k, 1));
    swipePoints($(`#slide-${k}`), (d) => this.deckStep(k, d));
    $('#slide-' + k).addEventListener('click', (e) => {
      const p = e.target.closest('.sec-text [data-pt]');
      if (!p) return;
      const s = DECKS[k].list[this.deckIdx[k]];
      e.currentTarget.querySelectorAll('.sec-text [data-pt]').forEach((x) => x.classList.toggle('reading', x === p));
      this.setPoint(k, +p.dataset.pt);
      if (this.settings.narrSlides) this.speakSlide(k, s, +p.dataset.pt);
    });
    $$(`#${k} .sec-thumb[data-slide]`).forEach((b) => b.addEventListener('click', () => { this.deckUser = true; this.showSlide(k, +b.dataset.slide); }));
    // la personne fait défiler le texte elle-même : tout le texte reprend le même éclairage (comme le chariot)
    const unfocus = () => { const t = $(`#slide-${k} .sec-text`); if (t) t.classList.toggle('reading', false); };
    ['wheel', 'touchmove'].forEach((ev) => $('#slide-' + k).addEventListener(ev, unfocus, { passive: true }));
    this.showSlide(k, 0);
  }
  // rangée des vignettes : flèche et fondu du côté où d'autres vignettes sont cachées
  syncStrip(k) {
    const st = $(`#${k} .sec-strip`), w = st && st.parentElement;
    if (!st || !w || !w.classList.contains('sec-strip-wrap')) return;
    w.classList.toggle('more-l', st.scrollLeft > 2);
    w.classList.toggle('more-r', st.scrollLeft + st.clientWidth < st.scrollWidth - 2);
  }
  resetDeck(k) {
    this.read[k] = {}; store.set('read-' + k, {});
    $$(`#${k} .sec-thumb[data-slide]`).forEach((x) => x.classList.remove('read'));
    this.markRead(k, DECKS[k].list[this.deckIdx[k]]);
  }
  showSlide(k, i, pt0 = 0) {
    const list = DECKS[k].list, n = list.length;
    i = (i + n) % n;
    this.deckIdx[k] = i;
    const s = list[i], box = $('#slide-' + k);
    const fig = `<figure class="th-fig">${DECKS[k].illus[s.fig || s.t] || ''}${s.img ? `<figcaption>${esc(s.img)}</figcaption>` : ''}</figure>`;
    const tabs = s.tool ? `<div class="cg-figtabs" role="tablist"><button class="on" data-fig="img">Illustration</button><button data-fig="tool">${TOOL_NAMES[s.tool]}</button></div>` : '';
    box.classList.toggle('with-tool', !!s.tool);
    box.innerHTML = `<div class="cg-figcol">${tabs}<div class="cg-figbox">${fig}</div></div>
      <div class="sec-text">${this.slideText(s, i, n)}</div>`;
    $$(`#${k} .sec-thumb[data-slide]`).forEach((b) => { const on = +b.dataset.slide === i; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    // rangée de vignettes plus large que l'écran (Sécurité : trois groupes) : la vignette en cours reste visible
    const cur = $(`#${k} .sec-thumb.on`), strip = cur && cur.closest('.sec-strip');
    if (strip && strip.scrollWidth > strip.clientWidth + 1) { const r = cur.getBoundingClientRect(), R = strip.getBoundingClientRect(); strip.scrollBy({ left: (r.left + r.width / 2) - (R.left + R.width / 2), behavior: 'smooth' }); }
    requestAnimationFrame(() => this.syncStrip(k));
    box.querySelectorAll('[data-step-slide]').forEach((b) => b.addEventListener('click', () => { this.deckUser = true; this.showSlide(k, i + +b.dataset.stepSlide); }));
    box.querySelectorAll('[data-fig]').forEach((b) => b.addEventListener('click', () => {
      box.querySelectorAll('[data-fig]').forEach((x) => x.classList.toggle('on', x === b));
      const fb = box.querySelector('.cg-figbox');
      if (b.dataset.fig === 'img') { fb.innerHTML = fig; this.setPoint(k, 0); }
      else { fb.innerHTML = '<div class="cg-tool"></div>'; TOOLS[s.tool](fb.firstChild); }
    }));
    this.markRead(k, s);
    const pt = pt0 < 0 ? s.p.length : pt0;
    this.setPoint(k, pt);
    requestAnimationFrame(() => this.fitSlideText());
    if (this.deckUser) this.speakSlide(k, s, pt);
  }
  // zone du bas (comme le chariot) : point suivant / précédent ; au bout de la fiche, premier point de la suivante
  // (dernier point de la précédente)
  deckStep(k, d) {
    const list = DECKS[k].list, i = this.deckIdx[k] || 0, s = list[i], n = s.p.length + 1;
    const pt = ((this.deckPt || {})[k] || 0) + d;
    this.deckUser = true;
    if (pt >= 0 && pt < n) {
      this.setPoint(k, pt);
      if (this.settings.narrSlides) this.speakSlide(k, s, pt);
      return;
    }
    const j = i + (d > 0 ? 1 : -1);
    if (j < 0 || j >= list.length) return;
    this.showSlide(k, j, d > 0 ? 0 : -1);
  }
  // zone du bas : « TITRE  n / N » et le point en cours ; le point est en évidence dans la liste
  syncFoot(k, pt) {
    const foot = $(`#sec-foot-${k}`), s = DECKS[k].list[this.deckIdx[k] || 0];
    if (!foot || !s) return;
    const pts = [s.d, ...s.p], n = pts.length, i = this.deckIdx[k] || 0;
    $$(`#slide-${k} .sec-text [data-pt]`).forEach((e) => e.classList.toggle('pt-on', +e.dataset.pt === pt));
    foot.querySelector('.sf-pos').innerHTML = `<b>${esc(s.t)}</b><span>${pt + 1}&nbsp;/&nbsp;${n}</span>`;
    foot.querySelector('.sf-text').innerHTML = strong(s.r || pts[pt] || '');
    foot.querySelector('.sf-prev').disabled = i === 0 && pt === 0;
    foot.querySelector('.sf-next').disabled = i === DECKS[k].list.length - 1 && pt === n - 1;
  }
  // hauteur du texte de la zone du bas : celle du point le plus long de la section (la zone ne saute pas d'un
  // point à l'autre), au plus la hauteur permise par le style (au-delà, le texte du point défile)
  footFit(k) {
    const ft = $(`#sec-foot-${k} .sf-text`);
    if (!ft) return;
    if (ft.offsetParent === null || document.body.classList.contains('phone-ui') || $(`#tab-${k}`).classList.contains('sec-tight2')) { ft.style.minHeight = ''; return; }
    const key = `${innerWidth}x${innerHeight}@${this.uiScale || 1}:${document.body.className}`;
    this.footH = this.footH || {};
    if (!this.footH[k] || this.footH[k].key !== key) {
      const keep = ft.innerHTML;
      ft.style.minHeight = '';
      let h = 0;
      for (const x of DECKS[k].list) for (const q of (x.r ? [x.r] : [x.d, ...x.p])) { ft.innerHTML = strong(q); h = Math.max(h, ft.scrollHeight); }
      ft.innerHTML = keep;
      this.footH[k] = { key, h };
    }
    const mx = parseFloat(getComputedStyle(ft).maxHeight);
    ft.style.minHeight = Math.min(this.footH[k].h, isFinite(mx) ? mx : Infinity) + 'px';
  }
  slideText(s, i, n) {
    return `<h3>${esc(s.t)}</h3><p class="th-danger" data-pt="0"><span class="th-warn" aria-label="Important">⚠</span> <span>${strong(s.d)}</span></p><ul>${s.p.map((p, j) => `<li data-pt="${j + 1}">${strong(p)}</li>`).join('')}</ul>`;
  }
  // Texte des fiches aussi gros que possible sans ascenseur (comme le chariot) : image dans le tiers de gauche,
  // texte dans les deux tiers de droite ; même taille de texte sur toutes les fiches d'une section (celle de la
  // fiche la plus longue, mesurée une fois pour chaque taille de fenêtre et de texte) ; l'image rapetisse
  // avant le texte. Écran étroit : la fiche s'empile et la page défile.
  fitSlideText() {
    const k = this.uiScale || 1;
    this.secFit = this.secFit || {};
    for (const d of [...Object.keys(DECKS), 'accidents', 'signals']) {
      const sl = d === 'accidents' ? $('#case-slide') : d === 'signals' ? $('#sig-slide') : $(`#slide-${d}`), tab = $(`#tab-${d}`);
      const t = sl && sl.querySelector(':scope > .sec-text');
      if (!t || sl.offsetParent === null) continue;
      const fig = sl.querySelector('.th-fig'), cap = fig && fig.querySelector('figcaption'), svg = fig && (fig.querySelector('.th-svg') || fig.querySelector('svg'));
      const unfit = () => { t.style.fontSize = ''; t.style.removeProperty('--read'); sl.style.removeProperty('--read'); sl.classList.remove('fit-fig', 'sec-hug'); if (cap) cap.style.fontSize = ''; if (svg) svg.style.maxHeight = ''; tab.classList.remove('sec-tight', 'sec-tight2'); if (DECKS[d]) this.footFit(d); };
      if (innerWidth <= 1000 || innerWidth / k <= 700 || document.body.classList.contains('phone-ui')) { document.body.classList.remove('sec-stack'); unfit(); continue; }
      document.body.classList.remove('sec-stack');
      sl.classList.remove('sec-hug');
      sl.classList.add('fit-fig');
      const room = () => { const cs = getComputedStyle(sl); return sl.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom); };
      const col = sl.querySelector('.cg-figcol') || fig;
      const fitFig = () => {
        if (!svg) return;
        svg.style.maxHeight = '';
        const over = col.scrollHeight - room();
        if (over > 0) svg.style.maxHeight = Math.max(80, svg.getBoundingClientRect().height / (sl.getBoundingClientRect().height / (sl.offsetHeight || 1) || 1) - over) + 'px';
      };
      const fits = () => t.scrollHeight <= t.clientHeight + 1 && (col === fig || !col || col.scrollHeight <= room() + 1);
      const setAll = (z) => { t.style.fontSize = z.toFixed(2) + 'em'; t.style.setProperty('--read', (18 * z).toFixed(1) + 'px'); sl.style.setProperty('--read', (18 * z).toFixed(1) + 'px'); if (cap) cap.style.fontSize = (18 * 0.88 * Math.min(1, z + 0.1)).toFixed(1) + 'px'; fitFig(); };
      if (DECKS[d]) this.footFit(d);
      const key = `${innerWidth}x${innerHeight}@${k}`;
      if (DECKS[d] && (!this.secFit[d] || this.secFit[d].key !== key)) {
        const keep = t.innerHTML, list = DECKS[d].list;
        const need = () => { let z = 1; setAll(1); while (!fits() && z - 0.04 >= this.slideZMin()) { z -= 0.04; setAll(z); } return z; };
        const each = () => Math.min(...list.map((x, i) => { t.innerHTML = this.slideText(x, i, list.length); return need(); }));
        // fenêtre basse, par paliers (comme le chariot) : 1) en-tête et vignettes aplatis ; 2) seulement si la fiche
        // garde moins de la moitié de la hauteur : la zone du bas garde la navigation et la position (le point se lit,
        // surligné, dans la liste)
        const deck = sl.parentElement;
        let tight = 0, z = 1;
        for (; tight <= 2; tight++) {
          tab.classList.toggle('sec-tight', tight >= 1); tab.classList.toggle('sec-tight2', tight >= 2);
          this.footFit(d); z = each();
          if (z >= 1 || (tight === 1 && sl.offsetHeight >= deck.clientHeight * 0.5)) break;
        }
        tight = Math.min(tight, 2);
        t.innerHTML = keep;
        t.querySelectorAll('[data-step-slide]').forEach((b) => b.addEventListener('click', () => { this.deckUser = true; this.showSlide(d, this.deckIdx[d] + +b.dataset.stepSlide); }));
        this.secFit[d] = { key, z, tight };
      }
      let z = 1;
      if (DECKS[d]) { tab.classList.toggle('sec-tight', this.secFit[d].tight >= 1); tab.classList.toggle('sec-tight2', this.secFit[d].tight >= 2); this.footFit(d); z = this.secFit[d].z; }
      else tab.classList.remove('sec-tight');
      setAll(z);
      while (!fits() && z - 0.04 >= this.slideZMin()) { z -= 0.04; setAll(z); }
      // autres sections (accidents, signaux) : vignettes aplaties si le texte devient trop petit
      if (!DECKS[d] && z < 0.8) { tab.classList.add('sec-tight'); z = 1; setAll(z); while (!fits() && z - 0.04 >= this.slideZMin()) { z -= 0.04; setAll(z); } }
      if (d !== 'accidents') sl.classList.add('sec-hug');
    }
  }
  markRead(k, s) {
    const list = DECKS[k].list, read = this.read[k];
    const before = list.every((x) => read[sheetKey(x)]);
    read[sheetKey(s)] = true;
    store.set('read-' + k, read);
    if (this.deckUser) this.todoClear('safety:' + sheetKey(s));   // vignette ouverte par l'élève (pas l'affichage de départ)
    const th = $(`#${k} .sec-thumb[data-slide="${list.indexOf(s)}"]`);
    if (th) th.classList.add('read');
    if (this.settings.student) this.syncSteps();
    if (!before && list.every((x) => read[sheetKey(x)])) this.inviteQuiz($(`#slide-${k} .cg-figcol`) || $(`#slide-${k}`), DECKS[k].quiz, k);
  }
  inviteQuiz(host, kind, from) {
    if (!host) return;
    this.closeQuizInvite();
    const el = document.createElement('div');
    const parts = kind === 'xq-start';
    el.className = parts ? 'quiz-invite qi-fixed' : 'quiz-invite';
    el.setAttribute('role', 'dialog');
    const act = kind === 'xq-start' ? 'data-act="xq-start"' : `data-act="quiz" data-kind="${kind}" data-from="${from}"`;
    el.innerHTML = `<div class="qi-card"><p class="qi-t">✔ Vous avez tout consulté.</p><p class="qi-q">${esc(parts ? QUIZ_INVITE_PARTS : QUIZ_INVITE)}</p>
      <div class="qi-acts"><button class="primary" ${act}>Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`;
    el.addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (a && a.dataset.act === 'xq-start') { e.stopPropagation(); this.closeQuizInvite(); this.explorer.startQuiz(); return; }
      if (a || e.target.closest('.qi-later')) this.closeQuizInvite();
    });
    (parts ? document.body : host).appendChild(el);
    // image trop petite (téléphone) : la carte s'affiche au centre de l'écran, entière
    const card = el.querySelector('.qi-card');
    if (card && card.scrollHeight + 24 > el.clientHeight) el.classList.add('qi-fixed');
    this.speakPage(parts ? QUIZ_INVITE_PARTS : QUIZ_INVITE);
  }
  closeQuizInvite() { $$('.quiz-invite').forEach((e) => e.parentNode.removeChild(e)); }

  // ------------------------------------------------------------- études d'accidents
  buildAccidents() {
    $('#accidents').innerHTML = `<div class="sec-deck">
      <div class="sec-strip cg-cases" role="tablist">${ACCIDENTS.map((c, i) => `<button class="sec-thumb${this.casesDone[c.id] ? ' read' : ''}" role="tab" data-case="${i}" title="${esc(c.title)}">
        <span class="th-mini">${CASE_ILLUS[c.id] || ''}</span><span class="th-word">Cas ${i + 1}</span><i class="seen" aria-hidden="true">${icon('check')}</i></button>`).join('')}
        <button class="sec-thumb sec-quiz" data-act="quiz" data-kind="accidents" data-from="accidents" title="Quiz des accidents"><span class="th-mini">${ico('quiz')}</span><span class="th-word">Quiz</span><i class="seen" aria-hidden="true">${icon('check')}</i></button></div>
      <div class="sec-slide cg-case" id="case-slide"></div></div>`;
    $$('#accidents [data-case]').forEach((b) => b.addEventListener('click', () => this.showCase(+b.dataset.case, true)));
    this.showCase(0);
  }
  showCase(i, user = false) {
    const c = ACCIDENTS[i], box = $('#case-slide');
    this.caseIdx = i;
    box.classList.remove('cg-asked', 'cg-done');   // nouveau cas : les faits d'abord, puis la question
    const order = shuffle(c.a.map((_, k) => k));
    box.innerHTML = `<div class="cg-figcol"><figure class="th-fig" title="Ce schéma simplifie la situation pour la formation.">${CASE_ILLUS[c.id] || ''}<figcaption>Ce schéma simplifie la situation pour la formation.</figcaption></figure></div>
      <div class="sec-text cg-case-text"><div class="xs-ref">${esc(c.ref)}${c.year ? ` · ${c.year}` : ''}</div><h3>${esc(c.title)}</h3>${c.risk ? `<p class="cg-risk">${esc(c.risk)}</p>` : ''}
        <h4>Ce qui s'est passé</h4><ol class="cg-facts">${c.facts.map((f) => `<li>${strong(f)}</li>`).join('')}</ol>
        <div class="cg-acts">${filmOf(c.id) >= 0 ? `<button type="button" class="cg-film${this.films && this.films.seen[c.id] ? ' seen' : ''}" data-film-case="${esc(c.id)}">▶ Voir le film</button>` : ''}<button type="button" class="primary cg-ask">Que fallait-il faire ? ▶</button></div>
        <div class="cg-q"><h4>${esc(c.q)}</h4><div class="quiz-a">${order.map((k) => `<button data-k="${k}">${esc(c.a[k])}</button>`).join('')}</div></div>
        <div class="cg-qe"></div>
        <div class="cg-slnav"><button data-case-step="-1">◀ Cas précédent</button><span>${i + 1} / ${ACCIDENTS.length}</span><button class="primary" data-case-step="1">Cas suivant ▶</button></div>
      </div>`;
    $$('#accidents [data-case]').forEach((b) => { const on = +b.dataset.case === i; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    box.querySelectorAll('[data-case-step]').forEach((b) => b.addEventListener('click', () => this.showCase((i + +b.dataset.caseStep + ACCIDENTS.length) % ACCIDENTS.length, true)));
    // ordinateur : en 2 temps. Les faits d'abord, à la taille de lecture ; le bouton « Que fallait-il faire ? »
    // met ensuite la question et ses réponses à la place du schéma (tiers gauche). Téléphone : question sous les faits.
    const sideMode = () => innerWidth > 1000 && !document.body.classList.contains('phone-ui') && !document.body.classList.contains('sec-stack');
    const fb = box.querySelector('.cg-film');
    if (fb) fb.addEventListener('click', () => { this.ensure3D(); if (this.films) this.films.open(filmOf(c.id)); });
    box.querySelector('.cg-ask').addEventListener('click', () => {
      box.classList.add('cg-asked');
      if (sideMode()) { const col = box.querySelector('.cg-figcol'); col.classList.add('cg-res'); col.appendChild(box.querySelector('.cg-q')); }
      this.speakPage(c.q);
      requestAnimationFrame(() => this.fitSlideText());
    });
    const qa = box.querySelector('.quiz-a');
    qa.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      if (qa.classList.contains('answered')) return;
      const k = +b.dataset.k, ok = k === c.c;
      qa.querySelectorAll('button').forEach((x) => { if (+x.dataset.k === c.c) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      qa.classList.add('answered');
      // ordinateur : l'explication et les mesures prennent la place des faits (à droite, taille de lecture) ;
      // la question et la bonne réponse restent à gauche. Les faits reviennent avec la vignette du cas.
      if (box.querySelector('.cg-figcol .cg-q')) box.classList.add('cg-done');
      box.querySelector(':scope > .sec-text .cg-qe').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b> ' : '<b class="bad">Réponse inexacte.</b> '}${esc(c.e)}</div>
        <h4>Mesures de prévention</h4><ul class="cg-lessons">${c.lessons.map((l) => `<li>${strong(l)}</li>`).join('')}</ul>`;
      // la bonne pratique en image (demande 283) : sous la question (ordinateur) ou en tête de l'explication
      if (CASE_GOOD[c.id]) {
        const good = `<figure class="th-fig cg-good">${CASE_GOOD[c.id]}<figcaption><b class="good">Bonne pratique</b></figcaption></figure>`;
        const col = box.querySelector('.cg-figcol.cg-res');
        if (col) col.insertAdjacentHTML('beforeend', good);
        else box.querySelector(':scope > .sec-text .cg-qe').insertAdjacentHTML('afterbegin', good);
      }
      this.casesDone[c.id] = true; store.set('casesDone', this.casesDone);
      this.todoClear('case:' + c.id);
      const th = $(`#accidents [data-case="${i}"]`); if (th) th.classList.add('read');
      this.syncSteps();
      this.speakPage(`${c.e} ${c.lessons.join(' ')}`);
      requestAnimationFrame(() => this.fitSlideText());
    }));
    const cf = box.querySelector('.th-fig'); if (cf) { this.tapIllus(cf); this.runIllus(cf); }
    if (user) this.speakPage(`${c.title}. ${c.facts.join(' ')} ${c.q}`);
    requestAnimationFrame(() => this.fitSlideText());
  }

  // ------------------------------------------------------------- signaux et radio
  // Signaux : même gabarit que Sécurité (comme le chariot) : vignettes en rangées en haut (les signaux, les
  // règles, la radio, le quiz), fiche dessous (geste à gauche, texte à droite). Un signal vu est coché.
  buildSignals() {
    this.sigSeen = store.get('sigSeen', {}) || {};
    const radioArt = '<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke="#1e516d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><rect x="92" y="44" width="56" height="96" rx="8" fill="#fff"/><path d="M104 44V18"/><rect x="102" y="58" width="36" height="26" rx="3" fill="#e4f1f8"/><circle cx="110" cy="100" r="4"/><circle cx="130" cy="100" r="4"/><circle cx="110" cy="118" r="4"/><circle cx="130" cy="118" r="4"/><path d="M160 70a18 18 0 0 1 0 30M172 60a32 32 0 0 1 0 50" stroke="#c4313a"/></svg>';
    const rulesArt = '<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke="#1e516d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><rect x="70" y="20" width="100" height="124" rx="4" fill="#fff"/><path d="M90 50h60M90 76h60M90 102h60M90 128h36"/><path d="m78 46 4 4 6-8M78 72l4 4 6-8M78 98l4 4 6-8" stroke="#2e9e5b"/></svg>';
    this.sigCards = [
      ...SIGNALS.map((g) => ({ id: g.id, w: g.t, art: signalSVG(g.id), g })),
      { id: 'regles', w: 'Règles', art: rulesArt, t: 'Règles des signaux', list: SIGNAL_RULES, note: 'Signaux selon ASME B30.5 et B30.22, CSA Z150 et Z150.3.' },
      { id: 'radio', w: 'Radio', art: radioArt, t: 'Guider par radio', list: RADIO.rules, radio: true },
    ];
    $('#signals').innerHTML = `<div class="sec-deck">
      <div class="sec-strip cg-sigstrip" role="tablist">${this.sigCards.map((c) => `<button class="sec-thumb${this.sigSeen[c.id] ? ' read' : ''}" role="tab" data-sig="${c.id}" title="${esc(c.w)}"><span class="th-mini">${c.art}</span><span class="th-word">${esc(c.w)}</span><i class="seen" aria-hidden="true">${icon('check')}</i></button>`).join('')}
        <button class="sec-thumb sec-quiz${this.progress.signalsQuiz ? ' read' : ''}" data-act="quiz" data-kind="signals" data-from="signals" title="Quiz des signaux"><span class="th-mini">${ico('quiz')}</span><span class="th-word">Quiz</span><i class="seen" aria-hidden="true">${icon('check')}</i></button></div>
      <div class="sec-slide cg-sig-slide" id="sig-slide"></div></div>`;
    $$('#signals [data-sig]').forEach((b) => b.addEventListener('click', () => this.showSignal(b.dataset.sig, true)));
    this.showSignal(SIGNALS[0].id);
  }
  showSignal(id, user = false) {
    const c = this.sigCards.find((x) => x.id === id), g = c.g;
    $$('#signals [data-sig]').forEach((x) => { const on = x.dataset.sig === id; x.classList.toggle('on', on); x.setAttribute('aria-selected', String(on)); });
    const text = g
      ? `<h3>${esc(g.t)}</h3><p>${esc(g.d)}</p>${g.src === 'usage' ? '<p class="note">Usage courant, pas un signal normalisé : confirmez-le avec le grutier avant de lever.</p>' : ''}`
      : `<h3>${esc(c.t)}</h3><ul>${c.list.map((r) => `<li>${strong(r)}</li>`).join('')}</ul>${c.radio ? `<h4>Exemple de dialogue</h4><dl class="cg-radio">${RADIO.example.map(([w, t]) => `<dt>${esc(w)}</dt><dd>« ${esc(t)} »</dd>`).join('')}</dl>` : ''}${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}`;
    $('#sig-slide').innerHTML = `<figure class="th-fig">${c.art}</figure><div class="sec-text">${text}</div>`;
    this.sigSeen[id] = true; store.set('sigSeen', this.sigSeen);
    const th = $(`#signals [data-sig="${id}"]`); if (th) th.classList.add('read');
    if (user) this.speakPage(g ? `${g.t}. ${g.d}` : [c.t + '.', ...c.list].join(' '));
    requestAnimationFrame(() => this.fitSlideText());
  }

  // ------------------------------------------------------------- révision
  // ------------------------------------------------------------- Simulateur : page d'entrée (demande 266)
  // Même page que le chariot : 4 cartes (Regarder d'abord, 1 · Découvrir, 2 · Apprendre, 3 · Pratiquer), puis les
  // défis par niveau, avec étoiles (meilleure note gardée sur ce poste, freeEx) et durée. Les cartes montrent le plan
  // de l'exercice (chantier, cibles numérotées) ; Découvrir montre la manette dessinée.
  defiGroups() {
    const all = exercises(FREE_LOADS).map((ex, i) => [ex, i]);
    return ['Débutant', 'Intermédiaire', 'Avancé'].map((lv, k) => ({ t: lv, k: k + 1, items: all.filter(([ex]) => ex.level === lv) })).filter((g) => g.items.length);
  }
  // mode Classe (demande 276) : aucune étoile ni point ; seulement le crochet des défis faits (freeExDone)
  defiStars(id) { if (!this.settings.student) return 0; const b = (store.get('freeEx', {}) || {})[id]; return typeof b === 'number' ? starsFor(b) : 0; }
  defiDone(id) { return !!(store.get('freeExDone', {}) || {})[id] || typeof (store.get('freeEx', {}) || {})[id] === 'number'; }
  buildSim() {
    const EX = exercises(FREE_LOADS), demo = EX.find(hasDemo), first = this.defiGroups()[0].items[0][0];
    // Fin de la page : volet replié « Comment les défis sont évalués » (comme #ex-welcome et #ex-rules du chariot ;
    // évaluation formative, aucun point : demandes 271 et 275) ; chaque écart de FREE_FAULTS avec son bon geste
    const rules = $('#ex-rules');
    if (rules) {
      const F = Object.values(FREE_FAULTS), grave = F.filter((f) => f.grave), autres = F.filter((f) => !f.grave);
      const li = (f) => `<li><span class="fr-ecart">${esc(f.t)}</span>${f.g ? `<span class="fr-geste">${icon('check')} ${esc(f.g)}</span>` : ''}</li>`;
      rules.innerHTML = `<p>Un bilan s'affiche à la fin : la liste <b>À améliorer</b>, avec le bon geste pour chaque écart.</p>
        <details class="fold ex-pts"><summary>Écarts graves (${grave.length})</summary><ul class="rules-list ex-faults">${grave.map(li).join('')}</ul></details>
        <details class="fold ex-pts"><summary>Autres écarts (${autres.length})</summary><ul class="rules-list ex-faults">${autres.map(li).join('')}</ul></details>`;
    }
    // rendu 3D de la scène de chaque défi (assets/cartes/ex-<id>.jpg, tools/cartes.js ; édition 1.0 bêta, demande 290 :
    // comme le chargeur, au lieu du plan numéroté, qui reste sur la fiche de départ)
    const plan = (ex) => `<img class="vcard-img" src="assets/cartes/ex-${ex.id || 'libre'}.jpg?v=${VERSION}" alt="" loading="lazy">`;
    const won = (ex) => this.defiStars(ex.id);
    const choice = (attrs, pic, kick, title, d, go, cls = '') => `<button class="card vcard choice-card ${cls}" ${attrs}>
        <span class="vcard-pic sim-pic">${pic}<span class="seen-mark" aria-label="Visite faite">✓</span></span>
        <span class="free-txt"><span class="free-kick">${kick}</span><h3>${title}</h3>
        <span class="free-d">${d}</span><span class="free-go">${go} ${icon('forward')}</span></span></button>`;
    $('#ex-free').innerHTML = `<div class="choice3${demo ? ' choice4' : ''}">
      ${demo ? choice(`data-sim="demo"`, plan(demo), 'Regarder d\'abord', 'Démonstration d\'une mission', 'La grue fait seule la mission. La voix explique chaque geste.', 'Regarder', 'auto-card') : ''}
      ${choice('data-sim="tour"', '<img class="vcard-img" src="assets/cartes/commandes.svg" alt="" loading="lazy">', '1 · Découvrir', 'Découverte du simulateur', "L'écran et les commandes.", 'Faire la visite', `discover-card${store.get('tourSeen', false) ? ' seen' : ''}`)}
      ${choice('data-goto-defis', plan(first), '2 · Apprendre', 'Défis', 'Du plus simple au plus difficile.', 'Voir les défis')}
      ${choice('data-sim="libre"', plan({ steps: [] }), '3 · Pratiquer', 'Pratique libre', 'Sans consigne. Bilan à la fin.', 'Simulateur')}
    </div>`;
    const card = (ex) => `<button class="card vcard defi-card${this.defiDone(ex.id) ? ' seen' : ''}" data-sim="${ex.id}">
      <span class="vcard-pic sim-pic">${plan(ex)}<span class="seen-mark" aria-label="Défi fait">✓</span><span class="defi-stars" aria-label="${won(ex)} étoile${won(ex) > 1 ? 's' : ''} sur 3">${starRow(won(ex))}</span></span>
      <h3>${esc(ex.t)}</h3><span class="meta"><span class="tag">${esc(ex.dur)}</span></span></button>`;
    const group = (g) => { const n = g.items.length * 3, w = g.items.reduce((t, [ex]) => t + won(ex), 0);
      return `<div class="lvl-group${w === n ? ' lvl-full' : ''}"><h4 class="lvl-t lvl-${g.k}">${g.t}<span>★ ${w} / ${n}</span></h4><div class="cards">${g.items.map(([ex]) => card(ex)).join('')}</div></div>`; };
    $('#ex-list').innerHTML = this.defiGroups().map(group).join('');
    $$('#tab-grue [data-sim]').forEach((b) => b.addEventListener('click', () => this.openSim(b.dataset.sim)));
    $('#tab-grue [data-goto-defis]').addEventListener('click', () => {
      const f = $('#ex-list .defi-card');
      (f ? f.closest('.lvl-group') : $('#ex-defis')).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      if (f) setTimeout(() => f.focus({ preventScroll: true }), 400);
    });
  }
  // étoiles et compteurs « ★ n / max » mis à jour sans reconstruire la page
  markDefis() {
    if (!$('#ex-list')) return;
    $$('#ex-list .defi-card').forEach((b) => {
      const k = this.defiStars(b.dataset.sim);
      b.classList.toggle('seen', this.defiDone(b.dataset.sim));
      const st = b.querySelector('.defi-stars'); if (st) { st.innerHTML = starRow(k); st.setAttribute('aria-label', `${k} étoile${k > 1 ? 's' : ''} sur 3`); }
    });
    $$('#ex-list .lvl-group').forEach((g) => {
      const cards = [...g.querySelectorAll('.defi-card')], n = cards.length * 3, w = cards.reduce((t, b) => t + this.defiStars(b.dataset.sim), 0);
      const sp = g.querySelector('.lvl-t span'); if (sp) sp.textContent = `★ ${w} / ${n}`;
      g.classList.toggle('lvl-full', n > 0 && w === n);
    });
    const dc = $('#tab-grue .discover-card'); if (dc) dc.classList.toggle('seen', !!store.get('tourSeen', false));
  }
  // Carte choisie : la grue s'ouvre (demo : démonstration d'une mission ; tour : visite guidée de l'écran, puis le
  // premier défi ; libre : pratique libre ; resume : retour dans la cour comme on l'a laissée ; sinon : un défi,
  // précédé de l'inspection en cartes et de la fiche de départ, src/depart.js, comme le chariot)
  openSim(kind) {
    if (!this.unlocked('grue')) { this.selectTab('grue'); return; }
    this.ensure3D();
    this.setNavOpen(false);
    this.closeQuizInvite();
    if (this.mode === 'explore') this.explorer.exit(null);
    const defi = !['demo', 'tour', 'libre', 'resume'].includes(kind) && exercises(FREE_LOADS).find((e) => e.id === kind);
    if (defi) {
      if (this.mode === 'free') this.free.exit();
      this.depart.open(defi, (id, demo, faults) => this.enterSim(id, demo, faults));
      return;
    }
    this.enterSim(kind);
  }
  enterSim(kind, demoOf = false, faults = []) {
    this.currentTab = 'grue';
    $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === 'grue'));
    this.syncNavToggle();
    this.narrator.stop();
    const f = this.free;
    if (this.mode !== 'free') f.start();
    if (kind === 'resume') { if (!f.ex && !f.done) f.showGoal(); return; }
    if (kind === 'demo') { const d = exercises(FREE_LOADS).find(hasDemo); f.startEx(d ? d.id : 'libre', !!d); return; }
    if (kind === 'tour') {
      f.startEx('libre', false, true);
      f.discovery = this.defiGroups()[0].items[0][0].id;
      requestAnimationFrame(() => requestAnimationFrame(() => { if (this.tour && f.on) this.tour.open(); if (!this.tour || !this.tour.on) f.discovery = null; }));
      return;
    }
    f.startEx(kind, demoOf, false, faults);
  }

  buildSynth() {
    const art = (a) => (a.sig ? signalSVG(a.sig) : SAFETY_ILLUS[a.th] || THEORY_ILLUS[a.th] || '');
    $('#gold-grid').innerHTML = GOLDEN_RULES.map((g, i) => `<button class="gold" data-gold="${i}"><span class="gold-pic">${art(g.art)}</span><span class="gold-n">${i + 1}</span><span class="gold-r">${esc(g.r)}</span></button>`).join('');
    $$('#gold-grid .gold').forEach((b) => b.addEventListener('click', () => {
      $$('#gold-grid .gold').forEach((x) => x.classList.toggle('on', x === b));
      this.speakPage(GOLDEN_RULES[+b.dataset.gold].v);
    }));
    const ready = store.get('ready', {}) || {};
    $('#ready-list').innerHTML = READY.map((r, i) => `<li><button class="ready${ready[i] ? ' yes' : ''}" data-ready="${i}" aria-pressed="${!!ready[i]}"><span class="box"></span>${esc(r.s)}</button><button class="ready-back" data-goto="${r.tab}">Revoir</button></li>`).join('');
    $$('#ready-list .ready').forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.ready; ready[i] = !ready[i];
      b.classList.toggle('yes', ready[i]); b.setAttribute('aria-pressed', String(ready[i])); store.set('ready', ready);
    }));
    $('#next-path').innerHTML = NEXT_PATH.map((n) => `<li><b>${esc(n.t)}</b><span>${esc(n.d)}</span></li>`).join('');
    this.buildProcs();
  }

  // ------------------------------------------------------------- Remettre les étapes en ordre (Révision, comme le chariot)
  // Une carte par procédure (src/procedures.js) : l'illustration de la fiche de Sécurité du même thème
  buildProcs() {
    const done = store.get('procsDone', {}) || {};
    $('#proc-list').innerHTML = PROCEDURES.map((pr, i) => `<button class="card vcard proc-card${done[pr.id] ? ' done' : ''}" data-proc="${i}">
      <span class="vcard-pic proc-pic">${SAFETY_ILLUS[pr.fig] || ''}</span>
      <h3>${esc(pr.title)}</h3>
      <span class="meta"><span class="tag">≈ ${procMinutes(pr)} min</span><span class="tag">${pr.steps.length} étapes</span>${done[pr.id] ? '<span class="tag ok">✔</span>' : ''}</span></button>`).join('');
    $$('#proc-list [data-proc]').forEach((b) => b.addEventListener('click', () => this.startProcedure(PROCEDURES[+b.dataset.proc])));
  }
  startProcedure(pr) {
    this.narrator.stop();
    this.closeQuizInvite();
    const opts = shuffle([...pr.steps.map((s, i) => ({ ...s, i, kind: 'step' })), ...pr.traps.map((s, i) => ({ ...s, i, kind: 'trap' }))]);
    this.proc = { pr, opts, done: [], traps: new Set(), order: 0, trapErr: 0, fb: { cls: '', html: '' } };
    this.procFrom = this.currentTab || 'synth';
    this.mode = 'proc';
    this.showScreen('#proc');
    this.renderProcedure();
  }
  renderProcedure() {
    const P = this.proc, pr = P.pr;
    const body = $('#proc-body');
    const seq = P.done.map((i) => `<li>${esc(pr.steps[i].t)}</li>`).join('');
    const head = `<div class="proc-head"><h2>${esc(pr.title)}</h2></div>`, intro = `<p class="proc-intro">${esc(pr.intro)}</p>`;
    if (P.done.length === pr.steps.length) {
      // évaluation formative (demande 275) : aucun seuil ni verdict ; « À améliorer » dit ce qui reste à travailler
      const done = store.get('procsDone', {}) || {}; done[pr.id] = true; store.set('procsDone', done);
      const fix = [P.order ? `Étapes choisies hors séquence : ${P.order}. Suivez l'ordre de la procédure complète ci-dessous.` : '',
        P.trapErr ? `Gestes à risque choisis : ${P.trapErr}. Relisez les étapes : chacune protège contre un risque.` : ''].filter(Boolean);
      body.innerHTML = `${head}<div class="proc-sub">Procédure terminée</div>
        ${fix.length ? `<div class="proc-fix"><b>À améliorer</b><ul>${fix.map((t) => `<li>${t}</li>`).join('')}</ul></div>` : '<p class="good">Toutes les étapes sont dans l\'ordre, sans geste à risque.</p>'}
        <div class="proc-sub">Procédure complète</div><ol class="proc-seq">${seq}</ol>
        <div class="modal-actions"><button id="pr-again">Recommencer</button><button id="pr-close" class="primary">Terminer</button></div>`;
      $('#pr-again').onclick = () => this.startProcedure(pr);
      $('#pr-close').onclick = () => this.closeProcedure();
      this.buildProcs();
      return;
    }
    const left = P.opts.filter((o) => !(o.kind === 'step' && P.done.includes(o.i)));
    body.innerHTML = `${head}${intro}${P.fb.html ? `<div class="proc-fb ${P.fb.cls}">${P.fb.html}</div>` : ''}
      ${seq ? `<div class="proc-sub">Étapes réalisées (${P.done.length} sur ${pr.steps.length})</div><ol class="proc-seq">${seq}</ol>` : ''}
      <div class="proc-sub">Choisissez la prochaine étape</div>
      <div class="proc-opts">${left.map((o) => { const hit = o.kind === 'trap' && P.traps.has(o.i); return `<button data-k="${o.kind}" data-i="${o.i}"${hit ? ' class="trap-hit" disabled' : ''}>${esc(o.t)}</button>`; }).join('')}</div>
      <div class="modal-actions"><button id="pr-quit">Quitter</button></div>`;
    $('#pr-quit').onclick = () => this.closeProcedure();
    body.querySelectorAll('.proc-opts button').forEach((b) => b.addEventListener('click', () => this.chooseProcedure(b.dataset.k, +b.dataset.i)));
  }
  chooseProcedure(kind, i) {
    const P = this.proc, pr = P.pr;
    if (kind === 'trap') {
      P.traps.add(i); P.trapErr++;
      P.fb = { cls: 'bad', html: `<b class="bad">Geste à risque.</b> ${esc(pr.traps[i].why)}` };
    } else {
      const s = pr.steps[i];
      const minRank = Math.min(...pr.steps.filter((_, j) => !P.done.includes(j)).map((x) => x.r));
      if (s.r === minRank) {
        P.done.push(i);
        P.fb = { cls: 'good', html: `<b class="good">Bonne étape.</b> ${esc(s.why)}` };
      } else {
        P.order++;
        P.fb = { cls: 'bad', html: '<b class="bad">Cette étape vient plus tard.</b> Une autre étape la précède : relisez la situation et trouvez la première étape.' };
      }
    }
    this.renderProcedure();
    const b = $('#proc-body'); if (b) b.scrollTop = 0;
  }
  closeProcedure() {
    this.proc = null;
    this.backToMenu(this.procFrom || 'synth');
  }

  // ------------------------------------------------------------- liaisons
  bindUI() {
    document.addEventListener('click', (e) => {
      const g = e.target.closest('[data-goto]');
      if (g) {
        this.selectTab(g.dataset.goto);
        // lien « Sources et licence » de l'accueil : ouvre cette section des Réglages
        const src = g.classList.contains('lic-src') && $('#tab-help .set-src');
        if (src) { src.open = true; requestAnimationFrame(() => src.scrollIntoView({ block: 'start' })); }
        return;
      }
      const t = e.target.closest('.tabs button[data-tab]');
      if (t) { this.selectTab(t.dataset.tab); return; }
      const a = e.target.closest('[data-act]');
      if (a && !a.closest('#xp-side') && !a.closest('#xp-foot') && !a.closest('#free')) this.uiAct(a.dataset.act, a);
    });
    $('#nav-toggle').addEventListener('click', () => this.setNavOpen(!document.body.classList.contains('nav-open')));
    this.narrator.onchange = () => this.syncNarrCtl();
    $('#nc-toggle').addEventListener('click', () => { if (this.narrator.paused) this.narrator.resume(); else this.narrator.pause(); });
    $('#nc-stop').addEventListener('click', () => this.narrator.stop());
    const nci = $('#nc-inline');
    if (nci) {
      nci.querySelector('.nci-toggle').addEventListener('click', () => { if (this.narrator.paused) this.narrator.resume(); else this.narrator.pause(); });
      nci.querySelector('.nci-stop').addEventListener('click', () => this.narrator.stop());
      const rate = nci.querySelector('.nci-rate');
      if (rate) {
        const show = () => { rate.textContent = `${String(this.narrator.rate).replace('.', ',')}×`; const sel = $('#opt-narr-rate'); if (sel) sel.value = String(this.narrator.rate); };
        this.showNarrRate = show;
        this.narrator.setRate(+(store.get('narrRate', 1)) || 1); show();
        rate.addEventListener('click', () => {
          const i = NARR_RATES.indexOf(this.narrator.rate);
          this.narrator.setRate(NARR_RATES[(i + 1) % NARR_RATES.length]); store.set('narrRate', this.narrator.rate); show();
        });
      }
    }
    const S = this.settings, save = () => store.set('settings', S);
    this.refreshPad();
    $('#opt-look').value = S.look;
    $('#opt-look').onchange = (e) => { S.look = e.target.value; S.lookChosen = true; save(); this.applyLook(); this.fitHome(); requestAnimationFrame(() => this.fitSlideText()); };
    $('#nav-fold').addEventListener('click', () => this.setNavRail(!document.body.classList.contains('nav-rail')));
    this.setNavRail(!!store.get('navRail', false), false);
    $('#opt-scale').value = S.scale; $('#opt-scale').onchange = (e) => { S.scale = e.target.value; this.applyLook(); this.fitHome(); save(); requestAnimationFrame(() => this.fitSlideText()); };
    $('#opt-inspection').checked = S.inspection !== false; $('#opt-inspection').onchange = (e) => { S.inspection = e.target.checked; save(); };
    $('#opt-quality').value = S.quality; $('#opt-quality').onchange = (e) => { S.quality = e.target.value; this.renderer.shadowMap.enabled = S.quality !== 'low'; save(); };
    $('#opt-focus').checked = S.readFocus !== false;
    $('#opt-focus').onchange = (e) => { S.readFocus = e.target.checked; save(); if (!e.target.checked) $$('.sec-text.reading').forEach((t) => t.classList.toggle('reading', false)); };
    $('#opt-still').checked = !!S.stillIllus; document.body.classList.toggle('still-illus', !!S.stillIllus);
    $('#opt-still').onchange = (e) => { S.stillIllus = e.target.checked; document.body.classList.toggle('still-illus', e.target.checked); save(); };
    // choix de la voix (demande 243) : enregistrée (voix du Québec) ou voix de l'appareil ; mémorisé sur le poste
    const vx = $('#opt-voix');
    if (vx) {
      // voix par défaut : homme, vitesse 1× (demande 259, comme le chariot) ; un choix fait dans les Réglages est gardé
      if (!S.voixChosen) S.voix = 'homme';
      this.narrator.setVoice(S.voix);
      vx.value = this.narrator.kind;
      vx.addEventListener('change', (e) => { S.voix = e.target.value; S.voixChosen = true; save(); this.narrator.setVoice(S.voix); this.syncVoiceInfo(); this.narrator.say(VOICE_TEST, true); });
      $('#opt-voix-test').addEventListener('click', () => this.narrator.say(VOICE_TEST, true));
    }
    const nr = $('#opt-narr-rate');
    if (nr) { nr.value = String(+(store.get('narrRate', 1)) || 1); nr.onchange = (e) => { this.narrator.setRate(+e.target.value); store.set('narrRate', this.narrator.rate); if (this.showNarrRate) this.showNarrRate(); }; }
    $('#opt-narr-slides').checked = S.narrSlides; $('#opt-narr-slides').onchange = (e) => { S.narrSlides = e.target.checked; this.syncVoiceBtn(); save(); };
    $$('input[name="opt-mode"]').forEach((r) => { r.checked = (r.value === 'student') === !!S.student; r.onchange = () => this.setStudent(r.value === 'student'); });
    this.syncVoiceInfo();
    $('#narr-sheet').addEventListener('click', (e) => { if (e.target.id === 'narr-sheet') this.closeNarrSheet(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#narr-sheet').classList.contains('hidden')) { e.stopPropagation(); this.closeNarrSheet(); } }, true);
    this.syncMode();
    this.syncFullscreenBtn();
    document.addEventListener('fullscreenchange', () => this.syncFullscreenBtn());
    document.addEventListener('pleinecran', () => this.syncFullscreenBtn());   // app/plein-ecran.js (iPhone, écran d'accueil)
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.mode === 'quiz') { this.backToMenu(this.quizFrom || 'synth'); return; }
      if (e.key === 'Escape' && this.mode === 'proc') { this.closeProcedure(); return; }
      if (this.mode !== 'menu' || (e.target.closest && e.target.closest('input, select, textarea'))) return;
      if (DECKS[this.currentTab] && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) this.deckStep(this.currentTab, e.key === 'ArrowRight' ? 1 : -1);
    });
  }
  syncMode() {
    const b = $('#mode-badge');
    if (b) {
      const ic = this.settings.student
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/></svg>';
      b.innerHTML = `${ic}<span>${this.settings.student ? 'Individuel' : 'En classe'}</span>`;
      b.title = this.settings.student ? 'Mode individuel : le participant ouvre les sections dans l\'ordre. Cliquez pour passer en mode en classe.' : 'Mode en classe : toutes les sections sont ouvertes. Cliquez pour passer en mode individuel.';
      b.classList.toggle('student', !!this.settings.student);
    }
    this.syncSteps();
  }
  // Réglages : nombre de phrases enregistrées, ou voix de l'appareil choisie
  syncVoiceInfo() {
    const el = $('#voice-info');
    if (!el) return;
    el.textContent = this.narrator.device ? "La voix de l'ordinateur lit toutes les phrases." : this.narrator.recordedCount ? `${this.narrator.recordedCount} phrases préenregistrées (voix du Québec). La voix de l'ordinateur lit les autres phrases.` : "La voix de l'ordinateur lit les phrases. Les enregistrements en voix du Québec se créent à la publication.";
  }
  syncNarrCtl() {
    const n = this.narrator, on = n.speaking;
    $('#narr-ctl').classList.add('hidden');
    $('#narr-ctl').classList.toggle('paused', !!n.paused);
    const inl = $('#nc-inline');
    if (inl) { inl.classList.toggle('hidden', !on); inl.classList.toggle('paused', !!n.paused); }
  }
  syncFullscreenBtn() {
    const pe = window.pleinEcran, on = pe ? pe.actif : !!document.fullscreenElement;
    const svg = (paths) => `<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${paths.map((d, i) => `<path class="c${i}" d="${d}"/>`).join('')}</svg>`;
    $$('.fs-btn').forEach((b) => {
      b.innerHTML = on ? svg(['M9 4v5H4', 'M20 9h-5V4', 'M15 20v-5h5', 'M4 15h5v5']) : svg(['M4 9V4h5', 'M15 4h5v5', 'M20 15v5h-5', 'M9 20H4v-5']);
      b.title = on ? 'Quitter le plein écran' : pe && pe.aideSeulement ? 'Plein écran : ajouter la formation à l\'écran d\'accueil' : 'Plein écran (F11)';
    });
  }
  // Taille de l'interface (comme le chariot) : en automatique, 150 % sur les écrans de 1800 px et plus
  // (téléviseur), 85 % sous 1300 px ou sur écran tactile, sinon 90 %.
  // Manette : tableau de réglage (Outils) et colonne Manette du tableau des commandes, selon la disposition
  refreshPad() {
    const box = document.getElementById('pad-map');
    if (box) { box.innerHTML = padMapHTML(); bindPadMap(box, () => this.refreshPad()); }
    // manette dessinée au-dessus du tableau : elle suit la disposition choisie
    const draw = document.getElementById('pad-draw');
    if (draw) draw.innerHTML = padIconsSVG();
    const M = padMap(), low = (t) => t.charAt(0).toLowerCase() + t.slice(1);
    document.querySelectorAll('[data-pad]').forEach((td) => {
      const [kind, ids] = td.dataset.pad.split(':');
      td.textContent = ids.split(',').map((id) => {
        if (kind === 'm') { const t = moveText(id); return `${low(t.input)} (${t.how})`; }
        return low(PAD_BUTTONS[M.buttons[id]].n);
      }).join(' / ');
    });
  }

  // taille réelle (px à l'écran) des titres du menu de gauche : plancher du texte des pages
  navTextPx() {
    const b = $('#side-nav .tabs button[data-tab]');
    if (!b || b.offsetParent === null) return 0;
    return parseFloat(getComputedStyle(b).fontSize) * (b.currentCSSZoom || this.navScale || 1);
  }
  // plus petite réduction du texte d'une fiche : jamais sous la taille du menu (sinon, la fiche défile)
  slideZMin() { return Math.max(0.62, this.navTextPx() / (18 * (this.uiScale || 1))); }

  // marges des vues 3D : papier beige, ou fond de l'apparence Nuit
  paperHex() { return document.body.classList.contains('theme-nuit') ? 0x12161c : 0xe9e4da; }

  // Apparence : Nuit (par défaut), Classique ou Claire (app/theme-nuit.css, app/theme-clair.css), comme le chariot
  applyLook() {
    const look = this.settings.look;
    document.body.classList.add('theme-cahier');
    document.body.classList.toggle('theme-clair', look === 'clair');
    document.body.classList.toggle('theme-nuit', look === 'nuit');
    document.documentElement.style.colorScheme = look === 'nuit' ? 'dark' : '';
    let k = parseFloat(this.settings.scale);
    if (k > 1.5) { k = 1.5; this.settings.scale = '1.5'; }   // ancien palier 175 % retiré
    const coarse = matchMedia && matchMedia('(pointer: coarse)').matches;
    if (!(k > 0) && document.body.classList.contains('phone-ui')) k = 1;
    if (!(k > 0)) k = innerWidth >= 1800 ? 1.5 : (innerWidth < 1300 || coarse) ? 0.85 : 0.9;
    document.body.classList.toggle('compact', innerWidth < 1300 || coarse);
    const R = document.documentElement.style;
    R.setProperty('--ui-scale', k);
    R.setProperty('--hud-scale', Math.min(k, 1.15));   // grue libre : panneaux plafonnés à 115 %
    R.setProperty('--page-scale', k);                  // menu de gauche : taille de la page
    // menu de gauche : 100 % jusqu'à 115 % (plus petit si l'écran l'exige), puis une seule taille à 130 % et 150 %
    this.navScale = k < 1 ? k : k < 1.29 ? 1 : NAV_BIG;
    R.setProperty('--nav-scale', this.navScale);
    document.body.classList.toggle('big-ui', k > 1.01);
    document.body.classList.toggle('ui-xl', k >= 1.29);
    document.body.classList.toggle('ui-xxl', k >= 1.45);
    this.uiScale = k;
    requestAnimationFrame(() => this.fitNav());
    const pct = $('#nav-tools .tt-pct');
    if (pct) {
      pct.innerHTML = `${Math.round(k * 100)}&nbsp;%`;
      pct.classList.toggle('manual', parseFloat(this.settings.scale) > 0);
      $('#nav-tools .tt-a-down').disabled = k <= UI_STEPS[0] + 0.001;
      $('#nav-tools .tt-a-up').disabled = k >= UI_STEPS[UI_STEPS.length - 1] - 0.001;
    }
  }
  // Menu de gauche escamotable : rentré, il reste un rail étroit avec les dessins des sections (infobulle = nom).
  // Le même bouton, au même endroit (coin haut gauche), le ressort. Choix mémorisé sur le poste (comme le chariot).
  setNavRail(on, save = true) {
    document.body.classList.toggle('nav-rail', on);
    const btn = $('#nav-fold'), lbl = on ? 'Ouvrir le menu' : 'Rentrer le menu';
    btn.setAttribute('aria-expanded', String(!on)); btn.setAttribute('aria-label', lbl); btn.title = lbl;
    $$('#side-nav .tabs button[data-tab]').forEach((t) => {
      if (!t.title) t.title = [...t.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
    });
    if (!save) return;
    store.set('navRail', on);
    clearTimeout(this.railT);
    this.railT = setTimeout(() => window.dispatchEvent(new Event('resize')), 200);
  }

  // Menu de gauche : s'il dépasse la hauteur de la fenêtre (texte agrandi), les cases se resserrent par paliers
  fitNav() {
    const nav = $('#side-nav'), B = document.body.classList, tiers = ['nav-tight', 'nav-tight1', 'nav-tight2b', 'nav-tight2', 'nav-tight3'];   // 1 et 2b : cases plus basses, le titre de la formation reste (choix F du propriétaire, 20 déc.) ; 2 : titre masqué
    tiers.forEach((c) => B.toggle(c, false));
    if (!nav || !nav.getClientRects().length) return;   // menu fixe : offsetParent vaut null quand le zoom est de 100 %
    // la commande de la narration compte toujours dans la hauteur : le menu ne change pas quand la voix démarre
    // (commande au même endroit sur toutes les pages, tests/narration-place.js)
    const inl = $('#nc-inline'), hid = inl && inl.classList.contains('hidden');
    if (hid) inl.classList.remove('hidden');
    for (const c of tiers) { if (nav.scrollHeight <= nav.clientHeight + 1) break; B.toggle(c, true); }
    if (hid) inl.classList.add('hidden');
    this.fitNavLabels();
  }
  // Menu de gauche : les noms des sections tiennent tous à gauche de la colonne des crochets (même taille
  // pour tous, réduite seulement si le plus long ne tient pas)
  fitNavLabels() {
    const L = $$('#side-nav .tabs button[data-tab]').filter((b) => b.offsetParent !== null);
    L.forEach((b) => { b.style.fontSize = ''; });
    if (!L.length || document.body.classList.contains('phone-ui')) return;
    let fs = parseFloat(getComputedStyle(L[0]).fontSize);
    const over = () => L.some((b) => {
      const t = [...b.childNodes].reverse().find((n) => n.nodeType === 3 && n.textContent.trim());
      if (!t) return false;
      const rg = document.createRange(); rg.selectNodeContents(t);
      const br = b.getBoundingClientRect(), z = br.width / (b.offsetWidth || 1);
      return rg.getBoundingClientRect().right > br.right - parseFloat(getComputedStyle(b).paddingRight) * z + 1;
    });
    for (let n = 0; n < 16 && over(); n++) { fs -= 0.5; L.forEach((b) => { b.style.fontSize = fs + 'px'; }); }
  }
  // Accueil : tient dans la fenêtre sans ascenseur ; si le contenu dépasse, l'accueil est réduit juste assez
  fitHome() {
    this.fitNav();
    const main = $('.menu-main'), home = $('#tab-home.active');
    const tab = $('#tab-home');
    if (tab && tab !== home) tab.style.zoom = '';
    if (!home || !main || main.offsetParent === null) return;
    home.style.zoom = '';
    if (innerWidth <= 800 || innerHeight <= 500 || document.body.classList.contains('mobile')) return;
    const fits = () => main.scrollHeight <= main.clientHeight + 1;
    if (fits()) return;
    let lo = Math.min(1, (this.navScale || 1) / (this.uiScale || 1)), hi = 1;   // jamais plus petit que le menu
    for (let n = 0; n < 7; n++) { const z = (lo + hi) / 2; home.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    home.style.zoom = String(lo);
  }
  applyTouch() {
    const coarse = matchMedia && matchMedia('(pointer: coarse)').matches;
    document.body.classList.toggle('touch', coarse);
    const ua = navigator.userAgent || '';
    document.body.classList.toggle('mobile', /Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(ua) || (coarse && Math.min(screen.width, screen.height) <= 600));
  }

  uiAct(act, el) {
    switch (act) {
      case 'quiz': this.startQuiz(el.dataset.kind, el.dataset.from); break;
      case 'voice': this.settings.narrSlides = !this.settings.narrSlides; store.set('settings', this.settings); $('#opt-narr-slides').checked = this.settings.narrSlides; this.syncVoiceBtn(); if (!this.settings.narrSlides) this.narrator.stop(); else { const st = stepOf(this.currentTab || 'home'); this.speakPage(this.currentTab === 'home' ? WELCOME_VOICE : st && st.voice); } break;
      case 'fullscreen': if (window.pleinEcran) window.pleinEcran.basculer(); else if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); break;
      case 'mode-toggle': this.setStudent(!this.settings.student); break;
      case 'level-go': this.levelGo(); break;
      case 'narr-text': this.openNarrSheet(); break;
      case 'narr-text-close': this.closeNarrSheet(); break;
      case 'font-up': this.stepScale(1); break;
      case 'font-down': this.stepScale(-1); break;
      case 'font-reset': this.stepScale(0); break;
      case 'help-back': { const f = this.helpFrom || { tab: 'home' }; if (f.free) this.openSim('resume'); else this.selectTab(f.tab === 'help' ? 'home' : f.tab); break; }
      case 'reset-all':
        // bouton à côté d'Accueil : l'enseignant (nouveau groupe) ou l'élève recommence la formation au début
        if (window.confirm('Recommencer la formation ?\n\nToute la progression revient à zéro : sections consultées, vignettes, situations, pièces vues, résultats des quiz et liste « Suis-je prêt ? ».')) {
          this.uiAct('reset-progress');
          this.setNavOpen(false); this.selectTab('home');
        }
        break;
      case 'reset-progress':
        this.progress = {}; store.set('progress', {}); this.stepsSeen = {}; store.set('stepsSeen', {}); this.secFit = {};
        this.casesDone = {}; store.set('casesDone', {}); $$('#accidents [data-case]').forEach((b) => b.classList.remove('read'));
        store.set('read-theory', {}); for (const k of Object.keys(DECKS)) { this.read[k] = {}; store.set('read-' + k, {}); $$(`#${k} .sec-thumb[data-slide]`).forEach((x) => x.classList.remove('read')); }
        store.set('ready', {}); this.buildSynth();
        store.set('partsSeen', []); store.set('freeEx', {}); this.markDefis();
        if (this.explorer) { this.explorer.seen.clear(); $$('.xp-item.seen').forEach((b) => b.classList.remove('seen')); this.explorer.syncProgress(); }
        this.syncSteps(); this.flash('Progression effacée : sections, vignettes, situations, pièces, quiz et « Suis-je prêt ? ».'); break;
      default: break;
    }
  }

  // ------------------------------------------------------------- quiz en classe
  quizBase(kind) {
    const norm = SIGNALS.filter((g) => g.src === 'norme');
    const sigQ = () => norm.map((g) => ({ q: 'Quel est ce signal ?', svg: signalSVG(g.id), a: [g.t, ...shuffle(norm.filter((x) => x !== g)).slice(0, 3).map((x) => x.t)], c: 0, e: g.d }));
    const caseQ = () => ACCIDENTS.map((c) => ({ q: `${c.title} : ${c.q.charAt(0).toLowerCase()}${c.q.slice(1)}`, a: c.a, c: c.c, e: c.e, r: 'case:' + c.id }));
    // test de J'utilise déjà : toute la matière ; 2 questions par vignette (4 pour Droits et obligations), 1 par accident,
    // 2 sur les signaux ; les pièces suivent (quiz 3D)
    if (kind === 'placement') {
      const per = { 'Droits et obligations': 4 }, bySheet = {};
      QUIZ.filter((q) => q.r).forEach((q) => { (bySheet[q.r] = bySheet[q.r] || []).push(q); });
      return [...Object.entries(bySheet).flatMap(([r, qs]) => shuffle(qs).slice(0, per[r] || 2)), ...caseQ(),
        ...shuffle(QUIZ.filter((q) => q.s === 'signals')).slice(0, 1), ...shuffle(sigQ()).slice(0, 1)];
    }
    // Sécurité : 3 questions sur les droits et obligations et 7 sur la sécurité générale
    // court quiz d'un groupe de la Sécurité (safety-1 à safety-3) : les questions de ses fiches, 4 au plus
    const gq = /^safety-(\d)$/.exec(kind);
    if (gq) { const keys = new Set(DECKS.safety.list.filter((s) => s.g === +gq[1]).map(sheetKey)); return shuffle(QUIZ.filter((q) => (q.s === 'theory' || q.s === 'safety') && keys.has(q.r))).slice(0, 4); }
    if (kind === 'safety') return [...shuffle(QUIZ.filter((q) => q.s === 'theory')).slice(0, 3), ...shuffle(QUIZ.filter((q) => q.s === 'safety')).slice(0, 7)];
    if (kind === 'signals') return [...QUIZ.filter((q) => q.s === 'signals'), ...shuffle(sigQ()).slice(0, 7)];
    if (kind === 'accidents') return caseQ();
    // Révision (10 questions) : le scénario intégré, au moins 1 question sur les lignes électriques et 1 sur la capacité
    const pick = (f, n) => shuffle(QUIZ.filter(f)).slice(0, n);
    const must = [...pick((q) => q.s === 'review', 1), ...pick((q) => q.k === 'elec', 1), ...pick((q) => q.k === 'charge', 1)];
    return [...must, ...pick((q) => q.s === 'theory', 2), ...pick((q) => q.s === 'safety' && !must.includes(q), 2),
      ...shuffle(caseQ()).slice(0, 1), ...pick((q) => q.s === 'signals', 1), ...shuffle(sigQ()).slice(0, 1)];
  }
  // Résultat du test de J'utilise déjà : pas d'échec ; la liste des notions à revoir, puis la partie 2 (les pièces)
  placementResult(Q, keys) {
    const body = $('#quiz-body');
    const name = (k) => k.startsWith('case:') ? (ACCIDENTS.find((c) => 'case:' + c.id === k) || {}).title || '' : (DECKS.safety.list.find((s) => sheetKey(s) === k.slice(7)) || { t: k.slice(7) }).t;
    const open = (k) => {
      if (k.startsWith('case:')) { const i = ACCIDENTS.findIndex((c) => 'case:' + c.id === k); this.backToMenu('accidents'); if (i >= 0) this.showCase(i, true); return; }
      const i = DECKS.safety.list.findIndex((s) => sheetKey(s) === k.slice(7));
      this.backToMenu('safety'); this.deckUser = true; if (i >= 0) this.showSlide('safety', i);
    };
    body.innerHTML = `<h2>Résultat du test</h2>${this.settings.student ? `<div class="rep-score">${Q.good}<small> / ${Q.qs.length}</small></div>` : ''}
      <p>${keys.length ? `Notions à revoir : ${keys.length}. Elles sont marquées « À revoir » dans les sections.` : 'Toutes vos réponses sont bonnes.'}</p>
      ${keys.length ? `<div class="quiz-todo"><b>À revoir</b><div class="qt-row">${keys.map((k) => `<button data-todo="${esc(k)}">${esc(name(k))}</button>`).join('')}</div></div>` : ''}
      <div class="modal-actions"><button id="qz-close">Accueil</button><button id="qz-parts" class="primary">Partie 2 : les pièces ${icon('forward')}</button></div>`;
    body.querySelectorAll('[data-todo]').forEach((b) => b.addEventListener('click', () => open(b.dataset.todo)));
    $('#qz-close').onclick = () => this.backToMenu('home');
    $('#qz-parts').onclick = () => { this.backToMenu('discover'); requestAnimationFrame(() => this.explorer && this.explorer.startQuiz()); };
    this.speakPage(keys.length ? PLACEMENT_VOICE.todo : PLACEMENT_VOICE.ok);
  }
  // notions à revoir (questions manquées) : clés « safety:<titre de la vignette> » et « case:<id de l'accident> »
  todoList(prefix) {
    const T = (this.progress && this.progress.todo) || {};
    return Object.keys(T).filter((k) => T[k] && (!prefix || k.startsWith(prefix)));
  }
  todoClear(key) {
    const T = this.progress && this.progress.todo;
    if (!T || !T[key]) return;
    T[key] = false;
    store.set('progress', this.progress);
    if (this.usesAlready() && this.progress.placement && this.progress.partsQuiz && !this.todoList().length) this.flash('Tout est revu. Le simulateur est ouvert.');
    this.syncSteps();
  }
  syncTodo() {
    const T = (this.progress && this.progress.todo) || {}, list = DECKS.safety.list;
    $$('#safety .sec-thumb[data-slide]').forEach((b) => { const sl = list[+b.dataset.slide]; b.classList.toggle('todo', !!(sl && T['safety:' + sheetKey(sl)])); });
    $$('#accidents .sec-thumb[data-case]').forEach((b) => { const c = ACCIDENTS[+b.dataset.case]; b.classList.toggle('todo', !!(c && T['case:' + c.id])); });
  }
  // section qui suit une section (bouton « Section suivante » à la fin d'un quiz réussi)
  nextSection(tab) {
    const i = STEPS.findIndex((s) => s.tab === tab);
    return i >= 0 && STEPS[i + 1] ? STEPS[i + 1] : null;
  }
  startQuiz(kind, from) {
    this.narrator.stop();   // un quiz commence : la narration de la page se tait
    this.quizFrom = from; this.quizKind = kind;
    this.closeQuizInvite();
    const base = this.quizBase(kind);
    const qs = shuffle(base).slice(0, kind === 'placement' ? base.length : 10).map((q) => ({ ...q, order: shuffle(q.a.map((_, i) => i)) }));
    this.quiz = { qs, i: 0, good: 0, missed: [] };
    if (this.mode === 'explore') this.explorer.exit(null);
    if (this.mode === 'free') this.free.exit();
    this.mode = 'quiz';
    this.showScreen('#quiz');
    this.renderQuiz();
  }
  renderQuiz() {
    const Q = this.quiz, body = $('#quiz-body');
    if (Q.i >= Q.qs.length) {
      // un quiz ne bloque jamais (comme le chariot) : fait = étape franchie ; une question manquée ajoute la notion « À revoir »
      this.progressSet({ safety: 'safetyQuiz', review: 'review', signals: 'signalsQuiz', accidents: 'accidentsQuiz', placement: 'placement' }[this.quizKind]);
      const keys = [...new Set(Q.missed.map((m) => m.r && (m.r.startsWith('case:') ? m.r : 'safety:' + m.r)).filter(Boolean))];
      if (keys.length) { this.progress.todo = this.progress.todo || {}; keys.forEach((k) => { this.progress.todo[k] = true; }); store.set('progress', this.progress); this.syncSteps(); }
      if (this.quizKind === 'placement') { this.placementResult(Q, keys); return; }
      const nextSt = this.nextSection({ safety: 'safety', review: 'synth', signals: 'signals', accidents: 'accidents' }[this.quizKind]);
      // évaluation formative (demande 275) : pas de seuil ni de verdict ; mode Individuel : le résultat, pour savoir si
      // l'on est en bonne voie ; mode Classe : aucun score (demande 276), seulement les points à revoir
      const st = this.settings.student;
      body.innerHTML = `<h2>${st ? 'Votre résultat' : 'Quiz terminé'}</h2>${st ? `<div class="rep-score">${Q.good}<small> / ${Q.qs.length}</small></div>` : ''}
        <p>${!Q.missed.length ? 'Toutes les réponses sont bonnes. Félicitations.' : keys.length ? 'Les notions manquées sont marquées « À revoir » dans les sections.' : 'Revoyez les points ci-dessous.'}</p>
        ${Q.missed.length ? `<h4>À revoir</h4><ul class="quiz-missed">${Q.missed.map((m) => `<li><b>${esc(m.q === 'Quel est ce signal ?' ? 'Signal : ' + m.a[m.c] : m.q)}</b><br>${esc(m.e || '')}</li>`).join('')}</ul>` : ''}
        <div class="modal-actions"><button id="qz-again">Recommencer</button>${nextSt ? `<button id="qz-close">Terminer</button><button id="qz-nextsec" class="primary">Section suivante : ${esc(nextSt.title)} ${icon('forward')}</button>` : '<button id="qz-close" class="primary">Terminer</button>'}</div>`;
      if ($('#qz-nextsec')) $('#qz-nextsec').onclick = () => { this.mode = 'menu'; this.showScreen('#menu'); this.selectTab(nextSt.tab); };
      $('#qz-again').onclick = () => this.startQuiz(this.quizKind, this.quizFrom);
      $('#qz-close').onclick = () => this.backToMenu(this.quizFrom || 'synth');
      return;
    }
    const q = Q.qs[Q.i];
    body.innerHTML = `<div class="note">Question ${Q.i + 1} sur ${Q.qs.length}</div>${q.svg ? `<div class="quiz-sig">${q.svg}</div>` : ''}<div class="quiz-q">${esc(q.q)}</div>
      <div class="quiz-a">${q.order.map((k) => `<button data-k="${k}">${esc(q.a[k])}</button>`).join('')}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante ▶</button></div>`;
    $('#qz-quit').onclick = () => this.backToMenu(this.quizFrom || 'synth');
    body.querySelectorAll('.quiz-a button').forEach((b) => b.addEventListener('click', () => {
      if (Q.answered === Q.i) return;
      Q.answered = Q.i;
      const k = +b.dataset.k, ok = k === q.c;
      if (ok) Q.good++; else Q.missed.push(q);
      body.querySelectorAll('.quiz-a button').forEach((x) => { if (+x.dataset.k === q.c) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      body.querySelector('.quiz-a').classList.add('answered');
      $('#qz-e').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b> ' : '<b class="bad">Réponse inexacte.</b> '}${esc(q.e)}</div>`;
      $('#qz-next').classList.remove('hidden');
    }));
    $('#qz-next').onclick = () => { Q.i++; this.renderQuiz(); };
  }
  // films de prévention (src/films.js) : place du cas dans la page Prévention, et film vu sur sa vignette
  caseIndex(id) { return ACCIDENTS.findIndex((c) => c.id === id); }
  syncFilms() {
    const seen = (this.films && this.films.seen) || {};
    $$('#case-slide .cg-film').forEach((b) => b.classList.toggle('seen', !!seen[b.dataset.filmCase]));
  }
  backToMenu(tab) {
    this.mode = 'menu';
    this.showScreen('#menu');
    this.selectTab(tab);
  }
}

addEventListener('DOMContentLoaded', () => {
  try {
    window.app = new App();
    startTypo();
  } catch (e) {
    console.error(e);
    document.getElementById('loading').textContent = 'Erreur : impossible de démarrer la formation. La formation exige WebGL. ' + e.message;
  }
});
