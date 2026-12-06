// Contenu de la formation : étapes, vignettes, études d'accidents, pièces, signaux, questionnaires,
// règles d'or. Rédaction : français du Québec, règles STE (voir .claude/skills/ste100-writer).
// Termes retenus (un terme pour une chose) : camion-grue, grue articulée, opérateur, signaleur, flèche
// principale, flèche secondaire, rallonges, vérin, colonne, couronne d'orientation, stabilisateur,
// patin, calage, moufle, crochet, linguet, treuil, poste de commande, levier, limiteur de moment de
// charge, tableau de charge, portée, capacité, plateau, zone de danger, ligne électrique, élingue,
// gréage, fourche à palettes, supérieur immédiat (pas « superviseur »).
// Sources : LSST (RLRQ, c. S-2.1), Code de sécurité pour les travaux de construction (CSTC, RLRQ,
// c. S-2.1, r. 4 : section 3.10 = appareils de levage ; art. 5.2.1 = lignes électriques), RSST (RLRQ,
// c. S-2.1, r. 13, hors chantier), CSA Z150.3 et ASME B30.22 (grues articulées), CSA Z150 et ASME B30.5
// (grues mobiles, signaux à bras), CCQ (qualification sur les chantiers), rapports d'enquête publics de la
// CNESST. Le manuel du fabricant donne les limites propres à chaque grue.
// Numéros d'articles non vérifiés dans le texte officiel : citer la section seulement, jamais un article inventé.

export const COURSE_TITLE = 'Opération sécuritaire d’un camion-grue';

// ------------------------------------------------------------------ Étapes de la formation
export const STEPS = [
  { tab: 'home', n: 0, title: 'Accueil', icon: 'accueil', goal: 'Situer la formation', lead: '' },
  { tab: 'theory', n: 1, title: 'Lois et responsabilités', icon: 'loi', goal: 'Expliquer ses obligations', min: 15,
    lead: 'Objectif : expliquer vos obligations et celles de l’employeur, dire quand exercer le droit de refus et nommer la qualification exigée.',
    voice: "Section 1 : les lois et les responsabilités. Objectif : expliquer vos obligations et celles de l'employeur, dire quand exercer le droit de refus, et nommer la qualification exigée." },
  { tab: 'accidents', n: 2, title: 'Études d’accidents', icon: 'enquete', goal: 'Relier cause et prévention', min: 25,
    lead: 'Objectif : pour chaque accident réel, choisir la mesure de prévention qui aurait protégé le travailleur.',
    voice: "Section 2 : les études d'accidents. Chaque cas vient d'un rapport d'enquête de la CNESST. Lisez ce qui s'est passé. Ensuite, choisissez la mesure qui aurait protégé le travailleur." },
  { tab: 'safety', n: 3, title: 'Sécurité générale', icon: 'securite', goal: 'Décider si le levage est sûr', min: 75,
    lead: 'Objectif : lire le tableau de charge, calculer un calage, choisir la distance d’une ligne électrique et décider si un levage est sécuritaire.',
    voice: "Section 3 : la sécurité générale. Objectif : lire le tableau de charge, calculer un calage, choisir la distance d'une ligne électrique, et décider si un levage est sécuritaire. Chaque vignette présente un risque, puis les règles qui le contrôlent." },
  { tab: 'discover', n: 4, title: 'Le camion-grue', icon: 'grue', goal: 'Nommer les pièces', min: 20,
    lead: 'Objectif : nommer les pièces du camion-grue, dire à quoi elles servent et montrer leurs mouvements dans le bon ordre.',
    voice: "Section 4 : le camion-grue. Choisissez une pièce dans la liste : elle s'allume sur le modèle. Utilisez les boutons de mouvement pour déployer les stabilisateurs, tourner la grue, lever les flèches et descendre le crochet." },
  { tab: 'signals', n: 5, title: 'Signaux et communication', icon: 'signaux', goal: 'Guider l’opérateur', min: 30,
    lead: 'Objectif : faire et reconnaître les signaux à bras normalisés, et guider l’opérateur par radio.',
    voice: "Section 5 : les signaux et la communication. Touchez un signal pour voir le geste et lire sa description. Faites le geste debout, avec le groupe. Ensuite, faites le quiz des signaux." },
  { tab: 'synth', n: 6, title: 'Révision', icon: 'synthese', goal: 'Vérifier ses acquis', min: 20,
    lead: "Objectif : réussir le quiz de révision avec 80 % ou plus, puis vérifier si vous êtes prêt pour la pratique.",
    voice: "Section 6 : la révision. Faites le quiz de révision. Ensuite, relisez les règles d'or et vérifiez si vous êtes prêt pour la pratique sur un vrai camion-grue." },
  // pratique : à part des étapes de théorie (pas de numéro), toujours ouverte
  { tab: 'grue', practice: true, title: 'Grue libre', icon: 'manette', goal: 'Manœuvrer la grue',
    lead: 'Manœuvrez le camion-grue dans une cour. Sortez les stabilisateurs, levez une charge et déposez-la. Aucun point, aucun exercice imposé.',
    voice: "Grue libre. Vous êtes au poste de commande, du côté gauche du camion. Sortez d'abord les stabilisateurs. Ensuite, placez le crochet au-dessus d'une charge, accrochez-la et levez-la. Surveillez la portée et le pourcentage de la capacité." },
];
export const THEORY_STEPS = 6;
export const stepOf = (tab) => STEPS.find((s) => s.tab === tab);

// Niveaux d'expérience (choix à l'accueil). Le contenu est le même pour tous : seuls le chemin
// et l'accompagnement changent (comme le simulateur de chariot élévateur).
export const LEVELS = [
  { id: 'decouvre', t: 'Je découvre', d: 'Je n\'ai jamais utilisé de camion-grue.',
    path: 'Faites les sections dans l\'ordre. Chaque section s\'ouvre quand la précédente est terminée. Activez la narration pour vous guider.',
    start: 'Débuter la section 1' },
  { id: 'connais', t: 'Je connais déjà', d: 'J\'ai déjà utilisé un camion-grue.',
    path: 'Chaque section commence par son quiz. Un quiz réussi (80 %) termine la section. Si vous échouez, lisez les vignettes, puis refaites le quiz.',
    start: 'Faire le quiz de la section 1' },
  { id: 'experimente', t: 'Je suis expérimenté', d: 'J\'utilise un camion-grue depuis plusieurs années.',
    path: 'Faites d\'abord le quiz de révision sur toute la matière. Si vous le réussissez (80 %), toutes les sections s\'ouvrent. Revoyez ensuite les sujets de votre choix.',
    start: 'Faire le quiz de révision' },
  { id: 'enseignant', t: 'Je suis enseignant', d: 'J\'anime la formation en classe.',
    path: 'Toutes les sections sont ouvertes. Les outils de l\'animateur sont dans le menu ⚙.',
    start: 'Ouvrir la section 1' },
];
export const levelOf = (id) => LEVELS.find((l) => l.id === id) || null;

export const WELCOME_VOICE = "Bienvenue dans la formation sur l'opération sécuritaire d'un camion-grue. Une charge suspendue, une flèche qui tourne et un camion mal stabilisé peuvent tuer. La formation présente les lois, des accidents réels, les règles de sécurité, les pièces du camion-grue en trois dimensions et les signaux à bras.";

// ------------------------------------------------------------------ Vignettes
// t : titre ; w : mot de la vignette ; d : le risque (pourquoi) ; p : les règles (action) ;
// img : légende de l'illustration (src/illustrations.js, clé = t) ; tool : outil interactif.
export const THEORY = [
  {
    t: 'Pourquoi cette formation', w: 'Formation',
    d: "Un camion-grue lève des charges de plusieurs tonnes au-dessus du sol. Une erreur peut **renverser** le camion, faire **tomber** la charge, **écraser** ou **électrocuter** une personne.",
    p: [
      "La loi oblige l'employeur à vous **former** et à vous **superviser** avant de vous confier le camion-grue (LSST, art. 51, par. 9).",
      "Cette formation donne la **théorie**. La pratique se fait sur le camion-grue, avec votre formateur.",
      "Le **manuel du fabricant** donne les limites et les méthodes de votre grue. Lisez le manuel et gardez-le dans le camion.",
      "Après un accident, l'employeur doit prouver qu'il a pris toutes les **précautions raisonnables**. C'est la **diligence raisonnable** : prévoir les dangers, vérifier les méthodes, intervenir.",
      "Une personne qui dirige le travail doit aussi prendre des mesures pour éviter les blessures (Code criminel, art. 217.1).",
    ],
    img: "Trois sources de règles : la loi et les règlements, les normes, le manuel du fabricant.",
  },
  {
    t: 'Vos obligations', w: 'Travailleur',
    d: "La sécurité n'est pas seulement l'affaire de l'employeur. La loi donne aussi des **obligations au travailleur** (LSST, art. 49).",
    p: [
      "Prenez connaissance du **programme de prévention** qui s'applique à votre travail.",
      "Prenez les mesures nécessaires pour **protéger votre santé**, votre sécurité et votre intégrité physique.",
      "Ne mettez **pas en danger les autres personnes** sur le lieu de travail ou près de celui-ci.",
      "**Participez** à trouver et à éliminer les risques d'accident et de maladie.",
    ],
    img: "L'opérateur protège sa sécurité et celle des personnes autour du camion-grue.",
  },
  {
    t: "Les obligations de l'employeur", w: 'Employeur',
    d: "L'employeur doit prendre les **mesures nécessaires** pour protéger la santé et la sécurité du travailleur (LSST, art. 51).",
    p: [
      "Organiser le travail avec des **méthodes sécuritaires** (LSST, art. 51, par. 3).",
      "Fournir un **matériel sécuritaire** et le garder en bon état : inspections et entretien de la grue (LSST, art. 51, par. 7).",
      "**Informer** le travailleur des risques et lui donner la **formation**, l'entraînement et la **supervision** nécessaires (LSST, art. 51, par. 9).",
      "Hors d'un chantier de construction, l'employeur **autorise** seulement un opérateur formé et évalué sur cette grue (CSA Z150.3).",
      "Sur un **chantier de construction**, il faut aussi un **certificat de compétence** de la CCQ. Exemple : grutier, ou l'activité partagée « camion-flèche » pour une grue de 30 t ou moins.",
    ],
    img: "L'employeur fournit une grue sécuritaire, une méthode de travail et la formation.",
  },
  {
    t: 'Le droit de refus', w: 'Refus',
    d: "Vous avez le droit de **refuser un travail** si vous avez des motifs raisonnables de croire qu'il vous expose, ou expose une autre personne, à un **danger** (LSST, art. 12).",
    p: [
      "**Avisez tout de suite** votre supérieur immédiat. Expliquez le danger (LSST, art. 15).",
      "Restez disponible : on peut vous donner une **autre tâche** pendant l'analyse.",
      "Le refus n'est pas un conflit. C'est le moment d'**analyser la situation** et de trouver une solution sécuritaire.",
      "Exemple : la grue est trop près d'une **ligne électrique** et le limiteur de portée ne fonctionne pas. Vous refusez de lever.",
    ],
    img: "Danger constaté : l'opérateur arrête, avise son supérieur immédiat, puis ils trouvent une solution ensemble.",
  },
  {
    t: 'Règlements et normes', w: 'Normes',
    d: "Plusieurs textes encadrent le camion-grue. Sur un chantier de construction, le **CSTC** s'applique. Ailleurs, par exemple dans une cour ou chez un client, c'est le **RSST**.",
    p: [
      "**Code de sécurité pour les travaux de construction** : appareils de levage et distances des lignes électriques (CSTC, section 3.10 et art. 5.2.1).",
      "**Règlement sur la santé et la sécurité du travail** : règles générales des lieux de travail hors des chantiers (RSST).",
      "**Normes des grues articulées** : utilisation, inspection et qualification (CSA Z150.3 et ASME B30.22).",
      "**Normes des grues mobiles** : elles donnent aussi les **signaux à bras** (CSA Z150 et ASME B30.5).",
      "**Manuel du fabricant** et **tableau de charge** de votre grue : ils donnent les limites exactes de votre appareil.",
    ],
    img: "Les textes à connaître : règlements (CSTC, RSST), normes (CSA, ASME), manuel et tableau de charge.",
  },
];

