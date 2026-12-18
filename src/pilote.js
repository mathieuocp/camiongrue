// Démonstration d'une mission (carte « Démonstration » du menu des exercices ; bouton Revoir du bilan) : un pilote
// automatique fait la vraie mission avec la vraie grue (même physique, même limiteur, mêmes étapes validées).
// Modèle : simulateur de chariot élévateur (src/pilote.js, DEMO_PLANS). Le pilote écrit dans les mêmes entrées
// qu'un joueur (une valeur de -1 à 1 par mouvement, comme un bouton tenu ou un manche) et appuie sur les mêmes
// boutons (stabilisateurs, crochet) ; de courtes phrases (cap) expliquent les gestes sécuritaires.
// Rythme (comme le chariot) : la phrase s'affiche et se dit, la grue repart après une courte respiration (LEAD) ;
// la voix explique le geste pendant qu'il se fait. Une phrase attend seulement la fin de la précédente.
//
// Plan : liste d'actions, jouées dans l'ordre (voir DEMO_PLANS) :
//   { cap: 'phrase', say, kb, target }   explication (cadre de l'interface éclairé), dite pendant la suite ;
//                                        say : ce que la voix dit ; kb : même phrase, touches du clavier nommées
//   { act: 'stab-out' | 'hook' }         bouton de la console (comme la touche)
//   { until: 'stab' }                    attendre que les stabilisateurs soient au sol
//   { move: { axe: valeur }, v }         mouvements, un à la fois, dans l'ordre donné (v : commande maximale)
//   { over: [x, z] | 'clé', v }          tête de flèche au-dessus d'un point ou d'une charge (rotation, puis rallonges)
//   { hookDown: 'clé' }                  descendre le crochet juste au-dessus d'une charge
//   { loadY: y, v }                      treuil : base de la charge à la hauteur y (m)
//   { settle: s }                        attendre que la charge ne se balance plus (s au plus)
//   { lower: true }                      descendre la charge jusqu'à ce qu'elle soit posée
//   { wait: s }
//   { shot: 'nom', hold: s }             gros plan sur le bon geste (demande 283 ; FreeCrane.shotPts), pendant la suite
// Films de prévention (src/films.js) : le plan est donné au pilote, et les phrases passent par le lecteur du film.
//   { do: (F, pilote) => … }             événement de la scène (étincelle, chute, plan de caméra)
//   { …mouvement…, stopIf: (F) => bool } le mouvement s'arrête dès que la condition est vraie (ex. contact avec un fil)
import { SITE } from './chantier.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const AX = ['slew', 'a1', 'a2', 'ext', 'drop'];
// gain (commande par unité d'écart), écart toléré
const GAIN = { slew: 4, a1: 4, a2: 3, ext: 10, drop: 3 };
const TOL = { slew: 0.004, a1: 0.006, a2: 0.008, ext: 0.003, drop: 0.01 };
// position de travail : flèche principale levée, flèche secondaire à l'horizontale (la tête de flèche garde sa
// hauteur quand les rallonges sortent)
const WORK_A1 = 0.75, WORK_A2 = -0.75;

