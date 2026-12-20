// Films de prévention (section 3, Prévention ; partie E de docs/signature-formation.md, comme le chariot élévateur
// et le pont roulant). Chaque film reprend un cas de la CNESST (ACCIDENTS de src/data.js) dans la scène 3D du
// simulateur : d'abord « Situation dangereuse » (rouge), jusqu'à l'incident sans s'y attarder, puis « Méthode sécuritaire »
// (vert). Titre = le bon geste ; sous-titre « Risque : … » (E2). La question du cas reste la question du film (E4) :
// test de classement, quiz de la Prévention et bouton « Répondre à la question » de la fin du film.
// Pas de ralenti ni de reprise (demande de Mathieu, 18 déc. 2026 : la grue bouge déjà lentement).
// Les gestes sont faits par le pilote automatique du simulateur (src/pilote.js) : même grue, même physique, même
// limiteur que les défis. Lecteur : une seule ligne du temps (E6), barre rouge puis barre verte, petits traits
// rouges aux moments clés ; Revoir, étape précédente, lecture et pause (Espace), étape suivante, Quitter (Échap).
import * as THREE from 'three';
import { SITE, setLineZ, LINE_Z0 } from './chantier.js';
import { Pilot } from './pilote.js';
import { SLEW_X } from './truck.js';
import { icon } from './phone-ui.js';
import { PanneauxScene, TR, DECK, START, DROP } from './film-panneaux.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const WA1 = 0.75, WA2 = -0.75;   // flèches à la position de travail (comme src/pilote.js)

// ------------------------------------------------------------------ scènes
// Palette du plateau (FREE_LOADS « plateau-ar », comme le film 2) : le cas EN004204 est un déchargement du camion.
// Dépôt : DÉPÔT C (sol). Dessus du plateau : 1,38 m (loadY est absolu).
const DC = SITE.depots.C;
// film 2 (cas EN004130) : palette à l'arrière du plateau ; le travailleur est debout sur le plateau, près de la grue.
// La palette monte haut et revient vers la grue au-dessus de lui ; elle accroche le mât (MAT : à 3 m de l'axe de
// rotation) et tombe en partie sur lui. Au sol, l'opérateur se tient de l'autre côté, loin du trajet.
const BED0 = [-4.2, 0.3], WK = [-2.25, -0.35], OP_SOL = [-2.6, 3.0];
const MAT_R = 3.0, MAT = [SLEW_X + (BED0[0] - SLEW_X) / Math.hypot(BED0[0] - SLEW_X, BED0[1]) * MAT_R, BED0[1] / Math.hypot(BED0[0] - SLEW_X, BED0[1]) * MAT_R];
const atMast = (F) => !!F.load && Math.hypot(F.load.x - SLEW_X, F.load.z) <= MAT_R + 0.05;
// film 3 (cas EN004136) : palette au sol, droit devant le poste de commande (même direction depuis la colonne que
// l'opérateur, à 4,6 m) ; ramenée vers le camion, elle vient sur lui. Bon geste : télécommande, debout au sol à l'avant
// du camion, la palette part vers l'arrière du plateau (elle s'éloigne toujours de lui).
const OPC = SITE.operator, UPX = OPC.x - SLEW_X, UPZ = OPC.z, UPN = Math.hypot(UPX, UPZ);
const PST = [SLEW_X + UPX / UPN * 4.6, UPZ / UPN * 4.6], PIN = [SLEW_X + UPX / UPN * 2.35, UPZ / UPN * 2.35];
const OP_AV = [3.6, -3.4];
// la palette touche l'opérateur : centre de la charge à moins de 0,85 m de lui (à l'horizontale)
const pinned = (F) => { const L = F.load, O = F.site.operator.g.position; return !!L && Math.hypot(L.x - O.x, L.z - O.z) < 0.85; };
// contact : un point de la grue (flèches, crochet, charge) à moins de 18 cm d'un fil
const touch = (F) => F.wireD < 0.18;
// plans de caméra : vue d'ensemble (camion et ligne) ; gros plan (FreeCrane.cams.gros)
const truckPts = () => [V(-5.3, 0, -1.3), V(4.9, 3.6, 1.3)];
const linePts = (dx = 5) => [V(-dx, SITE.line.y, SITE.line.z - 0.6), V(dx, SITE.line.y + 0.4, SITE.line.z + 0.6)];
const wide = (pts, hold = 4, o = {}) => (F) => F.cams.gros(pts, { name: 'film', hold, wide: true, ...o });
const close = (pts, hold = 3, o = {}) => (F) => F.cams.gros(pts, { name: 'film', hold, ...o });
// film 4 (cas « elingues », Coffrages Synergy) : décor propre au film (semi-remorque, pile de panneaux, courroies),
// src/film-panneaux.js ; X(film) = ce décor (points à cadrer, élingue qui glisse)
const X = (film) => film.extra;
const trailerPts = () => [V(TR.x0, 0, TR.z0), V(TR.x1, DECK, TR.z1)];
const deckAt = (dx = 1.4) => [V(DROP[0] - dx, DECK, TR.z0), V(DROP[0] + dx, DECK, TR.z1)];
const OPB = () => SITE.operator;
// l'opérateur au poste (côté gauche du camion, −z), debout sur le marchepied
const opBox = () => [V(OPB().x - 0.5, 0.3, OPB().z - 0.5), V(OPB().x + 0.5, 2.3, OPB().z + 0.4)];
// spectateur à l'avant du camion, un peu du côté du poste (−z) : l'opérateur se voit de profil, mains sur les leviers
const SIDE = Math.PI / 2 + 0.3;
const REAR = -Math.PI / 2 - 0.55;   // caméra derrière la semi-remorque, un peu à gauche : le travailleur, la pile et le plateau