export const SAFETY = [
  {
    t: 'Planifier le levage', w: 'Planifier',
    d: "Un levage mal planifié oblige à **improviser** sous la charge. Les surcharges et les renversements commencent souvent ainsi.",
    p: [
      "Connaissez le **poids de la charge**, plus le poids du moufle et des accessoires.",
      "Trouvez la **portée** maximale : la distance horizontale entre l'axe de rotation de la grue et la charge.",
      "Choisissez **où déposer** la charge avant de lever. Vérifiez que le tableau de charge le permet.",
      "Placez le camion **le plus près possible** de la charge et du point de dépôt : moins de portée, plus de capacité.",
    ],
    img: "Avant de lever : le poids, la portée au point de prise et au point de dépôt.",
  },
  {
    t: 'Zone de travail et ÉPI', w: 'Zone',
    d: "La **zone de danger** est l'espace que la flèche, le crochet et la charge peuvent atteindre. Une personne dans cette zone peut être **frappée ou écrasée**.",
    p: [
      "Portez vos ÉPI : **casque**, **bottes** de sécurité, **gants**, **lunettes** de sécurité et **dossard** haute visibilité.",
      "Avant d'installer le camion, **examinez l'endroit** : sol, pente, obstacles, lignes électriques, circulation.",
      "**Délimitez la zone** avec des cônes ou un ruban si des véhicules ou des piétons passent près.",
      "Personne n'entre dans la zone de danger **sans votre accord**.",
    ],
    img: "La zone de danger couvre la rotation complète de la flèche. Des cônes la délimitent.",
  },
  {
    t: 'Lignes électriques', w: 'Électricité',
    d: "Un contact, ou un **arc électrique**, entre la grue et une ligne électrique peut **électrocuter** l'opérateur et toute personne qui touche au camion.",
    p: [
      "Gardez la grue, la charge et le câble **hors de la distance d'approche minimale**. Moins de 125 000 V : **3 m** (CSTC, art. 5.2.1).",
      "De 125 000 à 250 000 V : **5 m**. De 250 000 à 550 000 V : **8 m**. Plus de 550 000 V : **12 m** (CSTC, art. 5.2.1).",
      "Placez le camion pour que la flèche **ne puisse pas atteindre** cette distance, même toute déployée. Sinon, réglez le **limiteur de portée**.",
      "**Hors d'un chantier**, par exemple pour une livraison chez un client, respectez les mêmes distances. C'est la bonne pratique.",
      "Tension inconnue ou travail plus près ? Communiquez avec le **distributeur d'électricité**, par exemple Hydro-Québec. Ne levez pas avant sa réponse.",
    ],
    img: "Toute la portée de la flèche reste à l'extérieur de la distance d'approche minimale.",
    tool: 'lignes',
  },
  {
    t: 'Contact avec une ligne électrique : que faire', w: 'Contact',
    d: "Après un contact, le camion, la charge et le sol autour du camion **restent sous tension**. Une personne qui touche au camion, ou qui marche près de lui, peut être **électrocutée**.",
    p: [
      "**Restez au poste de commande** si c'est possible. Si la grue répond encore, éloignez la flèche de la ligne.",
      "Faites éloigner **tout le monde à au moins 10 m**. Personne ne touche au camion ni à la charge.",
      "Appelez le **911** et **Hydro-Québec**. Attendez la confirmation que la ligne est **hors tension**.",
      "Avec une **télécommande**, ne retournez pas au camion. Par exemple, n'allez pas arrêter le moteur.",
      "Quittez le poste seulement s'il y a un **feu**. Sautez **pieds joints**, sans toucher au camion et au sol en même temps.",
      "Ensuite, éloignez-vous à **petits pas**, les pieds collés, ou en sautant pieds joints. Ne revenez pas vers le camion.",
    ],
    img: "Personne n'entre à moins de 10 m du camion. S'il y a un feu, l'opérateur saute pieds joints, puis s'éloigne à petits pas.",
  },
  {
    t: 'Stabilisateurs', w: 'Stabilisateurs',
    d: "Sans stabilisateurs, le camion **se renverse** avec une charge bien plus petite que celle du tableau. Pendant leur sortie, les stabilisateurs peuvent **écraser un pied**.",
    p: [
      "Sortez les stabilisateurs **au complet**, des **2 côtés**, sauf si le tableau de charge prévoit une autre position.",
      "Les stabilisateurs sortent en 2 temps : d'abord **à l'horizontale**, puis les vérins **descendent** au sol.",
      "Pendant la manœuvre, restez **loin des stabilisateurs**. Ne mettez jamais un pied dessous.",
      "Mettez le camion **de niveau**. Vérifiez l'indicateur de niveau avant de lever.",
    ],
    img: "Étape 1 : le bras sort à l'horizontale. Étape 2 : le vérin descend sur le patin et le calage.",
  },
  {
    t: 'Capacité du sol et calage', w: 'Sol',
    d: "Un patin concentre une **force énorme** sur une petite surface. Si le sol cède, le camion penche et **se renverse**.",
    p: [
      "Vérifiez le sol : **remblai frais**, tranchée, fossé, égout ou cavité sous l'asphalte peuvent céder.",
      "Placez toujours un **calage** sous chaque patin. Il répartit la force sur une plus grande surface.",
      "Surface de calage nécessaire = **force sur le patin ÷ capacité du sol**. Exemple : 60 kN sur un sol de 20 N/cm² demande 3 000 cm², environ **55 cm × 55 cm**.",
      "Gardez les patins **loin du bord** d'une excavation ou d'un fossé.",
    ],
    img: "Même force, plus grande surface : le calage réduit la pression sur le sol.",
    tool: 'calage',
  },
  {
    t: 'Vent et météo', w: 'Vent',
    d: "Le vent pousse sur la charge et sur la flèche. Une grande charge légère, comme un panneau, devient une **voile**. Elle peut **balancer** ou renverser le camion.",
    p: [
      "Respectez la **vitesse de vent maximale** du manuel du fabricant.",
      "Le vent est plus fort **en hauteur** qu'au sol. Évaluez-le à la hauteur de la charge.",
      "Réduisez la charge ou **arrêtez** si les rafales font bouger la charge.",
      "Orage : arrêtez les levages, rangez la grue et **éloignez-vous** du camion.",
    ],
    img: "Le vent pousse sur la surface de la charge : la charge s'éloigne et la portée augmente.",
  },
  {
    t: 'Limiteur de moment de charge', w: 'Limiteur',
    d: "Le **limiteur de moment de charge** surveille la force dans la grue. Près de la limite, il **bloque** les mouvements qui augmentent le risque de surcharge.",
    p: [
      "Témoin **vert** : la grue est dans sa capacité.",
      "Témoin **jaune** : la charge approche de la capacité. Sur plusieurs grues, il s'allume vers **90 %**. Ralentissez.",
      "Témoin **rouge** : capacité atteinte. Seuls les mouvements qui **réduisent la charge** sont possibles : rentrer les rallonges, relever la flèche, descendre la charge.",
      "Ne **contournez jamais** le limiteur. S'il est défectueux, n'utilisez pas la grue.",
    ],
    img: "Les témoins du limiteur : vert, jaune vers 90 %, rouge à la capacité maximale.",
  },
  {
    t: 'Tableau de charge', w: 'Capacité',
    d: "Plus la charge est **loin**, plus la grue est **faible**. Une charge permise près du camion peut être une surcharge au bout de la flèche.",
    p: [
      "Lisez la capacité dans le **tableau de charge** de votre grue, pour la **portée** réelle.",
      "Entre 2 portées du tableau, prenez la capacité de la **portée plus grande**. Ne faites pas de moyenne.",
      "Le tableau s'applique avec les **stabilisateurs sortis** comme indiqué sur le tableau.",
      "Pensez à votre bras : un poids tenu **bras tendu** est plus lourd qu'un poids tenu **près du corps**. La grue réagit de la même façon.",
    ],
    img: "Exemple de tableau : la capacité diminue quand la portée augmente.",
    tool: 'tableau',
  },
  {
    t: 'Élingues et accessoires', w: 'Élingues',
    d: "Une **élingue** est une sangle, une chaîne ou un câble qui relie la charge au crochet. Le **gréage** est l'ensemble des élingues et des accessoires. Une élingue usée ou mal placée peut **casser** ou laisser **glisser** la charge.",
    p: [
      "Lisez la **capacité** sur l'étiquette de chaque élingue et de chaque accessoire. Étiquette absente ou illisible : n'utilisez pas l'élingue.",
      "Gardez un **angle de 60° ou plus** entre l'élingue et l'horizontale. À 30°, chaque élingue porte le poids de **toute la charge**.",
      "Avant chaque utilisation, **inspectez** les élingues : coupure, usure, fils cassés, maillon déformé, nœud. Retirez du service une élingue endommagée.",
      "Placez des **coins de protection** entre l'élingue et les arêtes vives de la charge.",
      "**Fourche à palettes** : centrez la charge et gardez la fourche de niveau. Retenez avec un filet ou une chaîne les articles qui peuvent glisser.",
      "Ajoutez le poids des élingues, de la fourche et du moufle au **poids de la charge**.",
    ],
    img: "Plus l'angle des élingues est petit, plus la force dans chaque élingue est grande.",
  },
  {
    t: "Position de l'opérateur", w: 'Opérateur',
    d: "Au poste de commande, l'opérateur peut être **écrasé** entre la charge et la grue, ou entre la grue et un mur.",
    p: [
      "Choisissez un poste d'où vous **voyez la charge** pendant tout le levage.",
      "Gardez un **chemin de fuite** : pas de fossé derrière vous, pas de mur ou de véhicule contre votre dos.",
      "Ne déplacez jamais la charge **vers vous**. Ne vous placez pas entre la charge et la grue.",
      "Avec une **télécommande**, placez-vous hors de la zone de danger et sur un sol stable. Arrêtez la télécommande avant de toucher à la charge.",
    ],
    img: "Bonne position : l'opérateur voit la charge et garde un chemin libre derrière lui.",
  },
  {
    t: 'Personne sous la charge', w: 'Sous la charge',
    d: "Une charge peut **glisser** des élingues ou des fourches et tomber. Une personne dessous peut **mourir**.",
    p: [
      "Ne passez **jamais** une charge au-dessus d'une personne (CSTC, section 3.10).",
      "Personne ne reste sur le **plateau** pendant que la grue décharge le plateau.",
      "Levez la charge de **quelques centimètres**, puis arrêtez. Vérifiez qu'elle est bien **équilibrée** et attachée (CSA Z150.3).",
      "Ne laissez **jamais** une charge suspendue sans surveillance.",
    ],
    img: "Le travailleur attend hors de la zone. La charge passe loin de lui.",
  },
  {
    t: 'Gestes interdits', w: 'Interdits',
    d: "La grue lève une charge à la verticale du crochet, avec le camion arrêté et stabilisé. Un autre usage peut **renverser** le camion, **casser** la grue ou faire **tomber** une personne.",
    p: [
      "Ne levez **jamais une personne** avec le crochet, sur la charge ou sur la fourche. Une nacelle est permise seulement si le fabricant et la réglementation le permettent.",
      "Ne tirez pas une charge **de côté** et ne la **traînez** pas au sol. Placez d'abord le crochet à la verticale de la charge.",
      "Ne levez pas une charge **retenue au sol**, gelée ou attachée. Libérez-la avant le levage.",
      "Ne déplacez pas le camion avec la **grue sortie**, les **stabilisateurs** sortis ou une **charge suspendue**. Rangez tout, puis avancez.",
    ],
    img: "Interdit : une personne sur la charge, une traction de côté, un camion qui roule avec la grue sortie.",
  },
  {
    t: 'Fuites hydrauliques', w: 'Hydraulique',
    d: "L'huile hydraulique est sous **très haute pression**. Un jet très fin peut **percer la peau** et injecter l'huile dans le corps. La plaie semble petite, mais la blessure est grave.",
    p: [
      "Ne cherchez **jamais** une fuite avec la main, même avec des gants. Utilisez un **carton**.",
      "Ne touchez pas un **boyau sous pression**. La pression peut rester même quand la pompe est arrêtée.",
      "Portez des **lunettes de sécurité** et des **gants** près des vérins et des boyaux.",
      "Huile injectée sous la peau : allez **tout de suite à l'hôpital**. Dites que c'est une injection d'huile hydraulique.",
    ],
    img: "Cherchez une fuite avec un carton, jamais avec la main.",
  },
  {
    t: 'Accès au plateau', w: 'Accès',
    d: "Les chutes du plateau ou du marchepied sont **fréquentes**. Le plateau est haut, souvent glissant et encombré.",
    p: [
      "Montez et descendez par les **marchepieds et les poignées** prévus à cet effet.",
      "Gardez **3 points d'appui** : 2 mains et 1 pied, ou 2 pieds et 1 main.",
      "Ne sautez **jamais** du plateau. Descendez face au camion.",
      "Ne montez pas sur le plateau pendant un **mouvement de la grue**.",
    ],
    img: "Trois points d'appui sur le marchepied et la poignée.",
  },
  {
    t: 'Cargaison et arrimage', w: 'Arrimage',
    d: "Une pièce déposée sur le plateau sans appui peut **basculer** ou **glisser**. Pendant le transport, une charge mal arrimée peut tomber sur la route.",
    p: [
      "**Répartissez** la charge sur le plateau. Placez les articles lourds près de l'axe du camion.",
      "Placez les articles **dans l'ordre de livraison**. Chez le client, vous faites moins de manœuvres.",
      "**Bloquez** chaque pièce instable avant de retirer les élingues. Utilisez des cales.",
      "Arrimez la cargaison selon la **Norme 10 du Code canadien de sécurité**. Cette norme porte sur l'arrimage des cargaisons. Protégez les sangles avec des **coins de protection**.",
    ],
    img: "Pièces bloquées et arrimées, sangles protégées par des coins.",
  },
  {
    t: 'Déposer la charge', w: 'Dépôt',
    d: "Quand l'opérateur **ne voit pas** le point de dépôt, il ne voit pas les personnes, les fils électriques ni l'état de la structure.",
    p: [
      "Déposez la charge **au sol**, sur une surface stable et de niveau, sauf si le levage est **planifié** autrement.",
      "Un dépôt sur un **toit** exige de connaître la capacité de la structure et de voir le point de dépôt. Sinon, refusez.",
      "Si vous ne voyez pas le point de dépôt, travaillez avec un **signaleur qualifié**.",
      "Posez la charge sur des **madriers** pour retirer les élingues ou les fourches sans danger.",
    ],
    img: "Dépôt au sol, sur des madriers, à l'endroit prévu.",
  },
  {
    t: 'Inspection quotidienne', w: 'Inspection',
    d: "Un boyau fissuré, un crochet déformé ou une commande coincée **cèdent sans avertir**. L'inspection les trouve avant le levage.",
    p: [
      "Chaque jour, avant d'utiliser la grue, faites l'essai des **commandes**, de l'**arrêt d'urgence** et du **limiteur de moment de charge**.",
      "Vérifiez les **boyaux** et les **vérins**, le **niveau d'huile**, les **axes** et leurs goupilles, le **crochet** et son **linguet**.",
      "Vérifiez les **stabilisateurs**, les **flèches**, les **étiquettes** et le **tableau de charge** : lisibles et en place.",
      "Remplissez la **fiche d'inspection** : date, nom, grue, points vérifiés, commentaires, signature. Une défectuosité ? N'utilisez pas la grue et avisez votre supérieur immédiat.",
    ],
    img: "Points de l'inspection quotidienne, du crochet aux stabilisateurs.",
  },
  {
    t: 'Inspection périodique et annuelle', w: 'Entretien',
    d: "L'usure des soudures, des axes et des boulons **ne se voit pas** au quotidien. Elle exige une inspection plus complète.",
    p: [
      "Le **propriétaire** fait faire des inspections périodiques, selon le **fabricant** et la norme CSA Z150.3.",
      "Une **inspection annuelle** complète est faite par une **personne qualifiée** (CSA Z150.3).",
      "Elle vérifie la structure : **colonne**, **flèches**, **stabilisateurs**, **châssis**, supports de vérins, **soudures** et **boulons**.",
      "Les résultats sont **écrits et conservés** dans le **registre**. Le registre reste avec la grue.",
    ],
    img: "Inspection annuelle de la structure par une personne qualifiée.",
  },
  {
    t: 'Limiteur de portée', w: 'Portée',
    d: "Près d'une ligne électrique ou d'un bâtiment, une erreur de commande peut amener la flèche **trop loin**. Un **limiteur de portée** arrête la flèche avant la zone interdite.",
    p: [
      "Avant le levage, réglez la **zone de travail permise** : hauteur, portée et angle de rotation.",
      "Le limiteur **ralentit**, puis **arrête** la grue à la limite. Une alarme avertit l'opérateur.",
      "Vérifiez le réglage **à vide et lentement**, avant de lever la charge.",
      "Le limiteur aide l'opérateur. Il ne remplace **pas votre attention** ni la distance d'approche minimale.",
    ],
    img: "La zone permise (bleu) arrête la flèche avant la distance d'approche de la ligne.",
  },
];