const D = SITE.depots.A;
export const DEMO_PLANS = {
  palette: () => [
    { cap: 'Il sort les stabilisateurs sur les plaques de calage.', target: '#dv-stab',
      say: 'La zone de levage est balisée et reste vide pendant le levage. L\'opérateur sort les stabilisateurs avant de bouger la grue. Sans stabilisateurs, le camion-grue peut se renverser.',
      kb: 'La zone de levage est balisée et reste vide pendant le levage. L\'opérateur sort les stabilisateurs, touche S, avant de bouger la grue. Sans stabilisateurs, le camion-grue peut se renverser.' },
    { act: 'stab-out' }, { until: 'stab' },
    { shot: 'patin', hold: 2.6 },
    { cap: 'Il tourne la grue vers la palette, puis il la déplie.', target: '#hud-dash .dd-slew',
      say: 'Les patins reposent sur les plaques de calage. Il tourne la grue vers la palette. Il la déplie ensuite en montant la flèche secondaire, puis il place la tête de flèche juste au-dessus de la palette.',
      kb: 'Les patins reposent sur les plaques de calage. Il tourne la grue vers la palette, touche Flèche gauche. Il la déplie ensuite en montant la flèche secondaire, touche R, puis il place la tête de flèche juste au-dessus de la palette.' },
    { over: 'blocs', only: 'slew', v: 0.8 },
    { move: { a2: WORK_A2, a1: WORK_A1 } },
    { over: 'blocs', only: 'ext' },
    { cap: 'Il descend le crochet, puis il accroche la palette.', target: '#dv-hook',
      say: 'La tête de flèche est à la verticale de la palette. Il descend le crochet sur la palette, puis il l\'accroche.',
      kb: 'La tête de flèche est à la verticale de la palette. Il descend le crochet sur la palette, touche H, puis il l\'accroche, touche Espace.' },
    { hookDown: 'blocs' }, { wait: 0.4 }, { act: 'hook' }, { shot: 'crochet', hold: 2.2 }, { wait: 1.2 },
    { cap: 'Il lève la palette d\'environ 15 cm, puis il arrête.', target: '#hud-bl',
      say: 'Il lève la palette d\'environ 15 centimètres, puis il arrête. Il vérifie les élingues et le témoin du limiteur de moment de charge.',
      kb: 'Il lève la palette d\'environ 15 centimètres, touche Y, puis il arrête. Il vérifie les élingues et le témoin du limiteur de moment de charge.' },
    { shot: 'essai', hold: 3.2 }, { loadY: 0.15, v: 0.5 }, { settle: 3 }, { wait: 0.6 },
    { cap: 'Le témoin reste au vert : la charge est sous 90 % de la capacité.', target: '#dv-lim',
      say: 'Le témoin du limiteur reste au vert : la palette pèse moins de 90 % de la capacité à cette portée. Les élingues tiennent la palette de niveau. Il peut continuer.' },
    { loadY: 0.5, v: 0.5 },
    { cap: 'Il tourne lentement vers le DÉPÔT A, palette basse.', target: '#hud-dash .dd-slew',
      say: 'Il garde la palette basse et loin des personnes. Il tourne lentement vers le DÉPÔT A. Il démarre et arrête la rotation en douceur : la charge se balance moins.',
      kb: 'Il garde la palette basse et loin des personnes. Il tourne lentement vers le DÉPÔT A, touche Flèche droite. Il démarre et arrête la rotation en douceur : la charge se balance moins.' },
    { over: [D.x, D.z], only: 'slew', v: 0.45 }, { settle: 4 },
    { cap: 'Il sort les rallonges et surveille le limiteur.', target: '#hud-bl',
      say: 'Il sort les rallonges jusqu\'au-dessus du DÉPÔT A. La capacité diminue quand la portée augmente : il surveille le témoin du limiteur.',
      kb: 'Il sort les rallonges, touche T, jusqu\'au-dessus du DÉPÔT A. La capacité diminue quand la portée augmente : il surveille le témoin du limiteur.' },
    { over: [D.x, D.z], only: 'ext', v: 0.6 }, { settle: 5 },
    { cap: 'La palette est immobile : il la pose, puis il la décroche.', target: '#dv-hook',
      say: 'Il attend que la palette ne se balance plus. Il la descend lentement et la pose dans le DÉPÔT A. Ensuite, il la décroche.',
      kb: 'Il attend que la palette ne se balance plus. Il la descend lentement, touche H, et la pose dans le DÉPÔT A. Ensuite, il la décroche, touche Espace.' },
    { shot: 'pose', hold: 3 }, { lower: true, v: 0.4 }, { wait: 0.5 }, { act: 'hook' }, { wait: 0.4 },
    { move: { drop: -0.8 }, rel: true, v: 0.6 },
    { cap: 'La palette est posée dans le DÉPÔT A.',
      say: 'La palette est posée dans le DÉPÔT A, puis décrochée. À vous de faire l\'exercice.' },
    { wait: 0.3 },
  ],
};

export const hasDemo = (ex) => !!(ex && DEMO_PLANS[ex.id]);
// toutes les phrases dites (tools/narration-texts.mjs)
export const DEMO_END = 'Démonstration terminée.';
export const pilotTexts = () => [...new Set([DEMO_END, ...Object.values(DEMO_PLANS).flatMap((f) => f().filter((a) => a.cap).flatMap((a) => [a.cap, a.say, a.kb].filter(Boolean)))])];

// ------------------------------------------------------------------ Pilote
export class Pilot {
  constructor(F, plan = null) {
    this.F = F;
    // film de prévention : ses phrases s'affichent et se disent dans le lecteur du film
    this.ui = F.film || null;
    this.plan = plan || DEMO_PLANS[F.ex.id]();
    this.i = -1; this.done = false; this.log = [];
    this.next();
  }

  next() {
    this.i++; this.t = 0; this.queue = null; this.stall = 0; this.prev = undefined;
    this.a = this.plan[this.i];
    if (!this.a) { this.done = true; return; }
    const a = this.a, F = this.F, S = F.app.truck.state;
    if (a.cap) { this.shown = false; this.showCap(); return; }
    if (a.shot) { F.closeShot(a.shot, a.hold); this.next(); return; }
    if (a.do) { a.do(F, this); this.next(); return; }
    if (a.act) {
      // bouton de la console : l'application ignore ceux de la personne pendant la démonstration
      F.autoActing = true;
      try { F.action(a.act); } finally { F.autoActing = false; }
      this.next(); return;
    }
    // mouvements : file d'axes à amener chacun à sa valeur, un à la fois
    if (a.move) this.queue = Object.entries(a.move).map(([k, v]) => [k, a.rel ? S[k] + v : v]);
    if (a.over) {
      const [x, z] = typeof a.over === 'string' ? (() => { const L = F.loads.find((l) => l.def.id === a.over); return [L.x, L.z]; })() : a.over;
      const t = this.solve(x, z);
      this.queue = [['slew', t.slew], ['ext', t.ext]].filter(([k]) => !a.only || a.only === k);
    }
    if (a.hookDown) {
      // le bas du crochet à 15 cm au-dessus de la charge (le câble se tend sans toucher la charge)
      const L = F.loads.find((l) => l.def.id === a.hookDown), tip = F.tipOf(S);
      this.queue = [['drop', tip.y - (L.y + L.h + 0.15 + 0.73)]];
    }
  }