export const FILMS = [
  {
    id: 'ligne', caseId: 'ligne',
    title: 'Garder la flèche loin des lignes électriques',
    risk: 'Risque : électrisation',
    predict: "Le camion-grue est garé tout près d'une ligne électrique sous tension. L'opérateur décharge une palette de son plateau. Que peut-il arriver ?",
    lesson: [
      "Garez le camion-grue pour que la flèche, même toute déployée, reste à plus de 3 m des fils.",
      "Une erreur de levier ne peut alors pas amener la flèche dans la zone de 3 m.",
      "Si la tension est inconnue, appelez le distributeur d'électricité avant de lever.",
    ],
    load: 'plateau-ar', at: BED0,
    // déchargement du plateau (rapport EN004204) : le dépôt est juste derrière la ligne, la flèche travaille sous les
    // fils ; au-dessus du dépôt, le mauvais levier monte la flèche secondaire jusqu'au fil
    bad: {
      line: -5.0, dur: 34, keys: [0.62, 0.86], ang: { a1: 1.0, a2: -0.75 },
      plan: (film) => [
        { do: wide(() => [...truckPts(), ...linePts(), V(DC.x, 0, DC.z)], 4.5) },
        { cap: 'La ligne passe juste au-dessus du chemin de la palette.', say: 'Le camion-grue est garé tout près de la ligne électrique. La ligne passe juste au-dessus du chemin de la palette.' },
        { loadY: 2.0, v: 0.5 }, { settle: 2 },
        { cap: 'Il tourne vers le dépôt, de l\'autre côté de la ligne.', say: 'Il tourne vers le dépôt, de l\'autre côté de la ligne. La flèche travaille sous les fils.' },
        { over: [DC.x, DC.z], only: 'slew', v: 0.5 }, { settle: 3 },
        { over: [DC.x, DC.z], only: 'ext', v: 0.6 }, { settle: 3 },
        { key: true, cap: 'Il actionne le mauvais levier : la flèche monte vers les fils.', say: 'Au-dessus du dépôt, il actionne le mauvais levier. La flèche monte vers les fils.' },
        // spectateur à l'avant du camion : la flèche qui monte vers les fils et l'opérateur aux leviers, de profil
        { do: close(() => [...film.F.shotPts('ligne'), ...opBox()], 5, { min: 9, yaw: SIDE, pitch: 0.18 }) },
        { move: { a2: 0.3 }, v: 0.55, stopIf: touch },
        { move: { a1: 1.3 }, v: 0.5, stopIf: touch },
        { key: true, do: () => film.contact() },
        { wait: 1.4 },
        { cap: 'La flèche touche un fil : le courant passe dans la grue et le camion, jusqu\'à l\'opérateur.', bad: true },
        { wait: 1.2 },
      ],
    },
    good: {
      line: -15.0, dur: 52, keys: [0.12], ang: { a1: 1.0, a2: -0.75 },
      plan: () => [
        { do: wide(() => [...truckPts(), ...linePts(7), V(DC.x, 0, DC.z)], 5.5) },
        { key: true, cap: 'Avant de lever, il gare le camion loin de la ligne électrique.', say: 'Avant de sortir les stabilisateurs, il gare le camion loin de la ligne électrique.' },
        { cap: 'Même toute déployée, la flèche ne peut pas entrer dans la zone de 3 m autour des fils.', say: 'Même toute déployée, la flèche ne peut pas entrer dans la zone de 3 mètres autour des fils. Une erreur de levier ne pourrait pas l\'y amener.' },
        { wait: 0.8 },
        { cap: 'Il lève la palette d\'environ 15 cm, puis il arrête.', say: 'Il lève la palette d\'environ 15 centimètres, puis il arrête. Il vérifie les élingues.' },
        { shot: 'essai', hold: 3 }, { loadY: 1.53, v: 0.5 }, { settle: 3 }, { wait: 0.5 },
        { loadY: 2.0, v: 0.5 },
        { cap: 'Il tourne lentement vers le dépôt, palette basse.' },
        { over: [DC.x, DC.z], only: 'slew', v: 0.45 }, { settle: 4 },
        { over: [DC.x, DC.z], only: 'ext', v: 0.6 }, { settle: 5 },
        { cap: 'Il pose la palette dans le dépôt, puis il la décroche.' },
        { lower: true, v: 0.4 }, { wait: 0.5 }, { act: 'hook' }, { wait: 0.4 },
        { move: { drop: -0.8 }, rel: true, v: 0.6 },
        { do: wide(() => [...truckPts(), ...linePts(7)], 4) },
        { cap: 'La flèche est restée loin des fils pendant tout le levage.', good: true },
        { wait: 0.6 },
      ],
    },
  },
  {
    // rapport EN004130 : déchargement d'un paquet de matériaux, le travailleur reste debout sur le plateau, sous la
    // charge, avec la télécommande ; le paquet tombe en partie sur lui. Ici, la palette est élinguée (le simulateur
    // n'a pas de fourche) : le geste à retenir est la place du travailleur.
    id: 'plateau', caseId: 'fourches',
    title: 'Commander la grue du sol, loin sous la charge',
    risk: 'Risque : chute de la charge',
    predict: "Le travailleur décharge une palette avec la télécommande, debout sur le plateau du camion. Que peut-il arriver ?",
    lesson: [
      "Avec une télécommande, restez au sol, hors du plateau et de l'espace sous la charge.",
      "Pendant le déchargement, gardez le plateau libre de toute personne.",
      "Levez la charge d'environ 15 cm, puis vérifiez qu'elle est stable avant de continuer.",
    ],
    load: 'plateau-ar', at: BED0,
    bad: {
      dur: 30, keys: [0.55, 0.78], ang: { a1: 1.0, a2: -0.3 },   // flèche haute : la palette monte à plus de 4 m au-dessus du plateau
      setup: (film) => film.placePerson(film.F.site.operator, WK[0], WK[1], BED0[0], BED0[1]),
      plan: (film) => [
        { do: wide(() => [...truckPts(), V(WK[0], 3.2, WK[1]), V(BED0[0], 6.5, BED0[1])], 4.5) },
        { cap: 'Il commande la grue avec la télécommande, debout sur le plateau, près de la grue.' },
        { loadY: 5.7, v: 0.6 }, { settle: 2 },
        { key: true, cap: 'Il ramène la palette vers la grue : elle passe au-dessus de lui.', say: 'Il ramène la palette vers la grue. Elle passe au-dessus de lui.' },
        { do: close(() => [V(WK[0] - 0.6, 1.38, WK[1] - 0.6), V(WK[0] + 0.6, 3.3, WK[1] + 0.6), V(MAT[0], 5.2, MAT[1]), ...(film.F.load ? [V(film.F.load.x, film.F.load.y + 1, film.F.load.z)] : [])], 4, { min: 6 }) },
        { over: MAT, only: 'ext', v: 0.3, stopIf: atMast },
        { key: true, do: () => film.dropLoad(film.F.site.operator) },
        { cap: 'La palette accroche le mât de la grue et tombe : elle frappe le travailleur.', bad: true },
        { wait: 1.6 },
        { wait: 1.2 },
      ],
    },
    good: {
      dur: 50, keys: [0.1], ang: { a1: 1.0, a2: -0.75 },
      setup: (film) => film.placePerson(film.F.site.operator, OP_SOL[0], OP_SOL[1], BED0[0], BED0[1]),
      plan: () => [
        { do: wide(() => [...truckPts(), V(OP_SOL[0], 0, OP_SOL[1]), V(DC.x, 0, DC.z)], 5) },
        { key: true, cap: 'Il commande la grue du sol, loin du plateau et du trajet de la palette.' },
        { cap: "Il lève la palette d'environ 15 cm, puis il arrête.", say: "Il lève la palette d'environ 15 centimètres, puis il arrête. Il vérifie qu'elle est stable." },
        { shot: 'essai', hold: 3 }, { loadY: 1.53, v: 0.4 }, { settle: 3 }, { wait: 0.5 },
        { loadY: 2.6, v: 0.5 },
        { cap: "Il tourne lentement vers le dépôt. Personne n'est sous la palette." },
        { over: [DC.x, DC.z], only: 'slew', v: 0.45 }, { settle: 4 },
        { over: [DC.x, DC.z], only: 'ext', v: 0.6 }, { settle: 5 },
        { cap: 'Il pose la palette dans le dépôt, puis il la décroche.' },
        { lower: true, v: 0.4 }, { wait: 0.5 }, { act: 'hook' }, { wait: 0.4 },
        { move: { drop: -0.8 }, rel: true, v: 0.6 },
        { do: wide(() => [...truckPts(), V(OP_SOL[0], 0, OP_SOL[1]), V(DC.x, 0, DC.z)], 4) },
        { cap: "Personne ne s'est trouvé sur le plateau ni sous la palette.", good: true },
        { wait: 0.6 },
      ],
    },
  },  {
    id: 'poste', caseId: 'poste',
    title: 'Éloigner toujours la charge de soi',
    risk: 'Risque : coincement',
    predict: "Au poste de commande, sur le côté du camion, l'opérateur charge une palette posée au sol, juste devant lui. Que peut-il arriver ?",
    lesson: [
      "Placez-vous pour que la charge s'éloigne toujours de vous, jamais vers vous.",
      "Gardez un chemin de fuite libre derrière vous : ne restez pas entre la charge et le camion.",
      "Apprenez le sens de chaque levier à vide, avant de lever une charge.",
    ],
    load: 'blocs', at: PST,
    bad: {
      dur: 26, keys: [0.5, 0.8], ang: { a1: 1.3, a2: -0.6 },   // flèche secondaire levée : la tête de flèche peut venir tout près du poste
      plan: (film) => [
        { do: wide(() => [...truckPts(), V(PST[0], 0, PST[1])], 4.5) },
        { cap: 'Il lève la palette posée au sol, juste devant le poste de commande.' },
        { loadY: 2.8, v: 0.5 }, { settle: 2 },
        { key: true, cap: 'Il actionne le levier qui ramène la palette vers le camion : elle vient droit sur lui.', say: 'Il actionne le levier qui ramène la palette vers le camion. Elle vient droit sur lui.' },
        // de profil, depuis l'arrière du camion (comme le plan du coincement) : la palette qui vient vers lui et le poste
        { do: close(() => [V(OPC.x - 0.5, 0.3, OPC.z - 0.4), V(OPC.x + 0.5, 2.2, OPC.z + 0.3), ...(film.F.load ? [V(film.F.load.x, film.F.load.y + 0.9, film.F.load.z)] : [])], 4, { min: 6, yaw: -Math.PI / 2 - 0.3, pitch: 0.3 }) },
        { over: PIN, only: 'ext', v: 0.35, stopIf: pinned },
        { key: true, do: () => film.pin(film.F.site.operator) },
        { wait: 1.2 },
        { cap: 'La palette le coince contre le poste de commande : il n’a aucun chemin de fuite.', bad: true },
        { wait: 1.2 },
      ],
    },
    good: {
      dur: 48, keys: [0.1], ang: { a1: 1.0, a2: -0.3 },
      setup: (film) => film.placePerson(film.F.site.operator, OP_AV[0], OP_AV[1], PST[0], PST[1]),
      plan: () => [
        { do: wide(() => [...truckPts(), V(OP_AV[0], 0, OP_AV[1]), V(PST[0], 0, PST[1])], 5) },
        { key: true, cap: 'Il commande la grue avec la télécommande, au sol, à l’avant du camion, rien derrière lui.' },
        { cap: "Il lève la palette d'environ 15 cm, puis il arrête.", say: "Il lève la palette d'environ 15 centimètres, puis il arrête. Il vérifie qu'elle est stable." },
        { shot: 'essai', hold: 3 }, { loadY: 0.15, v: 0.4 }, { settle: 3 }, { wait: 0.5 },
        { loadY: 2.6, v: 0.5 },
        { cap: "Il tourne vers l'arrière du plateau : la palette s'éloigne de lui." },
        { over: BED0, only: 'slew', v: 0.45 }, { settle: 4 },
        { over: BED0, only: 'ext', v: 0.6 }, { settle: 5 },
        { cap: 'Il pose la palette sur le plateau, puis il la décroche.' },
        { lower: true, v: 0.4 }, { wait: 0.5 }, { act: 'hook' }, { wait: 0.4 },
        { move: { drop: -0.8 }, rel: true, v: 0.6 },
        { do: wide(() => [...truckPts(), V(OP_AV[0], 0, OP_AV[1])], 4) },
        { cap: "La palette s'est toujours éloignée de lui.", good: true },
        { wait: 0.6 },
      ],
    },
  },
  {
    // Rapport d'enquête de la CNESST (Coffrages Synergy ; cahier du participant, p. 18 et 19) : huit panneaux de coffrage
    // en pile, attachés avec deux élingues synthétiques, sont chargés sur une semi-remorque à plateau ; pendant la descente,
    // une élingue glisse, la charge tombe sur le plateau, tourne, et deux panneaux sont projetés sur le travailleur. Cause :
    // une méthode d'élingage inappropriée et approximative. L'accident a eu lieu avec une grue à tour ; ici, le camion-grue
    // charge la pile, et le travailleur attend près du plateau pour la recevoir.
    id: 'elingues', caseId: 'elingues',
    title: 'Élinguer solidement la pile de panneaux',
    risk: 'Risque : chute de la charge',
    predict: "L'opérateur charge une pile de panneaux de coffrage sur une semi-remorque à plateau. Un travailleur attend près du plateau pour recevoir la charge. Que peut-il arriver ?",
    // mêmes leçons que le cas (src/data.js, ACCIDENTS « elingues »)
    lesson: [
      "Élinguez la pile selon une méthode prévue pour cette charge, puis vérifiez chaque élingue avant de lever.",
      "Levez la charge d'environ 15 cm, puis vérifiez qu'elle est stable dans les élingues.",
      "Pendant la descente, restez loin de la charge et du plateau : une charge qui tombe peut projeter des pièces.",
    ],
    load: 'panneaux', at: START, extra: true,
    bad: {
      dur: 40, keys: [0.84, 0.9], ang: { a1: 1.2, a2: -0.45 },
      plan: (film) => [
        { do: wide(() => [...truckPts(), ...trailerPts(), V(START[0], 0, START[1]), ...X(film).worker()], 4.5) },
        { cap: "Les deux élingues sont mal placées : l'une est près du bout de la pile.", say: "La pile compte huit panneaux de coffrage. Les deux élingues sont mal placées : l'une est près du bout de la pile." },
        { do: close(() => X(film).slingPts(), 4.5, { min: 4.5 }) },
        { wait: 2.6 },
        { cap: "L'opérateur lève la pile sans essai de levage.", say: "L'opérateur lève la pile sans faire d'essai de levage. Personne ne vérifie que la pile est stable dans les élingues." },
        { do: close(() => X(film).slingPts(), 4, { min: 5.5 }) },
        { loadY: 3.0, v: 0.6 }, { settle: 2 },
        { cap: 'Il tourne vers la semi-remorque. Le travailleur attend près du plateau.', say: 'Il tourne vers la semi-remorque. Le travailleur attend près du plateau pour recevoir la charge.' },
        { do: close(() => [...X(film).worker(), ...deckAt(), ...X(film).pileBox()], 5, { min: 7, yaw: REAR }) },
        { over: DROP, only: 'slew', v: 0.5 }, { settle: 3 },
        { over: DROP, only: 'ext', v: 0.6 }, { settle: 3 },
        { cap: 'Il descend la pile vers le plateau, à côté du travailleur.' },
        { do: close(() => [...X(film).pileBox(), ...X(film).worker(), ...deckAt(1.2)], 6, { min: 6, yaw: REAR, pitch: 0.25 }) },
        { loadY: DECK + 0.75, v: 0.3 },
        // la phrase s'affiche, puis l'élingue glisse ; un seul gros plan pour la chute : la pile, les panneaux projetés et le
        // travailleur (les deux phrases qui suivent)
        { key: true, cap: "L'élingue du bout glisse : la pile tombe sur le plateau.", bad: true },
        { do: (F) => { X(film).slip(); close(() => X(film).fallPts(), 10, { min: 6, yaw: REAR, pitch: 0.25 })(F); } },
        { wait: 0.4 },
        { key: true, cap: 'La pile tourne : deux panneaux sont projetés sur le travailleur.', bad: true },
        { wait: 1.6 },
      ],
    },
    good: {
      dur: 52, keys: [0.08, 0.26, 0.69], ang: { a1: 1.2, a2: -0.45 },
      plan: (film) => [
        { do: wide(() => [...truckPts(), ...trailerPts(), V(START[0], 0, START[1]), ...X(film).worker()], 5) },
        { key: true, cap: 'Les élingues sont placées de chaque côté du centre, loin des bouts de la pile.', say: 'Les élingues sont placées de chaque côté du centre de la pile, loin des bouts. Chaque élingue est vérifiée avant le levage.' },
        { do: close(() => X(film).slingPts(), 4.5, { min: 4.5 }) },
        { wait: 2.6 },
        { cap: 'Le travailleur se tient loin de la charge et du plateau, hors de la zone balisée.' },
        { do: close(() => [...X(film).worker(), V(TR.x0, 0, TR.z0), V(TR.x0 + 3, DECK, TR.z1)], 4, { min: 6, yaw: REAR }) },
        { wait: 2 },
        { key: true, cap: "L'opérateur lève la pile d'environ 15 cm, puis il arrête.", say: "L'opérateur lève la pile d'environ 15 centimètres, puis il arrête. Il vérifie que la pile reste stable et de niveau dans les élingues." },
        { shot: 'essai', hold: 3.5 }, { loadY: 0.25, v: 0.4 }, { settle: 3 }, { wait: 1 },
        { cap: 'La pile reste de niveau : il la lève, puis il tourne lentement vers la semi-remorque.' },
        { do: close(() => [...X(film).pileBox(), ...deckAt()], 5, { min: 8 }) },
        { loadY: 3.0, v: 0.5 },
        { over: DROP, only: 'slew', v: 0.45 }, { settle: 4 },
        { over: DROP, only: 'ext', v: 0.6 }, { settle: 5 },
        { cap: 'Il descend la pile lentement : elle se pose droite sur le plateau.' },
        { do: close(() => [...X(film).pileBox(0.3), ...deckAt(1.6)], 5, { min: 6, yaw: REAR }) },
        { lower: true, v: 0.35 }, { wait: 0.5 }, { act: 'hook' }, { wait: 0.4 },
        { move: { drop: -0.8 }, rel: true, v: 0.6 },
        { cap: "La pile est posée droite. Personne ne s'est trouvé près de la charge pendant la descente.", good: true },
        { do: close(() => [...deckAt(2), ...X(film).worker(), ...X(film).pileBox()], 4, { min: 8, yaw: REAR }) },
        { wait: 0.6 },
      ],
    },
  },
];