// ------------------------------------------------------------------ Tableau de charge (exemple)
// Exemple pour la formation, cohérent avec le modèle 3D. Ce n'est pas le tableau d'une vraie grue.
export const LOAD_CHART = {
  title: 'Exemple de tableau de charge',
  note: 'Exemple pour la formation. Stabilisateurs sortis au complet des 2 côtés. N’utilisez jamais ce tableau sur une vraie grue.',
  rows: [[3, 7200], [4, 5600], [5, 4500], [6, 3700], [7, 3150], [8, 2700], [9, 2350], [10, 2050], [11, 1800]],
};
// capacité à la portée r : celle de la portée du tableau égale ou plus grande (jamais de moyenne)
export function capacityAt(r) {
  const row = LOAD_CHART.rows.find(([m]) => m >= r - 1e-6);
  return row ? row[1] : 0;
}

// ------------------------------------------------------------------ Études d'accidents (CNESST)
// Résumés de rapports d'enquête publics de la CNESST. q : question ; a : choix (c = bonne réponse) ;
// e : explication ; lessons : mesures de prévention.
export const ACCIDENTS = [
  {
    id: 'poste', ref: 'Rapport d’enquête de la CNESST EN004136', year: 2016, place: 'Amos',
    title: 'Opérateur coincé à son poste de commande',
    facts: [
      "Un travailleur charge une grande **roue de moissonneuse-batteuse** avec un camion-grue. La grue articulée porte un manipulateur.",
      "Il se tient au **poste de commande** de la grue, sur le côté du camion.",
      "Sa main actionne un **levier** qui amène le manipulateur **vers lui**. Le manipulateur le pousse contre le poste de commande et la flèche continue sa course.",
      "Le travailleur est **coincé** entre la **flèche articulée** et le poste de commande. La CNESST met en cause la **méthode de travail**.",
    ],
    q: 'Quelle mesure aurait protégé ce travailleur ?',
    a: [
      "Placer le poste et la charge pour que la charge ne vienne jamais vers lui",
      "Actionner les leviers plus lentement quand la charge est près de lui",
      "Garder une main sur l'arrêt d'urgence pendant tout le mouvement de la grue",
      "Demander à un collègue de guider la roue avec les mains",
    ],
    c: 0,
    e: "Une erreur de levier arrive vite, même à basse vitesse, et la main n'a pas le temps d'atteindre l'arrêt d'urgence. La seule protection sûre : la charge ne vient jamais vers l'opérateur, et l'opérateur garde un chemin de fuite.",
    lessons: ["Ne déplacez jamais la charge vers vous.", "Gardez un chemin de fuite derrière vous.", "Apprenez le sens de chaque levier à vide, avant le levage."],
  },
  {
    id: 'fourches', ref: 'Rapport d’enquête de la CNESST EN004130', year: 2016, place: 'Livraison de matériaux',
    title: 'Paquet tombé des fourches sur un travailleur',
    facts: [
      "Un camion-grue livre des **matériaux de construction**. La grue articulée lève un paquet avec une **fourche à palettes**.",
      "Un travailleur reste **debout sur le plateau** du camion, sous le trajet de la charge.",
      "À environ **7,9 m** au-dessus du plateau, le paquet **tombe des fourches**.",
      "Il frappe le travailleur, qui meurt de ses blessures. La CNESST relève le danger d'écrasement pour un travailleur **placé sous la charge**.",
    ],
    q: 'Quelle règle aurait évité ce décès ?',
    a: [
      "Faire descendre le travailleur : personne sur le plateau ni sous la charge",
      "Lever le paquet plus lentement pour qu'il reste stable sur la fourche",
      "Demander au travailleur de surveiller le paquet pendant le levage",
      "Passer le paquet assez haut pour qu'il reste loin du travailleur",
    ],
    c: 0,
    e: "Une charge peut tomber à tout moment, même levée lentement. Plus elle est haute, plus la chute est grave. La seule protection sûre : personne sous la charge, même sur le plateau.",
    lessons: ["Personne sur le plateau pendant le déchargement.", "Vérifiez que la charge est stable sur la fourche avant de monter.", "Levez de quelques centimètres et vérifiez l'équilibre."],
  },
  {
    // Faits tirés du communiqué de la CNESST et du rapport ED004204 (RAP1242925). Le rapport complet n'a pas pu
    // être lu ici : faire valider les faits par le formateur.
    id: 'ligne', ref: 'Rapport d’enquête de la CNESST EN004204', year: 2018, place: 'La Rédemption',
    title: 'Opérateur électrocuté pendant une livraison',
    facts: [
      "Un opérateur livre des **matériaux de construction** à un chantier résidentiel avec un camion-grue.",
      "Il décharge le camion avec la grue articulée **directement sous des lignes électriques** sous tension.",
      "La flèche **touche une ligne** d'Hydro-Québec. L'opérateur reçoit une **décharge électrique** et meurt.",
      "La CNESST met en cause le déchargement sous les lignes. La **supervision** et la **formation** pour travailler près des lignes sont insuffisantes.",
    ],
    q: 'Quelle mesure aurait protégé ce travailleur ?',
    a: [
      "Placer le camion pour que la flèche ne puisse pas atteindre la ligne",
      "Décharger plus lentement, avec un collègue qui surveille la flèche",
      "Porter des gants isolants pour actionner les leviers de la grue",
      "Utiliser la télécommande pour rester plus loin du camion",
    ],
    c: 0,
    e: "Un collègue, des gants ou une télécommande ne protègent pas. Une seule erreur de mouvement suffit, et le sol autour du camion devient sous tension. La protection sûre : la flèche ne peut pas atteindre la distance d'approche. Sinon, le distributeur met la ligne hors tension.",
    lessons: ["Placez le camion hors de portée des lignes, flèche toute déployée.", "Tension inconnue ou travail plus près : appelez le distributeur d'électricité avant le levage.", "Après un contact : restez au poste, éloignez tout le monde à 10 m, ne touchez pas au camion."],
  },
  {
    id: 'balancier', ref: 'Rapport d’enquête de la CNESST (Pronex Excavation)', year: null, place: 'Chargement de barges',
    title: 'Charge en balancier contre le châssis de la grue',
    facts: [
      "Deux barges doivent être chargées sur une remorque. La méthode utilise **en même temps** une grue mobile et une **chargeuse sur roues**.",
      "La chargeuse soulève un peu la barge. Le travailleur monte sur la barge pour installer le **gréage** de la grue, puis il descend.",
      "Le **moufle n'est pas à la verticale** du centre de gravité de la barge. La barge part en **balancier**.",
      "Elle écrase le travailleur contre le **châssis de la grue**. Le rapport relève aussi une grue défectueuse, un gréage inadéquat et l'**absence de formation**.",
    ],
    q: 'Quel principe de base explique le balancier ?',
    a: [
      "La charge se place sous le crochet : centrez le crochet d'abord",
      "La barge était trop légère pour rester stable pendant le levage",
      "Le vent a poussé la barge dès qu'elle a quitté le sol",
      "La chargeuse a soulevé la barge trop vite pendant le levage de la grue",
    ],
    c: 0,
    e: "Au décollage, la charge se déplace toujours pour se placer sous le crochet. Si le crochet est décalé, la charge part de côté et balance vers les personnes. Placez le crochet à la verticale du centre de gravité avant de lever.",
    lessons: ["Placez le crochet à la verticale du centre de gravité.", "N'utilisez pas 2 machines sur une charge sans méthode écrite.", "Restez hors du trajet possible de la charge."],
  },
];