  // tête de flèche au-dessus de (x, z) : rotation et sortie des rallonges, flèches à la position de travail
  // flèches à la position de travail, ou aux angles this.ang (films de prévention, src/films.js : charge sur le plateau)
  solve(x, z) {
    const F = this.F, S = F.app.truck.state;
    const slew = Math.atan2(z, 0.95 - x), r = Math.hypot(x - 0.95, z);
    let ext = 0, be = 1e9;
    for (let e = 0; e <= 1.0001; e += 0.001) {
      const d = Math.abs(F.app.truck.reach({ ...S, a1: this.ang ? this.ang.a1 : WORK_A1, a2: this.ang ? this.ang.a2 : WORK_A2, ext: e }) - r);
      if (d < be) { be = d; ext = e; }
    }
    return { slew, ext };
  }

  // phrase affichée dès que la précédente est finie (voix ou temps de lecture)
  showCap() {
    if (this.shown || this.busy()) return;
    if (this.ui) this.ui.caption(this.a); else this.F.autoCaption(this.a);
    this.shown = true; this.t = 0;
  }

  busy() { return this.ui ? this.ui.busy() : this.F.autoBusy(); }

  // Continuer (bouton, Entrée) : la démonstration enchaîne sans attendre
  release() { if (this.a && this.a.cap && this.shown) this.next(); }

  // la valeur ne bouge plus depuis 0,8 s alors qu'on la commande (mouvement bloqué)
  stalled(v, dt) {
    this.stall = this.prev !== undefined && Math.abs(v - this.prev) < 1e-5 ? this.stall + dt : 0;
    this.prev = v;
    return this.stall > 0.8;
  }

  // commande d'un axe vers une valeur : proportionnelle, avec un minimum pour finir le mouvement
  drive(inp, k, goal, vmax) {
    const S = this.F.app.truck.state, e = goal - S[k];
    if (Math.abs(e) < TOL[k]) return true;
    let c = clamp(e * GAIN[k], -vmax, vmax);
    if (Math.abs(c) < 0.06) c = Math.sign(c) * 0.06;
    inp[k] = c;
    return false;
  }

  // valeurs des commandes (-1 à 1), comme les boutons tenus ou les manches d'un joueur
  input(dt) {
    const F = this.F, S = F.app.truck.state;
    const inp = Object.fromEntries(AX.map((k) => [k, 0]));
    this.busy();   // efface la phrase finie
    if (this.done) return inp;
    const a = this.a;
    this.t += dt;
    if (a.stopIf && a.stopIf(F)) { this.next(); return inp; }
    const v = a.v || 1;
    if (a.cap) {
      this.showCap();
      if (this.shown && this.t >= Pilot.LEAD) this.next();
      return inp;
    }
    if (a.wait !== undefined) { if (this.t >= a.wait) this.next(); return inp; }
    if (a.until === 'stab') { if (F.stabReady() || this.t > 60) this.next(); return inp; }
    if (a.settle !== undefined) {
      const h = F.hk;
      if ((Math.hypot(h.vx, h.vz) < 0.04 && this.t > 0.5) || this.t > a.settle) this.next();
      return inp;
    }
    if (this.queue) {
      while (this.queue.length) {
        const [k, goal] = this.queue[0];
        if (this.drive(inp, k, goal, v)) { this.queue.shift(); this.stall = 0; this.prev = undefined; continue; }
        if (this.stalled(S[k], dt)) { this.log.push(`bloqué : ${k}`); inp[k] = 0; this.queue.shift(); this.stall = 0; this.prev = undefined; }
        return inp;
      }
      this.next(); return inp;
    }
    if (a.loadY !== undefined) {
      const L = F.load;
      if (!L) { this.next(); return inp; }
      // charge posée : le treuil monte jusqu'à ce qu'elle décolle ; suspendue : sa base à la hauteur visée
      const e = F.loadRest ? 1 : a.loadY - L.y;
      if (!F.loadRest && Math.abs(e) < 0.01) { this.next(); return inp; }
      let c = clamp(-e * GAIN.drop, -v, v);
      if (Math.abs(c) < 0.06) c = Math.sign(c) * 0.06;
      inp.drop = c;
      if (this.stalled(S.drop, dt) || this.t > 20) { this.log.push('bloqué : levage'); this.next(); }
      return inp;
    }
    if (a.lower) {
      if ((F.load && F.loadRest) || !F.load || this.t > 30) { this.next(); return inp; }
      const L = F.load, fl = F.floorUnder(L, L.x, L.z), dy = L.y - fl;
      inp.drop = clamp(dy * 1.2, 0.08, v);
      return inp;
    }
    this.next();
    return inp;
  }
}
// respiration entre une phrase et le geste qu'elle annonce (s)
Pilot.LEAD = 0.5;
