// Pratique : grue libre. Le camion-grue dans une cour, avec quelques charges à lever. Pas de points :
// l'apprenant manœuvre la grue au poste de commande (boutons à l'écran, clavier, manette), avec des missions
// courtes facultatives (FREE_MISSIONS) et deux niveaux (FREE_LEVELS : Initiation, Normal).
// L'état de la cour est gardé quand on change de section ; « Recommencer » la remet à neuf.
// Règles appliquées : stabilisateurs sortis avant tout mouvement de grue ; grue rangée (et sans charge)
// avant de rentrer les stabilisateurs ; limiteur de moment de charge (capacityAt) : à 100 % et plus,
// les mouvements qui augmentent la portée ou la charge sont bloqués ; pas de levage en biais.
// La charge suspendue se balance un peu (pendule simple) et se pose au sol, sur le plateau ou sur une
// autre charge (hauteur du « plancher » sous la charge : floorAt).
// Physique (comme le chariot) : pas fixe de 1/120 s, quelle que soit la cadence d'affichage ; rien ne traverse le
// sol ni les obstacles (le mouvement s'arrête, un message dit quoi faire) ; chaque contact est mémorisé (fenêtre
// de pause) ; les commandes montent et reviennent en douceur (rampe des distributeurs) ; en pause, la voix se tait ;
// la vue Orbite suit l'action (le camion et la charge restent dans le cadre).
// Chantier (src/chantier.js) : zone balisée, ligne électrique, camion de livraison, plateforme, travailleur,
// opérateur au poste. Caméras (src/libre-cam.js) : Caméraman, Poste, Crochet, Orbite, Dessus.
// Exercices (src/libre-ex.js) : menu de cartes, étapes, cibles au sol, plan, fautes et bilan (« Défi terminé », puis
// « À améliorer » : chaque écart avec le bon geste ; aucun score ni verdict, demandes 271 et 275). Démonstration d'une mission (src/pilote.js) : la grue fait seule l'exercice « Palette au DÉPÔT A ». Pratique libre : les missions courtes (FREE_MISSIONS), fautes comptées sans note.
// Repère : x = avant du camion, y = hauteur, z = côté droit. Poste de commande du côté gauche (-z).
// slew positif = rotation antihoraire vue de dessus = vers la gauche de l'opérateur qui regarde la charge.
import * as THREE from 'three';
import { TRANSPORT, WORK, SLEW_X, SLEW_Y, STAB_PADS } from './truck.js';
import { capacityAt, FREE_LOADS, hookedLoad, FREE_MSG, FREE_MISSIONS, FREE_LEVELS, FREE_FAULTS, exerciseEndVoice } from './data.js';
import { padMap, PAD_MOVES, inputValue, buttonIndex, bindPadMap, padButtonCmd, padMoveCmd } from './padmap.js';
import { findGamePad } from './gamepad.js';
import { padIconsSVG, padMapBoxHTML, fnIcon } from './manette.js';
import { icon } from './phone-ui.js';
import { SITE, buildSite, Minimap, wireDist } from './chantier.js';
import { CraneCam, CAMS } from './libre-cam.js';
import { freeRect } from './cadrage.js';
import { exercises } from './libre-ex.js';
import { CraneStatus } from './libre-etat.js';
import { Pilot, hasDemo, DEMO_END } from './pilote.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fr = (n, d = 1) => n.toFixed(d).replace('.', ',');
const kg = (n) => `${Math.round(n).toLocaleString('fr-CA')} kg`;
const G = 9.81;
const HOOK_H = 0.73;        // du haut du moufle au bas du crochet
const HOOK_SADDLE = 0.66;   // du haut du moufle au fond du crochet (point d'accrochage des élingues)
const DEPOT = { x: SITE.depots.A.x, z: SITE.depots.A.z, half: SITE.depots.A.hx };   // aire DÉPÔT A peinte au sol
const EXERCISES = exercises(FREE_LOADS);
const COST = { grave: 12, tip: 4 };
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// Commandes citées dans les consignes et les messages : {S}, {H}… (comme « (B) » au chariot élévateur).
// Affichage selon l'appareil : touche du clavier, pastille et nom du bouton ou du manche de la manette
// (disposition choisie, src/padmap.js), rien sur l'écran tactile (le bouton à l'écran clignote).
// btn : fonction de la manette ; ax : [mouvement, sens du bouton à l'écran (1, -1 ; 0 = les deux sens)].
const CMD = {
  S: { btn: 'stab', kb: ['S'] }, P: { btn: 'stow', kb: ['P'] },
  E: { btn: 'hook', kb: ['Espace'] }, X: { btn: 'stop', kb: ['Échap'] },
  H: { ax: ['drop', 1] }, Y: { ax: ['drop', -1] }, R: { ax: ['a2', 1] }, F: { ax: ['a2', -1] },
  U: { ax: ['a1', 1] }, D: { ax: ['a1', -1] }, T: { ax: ['ext', 1] }, G: { ax: ['ext', -1] },
  ROT: { ax: ['slew', 0] }, F1: { ax: ['a1', 0] }, F2: { ax: ['a2', 0] }, RAL: { ax: ['ext', 0] }, TR: { ax: ['drop', 0] },
};
const TOKEN = /\s*\{(\w+)\}/g;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// direction des gros plans (yaw : 0 = depuis +z, π = depuis −z, côté du poste ; π/2 = depuis l'avant du camion ;
// pitch : hauteur de la caméra). Travailleur : depuis l'avant, la cabine du camion de livraison ne le cache pas ;
// ligne : de côté, les fils traversent l'image au-dessus de la flèche.
// crochet, essai (démonstration, palette au point 1) : depuis le DÉPÔT A (vide à ce moment), le camion-grue en arrière-plan ;
// essai : caméra basse, l'écart entre la palette et le sol se voit
const SHOT_VIEW = { patin: { yaw: Math.PI + 0.55, pitch: 0.3 }, crochet: { yaw: -0.35, pitch: 0.4 }, essai: { yaw: -0.35, pitch: 0.15 },
  ligne: { yaw: 0.5, pitch: 0.22, min: 8 }, cabine: { pitch: 0.5 }, pieton: { yaw: Math.PI / 2 + 0.3, pitch: 0.3 } };
const SLOW = 0.3;           // Maj tenue au clavier : vitesse lente
const BOOM_R = 0.16;        // demi-épaisseur des flèches (contrôle des obstacles)
const STEP = 1 / 120;       // pas fixe de la physique (s)
// démonstration : vitesse d'une vraie grue, balancement amorti comme au niveau Initiation
const DEMO_LEVEL = { n: 'Démonstration', speed: 1, damp: FREE_LEVELS.initiation.damp };

// Mouvements proportionnels : clé de l'état du camion, vitesse maximale (unité/s), limites.
// pos / neg : libellé du sens + / − ; keys : touches [+, −].
const AXES = [
  { k: 'slew', n: 'Rotation', pos: '◀ Gauche', neg: 'Droite ▶', keys: ['ArrowLeft', 'ArrowRight'], kl: ['←', '→'], v: 0.35, min: -3.0, max: 3.0, c: 'rot',
    tip: 'Rotation de la colonne. Gauche et droite : vues du poste de commande, quand vous regardez la charge.' },
  { k: 'a1', n: 'Flèche principale', s: 'Flèche 1', pos: '▲ Monter', neg: '▼ Descendre', keys: ['ArrowUp', 'ArrowDown'], kl: ['↑', '↓'], v: 0.2, min: -0.2, max: 1.3, c: 'f1' },
  { k: 'a2', n: 'Flèche secondaire', s: 'Flèche 2', pos: '▲ Monter', neg: '▼ Descendre', keys: ['r', 'f'], kl: ['R', 'F'], v: 0.3, min: -2.75, max: 0.3, c: 'f2' },
  { k: 'ext', n: 'Rallonges', pos: 'Sortir', neg: 'Rentrer', keys: ['t', 'g'], kl: ['T', 'G'], v: 0.1, min: 0, max: 1, c: 'ral' },
  { k: 'drop', n: 'Treuil', pos: '▼ Descendre', neg: '▲ Monter', keys: ['h', 'y'], kl: ['H', 'Y'], v: 0.7, min: 0.25, max: 14, c: 'tr', flip: true },
];

export class FreeCrane {
  constructor(app) {
    this.app = app;
    this.on = false;
    this.keys = new Set();
    this.hold = {};
    this.vel = {};
    this.cam = 'cameraman';
    this.pad = { prev: [] };
    this.faults = {}; this.cond = {}; this.faultT = {};
    this.ex = null; this.stepI = 0; this.done = false; this.time = 0;
    this.wireD = 99; this.wireP = new THREE.Vector3();
    this.level = app.store.get('freeLevel', 'initiation') === 'normal' ? 'normal' : 'initiation';
    this.mi = 0;            // mission en cours (index dans FREE_MISSIONS)
    this.spoken = new Set();   // conseils déjà lus à voix haute pendant ce parcours
    this.hits = []; this.wasHit = {};   // contacts avec un obstacle (fenêtre de pause)
    this.buildLoads();
    // chantier : les mains de l'opérateur sur les pommeaux de 2 leviers (rotation… : leviers 4 et 6 depuis l'avant)
    const tr = app.truck, knob = (k) => { tr.root.updateMatrixWorld(true); return tr.levers[k].localToWorld(new THREE.Vector3(0, 0.4, 0)); };
    this.site = buildSite(this.group, [knob(5), knob(3)]);
    this.walker = this.site.walker;
    this.cams = new CraneCam(this);
    this.buildUI();
    this.bindKeys();
    this.bindPointer();
    this.bindPad();
  }
  lvl() { return this.pilot ? DEMO_LEVEL : FREE_LEVELS[this.level]; }
  set snap(v) { if (v) this.cams.snap = true; }   // vue placée tout de suite (tests)

  // manette : message à la connexion et au débranchement (un seul emplacement de message)
  bindPad() {
    const say = (t) => { if (this.on) this.msg(t); else this.app.flash(t); };
    addEventListener('gamepadconnected', () => { document.body.classList.add('pad-on'); say(FREE_MSG.padOn); });
    addEventListener('gamepaddisconnected', () => {
      const any = navigator.getGamepads && [...navigator.getGamepads()].some((g) => g && g.connected);
      document.body.classList.toggle('pad-on', !!any);
      this.pad.prev = [];
      if (this.on) this.stopAll();
      say(FREE_MSG.padOff);
    });
  }

