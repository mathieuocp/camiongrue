// Grue libre : exercices notés (adaptés des exercices du simulateur du chargeur).
// Chaque exercice : état de départ (start.stab : stabilisateurs déjà sortis), puis une suite d'étapes validées
// automatiquement (check). dest() : cible au sol de l'étape ; seules les deux prochaines sont affichées.
// F = la grue libre (src/libre.js). {S}, {P}… : touche ou bouton de la commande (remplacé à l'affichage).
import { SITE } from './chantier.js';

const DP = SITE.depots;
const at = (x, z, label, r = 1.2, y = 0) => () => ({ x, z, y, label, r });
const atDepot = (k, label) => () => { const d = DP[k]; return { x: d.x, z: d.z, y: d.y, label, r: Math.min(d.hx, d.hz) + 0.2 }; };
const loadAt = (F, id) => F.loads.find((L) => L.def.id === id);
const atLoad = (id, label) => (F) => {
  const L = F ? loadAt(F, id) : null;
  return L ? { x: L.x, z: L.z, y: L.y + L.h, label, r: 0.9 } : { x: 0, z: 0, label, r: 0.9 };
};
const hooked = (id) => (F) => F.load && F.load.def.id === id;
const lifted = (id, h = 0.2) => (F) => F.load && F.load.def.id === id && !F.loadRest && F.load.y - F.floorUnder(F.load, F.load.x, F.load.z) > h;
const over = (id, k) => (F) => { const L = loadAt(F, id), d = DP[k]; return L && Math.abs(L.x - d.x) < d.hx && Math.abs(L.z - d.z) < d.hz; };
const placed = (id, k) => (F) => over(id, k)(F) && !F.load && Math.abs(loadAt(F, id).y - DP[k].y) < 0.05;
const STOW = { text: 'Rangez la grue {P}. Ensuite, rentrez les stabilisateurs {S}.', check: (F) => F.stowed() && F.app.truck.state.stabH < 0.01 };