// ------------------------------------------------------------------ Signaux à bras (ASME B30.5 et B30.22, CSA Z150 et Z150.3)
// src : 'norme' = signal normalisé ; 'usage' = usage courant, à confirmer avec l'employeur.
export const SIGNALS = [
  { id: 'principal', t: 'Treuil principal', d: "Tapez le dessus de votre tête avec le poing fermé. Ensuite, donnez le signal du mouvement.", src: 'norme' },
  { id: 'auxiliaire', t: 'Treuil auxiliaire', d: "Tapez votre coude avec l'autre main. Ensuite, donnez le signal du mouvement.", src: 'norme' },
  { id: 'monter', t: 'Monter la charge', d: "L'avant-bras est vertical, l'index pointe vers le haut. La main fait de petits cercles horizontaux.", src: 'norme' },
  { id: 'descendre', t: 'Descendre la charge', d: "Le bras est tendu vers le bas, l'index pointe vers le sol. La main fait de petits cercles horizontaux.", src: 'norme' },
  { id: 'lentement', t: 'Lentement', d: "Une main donne le signal du mouvement. L'autre main reste immobile devant la première. Exemple : monter lentement.", src: 'norme' },
  { id: 'leverfleche', t: 'Lever la flèche', d: "Le bras est tendu, les doigts fermés. Le pouce pointe vers le haut.", src: 'norme' },
  { id: 'baisserfleche', t: 'Abaisser la flèche', d: "Le bras est tendu, les doigts fermés. Le pouce pointe vers le bas.", src: 'norme' },
  { id: 'rotation', t: 'Rotation', d: "Le bras est tendu à l'horizontale. L'index pointe dans le sens de la rotation. La charge va du côté que vous montrez.", src: 'norme' },
  { id: 'sortir', t: 'Sortir les rallonges', d: "Les 2 poings sont devant le corps. Les pouces pointent vers l'extérieur.", src: 'norme' },
  { id: 'rentrer', t: 'Rentrer les rallonges', d: "Les 2 poings sont devant le corps. Les pouces pointent l'un vers l'autre.", src: 'norme' },
  { id: 'arret', t: 'Arrêt', d: "Le bras est tendu à l'horizontale, la paume vers le bas. Le bras bouge de l'avant vers l'arrière.", src: 'norme' },
  { id: 'urgence', t: "Arrêt d'urgence", d: "Les 2 bras sont tendus à l'horizontale, les paumes vers le bas. Les bras bougent vite de l'avant vers l'arrière. Toute personne peut donner ce signal.", src: 'norme' },
  { id: 'tout', t: 'Tout arrêter', d: "Les mains sont jointes devant le corps. Tous les mouvements restent arrêtés jusqu'au prochain signal.", src: 'norme' },
  { id: 'distance', t: 'Distance restante', d: "Les mains sont face à face, devant le corps. L'espace entre les mains montre la distance qui reste entre la charge et l'objet.", src: 'usage' },
];

