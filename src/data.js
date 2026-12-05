// Contenu de la formation : étapes, vignettes, études d'accidents, pièces, signaux, questionnaires,
// règles d'or. Rédaction : français du Québec, règles STE (voir .claude/skills/ste100-writer).
// Termes retenus (un terme pour une chose) : camion-grue, grue articulée, opérateur, signaleur, flèche
// principale, flèche secondaire, rallonges, vérin, colonne, couronne d'orientation, stabilisateur,
// patin, calage, moufle, crochet, linguet, treuil, poste de commande, levier, limiteur de moment de
// charge, tableau de charge, portée, capacité, plateau, zone de danger, ligne électrique.
// Sources : LSST (RLRQ, c. S-2.1), Code de sécurité pour les travaux de construction (CSTC, RLRQ,
// c. S-2.1, r. 4), norme CSA Z150.3 (grues articulées), ASME B30.5 et CSA Z150 (signaux à bras),
// rapports d'enquête publics de la CNESST. Le manuel du fabricant donne les limites propres à chaque grue.

export const COURSE_TITLE = 'Opération sécuritaire d’un camion-grue';

// ------------------------------------------------------------------ Étapes de la formation
export const STEPS = [
  { tab: 'home', n: 0, title: 'Accueil', icon: 'accueil', goal: 'Situer la formation', lead: '' },
  { tab: 'theory', n: 1, title: 'Lois et responsabilités', icon: 'loi', goal: 'Connaître ses obligations', min: 25,
    lead: 'Objectif : connaître les obligations du travailleur et de l’employeur, le droit de refus et les normes qui encadrent le camion-grue.',
    voice: "Étape 1 : les lois et les responsabilités. Objectif : connaître vos obligations, celles de l'employeur, le droit de refus, et les normes qui encadrent le camion-grue." },
  { tab: 'accidents', n: 2, title: 'Études d’accidents', icon: 'enquete', goal: 'Relier cause et prévention', min: 25,
    lead: 'Objectif : analyser des accidents réels et choisir la mesure de prévention qui aurait protégé le travailleur.',
    voice: "Étape 2 : les études d'accidents. Chaque cas vient d'un rapport d'enquête de la CNESST. Lisez ce qui s'est passé. Ensuite, choisissez la mesure qui aurait protégé le travailleur." },
  { tab: 'safety', n: 3, title: 'Sécurité générale', icon: 'securite', goal: 'Appliquer les règles', min: 60,
    lead: 'Objectif : planifier un levage, installer le camion-grue et l’utiliser selon les règles de sécurité.',
    voice: "Étape 3 : la sécurité générale. Objectif : planifier un levage, installer le camion-grue de façon stable, et l'utiliser selon les règles. Chaque vignette présente un risque, puis les règles qui le contrôlent." },
  { tab: 'discover', n: 4, title: 'Le camion-grue', icon: 'grue', goal: 'Connaître ses pièces', min: 25,
    lead: 'Objectif : nommer les pièces du camion-grue, savoir à quoi elles servent et voir leurs mouvements.',
    voice: "Étape 4 : le camion-grue. Choisissez une pièce dans la liste : elle s'allume sur le modèle. Utilisez les boutons de mouvement pour déployer les stabilisateurs, tourner la grue, lever les flèches et descendre le crochet." },
  { tab: 'signals', n: 5, title: 'Signaux et communication', icon: 'signaux', goal: 'Guider l’opérateur', min: 30,
    lead: 'Objectif : faire et reconnaître les signaux à bras normalisés, et guider l’opérateur par radio.',
    voice: "Étape 5 : les signaux et la communication. Touchez un signal pour voir le geste et lire sa description. Faites le geste debout, avec le groupe. Ensuite, faites le quiz des signaux." },
  { tab: 'synth', n: 6, title: 'Révision', icon: 'synthese', goal: 'Réviser et se préparer', min: 25,
    lead: "Objectif : réviser toute la matière et retenir les règles d'or avant la pratique. Seuil de réussite : 80 %.",
    voice: "Étape 6 : la révision. Faites le quiz de révision. Ensuite, relisez les règles d'or et vérifiez si vous êtes prêt pour la pratique sur un vrai camion-grue." },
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
    path: 'Faites les étapes dans l\'ordre. Chaque étape s\'ouvre quand la précédente est terminée. Activez la narration pour vous guider.',
    start: 'Commencer l\'étape 1' },
  { id: 'connais', t: 'Je connais déjà', d: 'J\'ai déjà utilisé un camion-grue.',
    path: 'Chaque étape commence par son quiz. Un quiz réussi (80 %) termine l\'étape. Si vous échouez, lisez les vignettes, puis refaites le quiz.',
    start: 'Faire le quiz de l\'étape 1' },
  { id: 'experimente', t: 'Je suis expérimenté', d: 'J\'utilise un camion-grue depuis plusieurs années.',
    path: 'Faites d\'abord le quiz de révision sur toute la matière. Si vous le réussissez (80 %), toutes les étapes s\'ouvrent. Revoyez ensuite les sujets de votre choix.',
    start: 'Faire le quiz de révision' },
  { id: 'enseignant', t: 'Je suis enseignant', d: 'J\'anime la formation en classe.',
    path: 'Toutes les étapes sont ouvertes. Les outils de l\'animateur sont dans le menu ⚙.',
    start: 'Ouvrir l\'étape 1' },
];
export const levelOf = (id) => LEVELS.find((l) => l.id === id) || null;