// positions des charges au départ (src/data.js, FREE_LOADS) : utilisées aussi pour les plans des cartes
export function exercises(LOADS) {
  const L0 = (id, label) => { const d = LOADS.find((x) => x.id === id); return () => ({ x: d.at[0], z: d.at[1], y: d.y || 0, label, r: 0.9 }); };
  const live = (id, label) => { const f0 = L0(id, label), f1 = atLoad(id, label); return (F) => (F ? f1(F) : f0()); };
  return [
    {
      id: 'inspection', t: 'Inspection et mise en place', dur: '4 min', level: 'Débutant',
      d: 'Faites le tour du camion-grue avant de l’utiliser. Sortez les stabilisateurs. Dépliez la grue, puis rangez la grue.',
      steps: [
        { text: 'Faites l’inspection avant usage {I}. La caméra montre les points à vérifier.', check: (F) => F.inspected },
        { text: 'Sortez les stabilisateurs {S}. Les patins descendent sur le calage.', check: (F) => F.stabReady() },
        { text: 'Dépliez la grue. Montez la flèche secondaire {R}. Ensuite, placez le crochet au-dessus du point 1 avec la rotation {ROT} et les rallonges {RAL}.', dest: at(3.0, 3.8, 1, 0.8), check: (F) => Math.hypot(F.hk.x - 3.0, F.hk.z - 3.8) < 0.8 },
        { text: 'Descendez le crochet {H} à environ 1 mètre du sol, au-dessus du point 1.', dest: at(3.0, 3.8, 1, 0.8), check: (F) => Math.hypot(F.hk.x - 3.0, F.hk.z - 3.8) < 0.9 && F.hk.y - 0.73 < 1.3 },
        STOW,
      ],
    },
    {
      id: 'palette', t: 'Palette au DÉPÔT A', dur: '4 min', level: 'Débutant', start: { stab: true },
      d: 'Accrochez la palette de blocs. Levez la palette de 30 centimètres pour faire l’essai. Ensuite, posez la palette dans le DÉPÔT A.',
      steps: [
        { text: 'Placez le crochet au-dessus de la palette, au point 1. Elle pèse 900 kilos. Descendez le crochet {H}. Ensuite, accrochez la palette {E}.', dest: live('blocs', 1), check: hooked('blocs') },
        { text: 'Levez la palette d’environ 30 centimètres {Y}. Arrêtez. Vérifiez les élingues et le limiteur de moment de charge.', check: lifted('blocs', 0.2) },
        { text: 'Amenez la palette au-dessus du DÉPÔT A, au point 2. Utilisez la rotation {ROT} et les rallonges {RAL}. Gardez la palette basse et à la verticale du crochet.', dest: atDepot('A', 2), check: (F) => hooked('blocs')(F) && over('blocs', 'A')(F) },
        { text: 'Posez la palette dans le DÉPÔT A {H}. Ensuite, décrochez la palette {E}.', dest: atDepot('A', 2), check: placed('blocs', 'A') },
      ],
    },
    {
      id: 'livraison', t: 'Déchargement d’un camion', dur: '5 min', level: 'Intermédiaire', start: { stab: true },
      d: 'Déchargez le paquet de madriers du camion de livraison sur la plateforme B. Le chauffeur est dans la cabine : contournez la cabine.',
      steps: [
        { text: 'Accrochez le paquet de madriers sur le camion de livraison, au point 1 {E}. Il pèse 1 400 kilos.', dest: live('madriers', 1), check: hooked('madriers') },
        { text: 'Levez les madriers d’environ 50 centimètres au-dessus du plateau {Y}.', check: lifted('madriers', 0.4) },
        { text: 'Amenez les madriers au-dessus de la plateforme B, au point 2. Utilisez la rotation {ROT} et les rallonges {RAL}. Contournez la cabine du camion de livraison.', dest: atDepot('B', 2), check: (F) => hooked('madriers')(F) && over('madriers', 'B')(F) },
        { text: 'Posez les madriers sur la plateforme B {H}. Ensuite, décrochez les madriers {E}.', dest: atDepot('B', 2), check: placed('madriers', 'B') },
      ],
    },
    {
      id: 'ligne', t: 'Près d’une ligne électrique', dur: '5 min', level: 'Intermédiaire', start: { stab: true },
      d: 'Déplacez la poutre d’acier vers le DÉPÔT C, du côté de la ligne électrique. Gardez toute la grue et la charge à plus de 3 mètres des fils.',
      steps: [
        { text: 'Repérez la ligne électrique derrière le camion-grue. Restez à plus de 3 mètres des fils. Accrochez la poutre d’acier au point 1 {E}. Elle pèse 2 400 kilos.', dest: live('poutre', 1), check: hooked('poutre') },
        { text: 'Levez la poutre d’environ 30 centimètres {Y}. Regardez le limiteur de moment de charge : la charge est près de la capacité.', check: lifted('poutre', 0.2) },
        { text: 'Amenez la poutre au-dessus du DÉPÔT C, au point 2. Utilisez la rotation {ROT} et les rallonges {RAL}. Gardez la flèche basse, loin des fils.', dest: atDepot('C', 2), check: (F) => hooked('poutre')(F) && over('poutre', 'C')(F) },
        { text: 'Posez la poutre dans le DÉPÔT C {H}. Ensuite, décrochez la poutre {E}.', dest: atDepot('C', 2), check: placed('poutre', 'C') },
      ],
    },
    {
      id: 'pieton', t: 'Un travailleur entre dans la zone', dur: '5 min', level: 'Intermédiaire', start: { stab: true }, walker: true,
      d: 'Pendant le levage, un travailleur entre dans la zone balisée. Arrêtez les mouvements. Reprenez quand il est sorti.',
      steps: [
        { text: 'Accrochez le bac à rebuts sur le camion de livraison, au point 1 {E}. Il pèse 600 kilos.', dest: live('bac', 1), check: hooked('bac') },
        { text: 'Levez le bac {Y}. Ensuite, amenez le bac vers le DÉPÔT A, au point 2, avec la rotation {ROT}. Surveillez la zone de levage.', dest: atDepot('A', 2), check: (F) => F.walker.mode === 'enter' && F.walker.inZone() },
        { text: 'Un travailleur entre dans la zone. Arrêtez tous les mouvements {X}. Attendez qu’il sorte de la zone.', check: (F) => F.walker.mode === 'out' && !F.walker.inZone() },
        { text: 'Le travailleur est sorti. Posez le bac dans le DÉPÔT A {H}. Ensuite, décrochez le bac {E}.', dest: atDepot('A', 2), check: placed('bac', 'A') },
      ],
    },
    {
      id: 'limiteur', t: 'Charge trop lourde', dur: '3 min', level: 'Débutant', start: { stab: true }, allow: ['surcharge'],
      d: 'Essayez de lever le bloc de béton. Lisez le limiteur de moment de charge, puis rangez la grue.',
      steps: [
        { text: 'Accrochez le bloc de béton au point 1 {E}. Son poids est écrit sur l’étiquette.', dest: live('beton', 1), check: hooked('beton') },
        { text: 'Essayez de lever le bloc {Y}. Lisez le limiteur de moment de charge.', check: (F) => F.limitFlag === 'beton' },
        { text: 'Le limiteur de moment de charge bloque le levage. 3 000 kilos dépassent la capacité à cette portée. Respectez le blocage et décrochez le bloc {E}.', check: (F) => !F.load },
        STOW,
      ],
    },
  ];
}