export const SIGNAL_RULES = [
  "**Une seule personne** donne les signaux : le signaleur désigné. L'opérateur suit seulement ses signaux.",
  "Le signaleur se place où l'opérateur **le voit bien**, hors de la zone de danger, et où il voit la charge.",
  "**Toute personne** peut donner l'**arrêt d'urgence**. L'opérateur arrête tout de suite.",
  "Un signal n'est **pas clair** ? L'opérateur arrête le mouvement et attend un signal clair.",
  "Donnez un **arrêt** entre deux mouvements. Exemple : lever la flèche, arrêt, puis rotation.",
];

export const RADIO = {
  rules: [
    "Utilisez un **canal réservé** au levage. Nommez la grue au début de chaque message.",
    "Donnez des consignes **courtes et précises** : le mouvement, le sens, la distance.",
    "Parlez **sans arrêt** pendant un mouvement que l'opérateur ne voit pas. Si l'opérateur n'entend plus le signaleur, il **arrête**.",
    "Avant le levage, résumez le **trajet** : du point de prise au point de dépôt.",
  ],
  example: [
    ['Avant', "Grue 2, on lève le paquet à 4 mètres, rotation vers la droite, puis dépôt à côté du tas de gravier. Je te guide jusqu'au dépôt."],
    ['Pendant', "Rotation à droite. Continue. Continue. Arrêt."],
    ['À l’arrivée', "Descends lentement. 2 mètres. 1 mètre. 50 centimètres. 10 centimètres. Arrêt. Ne bouge plus, je détache la charge."],
  ],
};

// ------------------------------------------------------------------ Étape 4 : pièces du camion-grue
// id : nom de l'objet 3D (src/truck.js) ; g : groupe ; s : pièce essentielle (★) ;
// d : à quoi elle sert ; r : règle de sécurité ; anim : mouvement montré quand la pièce est choisie.
export const PART_GROUPS = ['Vue d’ensemble', 'Camion porteur', 'Grue articulée', 'Levage', 'Stabilisation', 'Commandes et sécurité'];
export const PARTS = [
  { id: 'camion', g: 0, s: true, n: 'Camion-grue (vue d’ensemble)', d: "Le camion-grue est un camion porteur avec une grue articulée, fixée derrière la cabine. Sa flèche se plie comme un bras. La grue lève et déplace des charges autour du camion.", r: "Le camion-grue est stable seulement sur ses stabilisateurs, sur un sol solide. Planifiez chaque levage." },
  { id: 'cabine', g: 1, s: false, n: 'Cabine', d: "La cabine sert à conduire le camion. Elle n'est pas un poste de commande de la grue.", r: "Avant de conduire, rangez la grue en position de transport et rentrez les stabilisateurs." },
  { id: 'chassis', g: 1, s: true, n: 'Châssis', d: "Le châssis porte la grue, le plateau et les essieux. Il reçoit les forces de la grue pendant le levage.", r: "Une fissure dans le châssis ou dans le support de la grue retire le camion du service." },
  { id: 'plateau', g: 1, s: false, n: 'Plateau', d: "Le plateau transporte la cargaison derrière la grue.", r: "Personne ne reste sur le plateau pendant que la grue décharge." },
  { id: 'acces', g: 1, s: true, n: 'Marchepied et poignées', d: "Le marchepied et les poignées permettent de monter sur le plateau de façon sécuritaire.", r: "Gardez 3 points d'appui. Ne sautez jamais du plateau." },
  { id: 'embase', g: 2, s: true, n: 'Base de la grue', d: "La base fixe la grue au châssis. Elle porte la couronne d'orientation et les boîtiers des stabilisateurs avant.", r: "Vérifiez les boulons de fixation et les soudures de la base pendant l'inspection." },
  { id: 'couronne', g: 2, s: true, n: 'Couronne d’orientation', d: "La couronne d'orientation permet à la colonne de tourner sur la base.", r: "Un jeu ou un bruit anormal à la rotation indique une usure. Avisez votre supérieur immédiat." },
  { id: 'colonne', g: 2, s: true, n: 'Colonne', d: "La colonne tourne sur la couronne. Elle porte la flèche principale et son vérin.", r: "Pendant la rotation, la flèche peut coincer une personne contre le camion. Gardez la zone libre.", anim: 'rotation' },
  { id: 'fleche1', g: 2, s: true, n: 'Flèche principale', d: "La flèche principale est articulée en haut de la colonne. Elle monte et descend.", r: "Une flèche basse donne une grande portée et moins de capacité. Vérifiez le tableau de charge.", anim: 'fleches' },
  { id: 'fleche2', g: 2, s: true, n: 'Flèche secondaire', d: "La flèche secondaire est articulée au bout de la flèche principale. Elle se plie et se déplie comme un coude.", r: "Pliez et dépliez la flèche secondaire lentement près des obstacles et des lignes électriques.", anim: 'fleches' },
  { id: 'rallonges', g: 2, s: true, n: 'Rallonges télescopiques', d: "Les rallonges sortent de la flèche secondaire. Elles augmentent la portée.", r: "Chaque mètre de rallonge réduit la capacité. Rentrez les rallonges autant que possible.", anim: 'rallonges' },
  { id: 'verin1', g: 2, s: true, n: 'Vérin de la flèche principale', d: "Le vérin hydraulique lève et abaisse la flèche principale.", r: "Vérifiez les fuites et l'état de la tige. Ne cherchez jamais une fuite avec la main.", anim: 'fleches' },
  { id: 'verin2', g: 2, s: false, n: 'Vérin de la flèche secondaire', d: "Ce vérin plie et déplie la flèche secondaire.", r: "Un vérin qui descend seul sous charge indique une fuite interne. Arrêtez et avisez." },
  { id: 'boyaux', g: 2, s: false, n: 'Boyaux hydrauliques', d: "Les boyaux amènent l'huile sous pression aux vérins.", r: "Un boyau fissuré, gonflé ou qui fuit retire la grue du service. Ne touchez pas un boyau sous pression." },
  { id: 'treuil', g: 3, s: true, n: 'Treuil', d: "Le treuil enroule le câble de levage. Il monte et descend le moufle.", r: "Gardez sur le tambour le nombre minimal de tours de câble du fabricant quand le moufle est au plus bas.", anim: 'crochet' },
  { id: 'cable', g: 3, s: true, n: 'Câble de levage', d: "Le câble d'acier relie le treuil au moufle. Il passe sur la poulie au bout de la flèche.", r: "Fils cassés, écrasement, boucle ou rouille : n'utilisez pas la grue.", anim: 'crochet' },
  { id: 'moufle', g: 3, s: true, n: 'Moufle et crochet', d: "Le moufle porte la poulie et le crochet. Le crochet reçoit les élingues.", r: "Le crochet est retiré du service s'il est ouvert, tordu ou fissuré. Placez l'élingue au fond du crochet.", anim: 'crochet' },
  { id: 'linguet', g: 3, s: true, n: 'Linguet de sécurité', d: "Le linguet ferme l'ouverture du crochet. Il empêche l'élingue de sortir.", r: "Linguet absent, cassé ou bloqué ouvert : n'utilisez pas le crochet." },
  { id: 'stab', g: 4, s: true, n: 'Bras stabilisateurs', d: "Les bras stabilisateurs sortent à l'horizontale des 2 côtés du camion. Ils élargissent la base d'appui.", r: "Sortez les bras au complet, des 2 côtés. Restez loin des bras pendant leur sortie.", anim: 'stab' },
  { id: 'verinstab', g: 4, s: true, n: 'Vérins des stabilisateurs', d: "Les vérins verticaux descendent les patins au sol et mettent le camion de niveau.", r: "Ne mettez jamais un pied sous un patin. Vérifiez le niveau avant de lever.", anim: 'stab' },
  { id: 'patins', g: 4, s: true, n: 'Patins', d: "Les patins sont au bout des vérins. Ils appuient sur le sol.", r: "Placez toujours un calage sous chaque patin.", anim: 'stab' },
  { id: 'calage', g: 4, s: true, n: 'Calage', d: "Le calage est une plaque large sous le patin. Il répartit la force sur une plus grande surface de sol.", r: "Calculez la surface du calage selon la force du patin et la capacité du sol." },
  { id: 'poste', g: 5, s: true, n: 'Poste de commande', d: "Le poste de commande, sur le côté du camion, porte les leviers de la grue et des stabilisateurs.", r: "Choisissez un poste d'où vous voyez la charge, avec un chemin de fuite libre." },
  { id: 'leviers', g: 5, s: true, n: 'Leviers de commande', d: "Chaque levier commande un mouvement : rotation, flèche principale, flèche secondaire, rallonges, treuil. Une étiquette indique le sens.", r: "Lisez l'étiquette avant de bouger un levier. Relâché, le levier revient au neutre et le mouvement s'arrête." },
  { id: 'urgence', g: 5, s: true, n: "Bouton d'arrêt d'urgence", d: "Le bouton rouge arrête tous les mouvements de la grue.", r: "Faites l'essai chaque jour. En cas de doute, appuyez." },
  { id: 'limiteur', g: 5, s: true, n: 'Limiteur de moment de charge', d: "Le limiteur mesure la force dans la grue. Près de la capacité maximale, il bloque les mouvements qui augmentent la surcharge.", r: "Ne contournez jamais le limiteur. Témoin rouge : faites seulement les mouvements qui réduisent la charge." },
  { id: 'temoins', g: 5, s: true, n: 'Témoins lumineux', d: "Les témoins vert, jaune et rouge montrent la charge par rapport à la capacité.", r: "Témoin jaune : ralentissez et vérifiez la portée. Témoin rouge : arrêtez d'augmenter la charge." },
  { id: 'tableau', g: 5, s: true, n: 'Tableau de charge', d: "Le tableau de charge donne la capacité de la grue pour chaque portée.", r: "Le tableau doit être en place et lisible. Lisez la capacité à la portée réelle." },
  { id: 'reservoir', g: 5, s: false, n: 'Réservoir hydraulique', d: "Le réservoir contient l'huile de la grue. Une pompe entraînée par le moteur du camion envoie l'huile aux vérins.", r: "Vérifiez le niveau d'huile chaque jour, grue rangée." },
];