export const WELCOME_VOICE = "Bienvenue dans la formation sur l'opération sécuritaire d'un camion-grue. Une charge suspendue, une flèche qui tourne et un camion mal stabilisé peuvent tuer. La formation présente les lois, des accidents réels, les règles de sécurité, les pièces du camion-grue en trois dimensions et les signaux à bras.";

// ------------------------------------------------------------------ Vignettes
// t : titre ; w : mot de la vignette ; d : le risque (pourquoi) ; p : les règles (action) ;
// img : légende de l'illustration (src/illustrations.js, clé = t) ; tool : outil interactif.
export const THEORY = [
  {
    t: 'Pourquoi cette formation', w: 'Formation',
    d: "Un camion-grue lève des charges de plusieurs tonnes au-dessus du sol. Une erreur peut **renverser** le camion, faire **tomber** la charge ou **écraser** une personne.",
    p: [
      "La loi oblige l'employeur à vous **former** et à vous **superviser** avant de vous confier le camion-grue (LSST, art. 51, par. 9).",
      "Cette formation donne la **théorie**. La pratique se fait sur le camion-grue, avec votre formateur.",
      "Le **manuel du fabricant** donne les limites et les méthodes de votre grue. La loi et les normes s'appliquent aussi. Lisez le manuel et gardez-le dans le camion.",
      "Une question sans réponse ? Cherchez dans le site de la **CNESST** ou dans le texte de la loi. Vous pouvez aussi téléphoner à la CNESST.",
    ],
    img: "Trois sources de règles : la loi et les règlements, les normes CSA, le manuel du fabricant.",
  },
  {
    t: 'Diligence raisonnable', w: 'Diligence',
    d: "Après un accident, l'employeur doit **prouver** qu'il a pris toutes les précautions raisonnables. C'est la **diligence raisonnable**. Elle a 3 devoirs.",
    p: [
      "**Devoir de prévoyance** : trouver les dangers, puis les éliminer ou les contrôler. Former et superviser les travailleurs.",
      "**Devoir d'efficacité** : donner des directives claires et des méthodes de travail écrites, puis vérifier qu'elles sont appliquées. Encourager la prudence ne suffit pas.",
      "**Devoir d'autorité** : intervenir quand une règle de sécurité n'est pas respectée. L'employeur ne tolère pas un comportement dangereux.",
      "Une personne qui dirige le travail a aussi une **obligation légale** de prendre des mesures pour éviter les blessures (Code criminel, art. 217.1).",
    ],
    img: "Les 3 devoirs de la diligence raisonnable : prévoir, vérifier, intervenir.",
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
      "Autoriser seulement des **personnes qualifiées** à utiliser la grue (CSA Z150.3).",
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
    img: "Danger constaté : l'opérateur arrête, avise son supérieur, puis ils trouvent une solution ensemble.",
  },
  {
    t: 'Règlements et normes', w: 'Normes',
    d: "Plusieurs textes encadrent le camion-grue. Sur un chantier de construction, le **Code de sécurité pour les travaux de construction** s'applique.",
    p: [
      "**Code de sécurité pour les travaux de construction** (CSTC) : règles sur les appareils de levage et sur la distance des lignes électriques (CSTC, section 3.10 et art. 5.2.1).",
      "**Norme CSA Z150.3** : grues articulées. Elle donne les règles d'utilisation, d'inspection et de qualification.",
      "**Norme CSA Z150 et ASME B30.5** : grues mobiles et signaux à bras normalisés.",
      "**Manuel du fabricant** et **tableau de charge** de votre grue : ils donnent les limites exactes de votre appareil.",
    ],
    img: "Les textes à connaître : règlement (CSTC), normes (CSA Z150.3), manuel et tableau de charge.",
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
      "Tension inconnue ? Communiquez avec le **distributeur d'électricité**. Ne levez pas avant sa réponse.",
    ],
    img: "Toute la portée de la flèche reste à l'extérieur de la distance d'approche minimale.",
    tool: 'lignes',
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
    t: "Position de l'opérateur", w: 'Opérateur',
    d: "Au poste de commande, l'opérateur peut être **écrasé** entre la charge et la grue, ou entre la grue et un mur.",
    p: [
      "Choisissez un poste d'où vous **voyez la charge** pendant tout le levage.",
      "Gardez un **chemin de fuite** : pas de fossé derrière vous, pas de mur ou de véhicule contre votre dos.",
      "Ne déplacez jamais la charge **vers vous**. Ne vous placez pas entre la charge et la grue.",
      "Avec une **télécommande**, placez-vous hors de la zone de danger et sur un sol stable.",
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
      "Placez les articles **dans l'ordre de livraison** : moins de manœuvres chez le client.",
      "**Bloquez** chaque pièce instable avant de retirer les élingues. Utilisez des cales.",
      "Arrimez selon la **Norme 10 du Code canadien de sécurité** (arrimage des cargaisons). Protégez les sangles avec des **coins de protection**.",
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
      "Chaque jour, avant d'utiliser la grue, vérifiez les **commandes**, l'**arrêt d'urgence** et les **dispositifs de sécurité**.",
      "Vérifiez les **boyaux** et les **vérins**, le **niveau d'huile**, les **axes** et leurs goupilles, le **crochet** et son **linguet**.",
      "Vérifiez les **stabilisateurs**, les **flèches**, les **étiquettes** et le **tableau de charge** : lisibles et en place.",
      "Remplissez la **fiche d'inspection** : date, nom, grue, points vérifiés, commentaires, signature. Une défectuosité ? N'utilisez pas la grue.",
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
      "Les résultats sont **écrits et conservés**. Le registre suit la grue.",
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
    title: 'Opérateur écrasé à son poste de commande',
    facts: [
      "Un travailleur charge une grande **roue de moissonneuse-batteuse** avec un camion-grue à flèche articulée muni d'un manipulateur.",
      "Il se tient au **poste de commande** de la flèche, sur le côté du camion.",
      "Sa main actionne un **levier** qui amène le manipulateur **vers lui**. Le manipulateur le pousse contre le poste de commande et la flèche continue sa course.",
      "Le travailleur est **écrasé** entre la roue et le poste de commande. La CNESST met en cause la **méthode de travail**.",
    ],
    q: 'Quelle mesure aurait protégé ce travailleur ?',
    a: ["Ne jamais amener la charge vers le poste de commande et garder un chemin de fuite", "Faire le travail plus vite pour réduire l'exposition", "Porter des gants plus épais", "Monter la charge plus haut"],
    c: 0,
    e: "La charge ne doit jamais venir vers l'opérateur. Placez la charge et le poste de commande pour qu'une erreur de levier n'amène pas la charge sur vous.",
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
    a: ["Personne ne reste sur le plateau ni sous la charge pendant le levage", "Lever plus lentement", "Klaxonner avant de lever", "Utiliser une fourche plus large"],
    c: 0,
    e: "La charge peut toujours tomber. La seule protection sûre : personne sous la charge, même sur le plateau.",
    lessons: ["Personne sur le plateau pendant le déchargement.", "Vérifiez que la charge est stable sur la fourche avant de monter.", "Levez de quelques centimètres et vérifiez l'équilibre."],
  },
  {
    id: 'remorque', ref: 'Rapport d’enquête de la CNESST EN004300', year: 2020, place: 'Parc éolien de Lac-Alfred',
    title: 'Pièce basculée de la remorque',
    facts: [
      "Une équipe **démonte une grue** et charge ses pièces sur des **remorques**.",
      "Un travailleur fait le **gréage** des pièces au sol, puis il marche le long de la remorque.",
      "Une pièce de flèche, **déposée avant** sur la remorque, **bascule** et tombe.",
      "Le travailleur est **écrasé**. Le rapport met en cause la **méthode de chargement** des pièces de flèche.",
    ],
    q: 'Quelle mesure de prévention s’applique ici ?',
    a: ["Bloquer chaque pièce instable avant de retirer le gréage, et rester loin des pièces non bloquées", "Charger les pièces plus vite", "Déposer les pièces plus haut sur la remorque", "Porter un dossard plus visible"],
    c: 0,
    e: "Une pièce déposée n'est pas stable tant qu'elle n'est pas bloquée ou arrimée. Gardez la grue attachée jusqu'au blocage et restez hors de la zone de basculement.",
    lessons: ["Bloquez ou arrimez chaque pièce avant de retirer les élingues.", "Ne marchez pas le long d'une charge non bloquée.", "Planifiez l'ordre de chargement."],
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
    a: ["La charge se déplace toujours sous le crochet : placez le crochet à la verticale du centre de gravité", "Une charge lourde ne bouge pas", "Le balancier vient seulement du vent", "Deux machines rendent la charge plus stable"],
    c: 0,
    e: "Au décollage, la charge se place sous le crochet. Si le crochet est décalé, la charge part de côté et balance vers les personnes.",
    lessons: ["Placez le crochet à la verticale du centre de gravité.", "N'utilisez pas 2 machines sur une charge sans méthode écrite.", "Restez hors du trajet possible de la charge."],
  },
];