// toutes les phrases dites (tools/narration-texts.mjs)
export const FILM_VOICE = {
  bad: (f, i) => `Film ${i + 1} : ${f.title}. Voici d'abord une situation dangereuse. ${f.predict}`,
  good: (f) => `Voici maintenant la méthode de travail sécuritaire : ${f.title.charAt(0).toLowerCase()}${f.title.slice(1)}.`,
  end: (f) => `La méthode de travail sécuritaire : ${f.lesson.join(' ')}`,
};
const planOf = (f, k) => f[k].plan({ F: null, extra: null, contact() {} });
export const filmTexts = () => [...new Set(FILMS.flatMap((f, i) => [FILM_VOICE.bad(f, i), FILM_VOICE.good(f), FILM_VOICE.end(f),
  ...['bad', 'good'].flatMap((k) => planOf(f, k).filter((a) => a.cap).map((a) => a.say || a.cap))]))];
export const filmOf = (caseId) => FILMS.findIndex((f) => f.caseId === caseId);

const LABEL = { bad: 'Situation dangereuse', good: 'Méthode sécuritaire' };
const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`;
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

// ------------------------------------------------------------------ lecteur
export class FilmPlayer {
  constructor(app) {
    this.app = app;
    this.on = false;
    this.seen = app.store.get('filmsSeen', {}) || {};
    this.onKey = (e) => this.key(e);
  }
  get F() { return this.app.free; }
  voiceOn() { return this.app.settings.demoVoice !== false; }

  // ouvre le film i (index dans FILMS) : la scène du simulateur, sans ses panneaux
  open(i) {
    const app = this.app;
    app.ensure3D();
    if (!this.F) return;
    if (app.mode === 'explore') app.explorer.exit(null);
    app.narrator.stop();
    this.i = i; this.film = FILMS[i];
    const F = this.F;
    if (!F.on) F.start();
    F.film = this;
    // décor propre au film (film 4 : semi-remorque, pile de panneaux), ajouté à la scène le temps du film
    this.extra = this.film.extra ? (this.panneaux || (this.panneaux = new PanneauxScene(F))) : null;
    if (this.extra) this.extra.enter();
    this.on = true;
    document.body.classList.add('film-on');
    this.buildUI();
    addEventListener('keydown', this.onKey, true);
    this.run('bad');
  }

  // passage (bad : ce qui peut arriver ; good : le bon geste) : la scène repart de zéro
  run(ph) {
    const F = this.F, f = this.film, P = f[ph];
    this.ph = ph; this.t = 0; this.gap = 0; this.paused = false; this.ended = false;
    this.cap = null;
    this.app.narrator.stop();
    $('#demo-end').classList.add('hidden');
    F.stopDemo();
    F.ex = null;
    F.reset(true);   // stabilisateurs sortis sur leur calage
    this.zapOff();
    this.scene(P);
    if (this.extra) this.extra.reset(ph);
    F.wireD = 99;   // distance aux fils recalculée à la prochaine image (FreeCrane.rules)
    F.cams.reset(); F.cam = 'cameraman'; F.setCam('cameraman', true);
    const intro = ph === 'bad' ? { cap: f.predict, say: FILM_VOICE.bad(f, this.i) } : { cap: `Méthode de travail sécuritaire : ${f.title.charAt(0).toLowerCase()}${f.title.slice(1)}.`, say: FILM_VOICE.good(f) };
    F.pilot = new Pilot(F, [intro, ...P.plan(this)]);
    F.pilot.ang = P.ang || null;
    this.syncUI(true);
  }

  // décor du passage : ligne électrique, charge accrochée au-dessus de sa place, autres charges rangées
  scene(P) {
    const F = this.F, f = this.film, site = F.site, tr = F.app.truck;
    setLineZ(site, P.line ?? LINE_Z0);
    site.lineZone.visible = P.line !== undefined;
    for (const L of F.loads) {
      const mine = L.def.id === f.load;
      L.obj.visible = mine;
      if (mine) { L.x = f.at[0]; L.z = f.at[1]; }
      else { L.x = 60; L.z = 60; L.y = -40; }   // hors de la scène (et sous le sol : aucun plancher)
      L.obj.rotation.set(0, 0, 0);
    }
    for (const L of F.loads) {
      if (L.def.id === f.load) L.y = F.floorAt(L.x, L.z, L);   // au sol, ou sur le plateau du camion
      L.obj.position.set(L.x, L.y, L.z);
    }
    this.fall = null;
    site.operator.remettre();
    if (P.setup) P.setup(this);
    // grue dépliée au-dessus de la palette, crochet descendu sur elle, palette accrochée (le film commence au levage)
    const L = F.loads.find((l) => l.def.id === f.load);
    const ang = P.ang || { a1: WA1, a2: WA2 }, p = new Pilot(F, [{ wait: 0 }]);
    p.ang = ang;
    const t = p.solve(L.x, L.z);
    Object.assign(tr.state, { slew: t.slew, a1: ang.a1, a2: ang.a2, ext: t.ext });
    const tip = F.tipOf(tr.state);
    tr.state.drop = tip.y - (L.y + L.h + 0.15 + 0.73);
    Object.assign(tr.target, tr.state);
    tr.update(0, 0);
    Object.assign(F.hk, { x: L.x, y: tip.y - tr.state.drop, z: L.z, vx: 0, vz: 0, rest: false });
    F.autoActing = true;
    try { F.action('hook'); } finally { F.autoActing = false; }
    F.updateHook(0);
  }

  // ---------------------------------------------------------------- phrases (comme FreeCrane.autoCaption)
  // La phrase s'affiche et se dit ; la suivante attend la fin de la voix (ou le temps de lecture, son coupé).
  // Temps du film (this.t) : la pause arrête aussi l'attente.
  caption(a) {
    const spoken = a.say || a.cap;
    const dur = navigator.webdriver ? 0.2 : Math.max(1.8, a.cap.length / 15);
    const rate = this.app.narrator.rate || 1;
    this.cap = { end: this.t + dur, max: this.t + Math.max(dur, 8 + spoken.length / (8 * rate)) };
    const box = $('#film-now');
    box.classList.remove('hidden');
    box.classList.toggle('alert', !!a.bad);
    box.classList.toggle('win', !!a.good);
    $('#film-line').textContent = a.cap;
    if (this.voiceOn()) { this.app.narrator.prepare([spoken]); this.app.narrator.sayAll([spoken]); }
  }
  busy() {
    const c = this.cap;
    if (!c) return false;
    return this.t < c.max && (this.t < c.end || (this.voiceOn() && this.app.narrator.speaking));
  }

  // fin d'un passage (appelé par FreeCrane.update) : le bon geste suit après une courte respiration ; à la fin, le résumé
  phaseDone() {
    if (this.ended) return;
    this.ended = true;
    this.F.pilot = null;
    this.F.stopAll();
    if (this.ph === 'bad') this.gap = 1.0;
    else this.end();
  }

  // ---------------------------------------------------------------- contact avec un fil (film 1)
  contact() {
    const F = this.F, site = F.site, L = SITE.line, p = F.wireP.clone();
    let wz = L.z, best = 1e9;
    for (const dz of L.dz) { const d = Math.abs(p.z - (L.z + dz)); if (d < best) { best = d; wz = L.z + dz; } }
    const w = V(p.x, L.y, wz);
    const g = new THREE.Group();
    const mat = new THREE.LineBasicMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.95 });
    const arcs = [0, 1, 2].map(() => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([p, w]), mat); g.add(l); return l; });
    const light = new THREE.PointLight(0x9fd0ff, 0, 22, 1.6);
    light.position.copy(p.clone().lerp(w, 0.5)); g.add(light);
    site.group.add(g);
    this.zap = { t: 0, p, w, g, arcs, light };
    const fl = $('#film-flash');
    fl.classList.remove('on'); void fl.offsetWidth; fl.classList.add('on');
    // l'arc et l'opérateur dans le même plan : le courant va du fil jusqu'à la personne aux leviers
    const O = SITE.operator;
    F.cams.gros(() => [p, w, V(O.x - 0.8, 0, O.z - 0.8), V(O.x + 0.8, 2, O.z + 0.4)], { name: 'film', hold: 4, min: 6 });
  }
  zapTick(dt) {
    const Z = this.zap;
    if (!Z) return;
    Z.t += dt;
    const on = Z.t < 1.5, site = this.F.site;
    Z.g.visible = on;
    if (on) {
      // arc qui grésille : lignes brisées tirées au hasard à chaque image
      for (const l of Z.arcs) {
        const pts = [];
        for (let k = 0; k <= 6; k++) {
          const u = k / 6, q = Z.p.clone().lerp(Z.w, u), j = k && k < 6 ? 0.18 : 0;
          q.x += (Math.random() - 0.5) * j; q.y += (Math.random() - 0.5) * j; q.z += (Math.random() - 0.5) * j;
          pts.push(q);
        }
        l.geometry.setFromPoints(pts);
      }
      // lumière qui s'éteint en douceur, sans clignoter (personnes sensibles aux éclairs)
      Z.light.intensity = 70 * (1 - Z.t / 1.5);
      site.wireMat.color.setHex(0xe8f4ff); site.wireMat.emissive.setHex(0x4f8fd0);
    }
    // l'opérateur, qui touche les leviers, est électrisé : il tombe du marchepied
    if (Z.t > 0.25 && !Z.fell) {
      Z.fell = true;
      site.operator.tomber({ x: 0.15, z: -1 });
    }
    site.operator.majChute(dt);
  }
  // ---------------------------------------------------------------- charge qui tombe (film 2)
  // la charge se décroche : elle tombe sur le plancher (plateau ou sol) en basculant ; la personne dessous tombe
  dropLoad(who = null) {
    const F = this.F, L = F.load;
    if (!L) return;
    F.load = null; F.loadRest = true; F.syncSlings();
    this.fall = { L, vy: 0, t: 0, who, hit: false, side: who ? Math.sign((who.g.position.z - L.z) || 1) : 1 };
    F.cams.gros(() => this.fallPts(), { name: 'film', hold: 4, min: 5 });
  }
  // la charge coince une personne contre le camion : elle est poussée contre le poste et penchée vers lui (film 3)
  pin(who) {
    who.g.position.z += 0.08;
    who.g.rotation.x = 0.2;
    // vue de côté, de l'arrière du camion : l'opérateur, la palette contre lui et le poste dans le même plan
    const L = this.F.load, O = who.g.position;
    this.F.cams.gros(() => [V(O.x - 0.6, 0.3, O.z - 0.4), V(O.x + 0.6, 2.2, O.z + 0.4), ...(L ? [V(L.x, L.y, L.z - 0.6), V(L.x, L.y + L.h, L.z + 0.6)] : [])], { name: 'film', hold: 4, min: 5, yaw: -Math.PI / 2 - 0.3 });
  }
  fallPts() {
    const Z = this.fall, L = Z.L, O = Z.who ? Z.who.g.position : V(L.x, L.y, L.z);
    return [V(L.x - 0.7, L.y, L.z - 0.7), V(L.x + 0.7, L.y + L.h, L.z + 0.7), V(O.x - 0.6, O.y, O.z - 0.6), V(O.x + 0.6, O.y + 1.9, O.z + 0.6)];
  }
  fallTick(dt) {
    const Z = this.fall;
    if (!Z) return;
    if (Z.who) Z.who.majChute(dt);
    if (Z.done) return;
    const L = Z.L, F = this.F;
    Z.t += dt;
    Z.vy -= 9.8 * dt;
    L.y += Z.vy * dt;
    L.obj.rotation.x = -Z.side * Math.min(0.32, Z.t * 0.5);   // le paquet bascule du côté de la personne
    const fl = F.floorUnder(L, L.x, L.z);
    if (Z.who && !Z.hit && L.y < Z.who.g.position.y + 2.7) { Z.hit = true; Z.who.tomber({ x: 0, z: Z.side }); }
    if (L.y <= fl) { L.y = fl; Z.done = true; L.obj.rotation.x = -Z.side * 0.22; }
    L.obj.position.set(L.x, L.y, L.z);
  }
  // personnage (l'opérateur) à un endroit : debout, la télécommande devant lui, tourné vers (lx, lz)
  placePerson(f, x, z, lx, lz) {
    f.relever();
    f.g.quaternion.identity();
    f.g.position.set(x, this.F.floorAt(x, z), z);
    f.g.rotation.set(0, Math.atan2(lx - x, lz - z), 0);
    f.pose('telecommande');
  }
  zapOff() {
    const Z = this.zap;
    if (Z) { Z.g.parent && Z.g.parent.remove(Z.g); Z.arcs.forEach((l) => l.geometry.dispose()); }
    this.zap = null;
    const fl = $('#film-flash'); if (fl) fl.classList.remove('on');
  }

  // ---------------------------------------------------------------- boucle (FreeCrane.update, après la physique)
  tick(dt) {
    if (!this.on) return;
    this.t += dt;
    this.zapTick(dt);
    this.fallTick(dt);
    if (this.extra) this.extra.tick(dt);
    if (this.gap > 0 && (this.gap -= dt) <= 0) { this.gap = 0; this.run('good'); return; }
    this.syncUI();
  }

  // ---------------------------------------------------------------- lecteur (même barre que le chariot : #demo-cap)
  buildUI() {
    const hud = $('#free #hud');
    if (!$('#film-now')) {
      hud.insertAdjacentHTML('beforeend', `<div id="film-now" class="hidden" aria-live="polite">
          <div class="fn-head"><span class="fn-tag bad" id="film-tag">${LABEL.bad}</span><b id="film-title"></b><span class="fn-risk" id="film-risk"></span></div>
          <p class="fn-line" id="film-line"></p></div>
        <div id="demo-cap" class="hidden" role="group" aria-label="Lecteur du film"><div id="demo-tl" class="dtl"></div>
          <div class="demo-btns"><button type="button" data-film="quit" class="dc-ico dc-quit" title="Quitter le film (Échap)" aria-label="Quitter le film">✕</button></div></div>`);
      document.body.insertAdjacentHTML('beforeend', '<div id="film-flash" aria-hidden="true"></div>');
      document.body.insertAdjacentHTML('beforeend', `<div id="demo-end" class="screen hidden" role="dialog" aria-modal="true" aria-labelledby="de-title"><div class="modal">
          <div id="demo-end-body"></div>
          <div class="modal-actions">
            <button type="button" data-film="replay">${icon('replay')} Revoir</button>
            <button type="button" data-film="question">Répondre à la question</button>
            <button type="button" data-film="menu">Retour à la Prévention</button>
            <button type="button" data-film="next" class="primary">Film suivant ${icon('forward')}</button>
          </div></div></div>`);
      const click = (e) => { const b = e.target.closest('[data-film]'); if (b) this.act(b.dataset.film); };
      $('#demo-cap').addEventListener('click', click);
      $('#demo-end').addEventListener('click', click);
    }
    const f = this.film, P = [f.bad, f.good];
    $('#film-title').textContent = f.title;
    $('#film-risk').textContent = f.risk;
    const ticks = (p) => (p.keys || []).map((k) => `<b class="dtl-stop" style="left:${(100 * k).toFixed(1)}%"></b>`).join('');
    const total = P[0].dur + P[1].dur;
    $('#demo-tl').innerHTML = `<div class="dtl-trans" role="group" aria-label="Lecture">
        <button type="button" class="dtl-btn" data-film="replay" title="Revoir depuis le début" aria-label="Revoir">${svg('M12 5a7 7 0 1 1-6.6 4.7l1.9.7A5 5 0 1 0 12 7v3L7.5 6 12 2z')}</button>
        <button type="button" class="dtl-btn" data-film="prev" title="Passage précédent" aria-label="Passage précédent">${svg('M6 5h2v14H6zM20 5v14L9 12z')}</button>
        <button type="button" class="dtl-btn dtl-play" data-film="play" title="Pause (Espace)" aria-label="Pause"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z" fill="currentColor"/></svg></button>
        <button type="button" class="dtl-btn" data-film="next-ph" title="Passage suivant" aria-label="Passage suivant">${svg('M16 5h2v14h-2zM4 5v14l11-7z')}</button>
      </div>
      <div class="dtl-track">
        <div class="dtl-segs">${['bad', 'good'].map((k, r) => `<button type="button" class="dtl-seg ${k}" data-film="seg-${k}" style="flex:${P[r].dur}" title="${r + 1}. ${LABEL[k]}"><i>${ticks(P[r])}</i><span>${LABEL[k]}</span></button>`).join('')}</div>
        <input type="range" id="dtl-range" min="0" max="${total}" step="0.05" value="0" tabindex="-1" aria-hidden="true">
      </div>
      <span id="dtl-time" class="dtl-time">0:00 / ${mmss(total)}</span>
      <span class="dtl-dn" title="${esc(f.title)}">Film ${this.i + 1} / ${FILMS.length}</span>`;
    $('#film-now').classList.add('hidden');
    $('#demo-cap').classList.remove('hidden');
    this.uiKey = null;
  }

  // curseur : temps écoulé du passage, gardé dans sa barre (la durée réelle varie un peu avec la physique)
  syncUI(force = false) {
    const f = this.film, d0 = f.bad.dur, P = f[this.ph];
    const pos = (this.ph === 'good' ? d0 : 0) + (this.ended && this.ph === 'good' ? P.dur : Math.min(this.t, P.dur * 0.97));
    const r = $('#dtl-range');
    if (r) { const v = pos.toFixed(2); if (r.value !== v) r.value = v; }
    const tt = `${mmss(pos)} / ${mmss(d0 + f.good.dur)}`, te = $('#dtl-time');
    if (te && te.textContent !== tt) te.textContent = tt;
    const key = `${this.ph}|${this.paused}`;
    if (!force && key === this.uiKey) return;
    this.uiKey = key;
    document.querySelectorAll('#demo-tl .dtl-seg').forEach((b) => b.classList.toggle('on', b.classList.contains(this.ph)));
    $('#demo-tl').classList.toggle('paused', !!this.paused);
    const tag = $('#film-tag');
    tag.textContent = LABEL[this.ph]; tag.className = `fn-tag ${this.ph}`;
    $('#film-now').classList.toggle('good', this.ph === 'good');
    const b = $('#demo-tl [data-film="play"]');
    if (b) { b.title = this.paused ? 'Lecture (Espace)' : 'Pause (Espace)'; b.setAttribute('aria-label', this.paused ? 'Lecture' : 'Pause'); }
  }

  setPaused(p) {
    if (!this.on || this.paused === p) return;
    this.paused = p;
    if (p) this.app.narrator.pause(); else this.app.narrator.resume();
    this.syncUI(true);
  }

  act(a) {
    if (a === 'play') { if ($('#demo-end').classList.contains('hidden')) this.setPaused(!this.paused); return; }
    if (a === 'replay' || a === 'seg-bad') { this.run('bad'); return; }
    if (a === 'seg-good') { this.run('good'); return; }
    if (a === 'prev') { this.run(this.ph === 'good' && this.t < 2 ? 'bad' : this.ph); return; }
    if (a === 'next-ph') { if (this.ph === 'bad') this.run('good'); else { this.app.narrator.stop(); this.end(); } return; }
    if (a === 'quit' || a === 'menu') { this.close(); return; }
    if (a === 'question') { this.close(true); return; }
    if (a === 'next') { const n = this.i + 1; if (FILMS[n]) { this.cleanupScene(); this.open(n); } else this.close(); }
  }
  key(e) {
    if (!this.on || /INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return;
    const endOn = !$('#demo-end').classList.contains('hidden');
    if (e.code === 'Space' && !endOn && !(e.target && e.target.closest && e.target.closest('button'))) { e.preventDefault(); e.stopPropagation(); this.setPaused(!this.paused); return; }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.close(); return; }
    // les touches de la grue ne font rien pendant le film
    if (!endOn && !(e.target && e.target.closest && e.target.closest('button'))) e.stopPropagation();
  }

  // fin du film : le bon geste en résumé ; vu (coche de la vignette du cas)
  end() {
    this.ended = true;
    this.F.pilot = null;
    this.paused = false;
    this.syncUI(true);
    const f = this.film;
    this.seen[f.id] = true; this.app.store.set('filmsSeen', this.seen);
    if (this.app.syncFilms) this.app.syncFilms();
    $('#demo-end-body').innerHTML = `<p class="de-num">Film ${this.i + 1} sur ${FILMS.length}</p>
      <h2 id="de-title">${esc(f.title)}</h2><p class="cg-risk">${esc(f.risk)}</p>
      <h4>La méthode de travail sécuritaire</h4><ul class="cg-lessons">${f.lesson.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      <p class="de-next">Répondez ensuite à la question du cas.</p>`;
    $('#demo-end [data-film="next"]').hidden = !FILMS[this.i + 1];
    $('#demo-end').classList.remove('hidden');
    const q = $('#demo-end [data-film="question"]'); if (q) q.focus({ preventScroll: true });
    if (this.voiceOn()) this.app.narrator.sayAll([FILM_VOICE.end(f)]);
  }

  // retour à la page Prévention (toQuestion : la question du cas est ouverte)
  close(toQuestion = false) {
    const f = this.film, F = this.F;
    if (F && F.on) F.exit();   // exit() remet aussi la scène comme avant (cleanup)
    else this.cleanup();
    const app = this.app;
    app.backToMenu('accidents');
    const ci = app.caseIndex ? app.caseIndex(f.caseId) : -1;
    if (ci >= 0) {
      app.showCase(ci, false);
      if (toQuestion) { const b = document.querySelector('#case-slide .cg-ask'); if (b) b.click(); }
    }
  }
  // la scène du simulateur revient comme avant (ligne à sa place, charges, opérateur) ; le simulateur repartira à neuf
  cleanupScene() {
    const F = this.F;
    this.zapOff();
    if (this.extra) { this.extra.leave(); this.extra = null; }
    if (F) {
      F.pilot = null;
      F.stopDemo();
      setLineZ(F.site, LINE_Z0);
      F.site.lineZone.visible = false;
      for (const L of F.loads) { L.obj.visible = true; L.obj.rotation.set(0, 0, 0); }
      this.fall = null;
      F.site.operator.remettre();
      F.started = false; F.saved = null;
      F.film = null;
    }
    this.on = false;
    this.cap = null;
    removeEventListener('keydown', this.onKey, true);
    document.body.classList.remove('film-on');
    for (const s of ['#film-now', '#demo-cap', '#demo-end']) { const e = $(s); if (e) e.classList.add('hidden'); }
  }
  cleanup() {
    if (!this.on) return;
    this.app.narrator.stop();
    this.cleanupScene();
  }
}