// ------------------------------------------------------------------ Questionnaires
// s : étape ('review' = scénario de la révision) ; c : index de la bonne réponse (l'ordre est mêlé à
// l'affichage) ; e : pourquoi la bonne réponse est la bonne ; k : thème garanti dans la révision
// ('elec' = lignes électriques, 'charge' = tableau de charge, calage, poids).
// Distracteurs : erreurs réelles et plausibles, choix de longueurs semblables.
export const QUIZ = [
  // Étape 1
  { s: 'theory', q: "Que doit faire l'employeur avant de vous confier le camion-grue ?",
    a: ["Vous informer des risques, vous former et vous superviser", "Vous remettre le manuel du fabricant pour que vous le lisiez seul", "Vérifier que votre permis de conduire est valide", "Vous faire signer une attestation de lecture"], c: 0,
    e: "Lire un manuel, signer un papier ou avoir un permis de conduire ne suffit pas. L'employeur doit informer, former, entraîner et superviser (LSST, art. 51, par. 9)." },
  { s: 'theory', q: "Vous utilisez le camion-grue sur un chantier de construction. Quelle exigence s'ajoute ?",
    a: ["Un certificat de compétence de la CCQ", "Aucune : l'autorisation de l'employeur suffit", "Un permis de conduire de classe plus élevée", "Une attestation du fabricant de la grue"], c: 0,
    e: "Sur un chantier, la CCQ exige un certificat de compétence. Exemple : grutier, ou l'activité partagée « camion-flèche » pour une grue de 30 t ou moins. Hors chantier, l'employeur autorise un opérateur formé." },
  { s: 'theory', q: "Le limiteur de moment de charge est en panne. On vous demande « juste un petit levage ». Que faites-vous ?",
    a: ["Je refuse et j'explique le danger à mon supérieur", "Je lève lentement, avec un signaleur qui me guide de près", "Je lève seulement si la charge semble légère", "Je lève, puis j'écris la panne dans la fiche"], c: 0,
    e: "Sans limiteur, rien n'arrête une surcharge. C'est un danger : vous pouvez refuser. Avisez tout de suite votre supérieur immédiat (LSST, art. 12 et 15)." },
  { s: 'theory', q: "Un collègue entre dans la zone de danger pendant un levage. Selon la LSST, que faites-vous ?",
    a: ["J'arrête le mouvement jusqu'à sa sortie de la zone", "Je continue : sa sécurité est sa responsabilité", "Je finis le levage, puis j'avise mon supérieur immédiat", "Je klaxonne, puis je continue plus lentement"], c: 0,
    e: "Le travailleur ne doit pas mettre en danger les autres personnes (LSST, art. 49). Arrêtez d'abord. Ensuite, parlez au collègue." },
  { s: 'theory', q: "Quelles normes portent sur la grue articulée de votre camion-grue ?",
    a: ["CSA Z150.3 et ASME B30.22", "CSA B167 et ASME B30.2", "CSA B335 et ASME B56.1", "CSA Z150 et ASME B30.5"], c: 0,
    e: "Z150.3 et B30.22 visent les grues articulées. Z150 et B30.5 visent les grues mobiles, mais leurs signaux à bras s'appliquent. B167 et B30.2 visent les ponts roulants ; B335 et B56.1, les chariots élévateurs." },
  { s: 'theory', q: "Quel document donne la vitesse de vent maximale et la force sur les patins de votre grue ?",
    a: ["Le manuel du fabricant de la grue", "Le CSTC, à la section 3.10 sur les appareils de levage", "La norme CSA Z150.3 des grues articulées", "Le programme de prévention de l'employeur"], c: 0,
    e: "Les lois et les normes donnent des règles générales. Les limites exactes d'une grue viennent de son fabricant : manuel et tableau de charge." },
  { s: 'theory', q: "Après un accident, que doit prouver l'employeur ?",
    a: ["Qu'il a pris toutes les précautions raisonnables", "Que le travailleur a signé une attestation de formation", "Que la grue a passé son inspection annuelle", "Que le travailleur avait l'expérience demandée"], c: 0,
    e: "C'est la diligence raisonnable : prévoir les dangers, vérifier que les méthodes sont appliquées, intervenir. Une attestation ou une inspection seule ne le prouve pas." },

  // Étape 3
  { s: 'safety', k: 'elec', q: "Une ligne de 230 000 V passe près du lieu de levage. Quelle distance d'approche minimale gardez-vous ?",
    a: ["5 m", "3 m", "8 m", "12 m"], c: 0,
    e: "230 000 V est entre 125 000 et 250 000 V : 5 m. La distance de 3 m vaut seulement sous 125 000 V (CSTC, art. 5.2.1)." },
  { s: 'safety', k: 'elec', q: "Le camion est à 10 m d'une ligne de 25 000 V. La flèche toute déployée atteint 11 m. Est-ce sécuritaire ?",
    a: ["Non : la flèche peut entrer dans la zone de 3 m", "Oui : le camion lui-même reste à plus de 3 m de la ligne", "Oui, si un signaleur surveille la flèche", "Oui, si la ligne a une gaine isolante"], c: 0,
    e: "C'est la portée de la flèche qui compte, pas la position du camion. Une gaine ne protège pas contre un contact. Déplacez le camion ou réglez le limiteur de portée." },
  { s: 'safety', k: 'elec', q: "Vous livrez chez un client, hors d'un chantier. Une ligne passe au-dessus de l'entrée. Quelle distance gardez-vous ?",
    a: ["Les mêmes distances que sur un chantier", "Aucune : le CSTC ne s'applique pas ici", "La moitié des distances d'un chantier", "La distance que le client vous indique"], c: 0,
    e: "L'électricité est aussi dangereuse hors d'un chantier. Respectez les mêmes distances. En cas de doute, appelez le distributeur d'électricité." },
  { s: 'safety', k: 'elec', q: "La flèche touche une ligne. Vous êtes au poste de commande, sans blessure et sans feu. Que faites-vous ?",
    a: ["Je reste au poste et j'éloigne tout le monde à 10 m", "Je descends vite et je cours loin du camion", "Je vais à la cabine pour arrêter le moteur du camion", "Je demande à un collègue de m'aider à sortir"], c: 0,
    e: "Le camion et le sol autour sont sous tension. Courir, marcher vers la cabine ou toucher l'opérateur peut électrocuter. Restez au poste, éloignez tout le monde, appelez le 911 et Hydro-Québec." },
  { s: 'safety', k: 'elec', q: "Un feu commence sur le camion en contact avec une ligne. Comment quittez-vous le poste ?",
    a: ["Je saute pieds joints, puis je pars à petits pas", "Je descends par le marchepied, avec 3 points d'appui", "Je saute, puis je cours le plus vite possible", "Je tiens la poignée et je pose un pied au sol"], c: 0,
    e: "Toucher au camion et au sol en même temps fait passer le courant par le corps. Un grand pas aussi, car la tension change d'un pied à l'autre. Sautez pieds joints, puis faites de petits pas." },
  { s: 'safety', q: "Dans quel ordre sortent les stabilisateurs ?",
    a: ["Les bras à l'horizontale, puis les vérins au sol", "Les vérins au sol, puis les bras à l'horizontale", "Seulement du côté de la charge, puis la grue au complet", "Les bras et les vérins en même temps"], c: 0,
    e: "Si les vérins descendent d'abord, le bras ne peut plus sortir et la base d'appui reste étroite. Sortez les bras au complet, des 2 côtés, puis descendez les vérins." },
  { s: 'safety', k: 'charge', q: "Un patin pousse 60 kN sur un sol de 20 N/cm². Quel calage choisissez-vous ?",
    a: ["Un calage d'au moins 55 cm × 55 cm", "Un calage de 40 cm × 40 cm", "Un calage de la taille du patin", "Aucun calage, car le sol est compacté"], c: 0,
    e: "60 000 N ÷ 20 N/cm² = 3 000 cm², environ 55 cm × 55 cm. Un calage de 40 cm × 40 cm donne seulement 1 600 cm² : le sol peut céder." },
  { s: 'safety', k: 'charge', q: "Un patin doit se poser sur un remblai frais. Que faites-vous ?",
    a: ["Je déplace le camion sur un sol ferme", "J'ajoute un calage plus large sous le patin", "Je sors moins le stabilisateur de ce côté", "Je lève seulement des charges légères"], c: 0,
    e: "Un remblai frais peut céder sous presque toute charge, même avec un calage. Un stabilisateur sorti à moitié réduit la capacité. Choisissez un sol ferme." },
  { s: 'safety', q: "Le témoin rouge du limiteur s'allume. Quel mouvement est encore possible ?",
    a: ["Rentrer les rallonges", "Sortir les rallonges", "Abaisser la flèche", "Tourner vers le dépôt"], c: 0,
    e: "Seuls les mouvements qui réduisent la portée ou la charge sont possibles. Abaisser la flèche augmente la portée. Une rotation peut amener la charge dans une zone de capacité plus faible." },
  { s: 'safety', k: 'charge', q: "Le tableau donne 2 700 kg à 8 m et 2 350 kg à 9 m. La portée est de 8,5 m. Quelle capacité utilisez-vous ?",
    a: ["2 350 kg", "2 525 kg", "2 700 kg", "2 450 kg"], c: 0,
    e: "Entre 2 portées, prenez la capacité de la portée plus grande. La moyenne (2 525 kg) donne une capacité trop grande." },
  { s: 'safety', k: 'charge', q: "Le paquet pèse 2 200 kg, la fourche 120 kg et le moufle 40 kg. La capacité est de 2 350 kg. Pouvez-vous lever ?",
    a: ["Non : le poids total est de 2 360 kg", "Oui : le paquet pèse moins de 2 350 kg", "Oui, si le témoin jaune reste allumé", "Oui, si vous levez très lentement"], c: 0,
    e: "La grue porte le paquet et tous les accessoires : 2 200 + 120 + 40 = 2 360 kg. C'est plus que la capacité. Rapprochez le camion ou réduisez la charge." },
  { s: 'safety', k: 'charge', q: "Vous sortez les rallonges pour atteindre le dépôt. Qu'arrive-t-il à la capacité ?",
    a: ["Elle diminue, car la portée augmente", "Elle augmente, car la flèche est plus longue", "Elle reste la même, car la charge est la même", "Elle diminue seulement au-delà de 10 m"], c: 0,
    e: "Comme un poids tenu bras tendu : plus la charge est loin, plus elle pèse sur la grue. Vérifiez la capacité à la portée réelle." },
  { s: 'safety', q: "Comment cherchez-vous une fuite sur un boyau hydraulique ?",
    a: ["Avec un carton, jamais avec la main", "Avec la main, avec des gants épais", "Avec un chiffon passé sur le boyau", "Avec les doigts, pompe arrêtée"], c: 0,
    e: "Un jet très fin perce la peau, même à travers un gant. La pression peut rester quand la pompe est arrêtée. Utilisez un carton." },
  { s: 'safety', q: "Comment montez-vous sur le plateau ?",
    a: ["Par le marchepied, avec 3 points d'appui", "Par le pneu arrière, avec les 2 mains", "Par le stabilisateur sorti, en vous tenant", "Par le marchepied, un outil dans la main"], c: 0,
    e: "Avec un outil dans la main, il reste seulement 2 points d'appui. Utilisez le marchepied et les poignées, les mains libres." },
  { s: 'safety', q: "Un travailleur reste sur le plateau pendant que vous déchargez. Que faites-vous ?",
    a: ["J'arrête et je le fais descendre", "Je passe la charge à 3 m au-dessus de lui", "Je lève lentement et je klaxonne avant", "Je lui demande de surveiller la charge"], c: 0,
    e: "Une charge peut tomber des fourches ou des élingues à n'importe quelle hauteur. Personne sous la charge, même sur le plateau." },
  { s: 'safety', q: "Avant de lever la charge au complet, que faites-vous ?",
    a: ["Je la lève de quelques centimètres et je vérifie", "Je la lève à 1 m pour voir si elle balance", "Je fais une rotation lente pour tester le frein de rotation", "Je sors les rallonges pour tester le limiteur"], c: 0,
    e: "Quelques centimètres suffisent pour voir si la charge est équilibrée et bien attachée. Si elle tombe, elle tombe de très bas (CSA Z150.3)." },
  { s: 'safety', q: "Qui fait l'inspection annuelle de la grue ?",
    a: ["Une personne qualifiée, à la demande du propriétaire", "L'opérateur, pendant son inspection quotidienne du matin", "Le fabricant, seulement pendant la garantie", "Le client, avant la livraison de la grue"], c: 0,
    e: "L'inspection annuelle vérifie la structure : soudures, axes, boulons. Elle exige une personne qualifiée. Les résultats vont au registre (CSA Z150.3)." },
  { s: 'safety', q: "Pendant l'inspection quotidienne, le linguet du crochet est cassé. Que faites-vous ?",
    a: ["Je n'utilise pas le crochet et j'avise mon supérieur", "Je l'utilise seulement pour les charges légères", "Je l'attache avec du fil de fer, puis je continue le travail", "Je note le bris et je finis la journée"], c: 0,
    e: "Sans linguet, une élingue peut sortir du crochet, même avec une charge légère. Une défectuosité retire l'équipement du service jusqu'à la réparation." },
  { s: 'safety', k: 'charge', q: "Deux élingues de 1 000 kg chacune font un angle de 30° avec l'horizontale. Quelle charge maximale levez-vous ?",
    a: ["1 000 kg", "2 000 kg", "1 730 kg", "1 500 kg"], c: 0,
    e: "À 30°, chaque élingue porte le poids de toute la charge. Additionner les capacités (2 000 kg) vaut seulement pour des élingues verticales. Gardez un angle de 60° ou plus." },
  { s: 'safety', q: "Une élingue en polyester a une coupure et son étiquette est illisible. Que faites-vous ?",
    a: ["Je la retire du service", "Je l'utilise sous 500 kg", "Je tourne la coupure vers l'extérieur", "J'écris la capacité au marqueur"], c: 0,
    e: "Une coupure réduit la capacité d'une façon inconnue. Sans étiquette, la capacité est inconnue. Retirez l'élingue du service." },
  { s: 'safety', q: "Vous levez un paquet de matériaux avec une fourche à palettes. Que vérifiez-vous ?",
    a: ["Le paquet est centré, et retenu s'il peut glisser", "La fourche est inclinée vers l'avant pour mieux voir", "Le paquet dépasse les fourches pour mieux s'équilibrer", "Le paquet est plus haut que large pour moins de portée"], c: 0,
    e: "Un paquet décentré ou incliné glisse des fourches. Gardez la fourche de niveau, centrez le paquet et retenez les articles qui peuvent glisser." },
  { s: 'safety', q: "Un collègue veut monter sur la charge pour la guider jusqu'au toit. Que répondez-vous ?",
    a: ["Non : la grue ne lève jamais une personne", "Oui, s'il attache son harnais au crochet", "Oui, si la charge est stable et le levage lent", "Oui, s'il se tient aux élingues et au crochet"], c: 0,
    e: "La grue et ses accessoires ne sont pas faits pour lever des personnes. Une nacelle est permise seulement si le fabricant et la réglementation le permettent. Guidez la charge avec un câble de guidage, du sol." },
  { s: 'safety', q: "La charge est à 2 m de la verticale du crochet. Pouvez-vous la tirer avec la grue ?",
    a: ["Non : je place d'abord le crochet au-dessus", "Oui, si je tire lentement avec le treuil", "Oui, si la charge est sous la moitié de la capacité", "Oui, si je tire avec les rallonges"], c: 0,
    e: "Une traction de côté force la flèche dans un sens non prévu. Le limiteur ne la mesure pas bien. Au décollage, la charge part en balancier." },
  { s: 'safety', q: "Le client vous demande d'avancer le camion de 5 m avec la charge suspendue. Que faites-vous ?",
    a: ["Je dépose la charge, je range tout, puis j'avance", "J'avance lentement, en gardant la charge près du sol", "J'avance avec un signaleur devant le camion", "J'avance, les stabilisateurs à 10 cm du sol"], c: 0,
    e: "Sans stabilisateurs au sol, le camion se renverse avec une charge bien plus petite. Une charge suspendue balance quand le camion bouge. Déposez, rangez, puis avancez." },

  // Étape 5
  { s: 'signals', q: "Qui peut donner le signal d'arrêt d'urgence ?",
    a: ["Toute personne qui voit un danger", "Seulement le signaleur désigné", "Seulement le contremaître du chantier", "Seulement une personne qualifiée"], c: 0,
    e: "Un seul signaleur donne les mouvements. Mais toute personne qui voit un danger peut demander l'arrêt d'urgence, et l'opérateur arrête tout de suite." },
  { s: 'signals', q: "Le signal n'est pas clair. Que fait l'opérateur ?",
    a: ["Il arrête et attend un signal clair", "Il fait le mouvement le plus probable", "Il finit le mouvement en cours, puis arrête", "Il klaxonne et continue lentement"], c: 0,
    e: "Un mouvement deviné peut frapper le signaleur ou une autre personne. Sans signal clair, aucun mouvement." },
  { s: 'signals', q: "Pendant un guidage par radio, l'opérateur n'entend plus le signaleur. Que fait-il ?",
    a: ["Il arrête tous les mouvements", "Il finit le mouvement, lentement", "Il continue s'il voit la charge", "Il rappelle et continue le mouvement"], c: 0,
    e: "Le signaleur voit ce que l'opérateur ne voit pas : une personne, une ligne, un obstacle. Sans communication, aucun mouvement." },
  { s: 'signals', q: "Deux personnes vous donnent des signaux différents. Que faites-vous ?",
    a: ["J'arrête et je confirme qui est le signaleur", "Je suis le signal de la personne la plus proche", "Je suis le signal de mon supérieur immédiat", "Je fais le mouvement le plus sécuritaire"], c: 0,
    e: "Une seule personne donne les signaux : le signaleur désigné. Deux signaux différents : arrêtez, puis confirmez qui guide le levage." },

  // Révision : scénario intégré (toujours présent dans le quiz de révision)
  { s: 'review', k: 'scenario', q: "Scénario : le paquet pèse 2 200 kg ; la fourche et le moufle, 160 kg. La portée est de 8,5 m : le tableau donne 2 700 kg à 8 m et 2 350 kg à 9 m. Un patin doit se poser sur un remblai frais. Une ligne de 25 000 V passe à 6 m du dépôt. Que faites-vous ?",
    a: ["Je ne lève pas : je rapproche le camion sur un sol ferme", "Je lève : le paquet seul pèse moins que les 2 350 kg permis", "Je lève avec un calage plus large sous chaque patin", "Je lève : la moyenne des portées donne 2 525 kg"], c: 0,
    e: "3 erreurs à éviter. Le poids total est de 2 360 kg, plus que 2 350 kg. On ne fait pas de moyenne. Un remblai frais cède, même avec un calage. Rapprochez le camion sur un sol ferme : la portée diminue et la capacité augmente. Ensuite, vérifiez que la flèche ne peut pas approcher la ligne à moins de 3 m." },
];