// ------------------------------------------------------------------ Signaux à bras (ASME B30.5, CSA Z150)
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
  { id: 'camion', g: 0, s: true, n: 'Camion-grue (vue d’ensemble)', d: "Le camion-grue est un camion porteur avec une grue à flèche articulée, fixée derrière la cabine. La grue lève et déplace des charges autour du camion.", r: "Le camion-grue est stable seulement sur ses stabilisateurs, sur un sol solide. Planifiez chaque levage." },
  { id: 'cabine', g: 1, s: false, n: 'Cabine', d: "La cabine sert à conduire le camion. Elle n'est pas un poste de commande de la grue.", r: "Avant de conduire, rangez la grue en position de transport et rentrez les stabilisateurs." },
  { id: 'chassis', g: 1, s: true, n: 'Châssis', d: "Le châssis porte la grue, le plateau et les essieux. Il reçoit les forces de la grue pendant le levage.", r: "Une fissure dans le châssis ou dans le support de la grue retire le camion du service." },
  { id: 'plateau', g: 1, s: false, n: 'Plateau', d: "Le plateau transporte la cargaison derrière la grue.", r: "Personne ne reste sur le plateau pendant que la grue décharge." },
  { id: 'acces', g: 1, s: true, n: 'Marchepied et poignées', d: "Le marchepied et les poignées permettent de monter sur le plateau de façon sécuritaire.", r: "Gardez 3 points d'appui. Ne sautez jamais du plateau." },
  { id: 'embase', g: 2, s: true, n: 'Base de la grue', d: "La base fixe la grue au châssis. Elle porte la couronne d'orientation et les boîtiers des stabilisateurs avant.", r: "Vérifiez les boulons de fixation et les soudures de la base pendant l'inspection." },
  { id: 'couronne', g: 2, s: true, n: 'Couronne d’orientation', d: "La couronne d'orientation permet à la colonne de tourner sur la base.", r: "Un jeu ou un bruit anormal à la rotation indique une usure. Avisez votre superviseur." },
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
// s : étape ; c : index de la bonne réponse.
export const QUIZ = [
  { s: 'theory', q: "Que doit faire l'employeur avant de vous confier le camion-grue ?", a: ["Vous informer des risques, vous former et vous superviser", "Vous remettre les clés", "Vous faire signer un formulaire seulement", "Rien si vous avez un permis de conduire"], c: 0, e: "LSST, art. 51, par. 9 : informer, former, entraîner et superviser le travailleur." },
  { s: 'theory', q: "Quels sont les 3 devoirs de la diligence raisonnable ?", a: ["Prévoyance, efficacité, autorité", "Vitesse, prudence, politesse", "Inspection, conduite, livraison", "Prévention, réparation, assurance"], c: 0, e: "Prévoir les dangers, vérifier que les règles sont appliquées, intervenir quand elles ne le sont pas." },
  { s: 'theory', q: "Encourager les employés à être prudents suffit-il au devoir d'efficacité ?", a: ["Non : il faut des directives claires, des méthodes écrites et une vérification", "Oui, si on le répète souvent", "Oui, avec une affiche", "Non, il faut seulement un superviseur"], c: 0, e: "Le devoir d'efficacité exige un système : directives, méthodes, communication, formation, supervision et évaluation." },
  { s: 'theory', q: "Quand pouvez-vous exercer le droit de refus ?", a: ["Si vous avez des motifs raisonnables de croire qu'un travail vous expose, ou expose une autre personne, à un danger", "Si la tâche est désagréable", "Si vous n'êtes pas d'accord avec votre salaire", "Seulement avec l'accord du syndicat"], c: 0, e: "LSST, art. 12. Avisez tout de suite votre supérieur immédiat (art. 15)." },
  { s: 'theory', q: "Selon la LSST, que doit faire le travailleur ?", a: ["Protéger sa santé et ne pas mettre en danger les autres personnes", "Réparer lui-même la grue", "Travailler seul pour éviter les erreurs", "Seulement respecter les heures prévues"], c: 0, e: "LSST, art. 49 : programme de prévention, protection de soi et des autres, participation à l'élimination des risques." },
  { s: 'theory', q: "Quelle norme CSA porte sur les grues articulées ?", a: ["CSA Z150.3", "CSA B167", "CSA Z94.1", "CSA W59"], c: 0, e: "CSA Z150.3 : code de sécurité des grues articulées. La norme B167 vise les ponts roulants." },
  { s: 'safety', q: "Quelle est la distance d'approche minimale d'une ligne de moins de 125 000 V ?", a: ["3 m", "1 m", "5 m", "50 cm"], c: 0, e: "CSTC, art. 5.2.1 : 3 m sous 125 000 V, 5 m jusqu'à 250 000 V, 8 m jusqu'à 550 000 V, 12 m au-delà." },
  { s: 'safety', q: "La grue est à 10 m d'une ligne, mais la flèche déployée peut l'atteindre. Est-ce sécuritaire ?", a: ["Non : la flèche ne doit pas pouvoir atteindre la distance d'approche", "Oui : le camion est à 10 m", "Oui, si l'opérateur est prudent", "Oui, si la ligne semble isolée"], c: 0, e: "C'est la portée de la flèche qui compte. Déplacez le camion ou réglez le limiteur de portée." },
  { s: 'safety', q: "Dans quel ordre sortent les stabilisateurs ?", a: ["D'abord à l'horizontale, puis les vérins descendent au sol", "D'abord les vérins, puis les bras", "Les deux en même temps, vite", "Un seul côté suffit"], c: 0, e: "Les bras sortent, puis les vérins descendent sur les patins et le calage." },
  { s: 'safety', q: "Pourquoi placer un calage sous chaque patin ?", a: ["Pour répartir la force sur une plus grande surface de sol", "Pour protéger la peinture", "Pour lever le camion plus haut", "Pour réduire le bruit"], c: 0, e: "Surface nécessaire = force ÷ capacité du sol. Plus de surface, moins de pression." },
  { s: 'safety', q: "Une force de 60 kN sur un sol de 20 N/cm². Quelle surface de calage faut-il ?", a: ["3 000 cm², environ 55 cm × 55 cm", "300 cm²", "30 cm²", "Aucune sur l'asphalte"], c: 0, e: "60 000 N ÷ 20 N/cm² = 3 000 cm²." },
  { s: 'safety', q: "Le témoin rouge du limiteur s'allume. Que pouvez-vous faire ?", a: ["Seulement les mouvements qui réduisent la charge", "Continuer lentement", "Contourner le limiteur", "Sortir les rallonges"], c: 0, e: "Rentrez les rallonges, relevez la flèche ou descendez la charge." },
  { s: 'safety', q: "Le tableau donne 2 700 kg à 8 m et 2 350 kg à 9 m. La portée est de 8,5 m. Quelle capacité utilisez-vous ?", a: ["2 350 kg", "2 525 kg", "2 700 kg", "3 000 kg"], c: 0, e: "Prenez la capacité de la portée plus grande. Ne faites pas de moyenne." },
  { s: 'safety', q: "Que se passe-t-il quand la portée augmente ?", a: ["La capacité de la grue diminue", "La capacité augmente", "Rien ne change", "La grue devient plus stable"], c: 0, e: "Comme un poids tenu bras tendu : plus la charge est loin, plus elle pèse sur la grue." },
  { s: 'safety', q: "Comment chercher une fuite hydraulique ?", a: ["Avec un carton, jamais avec la main", "Avec la main gantée", "Avec un doigt mouillé", "En serrant le boyau"], c: 0, e: "Un jet très fin peut percer la peau, même à travers un gant." },
  { s: 'safety', q: "Comment monter sur le plateau ?", a: ["Par le marchepied, avec 3 points d'appui", "Par la roue arrière", "En sautant", "Par le stabilisateur"], c: 0, e: "Utilisez les marchepieds et les poignées prévus. Gardez 3 points d'appui." },
  { s: 'safety', q: "Un travailleur reste sur le plateau pendant que vous déchargez. Que faites-vous ?", a: ["J'arrête et je le fais descendre hors de la zone", "Je lève plus haut au-dessus de lui", "Je klaxonne et je continue", "Je lève plus lentement"], c: 0, e: "Personne sous la charge. Une charge peut tomber des fourches ou des élingues." },
  { s: 'safety', q: "Avant de lever la charge au complet, que faites-vous ?", a: ["Je la lève de quelques centimètres et je vérifie l'équilibre et l'attache", "Je la lève à hauteur des yeux", "Je fais une rotation rapide", "Je sors les rallonges"], c: 0, e: "La norme CSA Z150.3 demande de vérifier l'équilibre et l'attache avant de lever plus haut." },
  { s: 'safety', q: "Qui fait l'inspection annuelle de la grue ?", a: ["Une personne qualifiée, à la demande du propriétaire", "Le conducteur, seul", "Le client", "Personne si la grue est neuve"], c: 0, e: "CSA Z150.3 : inspection complète, écrite et conservée, faite par une personne qualifiée." },
  { s: 'safety', q: "Pendant l'inspection quotidienne, le linguet du crochet est cassé. Que faites-vous ?", a: ["Je n'utilise pas le crochet et j'avise mon superviseur", "Je l'attache avec du fil", "Je l'utilise pour les charges légères", "Je continue sans rien dire"], c: 0, e: "Une défectuosité retire l'équipement du service jusqu'à la réparation." },
  { s: 'signals', q: "Qui peut donner le signal d'arrêt d'urgence ?", a: ["Toute personne", "Seulement le signaleur désigné", "Seulement le superviseur", "Seulement le client"], c: 0, e: "Un seul signaleur donne les mouvements. Toute personne peut demander l'arrêt d'urgence." },
  { s: 'signals', q: "Le signal n'est pas clair. Que fait l'opérateur ?", a: ["Il arrête et attend un signal clair", "Il devine le mouvement", "Il continue le mouvement en cours", "Il fait le mouvement inverse"], c: 0, e: "Un mouvement imprévu peut frapper le signaleur ou une autre personne." },
  { s: 'signals', q: "Pendant un guidage par radio, l'opérateur n'entend plus le signaleur. Que fait-il ?", a: ["Il arrête tous les mouvements", "Il termine le mouvement", "Il lève la charge plus haut", "Il klaxonne et continue"], c: 0, e: "Sans communication, aucun mouvement." },
];