  // ---------------------------------------------------------------- cour : charges
  buildLoads() {
    const g = this.group = new THREE.Group(); g.visible = false;
    this.app.scene.add(g);
    const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.8, metalness: o.m ?? 0.05 });
    const box = (w, h, d, mat, parent, x = 0, y = 0, z = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
    };
    this.loads = FREE_LOADS.map((L) => {
      const [w, h, d] = L.size, o = new THREE.Group();
      // l'objet est centré en x et z, sa base est à y = 0
      if (L.kind === 'blocs') {
        box(w, 0.14, d, M(0xb98d52), o, 0, 0.07, 0);
        for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) box(w / 2 - 0.03, h - 0.16, d / 2 - 0.03, M(0x9da3a6, { r: 0.95 }), o, (i - 0.5) * w / 2, 0.14 + (h - 0.14) / 2, (j - 0.5) * d / 2);
      } else if (L.kind === 'bois') {
        for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) box(w, h / 3 - 0.01, d / 4 - 0.01, M(i % 2 ? 0xd2a96a : 0xc89b5a), o, 0, (i + 0.5) * h / 3, (j - 1.5) * d / 4);
        for (const x of [-w / 3, w / 3]) box(0.04, h + 0.01, d + 0.02, M(0x2b5d8a), o, x, h / 2, 0);
      } else if (L.kind === 'acier') {
        const st = M(0x5c6670, { m: 0.6, r: 0.5 });
        box(w, 0.04, d, st, o, 0, 0.02, 0); box(w, 0.04, d, st, o, 0, h - 0.02, 0); box(w, h - 0.08, 0.04, st, o, 0, h / 2, 0);
      } else if (L.kind === 'bac') {
        // bac à rebuts : tôle peinte, rebord, 4 oreilles de levage
        const bm = M(0x2b7399, { r: 0.55, m: 0.3 });
        box(w, 0.08, d, bm, o, 0, 0.04, 0);
        for (const s of [-1, 1]) { box(w, h - 0.08, 0.05, bm, o, 0, h / 2, s * (d / 2 - 0.025)); box(0.05, h - 0.08, d, bm, o, s * (w / 2 - 0.025), h / 2, 0); }
        box(w - 0.12, 0.3, d - 0.12, M(0x6d6a63, { r: 0.95 }), o, 0, 0.23, 0);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.08, 0.12, 0.08, M(0xf2b705), o, sx * (w / 2 - 0.08), h + 0.04, sz * (d / 2 - 0.08));
      } else {
        box(w, h, d, M(0xb7b4ad, { r: 0.95 }), o, 0, h / 2, 0);
        box(0.06, 0.25, 0.06, M(0x6d747b, { m: 0.5 }), o, 0, h + 0.1, 0);
      }
      // étiquette de masse (lisible de loin)
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.5), new THREE.MeshBasicMaterial({ map: this.tagTex(`${L.kg.toLocaleString('fr-CA')} kg`), transparent: true }));
      tag.position.set(0, h + 0.6, 0); o.add(tag); tag.userData.bill = true;
      g.add(o);
      // madriers sous la charge (calage au sol ; this.calage : cachés par le film des panneaux, src/film-panneaux.js)
      if (!L.y) for (const s of [-1, 1]) (this.calage || (this.calage = [])).push(box(0.1, 0.08, Math.max(d, 1) + 0.2, M(0x8a6a40), g, L.at[0] + s * w * 0.3, 0.04, L.at[1]));
      return { def: L, obj: o, tag, w, h, d, x: 0, y: 0, z: 0 };
    });
    // élingues : 4 brins du crochet aux coins de la charge
    const sm = new THREE.MeshStandardMaterial({ color: 0x2f7d32, roughness: 0.7 });
    this.slings = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 6), sm); m.visible = false; g.add(m); return m; });
    // repère (Initiation) : ligne verticale du crochet ou de la charge jusqu'au sol, cercle au sol
    const gm = new THREE.MeshBasicMaterial({ color: 0x1e516d, transparent: true, opacity: 0.55, depthWrite: false });
    this.guideLine = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1, 6), gm); g.add(this.guideLine);
    this.guideRing = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.36, 32), new THREE.MeshBasicMaterial({ color: 0x1e516d, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide }));
    this.guideRing.rotation.x = -Math.PI / 2; g.add(this.guideRing);
  }
  syncGuide() {
    const on = this.level === 'initiation';
    this.guideLine.visible = this.guideRing.visible = on;
    if (!on) return;
    const L = this.load && !this.loadRest ? this.load : null;
    const x = L ? L.x : this.hk.x, z = L ? L.z : this.hk.z;
    const top = L ? L.y : this.hk.y - HOOK_H;
    const fl = L ? this.floorUnder(L, x, z) : this.floorAt(x, z);
    this.guideRing.position.set(x, fl + 0.02, z);
    if (top - fl > 0.05) { this.guideLine.visible = true; this.app.truck.setBetween(this.guideLine, new THREE.Vector3(x, top, z), new THREE.Vector3(x, fl, z)); } else this.guideLine.visible = false;
  }
  tagTex(t) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 86;
    const x = c.getContext('2d');
    x.fillStyle = '#1e516d'; x.fillRect(0, 0, 256, 86);
    x.fillStyle = '#fff'; x.font = '700 52px Barlow Condensed, Arial Narrow, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(t, 128, 46);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
  }
  // ---------------------------------------------------------------- interface : poste de commande à l'écran
  buildUI() {
    const el = document.createElement('div');
    el.id = 'free'; el.className = 'hidden';
    const grp = (a) => `<div class="fr-grp fr-${a.c}" title="${a.tip || a.n}"><span class="fr-lab"><span class="fr-full">${a.n}</span><span class="fr-short">${a.s || a.n}</span></span>
      <button type="button" class="fr-hold" data-ax="${a.k}" data-dir="${a.flip ? -1 : 1}">${a.flip ? a.neg : a.pos}<kbd>${a.flip ? a.kl[1] : a.kl[0]}</kbd></button>
      <button type="button" class="fr-hold" data-ax="${a.k}" data-dir="${a.flip ? 1 : -1}">${a.flip ? a.pos : a.neg}<kbd>${a.flip ? a.kl[0] : a.kl[1]}</kbd></button></div>`;
    // Panneaux de conduite du chariot élévateur (mêmes ID et classes que son #hud, style app/style-chariot.css) :
    // Communication (en haut à gauche), Vue et son (en haut à droite), Commandes (à droite, sous Vue et son),
    // Plan (en bas à droite), État de la grue (en bas à gauche). Le poste de commande à l'écran (.fr-pad)
    // sert seulement sur un écran tactile, comme les commandes tactiles du chariot.
    el.innerHTML = `
      <div id="hud">
        <div id="hud-steps" class="panel comm">
          <div class="ptitle steps-title"><span>Communication</span><span id="step-count"></span></div>
          <div class="comm-goal"><small>Objectif · <span id="fr-title">Pratique libre</span> <span class="fr-lvl" id="fr-lvl"></span></small><span id="fr-goal"></span></div>
          <div class="comm-now">
            <small>À faire maintenant</small>
            <div id="fr-now" aria-live="polite"></div>
            <div id="fr-sub"></div>
            <div id="fr-next"></div>
            <div class="progress"><div id="step-bar"></div></div>
          </div>
          <div id="comm-live"><div id="fr-msg" class="fr-msg" role="status" aria-live="polite"></div></div>
          <div class="comm-hist"><small class="comm-ht">Historique</small><ol id="comm-log"></ol></div>
        </div>
        <div id="hud-tr" class="panel">
          <div class="ptitle">Vue et son</div>
          <div class="btn-row">
            <button type="button" class="icon-btn" data-fr="cam-menu" title="Choisir la caméra (C : vue suivante ; touches 1 à 5)" aria-haspopup="menu" aria-expanded="false">${icon('camera')} <span id="cam-label">Caméra</span></button>
            <button type="button" class="icon-btn" data-fr="mute" id="mute-btn" title="Son : couper ou remettre la voix qui lit les consignes (M)" aria-label="Son">${icon('volume')} <span class="b-t">Son</span></button>
            <button type="button" class="icon-btn" data-fr="pause" title="Pause : bilan, niveau, manette, exercices, quitter (touche Pause)" aria-label="Pause">${icon('pause')}</button>
          </div>
          <div id="cam-menu" role="menu" aria-label="Caméras" hidden>${CAMS.map(([k, n, key, t]) => `<button type="button" role="menuitem" data-cam="${k}" title="${t}">${n} (${key})</button>`).join('')}</div>
          <button type="button" class="icon-btn free-end" data-fr="finish" title="Terminer la pratique libre et voir le bilan">${icon('flag')} Terminer</button>
          <div class="btn-row cam-shots">
            <button type="button" class="icon-btn" data-cam="dessus" title="Où suis-je ? Vue de dessus du chantier (5)" aria-label="Où suis-je ?">${icon('pin')} <span class="cs-t">Où suis-je ?</span></button>
            <button type="button" class="icon-btn" data-cam="orbite" title="Tour : glissez pour tourner autour du camion (4)" aria-label="Tour">${icon('orbit')} <span class="cs-t">Tour</span></button>
          </div>
          <div class="btn-row fr-acts"><button type="button" class="icon-btn" data-fr="menu" title="Page du simulateur : les défis">Défis</button></div>
        </div>
        <div id="ctrl-card" class="panel">
          <div class="ptitle"><span>Commandes</span><span id="ctrl-mode">Clavier</span></div>
          <div id="ctrl-body"></div>
        </div>
        <div id="map-panel" class="panel">
          <div class="ptitle"><span>Plan</span><span class="map-orient" role="group" aria-label="Orientation du plan"><button type="button" class="map-ori on" data-fr="map-boom" aria-pressed="true" title="Le plan tourne avec la grue : la flèche pointe toujours vers le haut."><svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M10 2 L17 17 L10 13 L3 17 Z" fill="#f5b800" stroke="#7a5a00"/></svg></button><button type="button" class="map-ori" data-fr="map-fixe" aria-pressed="false" title="Plan fixe : l'avant du camion en haut."><svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 5 L13 10 H7 Z" fill="currentColor"/></svg></button></span></div>
          <canvas class="fr-map" id="fr-map" aria-label="Plan du chantier : camion-grue, zone balisée, ligne électrique, travailleur et prochains points"></canvas>
        </div>
        <div id="hud-bl" class="panel fr-gauge" aria-label="État de la grue et limiteur de moment de charge">
          <div class="ptitle"><span>État de la grue</span></div>
          <div class="fr-meas" title="Écran tactile : la console du bas est remplacée par le poste de commande. Témoin du limiteur, charge en % de la capacité, charge au crochet, portée."><span class="fr-lamp" id="fr-lamp"></span><b id="fr-pct">–</b><span>Charge <b id="fr-load">0 kg</b></span><span>Portée <b id="fr-reach">–</b></span></div>
          <canvas id="fr-etat" class="fr-etat" role="img" aria-label="Schéma : flèche et rallonges sorties avec la capacité de chaque palier ; poids sur chacun des quatre stabilisateurs, triangle de stabilité et centre de gravité"></canvas>
        </div>
        <div id="hud-dash" class="panel" role="group" aria-label="Console de la grue">
          <div class="dv dv-btn" id="dv-stab" role="button" tabindex="0" data-fr="stab" title="Stabilisateurs : cliquez pour sortir ou rentrer (S)"><svg viewBox="0 0 24 24"><path d="M3 9h18M6 9v7M18 9v7M3.5 19h5M15.5 19h5M6 16v3M18 16v3"/></svg><span>Stabilis.</span></div>
          <div class="dv dv-btn" id="dv-hook" role="button" tabindex="0" data-fr="hook" title="Crochet : cliquez pour accrocher ou décrocher la charge (Espace)"><svg viewBox="0 0 24 24"><path d="M12 2v7"/><path d="M12 9a1.5 1.5 0 0 1 0 0v3.5"/><path d="M12 12.5v3a3.5 3.5 0 1 1-6.2-2.2"/><circle cx="12" cy="9" r="1.6"/></svg><span id="dv-hook-t">Crochet</span></div>
          <div class="dv dv-btn" id="dv-stow" role="button" tabindex="0" data-fr="stow" title="Ranger la grue : elle revient seule en position de transport (P)"><svg viewBox="0 0 24 24"><path d="M3 17h18M5 17v-4h9l3 4M7 13l8-6"/><path d="M15 4v3h3"/></svg><span>Ranger</span></div>
          <div class="dv" id="dv-lim" title="Limiteur de moment de charge : vert = moins de 90 % ; jaune = 90 à 100 % ; rouge = mouvement bloqué"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 12l4-4"/><path d="M5.5 16h13"/></svg><span id="dv-lim-t">Limiteur</span></div>
          <div class="dd-sep"></div><i class="dd-br" aria-hidden="true"></i>
          <div class="dd-slew" title="Rotation de la grue, vue de dessus : l'avant du camion est en haut. La droite et la gauche sont les côtés du camion.">
            <svg viewBox="-20 -20 40 40" aria-hidden="true"><rect class="s-truck" x="-5.5" y="-18" width="11" height="36" rx="2"/><rect class="s-cab" x="-5.5" y="-18" width="11" height="7" rx="2"/><g id="dd-slew-g"><path class="s-boom" d="M0 -8V-25"/><circle class="s-tip" cy="-25" r="2.8"/></g><circle class="s-base" cy="-8" r="3"/></svg>
            <div class="dd-g"><small>Rotation</small><b id="dd-slew">0°</b></div>
          </div>
          <div class="dd-sep"></div>
          <div class="dd-g"><small>Portée</small><b id="dd-reach">–</b></div>
          <div class="dd-g" title="Hauteur du crochet au-dessus du sol"><small>Hauteur</small><b id="dd-hk">–</b></div>
          <div class="dd-sep"></div>
          <div class="dd-fork" title="Charge au crochet en % de la capacité du tableau de charge à cette portée ; trait rouge : 90 %"><div class="dd-fbar"><i id="dd-pbar"></i><em style="bottom:90%"></em></div><div class="dd-g"><small>Charge</small><b id="dd-load">0 kg</b><small id="dd-pct" class="dd-pct">–</small></div></div>
          <div class="dd-sep"></div>
          <div class="dv dv-btn dv-stop" id="dv-stop" role="button" tabindex="0" data-fr="stop" title="Arrêt : tous les mouvements de la grue s'arrêtent (Échap)"><svg viewBox="0 0 24 24"><path d="M8.2 3h7.6L21 8.2v7.6L15.8 21H8.2L3 15.8V8.2z"/><path d="M8 12h8"/></svg><span>Arrêt</span></div>
        </div>
      </div>
      <div class="fr-over panel hidden" id="fr-over" role="dialog" aria-modal="true" aria-labelledby="fr-over-t">
        <h3 id="fr-over-t"></h3><p id="fr-over-p"></p><div class="fr-bilan" id="fr-over-b"></div>
        <div class="fr-p-acts"><button type="button" class="primary" data-fr="ex-again">${icon('replay')}Recommencer l'exercice</button><button type="button" class="fr-demo-again" data-fr="demo">${icon('play')}Revoir la démonstration</button><button type="button" data-fr="menu">Défis</button><button type="button" data-fr="libre">Pratique libre</button></div>
      </div>
      <div class="fr-pause panel hidden" id="fr-pause" role="dialog" aria-modal="true" aria-labelledby="fr-pause-t">
        <h3 id="fr-pause-t">Pause</h3>
        <p class="fr-p-note">La grue est immobile.</p>
        <div class="fr-bilan" id="fr-hits"></div>
        <div class="fr-p-lvl" role="radiogroup" aria-label="Niveau">${Object.entries(FREE_LEVELS).map(([k, l]) => `<button type="button" role="radio" data-lvl="${k}"><b>${l.n}</b><span>${l.d}</span></button>`).join('')}</div>
        <details class="fr-p-pad"><summary>Manette : configuration</summary><div class="pad-map-box" id="fr-pad-map"></div></details>
        <div class="fr-p-acts"><button type="button" class="primary" data-fr="resume">${icon('play')}Reprendre</button><button type="button" data-fr="reset">${icon('replay')}Recommencer</button><button type="button" data-fr="menu">Défis</button><button type="button" data-fr="tour">Visite guidée de l'écran</button><button type="button" data-fr="quit">${icon('close')}Quitter la pratique</button></div>
      </div>
      <div class="fr-pad panel" role="group" aria-label="Poste de commande de la grue">
        <div class="fr-grp fr-stb"><span class="fr-lab"><span class="fr-full">Stabilisateurs</span><span class="fr-short">Stabilis.</span></span>
          <button type="button" data-fr="stab-out">Sortir<kbd>S</kbd></button><button type="button" data-fr="stab-in">Rentrer<kbd>S</kbd></button></div>
        ${AXES.map(grp).join('')}
        <div class="fr-grp fr-hk"><span class="fr-lab">Crochet</span>
          <button type="button" data-fr="hook" id="fr-hook">Accrocher<kbd>Espace</kbd></button>
          <button type="button" data-fr="stow" title="Ranger la grue : elle revient seule en position de transport">Ranger<kbd>P</kbd></button></div>
        <div class="fr-grp fr-ctl"><span class="fr-lab">Vue</span>
          <div class="fr-cams fr-cams-all">${CAMS.map(([k, n, key, t]) => `<button type="button" data-cam="${k}" title="${t}">${n}<kbd>${key}</kbd></button>`).join('')}</div>
          <div class="fr-cams"><button type="button" class="fr-cam1" data-fr="cam-next" title="Vue suivante : cinéma, crochet, poste">Vue</button><button type="button" class="fr-stop" data-fr="stop" title="Arrêt : tous les mouvements de la grue s'arrêtent">Arrêt<kbd>Échap</kbd></button><button type="button" data-fr="reset">Recommencer</button></div></div>
      </div>
      <div class="fr-rotate panel" role="status"><b>Tournez votre appareil à l'horizontale</b><span>À l'horizontale, le poste de commande est sous la vue du camion-grue.</span></div>
`;
    document.body.appendChild(el);
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-fr]');
      if (b) this.action(b.dataset.fr);
      const c = e.target.closest('[data-cam]');
      if (c) { this.setCam(c.dataset.cam); this.camMenu(false); }
      const l = e.target.closest('[data-lvl]');
      if (l) this.setLevel(l.dataset.lvl);
    });
    // boutons à maintenir (souris et tactile) : poste de commande à l'écran et touches du panneau Commandes
    el.addEventListener('pointerdown', (e) => {
      const b = e.target.closest('[data-ax][data-dir]');
      if (!b || this.pilot) return;
      const k = b.dataset.ax, d = +b.dataset.dir;
      e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) { /* */ }
      this.hold[k] = d; b.classList.add('on');
      const up = () => {
        if (this.hold[k] === d) this.hold[k] = 0; b.classList.remove('on');
        for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.removeEventListener(t, up);
      };
      for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, up);
    });
    // console : Entrée active un voyant-bouton (comme le chariot)
    el.addEventListener('keydown', (e) => { const d = e.target.closest('.dv-btn'); if (d && e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); this.action(d.dataset.fr); } });
    el.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-ax]')) e.preventDefault(); });
    this.initDrawers();
  }

  // Panneaux repliables (comme le chariot) : bouton ▾ au bout du titre, tout le titre sert de poignée ; choix
  // mémorisé. Le panneau Commandes n'est jamais replié d'office : seul l'apprenant le replie.
  initDrawers() {
    // téléphone à l'horizontale : Communication repliée au départ (la consigne « À faire maintenant » reste)
    const st = this.app.store, saved = { ...(matchMedia('(max-height: 500px) and (orientation: landscape)').matches ? { 'hud-steps': true } : {}), ...(st.get('freeDrawers', null) || {}) };
    for (const id of ['hud-steps', 'hud-tr', 'ctrl-card', 'hud-bl', 'map-panel']) {
      const panel = document.getElementById(id), title = panel && panel.querySelector('.ptitle');
      if (!title) continue;
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'drawer-btn';
      btn.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      const sync = () => { const c = panel.classList.contains('collapsed'); btn.setAttribute('aria-expanded', String(!c)); btn.title = c ? 'Déplier ce panneau' : 'Replier ce panneau'; btn.setAttribute('aria-label', btn.title); };
      const toggle = () => {
        panel.classList.toggle('collapsed');
        // repli automatique (manque de place) : la personne qui rouvre le panneau le garde ouvert
        if (!panel.classList.contains('collapsed') && panel.dataset.autoFold) { delete panel.dataset.autoFold; panel.dataset.userOpen = '1'; }
        else if (panel.classList.contains('collapsed')) delete panel.dataset.userOpen;
        const s2 = st.get('freeDrawers', {}) || {};
        s2[id] = panel.classList.contains('collapsed'); st.set('freeDrawers', s2);
        sync(); this.layoutKey = null;
      };
      btn.addEventListener('click', (e) => { e.stopPropagation(); toggle(); });
      title.addEventListener('click', (e) => { if (!e.target.closest('button')) toggle(); });
      title.classList.add('drawer-head');
      title.appendChild(btn);
      panel.classList.toggle('collapsed', !!saved[id]);
      panel.drawerSync = sync;
      sync();
    }
  }
  camMenu(on) {
    const m = document.getElementById('cam-menu'), b = document.querySelector('#hud-tr [data-fr="cam-menu"]');
    if (!m) return;
    const open = on === undefined ? m.hidden : on;
    m.hidden = !open; if (b) b.setAttribute('aria-expanded', String(open));
  }

  bindKeys() {
    const KEYMAP = {};
    for (const a of AXES) { KEYMAP[a.keys[0]] = [a.k, 1]; KEYMAP[a.keys[1]] = [a.k, -1]; }
    this.keymap = KEYMAP;
    addEventListener('keydown', (e) => {
      if (!this.on || (e.target.closest && e.target.closest('input, select, textarea'))) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      this.slow = e.shiftKey;
      if (k === 'Pause') { this.action(this.paused ? 'resume' : 'pause'); return; }
      if (this.paused) { if (k === 'Escape') this.action('resume'); return; }
      if (this.menuOpen()) return;
      // démonstration : la grue ne répond pas aux touches ; Entrée = Continuer, Échap = Arrêter
      if (this.pilot) {
        if (KEYMAP[k] || k === ' ') e.preventDefault();
        if (e.repeat) return;
        if (k === 'Enter') { e.preventDefault(); this.autoRelease(); } else if (k === 'Escape') this.autoEnd();
        else if (k >= '1' && k <= '5' && k.length === 1) this.setCam(CAMS[+k - 1][0]);
        else if (k === 'c') this.nextCam();
        else if (k === 'm') this.action('mute');
        return;
      }
      if (KEYMAP[k]) { this.keys.add(k); e.preventDefault(); return; }
      if (e.repeat) return;
      if (k === 's') this.action(this.stabOutT() ? 'stab-in' : 'stab-out');
      else if (k === ' ') { e.preventDefault(); this.action('hook'); }
      else if (k === 'p') this.action('stow');
      else if (k === 'Escape') this.action('stop');
      else if (k >= '1' && k <= '5' && k.length === 1) this.setCam(CAMS[+k - 1][0]);
      else if (k === 'c') this.nextCam();
      else if (k === 'm') this.action('mute');
    });
    addEventListener('keyup', (e) => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; this.keys.delete(k); this.slow = e.shiftKey; });
    addEventListener('blur', () => { this.keys.clear(); this.hold = {}; });
  }

  // vue : glisser = tourner (retour doux au plan après 4 s), molette ou pincement = zoom
  bindPointer() {
    const cv = this.app.renderer.domElement, pts = new Map();
    let pinch = 0;
    cv.addEventListener('pointerdown', (e) => { if (!this.on) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); pinch = 0; });
    addEventListener('pointermove', (e) => {
      if (!this.on || !pts.has(e.pointerId)) return;
      const p = pts.get(e.pointerId), dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (pts.size >= 2) {
        const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch) this.cams.zoomBy(pinch / d);
        pinch = d; return;
      }
      this.cams.drag(dx, dy);
    });
    const end = (e) => { pts.delete(e.pointerId); pinch = 0; };
    addEventListener('pointerup', end); addEventListener('pointercancel', end);
    cv.addEventListener('wheel', (e) => { if (this.on) this.cams.zoomBy(e.deltaY > 0 ? 1.1 : 0.9); }, { passive: true });
  }

  // ---------------------------------------------------------------- entrée et sortie du mode
  start() {
    const app = this.app;
    this.on = true;
    app.mode = 'free';
    app.showScreen(null);
    $('#free').classList.remove('hidden');
    document.body.classList.add('free-on', 'in-play');
    document.body.classList.remove('with-nav');
    this.group.visible = true;
    for (const m of this.app.truck.cargo || []) m.visible = false;
    const tr = this.app.truck;
    if (!this.started) this.reset();
    else if (this.saved) {
      // retour dans la cour : la grue et les charges sont comme on les a laissées
      Object.assign(tr.state, this.saved); Object.assign(tr.target, this.saved); tr.update(0, 0);
      this.showGoal();
    }
    this.saved = null;
    tr.freeHook = true;
    this.syncLevel();
    this.cams.snap = true;
    this.setCam(this.cam, true);
    this.layoutKey = null;
  }
  exit() {
    if (this.film) this.film.cleanup();   // film de prévention (src/films.js) : la scène revient comme avant
    this.discovery = null;
    if (this.app.tour && this.app.tour.on) this.app.tour.close();
    this.stopDemo();
    this.on = false;
    $('#free').classList.add('hidden');
    document.body.classList.remove('free-on', 'in-play', 'free-ex');
    document.body.classList.add('with-nav');
    this.camMenu(false);
    this.group.visible = false;
    for (const m of this.app.truck.cargo || []) m.visible = true;
    this.keys.clear(); this.hold = {}; this.vel = {}; this.stowing = false;
    if (this.paused) this.setPaused(false);
    const tr = this.app.truck;
    this.saved = { ...tr.state };   // au retour : même état de la grue, des charges et du crochet
    tr.freeHook = false; tr.limit = 'off'; tr.leverTilt = null;
    tr.setTarget({ ...WORK });
    const cam = this.app.camera; cam.up.set(0, 1, 0); cam.near = 0.05; cam.fov = this.app.explorer ? this.app.explorer.baseFov : 50; cam.updateProjectionMatrix();
  }
  // remise à neuf : camion en position de transport (stabilisateurs sortis si stab), charges à leur place
  reset(stab = false) {
    this.started = true;
    const tr = this.app.truck;
    const st = { ...TRANSPORT, ...(stab ? { stabH: 1, stabV: 1 } : {}) };
    Object.assign(tr.state, st); Object.assign(tr.target, st);
    tr.update(0, 0);
    for (const L of this.loads) { L.x = L.def.at[0]; L.z = L.def.at[1]; L.y = L.def.y || 0; L.obj.position.set(L.x, L.y, L.z); }
    this.load = null; this.loadRest = true;
    this.stowing = false;
    this.vel = {};
    this.mi = 0; this.spoken.clear(); this.missionFlag = null; this.limitFlag = null;
    this.hits = []; this.acc = 0; this.wasHit = {};
    this.faults = {}; this.cond = {}; this.faultT = {}; this.time = 0;
    this.done = false; this.stepI = 0;
    this.log = []; this.syncLog();
    this.walker.reset();
    $('#fr-over').classList.add('hidden');
    if (this.paused) this.setPaused(false);
    const t = tr.tipW.clone();
    this.hk = { x: t.x, y: t.y - tr.state.drop, z: t.z, vx: 0, vz: 0, rest: false };
    this.syncSlings();
    this.showGoal();
    this.msg(stab ? 'Les stabilisateurs sont au sol : vous pouvez utiliser la grue.' : FREE_MSG.start, !stab);
  }
  // ---------------------------------------------------------------- exercices
  // Les exercices (défis) se choisissent sur la page Simulateur (app.buildSim, demande 266) : la grue s'ouvre
  // au choix d'une carte. noTour : la visite guidée ne s'ouvre pas seule (carte « Découvrir » : elle l'ouvre déjà).
  // demo : démonstration de la mission (src/pilote.js) ; les stabilisateurs partent rentrés, le pilote les sort
  // faults : écarts de l'inspection en cartes (src/depart.js), reportés au bilan
  startEx(id, demo = false, noTour = false, faults = []) {
    if (!this.on) this.start();
    if (this.paused) this.setPaused(false);
    this.stopDemo();
    const ex = EXERCISES.find((e) => e.id === id) || null;
    this.ex = ex;
    document.body.classList.toggle('free-ex', !ex);
    demo = demo && hasDemo(ex);
    this.reset(!demo && !!(ex && ex.start && ex.start.stab));
    this.cams.reset(); this.cam = 'cameraman'; this.setCam('cameraman', true);
    this.objKey = null; this.destCue = 0;
    if (demo) {
      this.app.narrator.stop();
      this.pilot = new Pilot(this);
      document.body.classList.add('auto-demo');
      this.syncLevel();
      this.lastMsg = null; this.msg(`Démonstration : ${ex.t}.`);
      return;
    }
    // écarts de l'inspection en cartes, puis la consigne ; la voix lit la consigne
    for (const id2 of faults) this.fault(id2);
    if (ex) { this.lastMsg = null; this.msg(`${ex.t}. ${ex.d}`); this.app.speakPage(`${ex.t}. ${ex.d}`); }
    // premier exercice : visite guidée de l'écran (une fois ; « Ne plus afficher » mémorisé)
    if (this.app.tour && !noTour) requestAnimationFrame(() => requestAnimationFrame(() => this.app.tour.auto()));
  }
  // ---------------------------------------------------------------- démonstration (comme le chariot élévateur)
  // La voix de la démonstration parle même si la narration des pages est coupée ; le bouton Son la coupe
  // (réglage demoVoice, mémorisé).
  demoVoice() { return this.app.settings.demoVoice !== false; }
  // Explication d'un geste : la phrase s'affiche et se dit ; la grue repart après une courte respiration, pendant
  // que la voix parle. La phrase suivante attend la fin de celle-ci (voix, ou temps de lecture si le son est coupé).
  autoCaption(a) {
    let el = $('#auto-cap');
    if (!el) {
      el = document.createElement('div');
      el.id = 'auto-cap'; el.className = 'auto-cap hidden'; el.setAttribute('role', 'status');
      // boutons : pictogramme et mot ; bandeau compact (téléphone) : pictogramme seul, le mot reste en infobulle (demande 282)
      el.innerHTML = `<span class="auto-badge">Démonstration</span><p id="auto-cap-t"></p><div class="auto-cap-acts"><button type="button" id="auto-cap-stop" title="Arrêter" aria-label="Arrêter">${icon('stop')}<span>Arrêter</span></button><button type="button" id="auto-cap-go" class="primary" title="Continuer" aria-label="Continuer">${icon('forward')}<span>Continuer</span></button></div><i class="auto-cap-bar"></i>`;
      $('#free #hud').appendChild(el);
      el.querySelector('#auto-cap-go').addEventListener('click', () => this.autoRelease());
      el.querySelector('#auto-cap-stop').addEventListener('click', () => this.autoEnd());
    }
    $$('.auto-hl').forEach((e) => e.classList.remove('auto-hl'));
    if (a.target) { const t = $(a.target); if (t && t.offsetParent) t.classList.add('auto-hl'); }
    $('#auto-cap-t').textContent = a.cap;
    el.classList.remove('hidden', 'run'); void el.offsetWidth;
    this.placeCaption();
    // temps de lecture (son coupé) : environ 15 caractères par seconde
    const dur = navigator.webdriver ? 0.2 : Math.max(1.8, a.cap.length / 15);
    const spoken = (this.device() === 'kb' && a.kb) || a.say || a.cap;
    const now = performance.now();
    this.autoCapEnd = now + dur * 1000;
    // avec la voix, l'étape suivante attend la fin de la phrase (demandes 269 et 282) : la phrase n'est jamais coupée.
    // Garde-fou seulement si l'audio échoue sans jamais finir : bien plus long que la phrase dite à la vitesse la plus lente
    // (environ 8 caractères par seconde), allongé du temps de pause (autoBusy).
    const rate = this.app.narrator.rate || 1;
    this.autoCapMax = now + Math.max(dur, 8 + spoken.length / (8 * rate)) * 1000;
    this.autoCapIdle = 0; this.autoCapLast = now;
    el.style.setProperty('--auto-dur', `${dur}s`);
    el.classList.add('run');
    if (this.demoVoice()) { this.app.narrator.prepare([spoken]); this.app.narrator.sayAll([spoken]); }
  }
  // en haut, entre les deux colonnes : la grue reste visible pendant que la phrase est dite.
  // Téléphone ou place insuffisante (demande 282) : bandeau compact posé sur le panneau Communication (qui reprend
  // la même étape), jamais au centre de l'écran sur la grue ; boutons en pictogrammes.
  placeCaption() {
    const el = $('#auto-cap');
    if (!el) return;
    const hud = $('#free #hud').getBoundingClientRect();
    const box = (s) => { const e = $(s); return e && e.offsetParent && !e.classList.contains('collapsed') ? e.getBoundingClientRect() : null; };
    const L = box('#hud-steps'), R = box('#hud-tr');
    let x0 = L ? L.right + 10 : hud.left + 12, x1 = R ? R.left - 10 : hud.right - 12;
    const compact = x1 - x0 < 440 || innerHeight < 560 || document.body.classList.contains('phone-ui');
    el.classList.toggle('compact', compact);
    el.classList.toggle('narrow', compact);
    el.style.top = '';
    if (compact) {
      // sur le panneau Communication s'il est en haut ; sinon le long du bord du haut
      const C = $('#hud-steps') && $('#hud-steps').offsetParent ? $('#hud-steps').getBoundingClientRect() : null;
      const dock = !!(C && C.top < hud.top + hud.height / 3 && C.width >= 220);
      if (dock) { x0 = C.left; x1 = C.right; el.style.top = `${Math.round(C.top - hud.top)}px`; }
      else { x0 = hud.left + 8; x1 = Math.min(hud.right - 8, x0 + 560); el.style.top = '6px'; }
      // le bandeau remplace le panneau Communication pendant la démonstration (il reprend la même étape) :
      // le panneau, haut sur téléphone, ne cache plus la grue
      document.body.classList.toggle('cap-dock', dock && !el.classList.contains('hidden') && !!this.pilot);
    } else document.body.classList.remove('cap-dock');
    const w = compact ? x1 - x0 : Math.min(640, x1 - x0);
    el.style.left = `${Math.round((x0 + x1) / 2 - hud.left)}px`;
    el.style.width = `${Math.round(w)}px`;
  }
  // La phrase en cours est-elle encore dite ou lue ? Une fois finie, elle s'efface un peu plus tard.
  autoBusy() {
    const el = $('#auto-cap');
    if (!el || el.classList.contains('hidden')) return false;
    const now = performance.now(), nr = this.app.narrator;
    // voix en pause (bouton de la narration, pause du simulateur) ou page cachée : le garde-fou attend d'autant
    const gap = now - (this.autoCapLast || now);
    this.autoCapLast = now;
    if (nr.paused || gap > 250) this.autoCapMax += gap;
    const busy = now < this.autoCapMax && (now < this.autoCapEnd || (this.demoVoice() && nr.speaking));
    if (busy) this.autoCapIdle = 0;
    else if (!this.autoCapIdle) this.autoCapIdle = now;
    // bandeau compact (téléphone) : la dernière phrase reste affichée jusqu'à la suivante, à la place du panneau
    else if (now - this.autoCapIdle > 1500 && !el.classList.contains('compact')) this.autoCaptionHide();
    return busy;
  }
  // Continuer (action de la personne) : la phrase s'arrête, la démonstration enchaîne à partir de l'instant présent
  // (jamais de retour en arrière : la grue reste où elle est)
  autoRelease() {
    if (!this.pilot) return;
    this.app.narrator.stop();
    this.autoCaptionHide();
    this.pilot.release();
  }
  autoCaptionHide() {
    this.autoCapEnd = this.autoCapMax = 0;
    const el = $('#auto-cap');
    if (el) el.classList.add('hidden');
    document.body.classList.remove('cap-dock');
    $$('.auto-hl').forEach((e) => e.classList.remove('auto-hl'));
  }
  // fin de la démonstration (ou Arrêter) : la grue s'arrête ; revoir, ou faire l'exercice
  stopDemo() {
    if (!this.pilot) return;
    this.pilot = null;
    this.autoCaptionHide();
    this.app.narrator.stop();
    document.body.classList.remove('auto-demo', 'cap-dock');
    this.stopAll();
    this.syncLevel();
  }
  autoEnd() {
    if (!this.pilot) return;
    const ex = this.ex;
    this.stopDemo();
    this.done = true;
    this.syncStep();
    $('#fr-over').classList.remove('win');
    $('#fr-over').classList.add('demo');
    $('#fr-over [data-fr="ex-again"]').lastChild.nodeValue = 'À vous de faire l\'exercice';
    $('#fr-over-t').textContent = 'Démonstration terminée';
    $('#fr-over-p').textContent = ex ? `${ex.t}. ${ex.d}` : '';
    $('#fr-over-p').hidden = false;
    $('#fr-over-b').innerHTML = '';
    $('#fr-over').classList.remove('hidden');
    const go = $('#fr-over [data-fr="ex-again"]'); if (go) go.focus({ preventScroll: true });
    if (this.demoVoice()) this.app.narrator.sayAll([DEMO_END]);
  }
  // appareil utilisé : manette branchée, écran tactile ou clavier
  device() {
    if (typeof navigator !== 'undefined' && navigator.getGamepads && findGamePad()) return 'pad';
    const b = document.body.classList;
    return b.contains('touch') || b.contains('mobile') ? 'touch' : 'kb';
  }
  // texte d'une consigne : {S}… remplacés par la commande de l'appareil (html = false : texte lu, sans commande)
  keyText(t, html = true, dev = this.device()) {
    const out = (html ? esc(t) : t).replace(TOKEN, (m, k) => {
      const C = CMD[k];
      if (!C || !html || dev === 'touch') return '';
      if (dev === 'kb') {
        const keys = C.kb || (() => { const a = AXES.find((x) => x.k === C.ax[0]), d = C.ax[1]; return d ? [a.kl[d > 0 ? 0 : 1]] : a.kl; })();
        return ' ' + keys.map((x) => `<kbd class="fr-key">${x}</kbd>`).join(' ');
      }
      const P = C.btn ? padButtonCmd(C.btn) : padMoveCmd(C.ax[0], C.ax[1] ? (C.ax[1] * (PAD_MOVES[C.ax[0]].sign || 1) > 0 ? 'pos' : 'neg') : null);
      return ` : <span class="${P.cls} fr-chip" title="${esc(P.say)}">${P.mark}</span> <span class="fr-say">${esc(P.say)}</span>`;
    });
    return out.replace(/\s+([.,])/g, '$1').replace(/ : :/g, ' :');
  }
  // boutons du poste de commande à l'écran qui correspondent aux commandes d'un texte
  cmdEls(t) {
    const out = [];
    for (const [, k] of String(t).matchAll(/\{(\w+)\}/g)) {
      const C = CMD[k];
      if (!C) continue;
      if (C.ax) {
        out.push(...$$(`#free [data-ax="${C.ax[0]}"]${C.ax[1] ? `[data-dir="${C.ax[1]}"]` : ''}`));
        // manette dessinée : le manche ou la gâchette du mouvement
        const P = padMoveCmd(C.ax[0], C.ax[1] ? (C.ax[1] * (PAD_MOVES[C.ax[0]].sign || 1) > 0 ? 'pos' : 'neg') : null);
        const ids = { G: ['ls'], D: ['rs'], RT: ['rt'], LT: ['lt'], 'LT RT': ['lt', 'rt'] }[P.mark] || [];
        for (const id of ids) out.push(...$$(`#ctrl-body .pad-icons .pbtn[data-b="${id}"]`));
      } else {
        out.push(...$$(`#ctrl-body .pad-icons .pbtn[data-b="${padMap().buttons[C.btn]}"]`));
        const sel = { stab: `${this.stabOutT() ? '[data-fr="stab-in"]' : '[data-fr="stab-out"]'}, #ctrl-body [data-fr="stab"], #hud-dash [data-fr="stab"]`, stow: '[data-fr="stow"]', hook: '[data-fr="hook"]', stop: '[data-fr="stop"]' }[C.btn];
        if (sel) out.push(...$$(sel.split(', ').map((x) => `#free ${x}`).join(', ')));
      }
    }
    return out;
  }
  // touches et boutons du poste de commande : clavier ou manette (disposition choisie)
  syncPanelKeys(dev) {
    const key = dev + '|' + JSON.stringify(padMap());
    if (key === this.panelKey) return;
    this.panelKey = key;
    const pad = dev === 'pad';
    const mv = (k, d) => { const P = padMoveCmd(k, d * (PAD_MOVES[k].sign || 1) > 0 ? 'pos' : 'neg'); return P.arrow ? `${P.mark} ${P.arrow}` : P.mark; };
    $$('#free .fr-pad kbd').forEach((kb) => {
      if (kb.dataset.kb === undefined) kb.dataset.kb = kb.textContent;
      const b = kb.parentElement;
      let t = kb.dataset.kb;
      if (pad) {
        const f = b.dataset.fr, A = { 'stab-out': 'stab', 'stab-in': 'stab', stow: 'stow', hook: 'hook', stop: 'stop' }[f];
        t = b.dataset.ax ? mv(b.dataset.ax, +b.dataset.dir) : A ? padButtonCmd(A).mark : '';
        kb.title = b.dataset.ax ? padMoveCmd(b.dataset.ax, +b.dataset.dir * (PAD_MOVES[b.dataset.ax].sign || 1) > 0 ? 'pos' : 'neg').say : A ? padButtonCmd(A).say : '';
      } else kb.removeAttribute('title');
      kb.textContent = t;
    });
    document.body.classList.toggle('fr-pad-dev', pad);
  }
  // consigne « à faire maintenant » selon l'état de la grue (complète l'étape ou la mission en cours)
  nowHint() {
    if (this.done || this.paused || this.menuOpen()) return '';
    const st = this.ex ? this.ex.steps[this.stepI] : null, m = this.ex ? null : FREE_MISSIONS[this.mi];
    const text = st ? st.text : m ? m.t : '';
    if (!text) return '';
    if (!this.stabOutT()) return /\{S\}/.test(text) ? '' : 'Sortez les stabilisateurs {S}.';
    if (!this.stabReady()) return 'Attendez : les stabilisateurs sortent, puis descendent sur le calage.';
    const h = this.hk, L = this.load;
    const dest = st && st.dest ? st.dest(this) : (m && (m.id === 'palette' || m.id === 'madriers') ? { x: DEPOT.x, z: DEPOT.z, r: DEPOT.half, label: 'DÉPÔT' } : null);
    const wantsHook = m ? m.id !== 'ranger' : /\{E\}/.test(text) && !/décroch/i.test(text);
    if (!L) {
      if (!wantsHook) return '';
      let best = null, bd = 1e9;
      for (const C of this.loads) { const d = Math.hypot(h.x - C.x, h.z - C.z); if (d < bd) { bd = d; best = C; } }
      if (best && bd < 0.7) {
        const dy = h.y - HOOK_H - (best.y + best.h);
        if (dy > -0.25 && dy < 0.9) return this.app.truck.state.drop < 0.9 ? 'Le câble est trop court : levez la flèche secondaire {R}, puis descendez le crochet {H}.' : 'Le crochet est sur la charge : accrochez-la {E}.';
        return 'Le crochet est au-dessus de la charge : descendez-le {H}.';
      }
      return 'Placez le crochet au-dessus de la charge avec la rotation {ROT}, la flèche principale {F1} et les rallonges {RAL}.';
    }
    const over = dest && Math.hypot(L.x - dest.x, L.z - dest.z) < (dest.r || 1) + 0.3;
    if (this.loadRest) {
      if (over) return 'La charge est posée : décrochez-la {E}.';
      if (/Levez|Amenez|lever/.test(text)) return 'Levez la charge avec le treuil {Y}.';
      return '';
    }
    if (over) return /Posez|posez/.test(text) ? 'Descendez la charge {H}.' : '';
    if (dest) return `Amenez la charge au point ${dest.label} avec la rotation {ROT}, la flèche principale {F1} et les rallonges {RAL}.`;
    return '';
  }
  // Panneau Communication (comme le chariot) : objectif, « À faire maintenant » avec la commande de l'appareil
  // actif (touche du clavier, bouton ou manche de la manette ; rien sur l'écran tactile, où le bouton à l'écran
  // clignote), étape ou mission en cours sous la consigne, prochain point. Dans le panneau Commandes, la ligne
  // et la touche demandées s'allument.
  syncGuideText() {
    const dev = this.device();
    this.syncPanelKeys(dev);
    this.renderControls(dev);
    const hint = this.nowHint(), base = this.done ? '' : (this.goalRaw || '');
    const now = hint || base;
    const key = dev + '|' + JSON.stringify(padMap()) + '|' + now + '|' + base + '|' + this.stabOutT() + '|' + this.done;
    if (key === this.nowKey) return;
    this.nowKey = key;
    $('#fr-now').innerHTML = now ? this.keyText(now, true, dev) : (this.done ? 'Lisez le bilan.' : '');
    const sub = hint && base && hint !== base ? `<b>${this.ex ? `Étape ${this.stepI + 1}` : `Mission ${this.mi + 1}`} :</b> ${this.keyText(base, true, dev)}` : '';
    $('#fr-sub').innerHTML = sub;
    if (this.lastMsg) $('#fr-msg').innerHTML = (this.lastIco ? icon(this.lastIco, 'fr-msg-ico') + ' ' : '') + this.keyText(this.lastMsg, true, dev);
    $$('#free .want').forEach((b) => b.classList.remove('want'));
    $$('#ctrl-body .hl').forEach((b) => b.classList.remove('hl'));
    for (const b of this.cmdEls(now)) {
      b.classList.add('want');
      if (b.classList.contains('pbtn')) b.classList.add('hl');   // bouton de la manette dessinée : il clignote
      const row = b.closest('.crow');
      if (row) { row.classList.add('hl'); b.querySelectorAll('kbd, .pb').forEach((k) => k.classList.add('hl')); }
    }
    this.ctrlScroll();
  }
  // Commandes qui défilent : la ligne demandée reste dans la partie visible
  ctrlScroll() {
    const b = $('#ctrl-body'), r = b && b.querySelector('.crow.hl');
    if (!r || b.scrollHeight <= b.clientHeight) return;
    const dy = r.getBoundingClientRect().top - b.getBoundingClientRect().top;
    if (dy < 0 || dy + r.offsetHeight > b.clientHeight) b.scrollTop += dy - 2;
  }
  // Panneau Commandes (clavier ou manette), toujours affiché sur ordinateur : une ligne par fonction, la
  // touche à droite. Chaque touche est aussi un bouton : maintenir pour bouger la grue à la souris.
  renderControls(dev) {
    const pad = dev === 'pad', key = dev + '|' + (pad ? JSON.stringify(padMap()) : '');
    if (key === this.ctrlKey) return;
    this.ctrlKey = key;
    const kb = (t) => `<kbd>${t}</kbd>`;
    const chip = (P, arrow = true) => `<span class="${P.cls}" title="${esc(P.say)}">${P.mark}</span>${arrow && P.arrow ? `<small>${P.arrow}</small>` : ''}`;
    const mv = (k, d) => padMoveCmd(k, d * (PAD_MOVES[k].sign || 1) > 0 ? 'pos' : 'neg');
    // [libellé, [[touche du clavier, attributs du bouton, commande de la manette]]]
    const ax = (k, d) => `data-ax="${k}" data-dir="${d}"`, act = (a) => `data-fr="${a}"`;
    const A = (k) => AXES.find((x) => x.k === k);
    // [pictogramme, « nom court|infobulle », [[touche, attributs du bouton, commande de la manette]], mouvement, groupe]
    // groupes de couleur (filet à gauche de la ligne) : mise en place, mouvements de la grue, charge et arrêt, vue
    const rows = [
      ['stab', 'Stabilisateurs|Stabilisateurs : sortir · rentrer', [['S', act('stab'), () => padButtonCmd('stab')]], null, 'prep'],
      ...['slew', 'a1', 'a2', 'ext', 'drop'].map((k) => {
        const a = A(k), f = a.flip;
        const p1 = f ? -1 : 1, p2 = -p1;
        const clean = (t) => t.replace(/[◀▶▲▼]\s*|\s*[◀▶▲▼]/g, '').toLowerCase();
        const t1 = f ? a.neg : a.pos, t2 = f ? a.pos : a.neg;
        return [k, `${a.n}|${a.n} : ${clean(t1)} · ${clean(t2)}`,
          [[a.kl[f ? 1 : 0], ax(k, p1), () => mv(k, p1)], [a.kl[f ? 0 : 1], ax(k, p2), () => mv(k, p2)]], k, 'move'];
      }),
      ['hook', 'Accrocher · décrocher|Accrocher ou décrocher la charge', [['Espace', act('hook'), () => padButtonCmd('hook')]], null, 'load'],
      ['stow', 'Ranger la grue|Ranger la grue', [['P', act('stow'), () => padButtonCmd('stow')]], null, 'load'],
      ['stop', 'Arrêt|Arrêt de tous les mouvements', [['Échap', act('stop'), () => padButtonCmd('stop')]], null, 'load'],
      ['cam', 'Vue|Vue suivante ; vues 1 à 5', [['C', act('cam-next'), null], ['1 à 5', '', null]], null, 'look'],
      ['slow', 'Mouvement lent|Mouvement lent : maintenez la touche', [['Maj', '', null]], null, 'look'],
      ['pause', 'Pause|Pause', [['Pause', act('pause'), () => padButtonCmd('pause')]], null, 'look'],
      ['sound', 'Son|Son : couper ou remettre', [['M', act('mute'), null]], null, 'look'],
    ];
    const cell = ([k, attr, P]) => {
      const inner = pad ? (P ? chip(P()) : '') : kb(k);
      if (!inner) return '';
      return attr ? `<button type="button" class="ck" ${attr} tabindex="-1">${inner}</button>` : `<span class="ck">${inner}</span>`;
    };
    // manette : le dessin d'abord (chaque commande porte la fonction de la grue), puis la liste
    // manette : le dessin seul (comme le chariot) ; chaque commande porte la fonction de la grue et celle
    // à utiliser clignote. Clavier : la liste, la touche à droite.
    if (pad) {
      $('#ctrl-body').innerHTML = padIconsSVG();
      $('#ctrl-mode').textContent = 'Manette';
      this.ctrlRows = [];
      this.nowKey = null; this.layoutKey = null;
      return;
    }
    // une ligne par fonction : son dessin, son nom, puis les touches (une ligne sépare les groupes de couleur)
    $('#ctrl-body').innerHTML = rows.map(([ic, l, keys, k, g], i, arr) => `<div class="crow g-${g}${i && arr[i - 1][4] !== g ? ' g-first' : ''}"${k ? ` data-axis="${k}"` : ''}><span class="c-ic">${fnIcon(ic)}</span><span class="c-l" title="${esc(l.split('|')[1])}">${l.split('|')[0]}</span><span class="cks">${keys.map(cell).join('')}</span></div>`).join('')
      + `<div class="ctrl-mouse">${icon('mouse')} Maintenez une touche de ce tableau pour bouger la grue. Glissez dans la vue pour la tourner ; molette : zoom.</div>`;
    $('#ctrl-mode').textContent = pad ? 'Manette' : 'Clavier';
    this.ctrlRows = $$('#ctrl-body .crow[data-axis]');
    this.nowKey = null; this.layoutKey = null;
  }
  // étape en cours : consigne, prochaines cibles (2 au plus)
  syncStep() {
    const ex = this.ex, N = ex.steps.length, st = ex.steps[Math.min(this.stepI, N - 1)];
    const raw = this.done ? 'Exercice terminé.' : st.text;
    if (raw + this.stepI !== this.goalHTML) {
      this.goalHTML = raw + this.stepI; this.goalRaw = raw; this.nowKey = null;
      $('#fr-title').textContent = ex.t; $('#fr-goal').textContent = ex.d;
      $('#step-count').textContent = `Étape ${Math.min(this.stepI + 1, N)} / ${N}`;
      $('#step-bar').style.width = `${(this.done ? 1 : this.stepI / N) * 100}%`;
    }
    const T = [];
    for (let k = this.stepI; k < N && T.length < 2 && !this.done; k++) {
      const d = ex.steps[k].dest && ex.steps[k].dest(this);
      if (d && !T.some((q) => q.label === d.label)) T.push(d);
    }
    this.targetList = T;
    this.site.targets.set(T);
    // nouvelle destination : plan Objectif au début du défi seulement (demande 277) ; ensuite la caméra ne bouge
    // pas : message, cible du plan qui pulse plus fort, consigne mise en évidence (demande 281)
    const key = T.length ? `${ex.id}|${T[0].label}` : '';
    if (key && key !== this.objKey && !this.done) {
      const first = !this.objKey;
      this.objKey = key;
      if (first) this.showObjectif(); else this.cueDest(T[0]);
    }
  }
  // animations réduites : réglage « Figer les animations » ou préférence du système
  motionStill() { return document.body.classList.contains('still-illus') || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  // prochaine destination signalée sans mouvement de caméra (demande 281, les quatre formations)
  cueDest(t) {
    if (this.pilot || !t) return;
    this.msg(`Prochaine destination : point ${t.label}.`, false, '', 'target');
    this.destIcoShown = $('#fr-msg use[href="#i-target"]') ? 'target' : '';   // vérifié par tests/simulateur.js
    this.destCue = performance.now() + 3000;
    const n = $('#hud .comm-now');
    if (!n) return;
    n.classList.remove('dest-new');
    void n.offsetWidth;
    n.classList.add('dest-new');
    n.classList.toggle('dest-still', this.motionStill());
    clearTimeout(this.destT);
    this.destT = setTimeout(() => n.classList.remove('dest-new', 'dest-still'), 3000);
  }
  // plan Objectif : ce qui se déplace (crochet ou charge accrochée) et la ou les destinations
  objPts() {
    const T = this.targetList || [];
    if (!T.length) return null;
    const fc = this.focus(), pts = [V(fc.x, fc.y, fc.z), V(fc.x, this.floorAt(fc.x, fc.z, this.load), fc.z)];
    // le sol de la cible et son numéro (au-dessus, à 4 m environ : chantier.js, Targets)
    for (const t of T) pts.push(V(t.x, t.y || 0, t.z), V(t.x, (t.y || 0) + 4.6, t.z));
    return pts;
  }
  showObjectif() { if (this.cam === 'cameraman') this.cams.objectif(() => this.objPts()); }
  // Gros plan sur le point critique (demande 283, les quatre) : chaque bon geste de la démonstration, au moment où il se
  // fait (vue Cinéma seulement ; src/libre-cam.js, CraneCam.gros). Jamais pendant un défi : la caméra ne bouge pas quand la
  // personne conduit (demande 281) ; l'écart est signalé par le message et le témoin. Les plans « pieton », « ligne »,
  // « cabine » et « limiteur » restent disponibles pour une future démonstration.
  closeShot(name, hold) {
    if (!this.pilot || this.cam !== 'cameraman' || this.cams.shotName === name || !this.shotPts(name)) return false;
    const v = SHOT_VIEW[name] || {};
    return this.cams.gros(() => this.shotPts(name), { name, hold, ...v, yaw: typeof v.yaw === 'function' ? v.yaw(this) : v.yaw });
  }
  // un élément du poste de commande éclairé 3 s (même cadre que la démonstration)
  flashHud(sel) {
    const e = $(sel);
    if (!e || !e.offsetParent) return;
    e.classList.add('auto-hl');
    clearTimeout(this.flashT);
    this.flashT = setTimeout(() => { if (!this.pilot) e.classList.remove('auto-hl'); }, 3000);
  }
  // points à cadrer, relus à chaque image (null : plus rien à montrer)
  shotPts(name) {
    const L = this.load, h = this.hk, box = (B, k = 0) => (B ? [V(B.x - B.w / 2, B.y - k, B.z - B.d / 2), V(B.x + B.w / 2, B.y + B.h, B.z + B.d / 2)] : []);
    const hook = h ? [V(h.x, h.y + 0.3, h.z), V(h.x, h.y - 0.8, h.z)] : [];
    const P = STAB_PADS;
    switch (name) {
      // patin avant gauche (côté du poste) sur sa plaque de calage, et la poutre du stabilisateur
      case 'patin': return [V(P.xf - 0.5, 0, -P.zw - 0.4), V(P.xf + 0.5, 0, -P.zw + 0.4), V(P.xf, 1.3, -P.zw), V(P.xf, 1.1, -P.zw + 1.2)];
      // le crochet sur la charge (élingues)
      case 'crochet': return L ? [...hook, ...box(L)] : null;
      // essai de levage : la charge à environ 15 cm du sol, les élingues tendues
      case 'essai': return L ? [...box(L, 0.25), V(L.x, L.y + L.h + 1.4, L.z)] : null;
      // pose : la charge et l'aire de dépôt
      case 'pose': { const D = SITE.depots.A; return L ? [...box(L), V(D.x - D.hx, 0, D.z - D.hz), V(D.x + D.hx, 0, D.z + D.hz)] : null; }
      // travailleur dans la zone : la personne et la charge suspendue
      // (la charge seulement si elle est proche : sinon le travailleur paraît trop petit)
      case 'pieton': {
        const W = this.walker, near = L && Math.hypot(L.x - W.x, L.z - W.z) < 6;
        return [V(W.x - 0.8, 0, W.z - 0.8), V(W.x + 0.8, 2.1, W.z + 0.8), ...(near ? box(L) : [])];
      }
      // ligne électrique : le point de la grue le plus proche et le fil
      case 'ligne': { const p = this.wireP, t = this.tipW || p; return [V(p.x, p.y, p.z), V(t.x, t.y, t.z), V(t.x, t.y - 2.5, t.z), V(p.x, SITE.line.y + 0.4, SITE.line.z - 0.6), V(p.x, SITE.line.y, SITE.line.z + 0.6)]; }
      // cabine occupée du camion de livraison sous la charge
      case 'cabine': { const C = SITE.delivery.cab; return [V(C.x0, 0.8, C.z0), V(C.x1, C.h, C.z1), ...(L ? box(L) : [])]; }
      // limiteur : la charge reste au sol, le câble tendu
      case 'limiteur': return L ? [...box(L), ...hook] : null;
      default: return null;
    }
  }
  // historique du panneau Communication : messages passés et étapes réussies (le plus récent en haut)
  addLog(t, cls = '') {
    this.log = this.log || [];
    this.log.unshift({ t, cls });
    this.log.length = Math.min(this.log.length, 6);
    this.syncLog();
  }
  syncLog() {
    const ol = $('#comm-log');
    if (!ol) return;
    ol.innerHTML = (this.log || []).map((L) => `<li class="${L.cls}">${L.cls === 'cl-done' ? icon('check') + ' ' : ''}${this.keyText(L.t)}</li>`).join('');
  }
  exercise() {
    const ex = this.ex;
    if (!ex || this.done || this.paused) return;
    // le travailleur entre dans la zone quand la charge décolle (exercice « travailleur »)
    if (ex.walker && this.load && !this.loadRest && this.walker.mode === 'patrol') this.walker.enter();
    const st = ex.steps[this.stepI];
    if (!st.check(this)) { this.syncStep(); return; }
    this.addLog(st.text, 'cl-done');
    this.stepI++;
    if (this.stepI >= ex.steps.length) { this.finish(); return; }
    this.syncStep();
    const nx = ex.steps[this.stepI];
    if (!this.pilot) this.app.speakNext(this.keyText(nx.text, false));
  }
  // note interne : seulement pour les étoiles de la page Simulateur, en mode Individuel ; jamais affichée (demandes 271, 276)
  score() {
    let p = 100;
    for (const f of Object.values(this.faults)) p -= (f.grave ? COST.grave : COST.tip) * Math.min(3, f.n);
    return Math.max(0, p);
  }
  // fin d'un défi : évaluation formative (demande 275), sans verdict ni seuil ; le bilan dit ce qui est à améliorer.
  // Mode Individuel : la meilleure note est gardée (étoiles). Mode Classe : aucun point ; le défi est seulement coché.
  finish() {
    this.done = true;
    if (this.pilot) { this.syncStep(); return; }   // démonstration : pas de note ; le pilote finit son plan
    this.stopAll();
    this.syncStep();
    const st = this.app.store, id = this.ex.id;
    const seen = st.get('freeExDone', {}) || {}; seen[id] = true; st.set('freeExDone', seen);
    if (this.app.settings.student) {
      const sc = this.score(), best = st.get('freeEx', {}) || {}, prev = best[id];
      if (prev === undefined || sc > prev) { best[id] = sc; st.set('freeEx', best); }
    }
    if (this.app.markDefis) this.app.markDefis();   // crochet « fait » et étoiles (mode Individuel) de la page Simulateur
    const clean = !Object.keys(this.faults).length;
    $('#fr-over [data-fr="ex-again"]').lastChild.nodeValue = 'Recommencer le défi';
    $('#fr-over').classList.remove('demo', 'win');
    $('#fr-over-t').textContent = 'Défi terminé';
    $('#fr-over-p').textContent = clean ? 'Aucun écart : félicitations.' : '';
    $('#fr-over-p').hidden = !clean;
    $('#fr-over-b').innerHTML = this.summaryHTML(true);
    $('#fr-over').classList.remove('hidden');
    this.app.speakNext(exerciseEndVoice(clean));
  }
  // Terminer (pratique libre, comme la conduite libre du chariot) : bilan des fautes, sans note
  endFree() {
    this.stopAll();
    $('#fr-over').classList.remove('win', 'demo');
    $('#fr-over [data-fr="ex-again"]').lastChild.nodeValue = 'Recommencer';
    $('#fr-over-t').textContent = 'Pratique libre terminée';
    $('#fr-over-p').textContent = Object.keys(this.faults).length ? '' : 'Aucun écart : félicitations.';
    $('#fr-over-p').hidden = !!Object.keys(this.faults).length;
    $('#fr-over-b').innerHTML = this.summaryHTML(true);
    $('#fr-over').classList.remove('hidden');
  }
  // fautes : comptées une fois par événement (délai de 3 s pour un même sujet)
  fault(id) {
    if (this.film) return;   // film de prévention : rien n'est noté
    const F = FREE_FAULTS[id];
    if (!F || (this.ex && this.ex.allow && this.ex.allow.includes(id)) || this.done) return;
    const now = this.time;
    if (this.faultT[id] !== undefined && now - this.faultT[id] < 3) return;
    this.faultT[id] = now;
    const f = this.faults[id] || (this.faults[id] = { n: 0, text: F.t, grave: !!F.grave });
    f.n++;
    if (F.m) this.msg(F.m, true, F.grave ? 'bad' : 'warn');
  }
  // avertissement (sans faute) : au plus une fois toutes les 8 s pour un même sujet
  warn(id, t) {
    this.warnT = this.warnT || {};
    if (this.warnT[id] !== undefined && this.time - this.warnT[id] < 8) return;
    this.warnT[id] = this.time;
    this.msg(t, true, 'warn');
  }
  // condition continue (ligne, piéton…) : une faute quand elle devient vraie
  rule(id, on) { if (on && !this.cond[id]) this.fault(id); this.cond[id] = on; }
  // bilan (demande 275) : « À améliorer », chaque écart avec le bon geste ; les écarts graves d'abord
  summaryHTML(final = false) {
    const F = Object.entries(this.faults).map(([id, f]) => ({ ...f, g: (FREE_FAULTS[id] || {}).g })), grave = F.filter((f) => f.grave), tips = F.filter((f) => !f.grave);
    const li = (f) => `<li class="${f.grave ? 'fr-grave' : ''}"><span class="fr-ecart">${esc(f.text)}${f.n > 1 ? ` <b>×${f.n}</b>` : ''}</span>${f.g ? `<span class="fr-geste">${icon('check')} ${esc(f.g)}</span>` : ''}</li>`;
    const ex = this.ex;
    const head = ex ? `<p class="fr-p-note">${esc(ex.t)} · étape ${Math.min(this.stepI + 1, ex.steps.length)} sur ${ex.steps.length}</p>` : '';
    if (!F.length) return final ? head : `${head}<p>Aucun écart jusqu'ici.</p>`;
    return `${head}<h4>À améliorer</h4><ul class="fr-ameliorer">${[...grave, ...tips].map(li).join('')}</ul>${grave.length ? '<p class="fr-p-note">Dans un vrai levage, un écart grave peut causer un renversement, une électrisation ou la chute de la charge.</p>' : ''}`;
  }
  showGoal() {
    this.goalHTML = null;
    if (this.ex) { this.syncStep(); return; }
    $('#fr-title').textContent = 'Pratique libre';
    this.targetList = []; this.site.targets.set([]);
    const m = FREE_MISSIONS[this.mi], N = FREE_MISSIONS.length;
    this.goalRaw = m ? m.t.replace(/^Mission \d : (.)/, (x, c) => c.toUpperCase()) : 'Toutes les missions sont terminées. Continuez librement ou choisissez un exercice.';
    this.nowKey = null;
    $('#fr-goal').textContent = 'Manœuvrez librement en respectant les règles de sécurité. Cinq missions courtes se présentent, une à la fois.';
    $('#step-count').textContent = m ? `Mission ${this.mi + 1} / ${N}` : `${N} / ${N}`;
    $('#step-bar').style.width = `${(this.mi / N) * 100}%`;
  }
  setLevel(k) {
    if (!FREE_LEVELS[k]) return;
    this.level = k; this.app.store.set('freeLevel', k); this.syncLevel();
  }
  syncLevel() {
    $('#fr-lvl').textContent = this.lvl().n;
    $$('#free [data-lvl]').forEach((b) => { const on = b.dataset.lvl === this.level; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
  }
  // plan : tourne avec la flèche (comme un GPS) ou fixe ; choix mémorisé
  setMapMode(mode) {
    if (!this.map) this.map = new Minimap($('#fr-map'));
    this.map.mode = mode;
    document.querySelectorAll('#free .map-ori').forEach((b) => { const on = b.dataset.fr === 'map-' + mode; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    try { localStorage.setItem('camiongrue.plan', mode); } catch { /* stockage indisponible */ }
  }
  setPaused(on) {
    if (on) { const box = document.getElementById('fr-pad-map'); if (box) { box.innerHTML = padMapBoxHTML(); bindPadMap(box, () => { box.innerHTML = padMapBoxHTML(); if (this.app.refreshPad) this.app.refreshPad(); }); } }
    this.paused = on;
    if (on) this.stopAll();
    const nr = this.app.narrator;
    // la voix se tait pendant la pause ; elle reprend seulement si c'est la pause qui l'a arrêtée
    if (nr && on && nr.current && !nr.paused) { nr.pause(); this.nrPaused = true; }
    else if (nr && !on && this.nrPaused) { nr.resume(); this.nrPaused = false; }
    if (on) this.syncHits();
    $('#fr-pause').classList.toggle('hidden', !on);
    document.body.classList.toggle('free-paused', on);
    if (on) { this.syncLevel(); const b = $('#fr-pause [data-fr="resume"]'); if (b) b.focus(); }
  }
  // contact avec un obstacle : mémorisé une fois par contact (pas à chaque pas de calcul), avec l'heure
  noteHit(what) {
    if (this.wasHit[what]) return;
    this.wasHit[what] = true;
    this.hits = this.hits || [];
    this.hits.push({ what, t: performance.now() });
    this.fault(what === 'heurt' ? 'heurt' : 'contact');
  }
  syncHits() { const el = $('#fr-hits'); if (el) el.innerHTML = this.summaryHTML(); }
  // mission en cours : vérifiée à chaque image ; réussite = message, puis mission suivante
  checkMission() {
    if (this.ex) { this.exercise(); return; }
    const m = FREE_MISSIONS[this.mi];
    if (!m) return;
    if (this.missionFlag && this.missionFlag !== m.id) this.missionFlag = null;
    let ok = null;
    if (m.id === 'palette' || m.id === 'madriers') {
      const L = this.loads.find((x) => x.def.id === (m.id === 'palette' ? 'blocs' : 'madriers'));
      if (L && this.load !== L && Math.abs(L.x - DEPOT.x) < DEPOT.half && Math.abs(L.z - DEPOT.z) < DEPOT.half) {
        ok = `${m.ok}, à ${Math.round(Math.hypot(L.x - DEPOT.x, L.z - DEPOT.z) * 100)} cm du centre.`;
      }
    } else if (m.id === 'poutre' || m.id === 'beton') {
      if (this.missionFlag === m.id) ok = m.ok;
    } else if (m.id === 'ranger') {
      const S = this.app.truck.state;
      if (!this.load && this.stowed() && S.stabH < 0.01 && S.stabV < 0.01) ok = m.ok;
    }
    if (!ok) return;
    this.missionFlag = null;
    this.addLog(m.t.replace(/^Mission \d : (.)/, (x, c) => c.toUpperCase()), 'cl-done');
    this.mi++;
    this.lastMsg = null;
    this.msg(ok, false, 'good');
    this.app.speakNext(m.ok);
    this.showGoal();
  }

  // ico : pictogramme devant le texte (phone-ui.js, SPRITE), jamais un nom de touche
  msg(t, speak = false, level = '', ico = '') {
    if (this.film) return;   // film de prévention : seules ses phrases s'affichent
    if (t === this.lastMsg) { this.msgT = Math.max(this.msgT || 0, 4); return; }
    if (this.lastMsg) this.addLog(this.lastMsg, this.lastLevel ? `cl-${this.lastLevel}` : '');
    this.lastMsg = t; this.lastLevel = level; this.lastIco = ico; this.msgT = level ? 9 : 7;
    const el = $('#fr-msg');
    el.innerHTML = (ico ? icon(ico, 'fr-msg-ico') + ' ' : '') + this.keyText(t);
    el.className = `fr-msg ${level}`;
    void el.offsetWidth; el.classList.add('toast');
    // un même conseil n'est lu qu'une fois par parcours
    if (speak && !this.pilot && !this.spoken.has(t)) { this.spoken.add(t); this.app.speakNext(this.keyText(t, false)); }
  }

  setCam(k) {
    this.cam = k;
    this.cams.set(k);
    $$('#free [data-cam]').forEach((b) => b.classList.toggle('on', b.dataset.cam === k));
  }
  // vue suivante (bouton Vue, touche C, manette) : les trois vues de travail, comme au chariot élévateur ;
  // Orbite et Dessus restent sur leurs boutons et sur les touches 4 et 5
  nextCam() { const W = ['cameraman', 'crochet', 'poste'], i = W.indexOf(this.cam); this.setCam(W[(i + 1) % W.length]); }

  // ---------------------------------------------------------------- géométrie
  stabOutT() { const T = this.app.truck.target; return T.stabH > 0.99 && T.stabV > 0.99; }
  stabReady() { const S = this.app.truck.state; return S.stabH > 0.99 && S.stabV > 0.99; }
  stowed(st = this.app.truck.state) {
    return Math.abs(st.slew - TRANSPORT.slew) < 0.03 && Math.abs(st.a1 - TRANSPORT.a1) < 0.03 && Math.abs(st.a2 - TRANSPORT.a2) < 0.05 && st.ext < 0.02;
  }
  // tête de flèche (repère du monde) pour un état donné
  tipOf(st) {
    const p = this.app.truck.tipLocal(st), s = st.slew;
    return new THREE.Vector3(SLEW_X - p.x * Math.cos(s), SLEW_Y + p.y - 0.12, p.x * Math.sin(s));
  }
  // hauteur des surfaces sous un point : sol, plateau, cargaison, cabine, colonne, autres charges
  // tipOnly : pour la tête de flèche, on ignore la cargaison et la colonne (la flèche repliée passe à côté)
  floorAt(x, z, skip = null, tipOnly = false, boom = false) {
    let f = 0;
    const az = Math.abs(z);
    if (x > -4.9 && x < 0.25 && az < 1.22) f = 1.38;
    // chantier : camion de livraison, plateforme B, poteaux
    for (const b of SITE.boxes) if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) f = Math.max(f, b.h);
    if (tipOnly) return (az < 1.2 && x > 1.5 && x < 4.7) ? Math.max(f, 2.4) : f;
    if (boom) {
      // axe des flèches : plateau, cargaison, cabine, charges (sauf la charge accrochée) ; pas la colonne
        if (az < 1.2 && x > 1.5 && x < 3.2) f = 2.95;
      if (az < 1.2 && x >= 3.2 && x < 4.7) f = 1.9;
      for (const L of this.loads) if (L !== skip && Math.abs(x - L.x) < L.w / 2 + 0.1 && Math.abs(z - L.z) < L.d / 2 + 0.1) f = Math.max(f, L.y + L.h);
      return f;
    }
    if (az < 1.2 && x > 1.5 && x < 3.2) f = 2.95;
    if (az < 1.2 && x >= 3.2 && x < 4.7) f = 1.9;
    if (az < 0.5 && x > 0.45 && x < 1.45) f = Math.max(f, 2.3);
    for (const L of this.loads) {
      if (L === skip) continue;
      if (Math.abs(x - L.x) < L.w / 2 && Math.abs(z - L.z) < L.d / 2) f = Math.max(f, L.y + L.h);
    }
    return f;
  }
  floorUnder(L, x, z) {
    let f = 0;
    for (const [dx, dz] of [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]]) f = Math.max(f, this.floorAt(x + dx * (L.w / 2 - 0.05), z + dz * (L.d / 2 - 0.05), L));
    return f;
  }
  // le moufle au repos sur une charge (ou au sol) : hauteur la plus basse du haut du moufle
  hookFloor(x, z) { return this.floorAt(x, z) + HOOK_H; }

  // évaluation d'un état (pour bloquer les mouvements interdits)
  evalState(st) {
    const tip = this.tipOf(st), r = Math.max(0, this.app.truck.reach(st));
    let lifted = 0, side = 0, hit = 0;
    const L = this.load;
    if (L) {
      if (this.loadRest) {
        const freeY = tip.y - st.drop, restY = L.y + L.h + this.sling;
        side = Math.hypot(tip.x - L.x, tip.z - L.z);
        if (freeY >= restY - 0.002) lifted = L.def.kg;
      } else {
        lifted = L.def.kg;
        // charge suspendue : elle ne doit pas entrer dans un obstacle plus haut que sa base actuelle
        const bottom = tip.y - st.drop - this.sling - L.h;
        const fl = this.floorUnder(L, tip.x, tip.z);
        if (fl > L.y + 0.05 && bottom < fl) hit = fl - bottom;
      }
    }
    const hitLoad = hit;
    const minTip = this.floorAt(tip.x, tip.z, null, true) + 0.1;
    hit += Math.max(0, minTip - tip.y);
    // flèches : quelques points le long de chaque flèche ne doivent pas entrer dans la cabine, le plateau,
    // la cargaison ou une charge
    const B = this.app.truck.boomLocal(st), c = Math.cos(st.slew), sn = Math.sin(st.slew);
    for (const [a, b, n] of [[B.p1, B.k, 4], [B.k, B.tip, 7]]) {
      for (let i = 1; i <= n; i++) {
        const u = i / n, px = a.x + (b.x - a.x) * u, py = a.y + (b.y - a.y) * u;
        if (px < 0.7) continue;   // près de la colonne : la flèche repliée passe à côté
        const x = SLEW_X - px * c, z = px * sn, y = SLEW_Y + py;
        hit += Math.max(0, this.floorAt(x, z, L, false, true) + BOOM_R - y);
      }
    }
    const cap = capacityAt(r);
    const pct = lifted ? (cap ? lifted / cap : 9) : 0;
    return { tip, r, lifted, side, hit, hitLoad, pct, cap };
  }

  // ---------------------------------------------------------------- actions
  action(a) {
    const tr = this.app.truck;
    if (!this.pilot && ['stab', 'stab-out', 'stab-in', 'hook', 'stow', 'stop'].includes(a)) this.cams.cancelObjectif();
    if (a === 'stab') a = this.stabOutT() ? 'stab-in' : 'stab-out';
    if (a === 'cam-menu') { this.camMenu(); return; }
    // démonstration : les boutons de la grue sont au pilote ; le bouton Son coupe ou remet la voix de la démonstration
    if (this.pilot && !this.autoActing && ['stab-out', 'stab-in', 'hook', 'stow', 'stop', 'finish'].includes(a)) return;
    if (a === 'mute' && this.pilot) {
      const S = this.app.settings; S.demoVoice = !this.demoVoice(); this.app.store.set('settings', S);
      if (!S.demoVoice) this.app.narrator.stop();
      return;
    }
    if (a === 'mute') { this.app.uiAct('voice'); return; }
    if (a === 'demo') { $('#fr-over').classList.add('hidden'); this.startEx(this.ex && hasDemo(this.ex) ? this.ex.id : EXERCISES.find(hasDemo).id, true); return; }
    if (a === 'finish') { this.endFree(); return; }
    if (a === 'stab-out') {
      if (this.stabOutT()) return;
      tr.setTarget({ stabH: 1, stabV: 1 }); this.msg(FREE_MSG.stabOut, true); return;
    }
    if (a === 'stab-in') {
      if (!this.stabOutT()) return;
      if (this.load) { this.msg(FREE_MSG.loadFirst, true); return; }
      if (!this.stowed()) { this.msg(FREE_MSG.stowFirst, true); return; }
      tr.setTarget({ stabH: 0, stabV: 0 }); this.msg(FREE_MSG.stabIn, true); return;
    }
    if (a === 'stow') {
      if (this.load) { this.msg(FREE_MSG.loadFirst, true); return; }
      if (!this.stabReady()) { this.msg(FREE_MSG.stabFirst, true); return; }
      this.stowing = true; this.msg(FREE_MSG.stowing); return;
    }
    if (a === 'stop') { this.stopAll(); this.msg(FREE_MSG.stop); return; }
    if (a === 'reset') { this.startEx(this.ex ? this.ex.id : 'libre'); return; }
    if (a === 'pause') { this.setPaused(true); return; }
    if (a === 'tour') { this.setPaused(false); this.stopDemo(); if (this.app.tour) this.app.tour.open(); return; }
    if (a === 'cam-next') { this.nextCam(); return; }
    if (a === 'resume') { this.setPaused(false); return; }
    if (a === 'quit') { this.setPaused(false); this.app.selectTab('home'); return; }
    if (a === 'menu') { if (this.paused) this.setPaused(false); $('#fr-over').classList.add('hidden'); this.app.selectTab('grue'); return; }
    if (a === 'libre') { this.startEx('libre'); return; }
    if (a === 'ex-again') { this.startEx(this.ex ? this.ex.id : 'libre'); return; }
    if (a === 'map-boom' || a === 'map-fixe') { this.setMapMode(a === 'map-fixe' ? 'fixe' : 'boom'); return; }
    if (this.paused) return;
    if (a === 'hook') {
      if (this.load) {
        if (!this.loadRest) { this.msg(FREE_MSG.notDown, true); return; }
        this.load = null; this.syncSlings(); this.msg(FREE_MSG.released); return;
      }
      const h = this.hk, bottom = h.y - HOOK_H;
      let best = null, bd = 1e9;
      for (const L of this.loads) {
        const d = Math.hypot(h.x - L.x, h.z - L.z), dy = bottom - (L.y + L.h);
        if (d < 0.7 && dy > -0.25 && dy < 0.9 && d < bd) { best = L; bd = d; }
      }
      if (!best) { this.msg(FREE_MSG.hookFar, true); return; }
      // il faut assez de câble déroulé pour que le treuil puisse lever la charge
      if (this.app.truck.state.drop < 0.9) { this.msg(FREE_MSG.hookShort, true); return; }
      this.load = best; this.loadRest = true;
      this.sling = Math.max(0.6 + HOOK_SADDLE, h.y - (best.y + best.h));
      this.syncSlings();
      this.msg(hookedLoad(best.def), true);
    }
  }
  stopAll() {
    const tr = this.app.truck;
    this.stowing = false; this.vel = {}; this.hold = {}; this.keys.clear();
    $$('#free .fr-hold.on').forEach((b) => b.classList.remove('on'));
    for (const a of AXES) tr.target[a.k] = tr.state[a.k];
  }

  // commandes combinées (boutons, clavier, manette), de -1 à 1
  inputs() {
    const v = {};
    for (const a of AXES) {
      let x = this.hold[a.k] || 0, kx = 0;
      if (this.keys.has(a.keys[0])) kx += 1;
      if (this.keys.has(a.keys[1])) kx -= 1;
      v[a.k] = x + kx * (this.slow ? SLOW : 1);
    }
    const gp = typeof navigator !== 'undefined' && navigator.getGamepads ? findGamePad() : null;
    this.camYaw = 0;
    if (gp) {
      // mouvements : commande choisie dans la disposition (Outils ou pause), sens inversable
      const M = padMap();
      for (const [k, [inp, inv]] of Object.entries(M.moves)) { const x = inputValue(gp, inp) * (PAD_MOVES[k].sign || 1); v[k] += inv ? -x : x; }
      const prev = this.pad.prev, now = gp.buttons.map((b) => !!(b && b.pressed));
      const I = (a) => buttonIndex(a), hit = (a) => now[I(a)] && !prev[I(a)];
      if (hit('pause')) this.action(this.paused ? 'resume' : 'pause');
      if (this.paused) { this.pad.prev = now; for (const k of Object.keys(v)) v[k] = 0; return v; }
      if (hit('hook')) this.action('hook');
      if (hit('stop')) this.action('stop');
      if (hit('stow')) this.action('stow');
      if (hit('stab')) this.action(this.stabOutT() ? 'stab-in' : 'stab-out');
      if (hit('cam')) this.nextCam();
      this.camYaw = (now[I('camR')] ? 1 : 0) - (now[I('camL')] ? 1 : 0);
      this.pad.prev = now;
    }
    for (const k of Object.keys(v)) v[k] = clamp(v[k], -1, 1);
    return v;
  }

  // ---------------------------------------------------------------- boucle
  update(dt) {
    if (!this.on) return;
    const tr = this.app.truck, S = tr.state, T = tr.target;
    const inp = this.inputs();
    // plan Objectif rejoué à la fin de la visite guidée : la carte de la visite et l'écran assombri le cachaient en partie
    const tourOn = !!(this.app.tour && this.app.tour.on);
    if (this.tourWas && !tourOn && this.ex && !this.done) this.showObjectif();
    this.tourWas = tourOn;
    if (this.paused) { tr.leverTilt = [0, 0, 0, 0, 0, 0]; this.updateCam(dt); this.syncHud(); this.syncGuideText(); this.layout(); return; }
    // film de prévention en pause (src/films.js) : la scène et la voix s'arrêtent là où elles sont
    if (this.film && this.film.paused) { tr.leverTilt = [0, 0, 0, 0, 0, 0]; this.updateCam(dt); this.layout(); return; }
    this.time += dt;
    // démonstration : le pilote remplace la personne aux commandes (mêmes entrées)
    if (this.pilot) {
      Object.assign(inp, this.pilot.input(dt));
      if (this.film) { if (this.pilot.done && !this.film.busy()) this.film.phaseDone(); }
      else if (this.pilot.done && !this.autoBusy()) this.autoEnd();   // la dernière phrase est dite jusqu'au bout
    }
    if (this.lastMsg && (this.msgT -= dt) <= 0) {
      this.addLog(this.lastMsg, this.lastLevel ? `cl-${this.lastLevel}` : '');
      this.lastMsg = null; const el = $('#fr-msg'); el.innerHTML = ''; el.className = 'fr-msg';
    }
    // menu des exercices ou bilan ouverts : les commandes ne font rien
    if (this.menuOpen()) for (const k of Object.keys(inp)) inp[k] = 0;
    // plan Objectif : toute commande de la personne l'interrompt
    if (!this.pilot && AXES.some((a) => inp[a.k] !== 0)) this.cams.cancelObjectif();
    // physique à pas fixe (1/120 s) : même comportement à 30, 60 ou 144 images par seconde
    this.acc = Math.min((this.acc || 0) + dt, 0.25);
    while (this.acc >= STEP) { this.acc -= STEP; this.step(inp, STEP); }
    const sg = (k) => Math.sign(this.vel[k] || 0);
    const stabMv = Math.abs(T.stabH - S.stabH) > 0.003 || Math.abs(T.stabV - S.stabV) > 0.003 ? 1 : 0;
    this.stabMoving = !!stabMv;
    tr.leverTilt = this.stowing ? null : [sg('slew'), sg('a1'), -sg('a2'), sg('ext'), sg('drop'), stabMv];
    tr.update(0, 0);   // pose du modèle (les leviers suivent leverTilt dans la boucle principale)
    this.syncGuide();
    this.walker.update(dt, this.load && !this.loadRest ? this.load : null);   // il ne marche pas vers une charge suspendue
    this.rules();
    this.checkMission();
    this.syncGuideText();
    this.site.targets.pulse(this.time);
    this.site.targets.chevrons(this.focus(), this.time, (x, z) => this.floorAt(x, z, this.load));   // chevrons vers la destination
    this.updateCam(dt);
    this.syncHud();
    this.layout();
    if (this.film) this.film.tick(dt);   // après rules() : les effets du film (contact avec un fil) restent visibles
  }

  // un pas de physique : commandes (rampe), limiteur, obstacles, moufle et charge
  step(inp, dt) {
    const tr = this.app.truck, S = tr.state, T = tr.target;
    const any = AXES.some((a) => inp[a.k] !== 0);
    const speed = this.lvl().speed;
    if (any && this.stowing) this.stowing = false;
    // rangement automatique : la grue revient en position de transport (vitesses du camion)
    if (this.stowing) {
      tr.setTarget({ slew: TRANSPORT.slew, a1: TRANSPORT.a1, a2: TRANSPORT.a2, ext: 0, drop: Math.min(S.drop, 1.2) });
      if (Math.abs(S.ext) < 0.005 && Math.abs(S.slew) < 0.005) tr.setTarget({ drop: TRANSPORT.drop });
      if (this.stowed() && Math.abs(S.drop - TRANSPORT.drop) < 0.01) { this.stowing = false; this.msg('La grue est rangée : vous pouvez rentrer les stabilisateurs {S}.'); }
    } else {
      // mouvements proportionnels, avec rampe (distributeurs proportionnels)
      let blocked = null;
      for (const a of AXES) {
        const want = inp[a.k] * a.v * speed;
        const cur = this.vel[a.k] || 0, acc = a.v * 3 * dt;
        let vel = cur + clamp(want - cur, -acc, acc);
        if (Math.abs(vel) < 1e-5) vel = 0;
        this.vel[a.k] = vel;
        if (!vel) { T[a.k] = S[a.k]; continue; }
        if (!this.stabReady()) { this.vel[a.k] = 0; blocked = blocked || 'stab'; T[a.k] = S[a.k]; continue; }
        const before = this.evalState(S);
        const cand = { ...S, [a.k]: clamp(S[a.k] + vel * dt, a.min, a.max) };
        const after = this.evalState(cand);
        let why = null;
        const hanging = this.load && !this.loadRest;
        if (after.hit > before.hit + 1e-6) why = after.hitLoad > before.hitLoad + 1e-6 ? 'ground-load' : 'ground';
        else if (hanging && before.pct >= 1 && !(a.k === 'drop' && vel > 0)) why = 'hold';   // à 100 % et plus : seulement descendre
        else if (after.pct >= 1 && (after.pct > before.pct + 1e-9 || after.r > before.r + 1e-5 || after.lifted > before.lifted)) why = 'overload';
        else if (after.lifted > before.lifted && after.side > 0.5) why = 'side';
        else if (this.load && this.loadRest && after.side > 1.0 && after.side > before.side + 1e-6) why = 'slack';
        if (why === 'overload' || why === 'hold') {
          this.tried = { pct: Math.max(after.pct, before.pct), kg: after.lifted || before.lifted, t: 1.5 };
          const id = this.load && this.load.def.id;
          if ((id === 'poutre' && hanging) || id === 'beton') this.missionFlag = id;
          // limiteur : témoin éclairé 3 s (demande 283 ; la caméra ne bouge pas pendant un défi, demande 281)
          if (id && this.limitFlag !== id && !this.pilot) this.flashHud('#dv-lim');
          if (id) this.limitFlag = id;
        }
        if (why) { this.vel[a.k] = 0; blocked = blocked || why; T[a.k] = S[a.k]; continue; }
        S[a.k] = cand[a.k]; T[a.k] = S[a.k];
      }
      if (blocked === 'overload' || blocked === 'hold') this.fault('surcharge');
      else if (blocked === 'side' || blocked === 'slack') this.fault('biais');
      if (blocked === 'stab') this.msg(FREE_MSG.stabFirst, true);
      else if (blocked === 'hold') this.msg(FREE_MSG.overloadHold, true);
      else if (blocked === 'slack') this.msg(FREE_MSG.slack, true);
      else if (blocked === 'overload') this.msg(FREE_MSG.overload, true);
      else if (blocked === 'side') this.msg(FREE_MSG.side);
      else if (blocked === 'ground-load') this.msg(FREE_MSG.groundLoad, true);
      else if (blocked === 'ground') this.msg(FREE_MSG.ground, true);
      // contact mémorisé une fois ; il redevient possible quand le mouvement n'est plus bloqué
      if (blocked === 'ground-load') this.noteHit('charge'); else if (blocked === 'ground') this.noteHit('fleche');
      else if (!blocked && AXES.some((a) => this.vel[a.k])) { this.wasHit.charge = false; this.wasHit.fleche = false; }
    }
    // treuil en butée haute, charge accrochée qui ne décolle pas : dire quoi faire
    if (this.load && this.loadRest && inp.drop < 0 && S.drop <= AXES[4].min + 0.01) this.msg(FREE_MSG.hoistTop, true);
    // stabilisateurs prêts : le message « sortez d'abord… » n'est plus vrai
    const ready = this.stabReady();
    if (ready && !this.wasReady && (this.lastMsg === FREE_MSG.stabFirst || this.lastMsg === FREE_MSG.start)) this.msg('Les stabilisateurs sont au sol : vous pouvez utiliser la grue.');
    this.wasReady = ready;
    this.updateHook(dt);
  }

  // moufle et charge : pendule simple sous la tête de flèche, pose sur le sol ou sur un obstacle
  updateHook(dt) {
    // même calcul de la tête de flèche que le limiteur (evalState) : sinon la charge peut décoller
    // alors que le limiteur la croit encore au sol
    const tr = this.app.truck, S = tr.state, tip = this.tipOf(S), h = this.hk, L = this.load;
    // moufle ou charge posé : le treuil ne déroule pas plus de 30 cm de câble mou
    if ((L && this.loadRest) || (!L && h.rest)) {
      const maxDrop = Math.max(TRANSPORT.drop, tip.y - h.y + 0.3);
      if (S.drop > maxDrop) { S.drop = maxDrop; tr.target.drop = maxDrop; }
    }
    const len = S.drop + (L ? this.sling + L.h * 0.5 : 0.3);
    const n = Math.max(1, Math.ceil(dt / 0.004)), st = dt / n;
    const hang = L && !this.loadRest;
    for (let i = 0; i < n; i++) {
      if (L && this.loadRest) {
        // charge posée : le moufle reste au-dessus de la charge ; la charge décolle quand le câble se tend
        const restY = L.y + L.h + this.sling, freeY = tip.y - S.drop;
        h.x = L.x; h.z = L.z; h.vx = 0; h.vz = 0;
        if (freeY > restY + 0.001 && Math.hypot(tip.x - L.x, tip.z - L.z) <= 0.5 && this.evalState(S).pct < 1) { this.loadRest = false; }
        h.y = restY;
        break;
      }
      const k = G / Math.max(0.3, len), c = hang ? this.lvl().damp : 0.8;
      h.vx += (-(h.x - tip.x) * k - h.vx * c) * st;
      h.vz += (-(h.z - tip.z) * k - h.vz * c) * st;
      let nx = h.x + h.vx * st, nz = h.z + h.vz * st;
      let d = Math.hypot(nx - tip.x, nz - tip.z);
      const dm = Math.max(0.05, S.drop * 0.6);
      if (d > dm) { nx = tip.x + (nx - tip.x) * dm / d; nz = tip.z + (nz - tip.z) * dm / d; d = dm; }
      const y = tip.y - Math.sqrt(Math.max(0, S.drop * S.drop - d * d));
      if (L) {
        // charge suspendue : se pose quand sa base atteint le plancher ; arrêt contre un obstacle
        const bottom = y - this.sling - L.h, fl = this.floorUnder(L, nx, nz);
        if (fl > L.y + 0.05 && bottom < fl && fl - bottom > 0.25) {
          if (Math.hypot(h.vx, h.vz) > 0.15) { this.noteHit('heurt'); this.msg(FREE_MSG.swingHit, true); }
          h.vx = 0; h.vz = 0; nx = h.x; nz = h.z;
        } else if (this.wasHit) this.wasHit.heurt = false;
        const fl2 = this.floorUnder(L, nx, nz);
        if (y - this.sling - L.h <= fl2) {
          L.x = nx; L.z = nz; L.y = fl2; this.loadRest = true;
          h.x = nx; h.z = nz; h.y = L.y + L.h + this.sling; h.vx = 0; h.vz = 0;
          break;
        }
        h.x = nx; h.z = nz; h.y = y;
        L.x = nx; L.z = nz; L.y = y - this.sling - L.h;
      } else {
        const fl = this.hookFloor(nx, nz);
        if (y < fl) { h.x = tip.x; h.z = tip.z; h.y = fl; h.vx = 0; h.vz = 0; h.rest = true; break; }
        h.rest = false;
        h.x = nx; h.z = nz; h.y = y;
      }
    }
    tr.placeHook(new THREE.Vector3(h.x, h.y, h.z));
    for (const Ld of this.loads) Ld.obj.position.set(Ld.x, Ld.y, Ld.z);
    if (L && hang !== !this.loadRest) this.msg(this.loadRest ? 'La charge est posée.' : 'La charge décolle. Gardez-la basse et loin des personnes.');
    this.syncSlings();
  }
  syncSlings() {
    const L = this.load;
    this.slings.forEach((m, i) => {
      m.visible = !!L;
      if (!L) return;
      const a = new THREE.Vector3(this.hk.x, this.hk.y - HOOK_SADDLE, this.hk.z);
      const b = new THREE.Vector3(L.x + (i & 1 ? 1 : -1) * L.w * 0.4, L.y + L.h, L.z + (i & 2 ? 1 : -1) * L.d * 0.4);
      this.app.truck.setBetween(m, a, b);
    });
  }

  // point suivi par les caméras : la charge accrochée (son centre) ou le crochet
  focus() {
    const L = this.load;
    return L ? new THREE.Vector3(L.x, L.y + L.h / 2, L.z) : new THREE.Vector3(this.hk.x, this.hk.y - 0.4, this.hk.z);
  }
  menuOpen() { return !$('#fr-over').classList.contains('hidden'); }
  updateCam(dt) {
    this.tipW = this.tipOf(this.app.truck.state);
    // partie libre de l'écran remesurée 4 fois par seconde (visite guidée, phrase de la démonstration, panneaux repliés)
    if ((this.freeT = (this.freeT || 0) - dt) <= 0) { this.freeT = 0.25; this.measureFree(); }
    this.cams.update(dt);
    const cam = this.app.camera;
    for (const L of this.loads) L.tag.quaternion.copy(cam.quaternion);
    this.declutterTags(cam);
  }
  // étiquettes de masse : la charge accrochée n'a pas la sienne (la console donne la charge au crochet) ;
  // deux étiquettes qui se chevauchent à l'écran : seule la plus proche reste (ex. les deux palettes du plateau)
  declutterTags(cam) {
    const v = this.tagV || (this.tagV = new THREE.Vector3()), H = innerHeight, W = innerWidth;
    const k = H / (2 * Math.tan((cam.fov * Math.PI) / 360));
    const items = [];
    for (const L of this.loads) {
      L.tag.visible = L !== this.load;
      if (!L.tag.visible) continue;
      L.tag.getWorldPosition(v);
      const d = v.distanceTo(cam.position);
      v.project(cam);
      if (v.z > 1) continue;
      const hh = (0.25 * k) / d, hw = 3 * hh;
      items.push({ L, d, x: (v.x + 1) * W / 2, y: (1 - v.y) * H / 2, hw, hh });
    }
    items.sort((a, b) => a.d - b.d);
    const kept = [];
    for (const it of items) {
      if (kept.some((o) => Math.abs(o.x - it.x) < o.hw + it.hw + 4 && Math.abs(o.y - it.y) < o.hh + it.hh + 2)) it.L.tag.visible = false;
      else kept.push(it);
    }
  }
  // règles notées : ligne électrique, personnes, cabine occupée, vitesse de la charge
  rules() {
    const tr = this.app.truck, S = tr.state, L = this.load, hang = L && !this.loadRest, h = this.hk;
    // distance aux fils : flèches (quelques points), tête de flèche, crochet, haut de la charge
    const tip = this.tipOf(S), B = tr.boomLocal(S), c = Math.cos(S.slew), sn = Math.sin(S.slew);
    const pts = [tip, V(h.x, h.y, h.z)];
    for (const [a, b, n] of [[B.p1, B.k, 3], [B.k, B.tip, 5]]) for (let i = 1; i <= n; i++) {
      const u = i / n, px = a.x + (b.x - a.x) * u, py = a.y + (b.y - a.y) * u;
      pts.push(V(SLEW_X - px * c, SLEW_Y + py, px * sn));
    }
    if (L) for (const dx of [-0.5, 0.5]) for (const dz of [-0.5, 0.5]) pts.push(V(L.x + dx * L.w, L.y + L.h, L.z + dz * L.d));
    let best = 99, bp = pts[0];
    for (const p of pts) { const d = wireDist(p); if (d < best) { best = d; bp = p; } }
    this.wireD = best; this.wireP.copy(bp);
    const near = best < SITE.line.min;
    // fils en rouge à moins de 3 m, en jaune à moins de 4,5 m
    const wm = this.site.wireMat, wc = near ? 0xd0201a : best < SITE.line.min + 1.5 ? 0xf2b705 : 0x24272b;
    wm.color.setHex(wc); wm.emissive.setHex(near ? 0x8a0000 : best < SITE.line.min + 1.5 ? 0x5a4200 : 0x000000);
    this.rule('ligne', near);
    if (!near && best < SITE.line.min + 1.5) this.warn('ligne', FREE_MSG.lineNear);
    // personnes : charge suspendue près du travailleur ; mouvements pendant qu'il est dans la zone
    const W = this.walker, f = this.focus();
    // la grue bouge : un axe a changé depuis l'image précédente (commandes ou rangement automatique)
    const prev = this.prevS || S, moving = AXES.some((a) => Math.abs(S[a.k] - prev[a.k]) > 1e-4);
    this.prevS = { ...S };
    const dW = hang ? Math.max(0, Math.hypot(W.x - L.x, W.z - L.z) - Math.max(L.w, L.d) / 2) : 99;
    this.rule('pieton', dW < 3);
    this.rule('pieton-mouv', W.inZone() && moving && Math.hypot(W.x - f.x, W.z - f.z) < 9);
    if (W.inZone() && !this.cond.pieton && !this.cond['pieton-mouv']) this.warn('zone', FREE_MSG.zoneWarn);
    // cabine occupée du camion de livraison
    const C = SITE.delivery.cab;
    this.rule('cabine', hang && L.x + L.w / 2 > C.x0 && L.x - L.w / 2 < C.x1 && L.z + L.d / 2 > C.z0 && L.z - L.d / 2 < C.z1);
    // charge qui va trop vite (balancement)
    this.rule('vitesse', hang && Math.hypot(h.vx, h.vz) > 1.1);
  }

  syncHud() {
    const tr = this.app.truck, S = tr.state;
    const ev = this.evalState(S), stow = this.stowed();
    // levage refusé par le limiteur : on montre la charge essayée pendant un moment
    const tr2 = this.tried;
    if (tr2 && tr2.t > 0) { tr2.t -= 1 / 60; if (tr2.pct > ev.pct) { ev.pct = tr2.pct; ev.lifted = tr2.kg; } }
    const lim = stow ? 'off' : ev.pct >= 1 ? 'rouge' : ev.pct >= 0.9 ? 'jaune' : 'vert';
    tr.limit = lim;
    const pct = Math.round(ev.pct * 100);
    const sH = S.stabH, sV = S.stabV;
    // écran tactile (console cachée) : mesures de la console en une ligne, dans l'État de la grue
    $('#fr-lamp').className = `fr-lamp ${lim}`;
    $('#fr-pct').textContent = stow ? 'Rangée' : `${pct} %${ev.pct >= 1 ? ' : bloqué' : ''}`;
    $('#fr-load').textContent = this.load ? (ev.lifted ? kg(ev.lifted) : 'posée') : '0 kg';
    $('#fr-reach').textContent = stow ? '–' : `${fr(ev.r)} m`;
    // Vue et son : caméra, narration (pas de score affiché, demande 271 ; sans chronomètre, demande 244)
    const cn = { cameraman: 'Cinéma', crochet: 'Crochet', poste: 'Poste', orbite: 'Orbite', dessus: 'Dessus' }[this.cam] || 'Caméra';
    if ($('#cam-label').textContent !== cn) $('#cam-label').textContent = cn;
    const voice = this.pilot ? this.demoVoice() : !!this.app.settings.narrSlides, mb = $('#mute-btn');
    if (mb.classList.contains('off') === voice) { mb.classList.toggle('off', !voice); mb.innerHTML = `${icon(voice ? 'volume' : 'mute')} <span class="b-t">Son</span>`; mb.setAttribute('aria-pressed', String(voice)); }
    // panneau Commandes : la ligne du mouvement en cours s'allume
    for (const r of this.ctrlRows || []) r.classList.toggle('on', Math.abs(this.vel[r.dataset.axis] || 0) > 0.02);
    const hk = $('#fr-hook'), hl = this.load ? 'Décrocher' : 'Accrocher';
    if (hk.firstChild.nodeValue !== hl) hk.firstChild.nodeValue = hl;
    const out = this.stabOutT();
    $('#free [data-fr="stab-out"]').classList.toggle('on', out);
    // console du bas (comme le tableau de bord du chariot) : voyants et mesures
    const dv = (id, c) => { const e = $('#' + id); for (const k of ['ok', 'amber', 'bad']) e.classList.toggle(k, c === k); };
    dv('dv-stab', sH > 0.99 && sV > 0.99 ? 'ok' : sH > 0.01 ? 'amber' : '');
    dv('dv-hook', this.load ? 'ok' : '');
    dv('dv-stow', this.stowing ? 'amber' : stow ? 'ok' : '');
    dv('dv-lim', { vert: 'ok', jaune: 'amber', rouge: 'bad' }[lim] || '');
    const lt = lim === 'rouge' ? 'Bloqué' : 'Limiteur';
    if ($('#dv-lim-t').textContent !== lt) $('#dv-lim-t').textContent = lt;
    // schéma : flèche et rallonges, poids sur les stabilisateurs
    if (!this.etat) this.etat = new CraneStatus($('#fr-etat'));
    this.etat.draw(S, ev, { stabOut: sH > 0.99 && sV > 0.99, stow, lim });
    const ht = this.load ? 'Décrocher' : 'Crochet';
    if ($('#dv-hook-t').textContent !== ht) $('#dv-hook-t').textContent = ht;
    const deg = Math.round(S.slew * 180 / Math.PI), sd = ((deg % 360) + 540) % 360 - 180;
    $('#dd-slew-g').setAttribute('transform', `rotate(${180 - sd} 0 -8)`);
    const st2 = stow ? '–' : sd === 0 ? '0°' : `${Math.abs(sd)}° ${sd > 0 ? 'droite' : 'gauche'}`;
    if ($('#dd-slew').textContent !== st2) $('#dd-slew').textContent = st2;
    $('#dd-reach').textContent = stow ? '–' : `${fr(ev.r)} m`;
    $('#dd-hk').textContent = `${fr(Math.max(0, this.hk.y))} m`;
    $('#dd-load').textContent = this.load ? (ev.lifted ? kg(ev.lifted) : 'Posée') : '0 kg';
    $('#dd-pct').textContent = stow ? '–' : `${pct} %`;
    $('#dd-pct').className = `dd-pct ${lim}`;
    const pb = $('#dd-pbar'); pb.style.height = `${Math.min(100, ev.pct * 100)}%`; pb.className = lim;
    $('#free .fr-pad').classList.toggle('locked', !this.stabReady());
    // prochain point et plan
    const t = this.targetList && this.targetList[0], nx = $('#fr-next');
    if (t) { const f = this.focus(); nx.textContent = `Prochain point : ${t.label} · à ${fr(Math.hypot(f.x - t.x, f.z - t.z))} m`; } else nx.textContent = '';
    if (!this.map) { let m = 'boom'; try { if (localStorage.getItem('camiongrue.plan') === 'fixe') m = 'fixe'; } catch { /* stockage indisponible */ } this.setMapMode(m); }
    if (this.map.c.offsetParent) this.map.draw(this);
  }

  // la vue 3D occupe l'espace à droite du menu (ou sous la barre du téléphone)
  viewRect() {
    const nav = $('#side-nav').getBoundingClientRect();
    const top = nav.height < innerHeight * 0.5 ? Math.max(0, nav.bottom) : 0;
    const left = top ? 0 : Math.max(0, nav.right);
    const b = { left, top, width: innerWidth - left, height: innerHeight - top };
    // films en 1/3 – 2/3 (choix du propriétaire, 20 déc. 2026, les quatre formations) : à l'horizontale, le film
    // occupe les deux tiers de droite ; le tiers de gauche (side) reçoit la phrase dite et le lecteur (placeFilmSide)
    if (!document.body.classList.contains('film-on')) return b;
    const g = Math.min(b.width, b.height) < 600 ? 8 : 16;
    if (b.width <= b.height) {
      // à la verticale : le film en haut, la phrase et le lecteur dessous
      const fh = Math.round(b.height * 0.56);
      return { left: b.left, top: b.top, width: b.width, height: fh, side: { left: b.left + g, top: b.top + fh + g, width: b.width - 2 * g, height: b.height - fh - 2 * g, gap: g } };
    }
    const sw = Math.round(Math.min(760, Math.max(230, b.width * (b.width < 1000 ? 0.36 : 0.33))));
    return { left: b.left + sw + g, top: b.top, width: b.width - sw - g, height: b.height, side: { left: b.left + g, top: b.top + g, width: sw - g, height: b.height - 2 * g, gap: g } };
  }
  // film : la phrase dite (#film-now) en haut de la colonne (ou de la bande du bas, à la verticale), le lecteur
  // (#demo-cap) en bas ; rien par-dessus la scène. Hors film : les positions de la feuille de style reviennent.
  placeFilmSide(r) {
    const fn = $('#film-now'), cap = $('#demo-cap'), on = !!r.side;
    document.body.classList.toggle('film-split', on);
    if (!fn || !cap) return;
    if (!on) { fn.style.cssText = ''; cap.style.cssText = ''; return; }
    const S = r.side, x = S.left - r.left, y = S.top - r.top, g = S.gap;
    Object.assign(cap.style, { left: `${x}px`, right: 'auto', width: `${S.width}px`, top: `${y}px`, bottom: 'auto', transform: 'none', maxWidth: 'none' });
    const ch = cap.offsetHeight;
    cap.style.top = `${y + S.height - ch}px`;
    Object.assign(fn.style, { left: `${x}px`, right: 'auto', width: `${S.width}px`, top: `${y}px`, height: `${Math.max(60, S.height - ch - g)}px`, transform: 'none', maxWidth: 'none' });
  }
  layout() {
    const r = this.viewRect(), B = document.body.classList;
    const pad = $('#free .fr-pad'), padH = pad && pad.offsetParent ? Math.round(pad.getBoundingClientRect().height) : 0;
    const hs = ['hud-tr', 'map-panel', 'hud-bl', 'hud-steps'].map((id) => $('#' + id).offsetHeight).join(',');
    const key = `${r.left}|${r.top}|${r.width}x${r.height}|${innerWidth}|${innerHeight}|${padH}|${hs}|${B.contains('touch')}|${B.contains('mobile')}|${this.ctrlKey}|${['hud-steps', 'hud-tr', 'ctrl-card', 'hud-bl', 'map-panel'].map((id) => +$('#' + id).classList.contains('collapsed')).join('')}`;
    if (key === this.layoutKey) return;
    this.layoutKey = key;
    const el = $('#free');
    el.style.left = `${r.left}px`; el.style.top = `${r.top}px`;
    this.placeFilmSide(r);
    el.style.setProperty('--fr-pad-h', `${padH}px`);
    requestAnimationFrame(() => { this.fitPanels(); this.placeCaption(); this.measureFree(); });
  }
  // partie de la vue qu'aucun élément affiché ne couvre (demandes 273 et 277) : rectangles réels des panneaux du HUD,
  // du poste de commande, de la phrase de la démonstration, de la carte de la visite guidée, du bouton de la narration
  // et du menu rentré. Le caméraman y cadre la charge et la destination (FreeCrane.cams.frame).
  measureFree() {
    const v = this.viewRect();
    const vis = (e) => { if (!e || e.offsetParent === null && getComputedStyle(e).position !== 'fixed') return false; const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > 0.05; };
    const els = [...$$('#free #hud > *'), $('#free .fr-pad'), $('#auto-cap'), $('#narr-dock'), $('#nav-fold')];
    if (this.app.tour && this.app.tour.on) els.push($('#tour .tour-card'));
    const covers = els.filter(vis).map((e) => e.getBoundingClientRect()).filter((r) => r.width > 2 && r.height > 2 && r.right > v.left && r.bottom > v.top);
    const fr = freeRect(v, covers, 60);
    // garde-fou : une partie libre trop petite (téléphone) ne sert pas au cadrage
    this.freeFr = fr.w > v.width * 0.25 && fr.h > v.height * 0.25 ? fr : null;
    this.freeCovers = covers.length;
  }
  // Colonne de gauche (comme le chariot, édition 1.0 bêta) : Communication en haut, Commandes juste dessous, État de
  // la grue en bas. S'il manque de place : Communication rapetisse (sa liste défile), puis la liste des Commandes défile
  // (texte jamais réduit), puis les Commandes se replient d'elles-mêmes (bouton du titre pour les rouvrir ; la
  // personne qui les rouvre les garde ouvertes et c'est Communication qui rapetisse).
  fitPanels() {
    const hud = $('#free #hud').getBoundingClientRect(), vis = (e) => e && e.offsetParent !== null && getComputedStyle(e).display !== 'none';
    const zoomOf = (e) => parseFloat(getComputedStyle(e).zoom) || 1;
    const card = $('#ctrl-card'), tr = $('#hud-tr'), map = $('#map-panel'), bl = $('#hud-bl'), cm = $('#hud-steps');
    const desk = !document.body.classList.contains('mobile') && !document.body.classList.contains('touch');
    if (desk && vis(cm) && card && getComputedStyle(card).display !== 'none') {
      const z = zoomOf(card), zc = zoomOf(cm);
      const top = cm.getBoundingClientRect().top;
      const etat = $('#fr-etat'), etatOn = vis(bl) && !bl.classList.contains('collapsed') && vis(etat);
      if (etat) etat.style.height = '';
      const bottomOf = () => (vis(bl) ? bl.getBoundingClientRect().top - 10 : innerHeight - 12);
      cm.style.maxHeight = '';
      const cmNat = cm.getBoundingClientRect().height;
      // Communication garde au moins l'objectif et « À faire maintenant » (la consigne en cours)
      const now = cm.querySelector('.comm-now'), cmMin = Math.min(cmNat, now ? now.getBoundingClientRect().bottom - top + 12 : 200);
      const title = card.querySelector('.ptitle'), body = $('#ctrl-body');
      if (card.dataset.autoFold && !card.dataset.userOpen) { card.classList.remove('collapsed'); delete card.dataset.autoFold; }
      if (bl && bl.dataset.autoFold && !bl.dataset.userOpen) { bl.classList.remove('collapsed'); delete bl.dataset.autoFold; if (bl.drawerSync) bl.drawerSync(); }
      body.style.maxHeight = ''; body.style.overflowY = ''; card.style.maxHeight = '';
      const svg0 = body.querySelector('.pad-icons'); if (svg0) svg0.style.maxHeight = '';
      const cardNat = card.classList.contains('collapsed') ? card.getBoundingClientRect().height : (card.scrollHeight + 2) * z;
      let space = bottomOf() - top - 10;
      // il manque de la place : le schéma de l'État de la grue se réduit (170 px au moins), comme la Stabilité du chariot
      const miss = cmMin + cardNat - space;
      if (miss > 0 && etatOn) {
        const ze = zoomOf(etat), h = etat.getBoundingClientRect().height / ze;
        etat.style.height = `${Math.max(170, h - miss / ze)}px`;
        space = bottomOf() - top - 10;
      }
      let cmH = Math.max(cmMin, Math.min(cmNat, space - cardNat));
      // puis la liste des Commandes défile ; sous 96 px, elle se replie d'elle-même (sauf si la personne l'a rouverte :
      // c'est alors Communication qui rapetisse)
      if (!card.classList.contains('collapsed') && space - cmH < 96) {
        if (card.dataset.userOpen) cmH = Math.max(Math.min(cmNat, 120), space - Math.min(cardNat, 200));
        else { card.classList.add('collapsed'); card.dataset.autoFold = '1'; if (card.drawerSync) card.drawerSync(); cmH = Math.max(cmMin, Math.min(cmNat, space - card.getBoundingClientRect().height)); }
      }
      // en dernier recours, l'État de la grue se replie (comme la Stabilité du chariot)
      if (card.classList.contains('collapsed') && vis(bl) && !bl.classList.contains('collapsed') && !bl.dataset.userOpen
        && cmMin + card.getBoundingClientRect().height > space) {
        bl.classList.add('collapsed'); bl.dataset.autoFold = '1'; if (bl.drawerSync) bl.drawerSync();
        space = bottomOf() - top - 10;
        cmH = Math.max(cmMin, Math.min(cmNat, space - card.getBoundingClientRect().height));
      }
      cm.style.maxHeight = `${cmH / zc}px`;
      const cr = cm.getBoundingClientRect(), y = top + Math.min(cmH, cr.height) + 10, bottom = bottomOf();
      card.style.top = `${(y - hud.top) / z}px`;
      card.style.left = `${(cr.left - hud.left) / z}px`; card.style.right = 'auto'; card.style.width = `${cr.width / z}px`;
      card.style.maxHeight = `${Math.max(40, (bottom - y) / z)}px`;
      if (map && map.dataset.autoFold) { map.classList.remove('collapsed'); delete map.dataset.autoFold; }
      if (!card.classList.contains('collapsed')) {
        const rm = (bottom - y) / z - (title ? title.offsetHeight + 12 : 30) - 14;
        // manette dessinée : le dessin prend la hauteur qui reste sous la légende
        const svg = body.querySelector('.pad-icons');
        if (svg) { const extra = body.scrollHeight - svg.getBoundingClientRect().height / z; svg.style.maxHeight = `${Math.max(70, rm - extra)}px`; }
        if (body.scrollHeight > rm) { body.style.maxHeight = `${Math.max(40, rm)}px`; body.style.overflowY = 'auto'; this.ctrlScroll(); }
      }
    } else if (vis(card)) {
      const z = zoomOf(card);
      const y = (vis(tr) ? tr.getBoundingClientRect().bottom : hud.top + 12) + 10;
      card.style.top = `${(y - hud.top) / z}px`;
      const lim = vis(map) ? map.getBoundingClientRect().top - 10 : innerHeight - 12;
      const avail = Math.max(80, (lim - y) / z);
      card.style.maxHeight = `${avail}px`;
      const body = $('#ctrl-body'), title = card.querySelector('.ptitle');
      if (!card.classList.contains('collapsed')) {
        const room = avail - (title ? title.offsetHeight + 12 : 30) - 14;
        body.style.zoom = 1; body.style.maxHeight = ''; body.style.overflowY = '';
        // manette dessinée : le dessin prend la hauteur qui reste sous la légende (le zoom ne le réduirait pas :
        // il occupe toute la largeur)
        const svg = body.querySelector('.pad-icons');
        // s'il reste moins de 110 px, le plan se replie le temps de la manette (comme l'aide à l'approche du chariot)
        if (svg) {
          svg.style.maxHeight = '';
          const extra = body.scrollHeight - svg.getBoundingClientRect().height / zoomOf(card), h = room - extra;
          if (h < 110 && vis(map) && !map.classList.contains('collapsed')) { map.classList.add('collapsed'); map.dataset.autoFold = '1'; return this.fitPanels(); }
          svg.style.maxHeight = `${Math.max(70, h)}px`;
        } else if (map && map.dataset.autoFold) { map.classList.remove('collapsed'); delete map.dataset.autoFold; return this.fitPanels(); }
        // trop haut : la liste défile (texte jamais réduit, comme le chariot) ; la ligne demandée reste visible
        if (body.scrollHeight > room) { body.style.maxHeight = `${Math.max(40, room)}px`; body.style.overflowY = 'auto'; this.ctrlScroll(); }
      }
    }
    // console du bas : centrée entre l'État de la grue et le plan ; sur deux lignes si l'espace manque
    // (voyants, puis mesures, comme le tableau de bord du chariot), réduite seulement en dernier recours
    const dash = $('#hud-dash');
    if (vis(dash)) {
      dash.style.left = ''; dash.style.width = ''; dash.classList.remove('two'); dash.style.setProperty('--dash-k', 1);
      const z = zoomOf(dash);
      let d = dash.getBoundingClientRect();
      const L = vis(bl) && bl.getBoundingClientRect().top < d.bottom ? bl.getBoundingClientRect().right + 10 : hud.left + 12;
      const R = vis(map) && map.getBoundingClientRect().top < d.bottom ? map.getBoundingClientRect().left - 10 : hud.right - 12;
      if ((R - L) / d.width < 0.85) {
        dash.classList.add('two');
        const kids = [...dash.children].filter((e) => getComputedStyle(e).display !== 'none' && !e.classList.contains('dd-br'));
        const br = dash.querySelector('.dd-br'), gap = parseFloat(getComputedStyle(dash).columnGap) || 0;
        const row = (a) => a.reduce((n, e) => n + e.getBoundingClientRect().width / z, 0) + gap * Math.max(0, a.length - 1);
        const first = kids.filter((e) => e.compareDocumentPosition(br) & Node.DOCUMENT_POSITION_FOLLOWING);
        const ps = getComputedStyle(dash), padX = parseFloat(ps.paddingLeft) + parseFloat(ps.paddingRight);
        dash.style.width = `${Math.ceil(Math.max(row(first), row(kids.filter((e) => !first.includes(e)))) + padX + 2)}px`;
        d = dash.getBoundingClientRect();
      }
      const k = Math.min(1, (R - L) / d.width);
      if (k < 1) { dash.style.setProperty('--dash-k', k.toFixed(3)); }
      // left = bord gauche (pas de translateX dans le style du chariot pour l'ordinateur) : centrée entre L et R
      dash.style.left = `${((L + R) / 2 - (d.width * k) / 2 - hud.left) / (z * k)}px`;
    }
    if (vis(cm) && !(desk && card && getComputedStyle(card).display !== 'none')) {
      const z = zoomOf(cm);
      // téléphone à l'horizontale : Communication à droite de l'État de la grue (comme le chariot)
      const phone = document.body.classList.contains('mobile') && innerHeight <= 500;
      cm.style.left = phone && vis(bl) ? `${(bl.getBoundingClientRect().right + 8 - hud.left) / z}px` : '';
      const c = cm.getBoundingClientRect(), b = vis(bl) ? bl.getBoundingClientRect() : null;
      const pad = $('#free .fr-pad'), padTop = vis(pad) ? pad.getBoundingClientRect().top : innerHeight;
      const lim = b && b.left < c.right && b.right > c.left && b.top > c.top ? b.top - 10 : padTop - 10;
      cm.style.maxHeight = `${Math.max(90, (lim - c.top) / z)}px`;
    }
  }

}