export const QUIZ_INVITE = "Toutes les vignettes de la section sont vues. Faites le quiz de la section pour vérifier ce que vous avez retenu.";
export const QUIZ_INVITE_PARTS = "Toutes les pièces essentielles sont vues. Faites le quiz « nommer la pièce » pour terminer la section.";

// ------------------------------------------------------------------ Révision : règles d'or
export const GOLDEN_RULES = [
  { r: 'Inspectez la grue chaque jour et remplissez la fiche', art: { th: 'Inspection quotidienne' } },
  { r: 'Connaissez le poids total et la portée avant de lever', art: { th: 'Planifier le levage' } },
  { r: 'Respectez le tableau de charge à la portée réelle', art: { th: 'Tableau de charge' } },
  { r: 'Sortez les stabilisateurs au complet, avec un calage', art: { th: 'Stabilisateurs' } },
  { r: 'Restez hors de la distance d’approche des lignes électriques', art: { th: 'Lignes électriques' } },
  { r: 'Contact avec une ligne : restez au poste et éloignez tout le monde', art: { th: 'Contact avec une ligne électrique : que faire' } },
  { r: 'Personne sous la charge, personne sur le plateau', art: { th: 'Personne sous la charge' } },
  { r: 'Ne déplacez jamais la charge vers vous', art: { th: "Position de l'opérateur" } },
  { r: 'Ne contournez jamais le limiteur', art: { th: 'Limiteur de moment de charge' } },
  { r: 'Un seul signaleur ; arrêtez si le signal n’est pas clair', art: { sig: 'arret' } },
].map((g, i) => ({ ...g, v: `Règle ${i + 1}. ${g.r}.` }));