export const QUIZ_INVITE = "Toutes les vignettes de l'étape sont vues. Faites le quiz de l'étape pour vérifier ce que vous avez retenu.";

// ------------------------------------------------------------------ Révision : règles d'or
export const GOLDEN_RULES = [
  { r: 'Inspectez la grue chaque jour et remplissez la fiche', art: { th: 'Inspection quotidienne' } },
  { r: 'Connaissez le poids et la portée avant de lever', art: { th: 'Planifier le levage' } },
  { r: 'Respectez le tableau de charge à la portée réelle', art: { th: 'Tableau de charge' } },
  { r: 'Sortez les stabilisateurs au complet, avec un calage', art: { th: 'Stabilisateurs' } },
  { r: 'Restez hors de la distance d’approche des lignes électriques', art: { th: 'Lignes électriques' } },
  { r: 'Personne sous la charge, personne sur le plateau', art: { th: 'Personne sous la charge' } },
  { r: 'Ne déplacez jamais la charge vers vous', art: { th: "Position de l'opérateur" } },
  { r: 'Ne contournez jamais le limiteur', art: { th: 'Limiteur de moment de charge' } },
  { r: 'Un seul signaleur ; arrêtez si le signal n’est pas clair', art: { sig: 'arret' } },
  { r: 'Bloquez chaque pièce avant de retirer le gréage', art: { th: 'Cargaison et arrimage' } },
].map((g, i) => ({ ...g, v: `Règle ${i + 1}. ${g.r}.` }));

export const READY = [
  { s: 'Je connais mes obligations, celles de l’employeur et le droit de refus.', tab: 'theory' },
  { s: 'Je relie chaque accident étudié à sa mesure de prévention.', tab: 'accidents' },
  { s: 'Je lis un tableau de charge et je calcule un calage.', tab: 'safety' },
  { s: 'Je connais les distances d’approche des lignes électriques.', tab: 'safety' },
  { s: 'Je nomme les pièces essentielles du camion-grue et leur rôle.', tab: 'discover' },
  { s: 'Je fais et je reconnais les signaux à bras normalisés.', tab: 'signals' },
];

export const NEXT_PATH = [
  { t: 'Pratique supervisée', d: "Sur le camion-grue, avec votre formateur : inspection, installation, levages à vide, puis avec charge." },
  { t: 'Évaluation', d: "Le formateur évalue l'inspection, l'installation, les manœuvres et la communication." },
  { t: "Autorisation de l'employeur", d: "L'employeur autorise l'opérateur pour les grues de son milieu de travail." },
  { t: 'Mise à jour', d: "Formation de rappel selon la politique de l'employeur, une nouvelle grue ou un nouvel accessoire." },
];

// Conclusion de la formation : 8 principes
export const CONCLUSION = [
  ['La sécurité d’abord', "Respectez les procédures et les consignes. En cas de doute, arrêtez."],
  ['Inspection régulière', "Inspectez avant chaque utilisation. Remplissez la fiche avec des commentaires précis."],
  ['Distance des lignes', "La grue ne doit jamais pouvoir atteindre la distance d'approche d'une ligne électrique."],
  ['Formation et qualification', "Opérateurs et signaleurs sont formés et autorisés pour leur tâche."],
  ['Communication', "Un signaleur, des signaux normalisés, une radio claire."],
  ['Urgence', "Connaissez l'arrêt d'urgence et le plan d'urgence du chantier."],
  ['Utilisation correcte', "Suivez le manuel du fabricant. Réglez les limiteurs pour chaque tâche."],
  ['Documentation', "Écrivez les inspections et les défectuosités. Informez votre superviseur."],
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
  ground: 'Mouvement bloqué : la flèche ou la charge touche un obstacle.',
  hookFar: 'Le crochet est trop loin. Placez le crochet juste au-dessus de la charge, puis descendez-le.',
  hooked: 'Charge accrochée. Levez lentement et vérifiez le témoin du limiteur.',
  released: 'Charge décrochée.',
  notDown: 'Déposez la charge au sol avant de la décrocher.',
  stop: 'Arrêt : tous les mouvements sont arrêtés.',
};