export const READY = [
  { s: 'J’explique mes obligations, celles de l’employeur et le droit de refus.', tab: 'theory' },
  { s: 'Je relie chaque accident étudié à sa mesure de prévention.', tab: 'accidents' },
  { s: 'Je lis un tableau de charge et je calcule un calage.', tab: 'safety' },
  { s: 'Je choisis la distance d’approche d’une ligne électrique.', tab: 'safety' },
  { s: 'Je sais quoi faire si la grue touche une ligne électrique.', tab: 'safety' },
  { s: 'Je nomme les pièces essentielles du camion-grue et leur rôle.', tab: 'discover' },
  { s: 'Je fais et je reconnais les signaux à bras normalisés.', tab: 'signals' },
];

export const NEXT_PATH = [
  { t: 'Pratique supervisée', d: "Sur le camion-grue, avec votre formateur : inspection, installation, levages à vide, puis avec charge." },
  { t: 'Évaluation', d: "Le formateur évalue l'inspection, l'installation, les manœuvres et la communication." },
  { t: "Autorisation de l'employeur", d: "L'employeur autorise l'opérateur pour les grues de son milieu de travail. Sur un chantier de construction, il faut aussi le certificat de compétence de la CCQ." },
  { t: 'Mise à jour', d: "Formation de rappel selon la politique de l'employeur, une nouvelle grue ou un nouvel accessoire." },
];

// ------------------------------------------------------------------ Pratique : grue libre (src/libre.js)
// Charges de la cour : id, nom, masse (kg), dimensions [longueur x, hauteur, largeur z] (m), position [x, z].
// Axes du camion : x = avant, z = côté droit ; axe de rotation de la grue en x = 0,95.
export const FREE_LOADS = [
  { id: 'blocs', n: 'Palette de blocs', kg: 900, size: [1.1, 0.9, 1.1], at: [1.4, 5.2], kind: 'blocs' },
  { id: 'madriers', n: 'Paquet de madriers', kg: 1400, size: [3.0, 0.55, 0.9], at: [-3.2, 5.6], kind: 'bois' },
  { id: 'poutre', n: 'Poutre d’acier', kg: 2400, size: [4.0, 0.35, 0.35], at: [-4.4, -4.6], kind: 'acier' },
  { id: 'beton', n: 'Bloc de béton', kg: 3000, size: [1.2, 1.0, 1.2], at: [3.6, 8.2], kind: 'beton' },
];
// Messages de la grue libre (affichés et, si la narration est active, lus)
export const FREE_MSG = {
  start: 'Sortez d’abord les stabilisateurs. Aucun mouvement de grue sans stabilisateurs.',
  stabFirst: 'Sortez d’abord les stabilisateurs : sans eux, le camion peut se renverser.',
  stabOut: 'Les bras sortent, puis les vérins descendent sur le calage. Vous pouvez maintenant utiliser la grue.',
  stowFirst: 'Rangez la grue avant de rentrer les stabilisateurs. Utilisez le bouton Ranger la grue.',
  loadFirst: 'Déposez et décrochez la charge avant de ranger la grue.',
  stabIn: 'Les vérins remontent, puis les bras rentrent. Le camion peut rouler.',
  stowing: 'La grue revient en position de transport.',
  overload: 'Surcharge : le limiteur bloque ce mouvement. Réduisez la portée ou descendez la charge.',
  side: 'Câble incliné : placez la tête de flèche à la verticale de la charge avant de lever.',
  ground: 'La flèche touche un obstacle : le mouvement est bloqué. Levez la flèche ou tournez dans l’autre sens.',
  groundLoad: 'La charge touche un obstacle : le mouvement est bloqué. Montez la charge avec le treuil, puis déplacez-la.',
  swingHit: 'La charge s’est balancée contre un obstacle. Arrêtez, laissez-la se stabiliser, puis montez-la plus haut.',
  hookFar: 'Le crochet est trop loin. Placez le crochet juste au-dessus de la charge, puis descendez-le.',
  hooked: 'Charge accrochée. Levez lentement et vérifiez le témoin du limiteur.',
  released: 'Charge décrochée.',
  notDown: 'Déposez la charge au sol avant de la décrocher.',
  stop: 'Arrêt : tous les mouvements sont arrêtés.',
  hoistTop: 'Treuil en butée haute : la charge ne monte plus. Levez la flèche secondaire, puis placez la tête de flèche au-dessus de la charge.',
  hookShort: 'Câble trop court pour lever : levez d’abord la flèche secondaire, puis descendez le crochet sur la charge.',
  overloadHold: 'Surcharge : seule la descente de la charge est permise.',
  slack: 'Câble trop incliné : placez la tête de flèche au-dessus de la charge.',
  paused: 'Pause. La grue est immobile.',
  padOn: 'Manette connectée. Le bouton Menu ☰ met la pratique en pause.',
  padOff: 'Manette débranchée. Les mouvements de la manette sont arrêtés.',
};
// Missions courtes de la grue libre : une à la fois, avec un retour de réussite. Le DÉPÔT est à environ 9 m de
// la colonne : la palette et les madriers y vont ; la poutre (2 400 kg) dépasse la capacité à cette portée.
export const FREE_MISSIONS = [
  { id: 'palette', t: 'Mission 1 : posez la palette de blocs (900 kg) dans l’aire DÉPÔT.', ok: 'Mission réussie : palette posée dans le DÉPÔT' },
  { id: 'madriers', t: 'Mission 2 : posez le paquet de madriers (1 400 kg) dans l’aire DÉPÔT.', ok: 'Mission réussie : madriers posés dans le DÉPÔT' },
  { id: 'poutre', t: 'Mission 3 : levez la poutre d’acier (2 400 kg), puis essayez de l’amener au DÉPÔT.', ok: 'Mission réussie : la poutre ne va pas au DÉPÔT. À environ 9 m, la capacité est de 2 350 kg, moins que 2 400 kg. Posez la poutre plus près du camion.' },
  { id: 'beton', t: 'Mission 4 : essayez de lever le bloc de béton (3 000 kg). Lisez la jauge du limiteur.', ok: 'Mission réussie : le limiteur refuse le bloc. 3 000 kg dépasse la capacité à cette portée. Décrochez le bloc.' },
  { id: 'ranger', t: 'Mission 5 : décrochez la charge, rangez la grue, puis rentrez les stabilisateurs.', ok: 'Mission réussie : le camion est prêt à rouler. Toutes les missions sont terminées.' },
];
// Niveaux de la grue libre
export const FREE_LEVELS = {
  initiation: { n: 'Initiation', d: 'Vitesses réduites de moitié, balancement amorti, repère sous le crochet.', speed: 0.5, damp: 1.6 },
  normal: { n: 'Normal', d: 'Vitesses du poste réel, balancement normal.', speed: 1, damp: 0.35 },
};
// Aide de la manette (noms français, marquage entre parenthèses)
export const PAD_HELP = [
  ['Manche gauche', 'rotation ← →, flèche principale ↑ ↓'],
  ['Manche droit', 'flèche secondaire ↑ ↓, rallonges ← →'],
  ['Gâchette gauche (LT)', 'treuil : monter'],
  ['Gâchette droite (RT)', 'treuil : descendre'],
  ['Bouton du haut (Y)', 'stabilisateurs'],
  ['Bouton du bas (A)', 'accrocher ou décrocher'],
  ['Bouton de gauche (X)', 'ranger la grue'],
  ['Bouton de droite (B)', 'arrêt'],
  ['Bouton Affichage ⧉', 'vue suivante'],
  ['Bouton Menu ☰', 'pause'],
];
