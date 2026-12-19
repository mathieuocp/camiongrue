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

export const COURSE_TITLE = 'Utilisation sécuritaire d’un camion-grue';

// ------------------------------------------------------------------ Étapes de la formation
export const STEPS = [
  { tab: 'home', n: 0, title: 'Accueil', icon: 'accueil', goal: 'Situer la formation', lead: '' },
  // 5 sections dans l'ordre du chariot (Sécurité, la machine, Prévention, Révision), plus Signaux (propre au camion-grue).
  // Les lois et responsabilités sont les premières fiches de la section Sécurité (comme le cadre légal du chariot).
  { tab: 'safety', n: 1, title: 'Sécurité', icon: 'securite', goal: 'Reconnaître les risques', min: 90,
    lead: 'Objectif : reconnaître les situations à risque et appliquer les règles de sécurité.',
    voice: "Section 1 : la sécurité. Vous apprendrez vos obligations et celles de l'employeur. Vous apprendrez aussi à lire le tableau de charge, à calculer un calage et à décider si un levage est sécuritaire. Les vignettes du haut de l'écran ouvrent quinze thèmes. Les cinq premières sont Formation, Travailleur, Employeur, Refus et Normes. Les cinq suivantes sont Électricité, Contact, Stabilisateurs, Planifier et Capacité. Les cinq dernières sont Zone, Élingues, Position, Inspection et Plateau. Chaque vignette présente d'abord l'essentiel, puis les règles à suivre.",
    // demande 243 et demande 144 du chariot : la voix dit le mot écrit sous chaque vignette, dans l'ordre affiché ;
    // la vignette nommée s'éclaire au même moment (mot repère → titre ; recherche dans l'ordre après « vignettes du haut »)
    cards: [['formation', 'Pourquoi cette formation'], ['travailleur', 'Vos obligations'], ['employeur', "Les obligations de l'employeur"], ['refus', 'Le droit de refus'],
      ['normes', 'Règlements et normes'], ['électricité', 'Garder la distance des lignes électriques'], ['contact', 'Contact avec une ligne électrique : que faire'],
      ['stabilisateurs', 'Stabiliser le camion sur un sol ferme'], ['planifier', 'Planifier le levage'], ['capacité', 'Lever dans la capacité du tableau'],
      ['zone', 'Écarter les personnes de la zone'], ['élingues', 'Choisir et placer les élingues'], ['position', 'Se placer hors du trajet de la charge'], ['inspection', 'Inspecter la grue chaque jour'], ['plateau', 'Monter sur le plateau et arrimer']] },
  { tab: 'discover', n: 2, title: 'Le camion-grue', icon: 'grue', goal: 'Connaître ses pièces', min: 20,
    lead: 'Objectif : identifier les pièces du camion-grue et leur rôle dans la sécurité.',
    voice: "Section 2 : le camion-grue. Choisissez une pièce dans la liste : elle s'allume sur le modèle. Les boutons de mouvement sortent les stabilisateurs, tournent la grue, lèvent les flèches, sortent les rallonges et descendent le crochet." },
  { tab: 'accidents', n: 3, title: 'Prévention', icon: 'enquete', goal: 'Retenir les méthodes sécuritaires', min: 25,
    lead: 'Objectif : reconnaître une situation dangereuse, puis retenir la méthode de travail sécuritaire.',
    voice: "Section 3 : la prévention. Chaque situation vient d'un rapport d'enquête de la CNESST. Chaque film montre une situation dangereuse, puis la méthode de travail sécuritaire. Lisez ensuite ce qui s'est passé, puis répondez à la question." },
  { tab: 'signals', n: 4, title: 'Signaux', icon: 'signaux', goal: 'Guider le grutier', min: 30,
    lead: 'Objectif : reconnaître et donner les signaux de levage normalisés.',
    voice: "Section 4 : les signaux et la communication. Touchez un signal pour voir le geste et lire sa description. Pratiquez ensuite le geste debout, avec le groupe, puis faites le quiz des signaux." },
  { tab: 'synth', n: 5, title: 'Révision', icon: 'synthese', goal: 'Réviser et se préparer', min: 20,
    lead: 'Objectif : vérifier vos connaissances et vous préparer à la pratique supervisée.',
    voice: "Section 5 : la révision. Faites d'abord le quiz de révision. Relisez ensuite les règles d'or et vérifiez si vous êtes prêt pour la pratique sur un vrai camion-grue." },
  // pratique : à part des étapes de théorie (pas de numéro), toujours ouverte
  { tab: 'grue', practice: true, title: 'Simulateur', icon: 'manette', goal: 'Appliquer les règles',
    obj: 'Objectif : appliquer les règles de sécurité dans des situations de travail.',
    // page d'entrée (demande 266, comme le chariot) : la voix présente les 4 cartes dans l'ordre
    voice: "Section Simulateur. Objectif : appliquer les règles de sécurité dans des situations de travail. La manœuvre d'un vrai camion-grue s'apprend avec votre formateur. Regardez d'abord la démonstration d'une mission : la grue fait seule la mission, et la voix explique chaque geste. Faites ensuite la découverte du simulateur : elle présente l'écran et les commandes, puis elle ouvre le premier défi. Faites les défis dans l'ordre, du plus simple au plus difficile. Vous pouvez aussi passer à la pratique libre. La pratique libre compte les écarts et présente un bilan à la fin." },
];
export const THEORY_STEPS = 5;
export const stepOf = (tab) => STEPS.find((s) => s.tab === tab);

// Niveaux d'expérience (choix à l'accueil). Le contenu est le même pour tous : seuls le chemin
// et l'accompagnement changent (comme le simulateur de chariot élévateur).
export const LEVELS = [
  { id: 'decouvre', t: 'Je découvre', d: 'Commencez par la section 1, une section à la fois.', badge: '1',
    path: 'Vous suivez les sections dans l\'ordre. Chaque section s\'ouvre quand la précédente est terminée.',
    start: 'Débuter' },
  { id: 'experimente', t: 'J\'utilise déjà', d: 'Commencez par le test de classement.', badge: '✓',
    path: 'Vous faites d\'abord un test de 32 questions sur toute la matière, puis le quiz des pièces. Vous revoyez ensuite seulement les notions manquées.',
    start: 'Débuter le test' },
  // anciens choix (postes qui les ont gardés en mémoire) : « Je connais déjà » suit « J'utilise déjà »
  { id: 'connais', hidden: true, t: 'J\'utilise déjà', d: '',
    path: 'Vous faites d\'abord un test de 32 questions sur toute la matière, puis le quiz des pièces. Vous revoyez ensuite seulement les notions manquées.',
    start: 'Débuter le test' },
  { id: 'enseignant', hidden: true, t: 'Je suis formateur', d: 'J\'anime la formation en classe.',
    path: 'Toutes les sections sont ouvertes. Les outils du formateur sont dans le menu des réglages.',
    start: 'Débuter' },
];
export const levelOf = (id) => LEVELS.find((l) => l.id === id) || null;

export const WELCOME_VOICE = "Bienvenue dans la formation sur l'utilisation sécuritaire d'un camion-grue. Le camion-grue lève des charges de plusieurs tonnes, parfois près des lignes électriques et des personnes. Cette formation présente les règles pour lever une charge en sécurité. Ses cinq sections traitent de la sécurité, des pièces du camion-grue, de la prévention, des signaux et de la révision. Dans le simulateur, vous appliquerez ensuite ces règles dans une cour virtuelle. La pratique sur un vrai camion-grue se fait avec votre formateur.";
// Accueil (demande 234, comme le chariot) : pendant la présentation lue, chaque section nommée s'éclaire dans le menu
// (mot repère du texte → onglet), dans l'ordre du texte.
// Réglages, choix de la voix : phrase d'essai (enregistrée comme les autres)
export const VOICE_TEST = "Bienvenue dans la formation sur l'utilisation sécuritaire d'un camion-grue.";
export const HOME_MARKS = [['de la sécurité', 'safety'], ['pièces', 'discover'], ['prévention', 'accidents'], ['signaux', 'signals'], ['révision', 'synth'], ['simulateur', 'grue']];

// ------------------------------------------------------------------ Vignettes
// t : titre ; w : mot de la vignette ; d : le risque (pourquoi) ; p : les règles (action) ;
// img : légende de l'illustration (src/illustrations.js, clé = t) ; tool : outil interactif.
export const THEORY = [
  {
    t: 'Pourquoi cette formation', w: 'Formation',
    d: "Un camion-grue lève des charges de plusieurs tonnes. Au-delà de ses limites, la flèche peut **toucher une ligne électrique**, le camion peut **se renverser** ou la charge peut **tomber**. Cette formation donne la théorie, puis la pratique se fait sur le camion-grue avec votre formateur.",
    p: [
      "**Diligence raisonnable** : l'employeur prévoit les dangers, vérifie que les méthodes sont appliquées et intervient au besoin.",
      "**Personne qui dirige le travail** : elle prend les mesures raisonnables pour protéger son équipe (Code criminel, art. 217.1).",
      "**La CNESST** fait respecter la **Loi sur la santé et la sécurité du travail** et ses règlements (LSST, RSST, CSTC). Ses inspecteurs peuvent **arrêter des travaux** qui présentent un danger (LSST, art. 186).",
    ],
    r: "Respectez en même temps la loi, les normes et le manuel du fabricant.",
    img: "Les règles viennent de trois sources : la loi et ses règlements, les normes et le manuel du fabricant.",
  },
  {
    t: 'Vos obligations', w: 'Travailleur',
    d: "La loi demande au travailleur de protéger sa propre sécurité et celle des autres personnes (LSST, art. 49).",
    p: [
      "**Protégez** votre santé, votre sécurité et votre intégrité physique.",
      "**Veillez** à la sécurité des autres personnes, sur le lieu de travail et autour de la zone de levage.",
      "**Participez** au repérage des risques du lieu de travail et à leur élimination.",
      "**Lisez** le programme de prévention qui s'applique à votre travail.",
    ],
    r: "Protégez votre sécurité et celle des personnes autour de la zone de levage.",
    img: "La personne au poste de commande protège sa sécurité et celle des personnes autour du camion-grue.",
  },
  {
    t: "Les obligations de l'employeur", w: 'Employeur',
    d: "La loi oblige l'employeur à prendre les **mesures nécessaires** pour protéger la santé et la sécurité du travailleur (LSST, art. 51).",
    p: [
      "**Formation** : l'employeur informe le travailleur des risques, puis il le forme et le supervise (LSST, art. 51, par. 9).",
      "**Équipement** : il fournit une grue sécuritaire, inspectée et entretenue (LSST, art. 51, par. 7).",
      "**Méthodes de travail** : il organise le travail de façon sécuritaire (LSST, art. 51, par. 3).",
      "**Autorisation** : hors chantier, il autorise seulement une personne formée et évaluée sur ce camion-grue (CSA Z150.3).",
      "**Chantier de construction** : la Commission de la construction du Québec exige un certificat de compétence, par exemple celui de grutier. Pour certaines grues, elle accepte aussi une qualification plus restreinte, appelée « camion-flèche ».",
    ],
    r: "Utilisez le camion-grue seulement si l'employeur vous a formé et autorisé.",
    img: "L'employeur forme le travailleur, fournit une grue sécuritaire et organise une méthode de travail.",
  },
  {
    t: 'Le droit de refus', w: 'Refus',
    d: "Un travail peut présenter un danger pour vous ou pour une autre personne. Si vous avez des motifs raisonnables de le croire, vous avez le **droit de refuser** ce travail (LSST, art. 12).",
    p: [
      "**Avisez tout de suite** votre supérieur immédiat et expliquez-lui le danger (LSST, art. 15).",
      "**Restez disponible** sur place : votre employeur peut vous confier une autre tâche pendant l'analyse.",
      "**Démarche de prévention** : le droit de refus sert à analyser la situation et à trouver une méthode sécuritaire.",
      "**Exemple** : la grue est trop près d'une ligne électrique et le limiteur de portée est en panne. Dans ce cas, vous pouvez refuser de lever la charge.",
    ],
    r: "Devant un danger, arrêtez le travail et avisez tout de suite votre supérieur immédiat.",
    img: "Devant un danger, la personne au poste de commande arrête le travail et avise son supérieur immédiat. Ensemble, ils trouvent une solution.",
  },
  {
    t: 'Règlements et normes', w: 'Normes',
    d: "Le règlement qui s'applique dépend du lieu de travail. Sur un chantier de construction, c'est le **Code de sécurité pour les travaux de construction**. Ailleurs, dans une cour ou chez un client, c'est le **Règlement sur la santé et la sécurité du travail**.",
    p: [
      "**Le Code de sécurité pour les travaux de construction** encadre les appareils de levage. Il fixe aussi les distances à garder des lignes électriques (CSTC, section 3.10 et art. 5.2.1).",
      "**Le Règlement sur la santé et la sécurité du travail** (RSST) s'applique hors des chantiers. Il fixe les règles générales des lieux de travail.",
      "**Grues articulées** : deux normes portent sur leur utilisation, leur inspection et la qualification des personnes (CSA Z150.3 et ASME B30.22).",
      "**Grues mobiles** : deux autres normes donnent, entre autres, les signaux à bras (CSA Z150 et ASME B30.5).",
      "**Le manuel du fabricant et le tableau de charge** donnent les limites exactes de votre camion-grue.",
    ],
    r: "Suivez le CSTC sur un chantier, le RSST ailleurs, et le manuel du fabricant.",
    img: "Les textes à connaître : règlements (CSTC, RSST), normes (CSA, ASME), manuel et tableau de charge.",
  },
];
export const SAFETY = [
  {
    id: 'Lignes électriques', t: 'Garder la distance des lignes électriques', w: 'Électricité', fig: 'Lignes électriques',
    d: "Un contact ou un **arc électrique** avec une ligne met le camion-grue sous tension. Le courant peut alors **traverser la personne au poste de commande** et toute personne qui touche le camion-grue.",
    p: [
      "**Respectez la distance d'approche minimale**, qui dépend de la tension (CSTC, art. 5.2.1). Elle est de **3 m** sous 125 000 V et de **5 m** jusqu'à 250 000 V. Elle passe à **8 m** jusqu'à 550 000 V et à **12 m** au-delà. Hors d'un chantier, par exemple chez un client, gardez les mêmes distances : le risque d'électrisation est le même partout.",
      "**Si la tension est inconnue**, appelez le **distributeur d'électricité**, par exemple Hydro-Québec, avant de lever. Il connaît la tension et peut couper la ligne.",
      "**Placez le camion-grue** pour que la flèche reste hors de la distance d'approche, même toute déployée. Elle garde ainsi cette distance, même après une fausse manœuvre.",
      "**Sinon, réglez le limiteur de portée** en hauteur, en portée et en rotation. Il arrête la flèche avant la distance d'approche. Vérifiez-le **à vide et lentement**.",
      "**Gardez les yeux sur la ligne** : le limiteur ne détecte pas les fils. Il arrête la flèche seulement aux limites que vous avez réglées.",
    ],
    r: "Gardez toute la grue hors de la distance d'approche minimale des lignes électriques.",
    img: "La flèche toute déployée reste à l'extérieur de la distance d'approche minimale de la ligne.",
    tool: 'lignes',
  },
  {
    t: 'Contact avec une ligne électrique : que faire', w: 'Contact', fig: 'Contact avec une ligne électrique : que faire',
    d: "Après un contact, le camion-grue, la charge et le sol autour restent **sous tension**. Le courant circule dans le sol et peut traverser toute personne qui touche le camion-grue ou marche à proximité.",
    p: [
      "**Si vous êtes sur le camion-grue, restez-y** sans toucher le sol. Une main sur le camion et un pied au sol font passer le courant par votre corps. Si la grue répond, éloignez la flèche de la ligne.",
      "**Faites reculer tout le monde loin du camion-grue, de la charge et des câbles**. Ne laissez personne s'approcher du camion ni le toucher.",
      "**Appelez le 911 et le distributeur d'électricité**, puis attendez que la ligne soit **hors tension**.",
      "**Quittez le camion seulement en cas d'absolue nécessité**, par exemple un feu. Sautez alors **pieds joints**, loin de la machine. Par les marches, vous toucheriez la grue et le sol en même temps.",
      "**Éloignez-vous ensuite à petits pas**, les pieds rapprochés. Un grand pas fait passer le courant d'un pied à l'autre. Si vous êtes au sol avec la télécommande, éloignez-vous aussi à petits pas.",
    ],
    r: "Après un contact, restez sur le camion-grue et faites reculer tout le monde.",
    img: "La personne aux commandes reste sur le camion-grue. Les autres personnes restent loin du camion-grue, de la charge et des câbles. En cas de feu, la personne saute pieds joints, puis s'éloigne à petits pas.",
  },
  {
    id: 'Stabilisateurs et calage', t: 'Stabiliser le camion sur un sol ferme', w: 'Stabilisateurs', fig: 'Stabilisateurs',
    d: "Le camion-grue s'appuie sur ses stabilisateurs. Si un stabilisateur reste rentré ou si le sol cède sous un patin, le camion peut **se renverser**. Pendant la sortie, un stabilisateur peut aussi **coincer un pied**.",
    p: [
      "**Vérifiez le sol** : une tranchée, un fossé ou une cavité peuvent céder. Un remblai frais, fait de terre rapportée récemment, peut aussi céder. Restez **loin du bord**.",
      "**Placez un calage** sous chaque patin. Pour trouver sa surface, **divisez la force sur le patin par la capacité du sol**. Le calage répartit la force sur une plus grande surface.",
      "**Sortez les stabilisateurs au complet**, des **deux côtés** : d'abord les bras à l'horizontale, puis les vérins vers le bas. Le tableau de charge vaut seulement pour cette position. Mettez ensuite le camion-grue **de niveau** : un camion penché est moins stable.",
      "**Restez loin des stabilisateurs** pendant leur sortie. Un stabilisateur peut coincer un pied.",
      "**Avant de déplacer le camion-grue**, rangez la grue, puis rentrez les stabilisateurs. Sans stabilisateurs, la grue dépliée peut renverser le camion.",
    ],
    r: "Sortez les stabilisateurs au complet sur un sol ferme, avec un calage sous chaque patin.",
    img: "Vue de l'arrière : le bras sort à l'horizontale, puis le vérin descend sur le patin et le calage.",
    tool: 'calage',
  },
  {
    t: 'Planifier le levage', w: 'Planifier', fig: 'Planifier le levage',
    d: "Planifiez le levage avant de commencer, sans **improviser**. Une décision prise à la dernière minute peut mener à une surcharge ou à un renversement.",
    p: [
      "**Calculez le poids total** : charge, moufle, élingues et accessoires. La grue porte tout ce qui pend sous la tête de flèche.",
      "**Mesurez la portée** au point de prise et au point de dépôt. Vérifiez ensuite le tableau de charge pour ces deux portées. Une charge permise au point de prise peut dépasser la capacité au dépôt.",
      "**Rapprochez le camion-grue** de la charge et du dépôt : plus la portée est courte, plus la capacité est grande.",
      "**Respectez la vitesse de vent maximale** du fabricant. Mesurez le vent avec un **anémomètre**, à la hauteur du travail (CSTC, art. 2.15.1). Le vent souffle plus fort en hauteur, et un grand panneau léger prend le vent comme une **voile**.",
      "**Arrêtez le levage** pendant les rafales ou un orage. Une rafale fait balancer la charge, et la foudre peut frapper la flèche.",
    ],
    r: "Avant de lever, connaissez le poids total, la portée de prise et celle du dépôt.",
    img: "Avant de lever, vous connaissez le poids, la portée au point de prise et la portée au point de dépôt.",
  },
  {
    id: 'Capacité et limiteur', t: 'Lever dans la capacité du tableau', w: 'Capacité', fig: 'Tableau de charge',
    d: "Plus la charge est **loin** du camion, plus la capacité de la grue est **faible**. Une charge permise près du camion-grue peut devenir une **surcharge** au bout de la flèche.",
    p: [
      "**Lisez la capacité dans le tableau de charge**, à la **portée réelle**. Ses capacités valent seulement avec les stabilisateurs sortis comme le tableau l'indique.",
      "**Entre deux portées du tableau**, prenez la capacité de la **portée la plus longue**. Cette capacité est la plus faible, donc la plus sûre.",
      "**Gardez le limiteur de moment de charge actif** en tout temps : sans lui, rien ne bloque une surcharge. S'il est défectueux, mettez la grue hors service.",
      "**Surveillez les témoins du limiteur**. Au vert, la charge reste dans la capacité. Au jaune, la charge approche de la capacité : ralentissez. Le manuel du fabricant donne le seuil de chaque témoin.",
      "**Au rouge**, le limiteur bloque les mouvements qui éloignent ou montent la charge. **Descendez alors la charge avec le treuil** : ce mouvement garde la même portée.",
    ],
    r: "Lisez la capacité à la portée réelle et gardez toujours le limiteur actif.",
    img: "La capacité diminue quand la portée augmente.",
    tool: 'tableau',
  },
  {
    id: 'Zone de danger et personnes', t: 'Écarter les personnes de la zone', w: 'Zone', fig: 'Zone de travail et ÉPI',
    d: "La **zone de danger** couvre tout l'espace que la flèche, le crochet et la charge peuvent atteindre. Une charge qui **glisse** tombe tout droit sur ce qui se trouve dessous.",
    p: [
      "**Gardez tout le monde hors de la zone sous la charge suspendue** (CSTC, art. 3.10.4). Une charge peut glisser à tout moment, du décollage jusqu'au dépôt.",
      "**Délimitez la zone** avec des cônes, des balises ou un ruban : les personnes y entrent seulement avec votre accord. Pendant le déchargement, gardez aussi le **plateau** dégagé : il se trouve sous le trajet de la charge.",
      "**Dirigez toujours la charge à l'écart des personnes** (CSTC, section 3.10). Pour la guider, restez au sol et tenez un câble de guidage.",
      "**Levez seulement du matériel** avec le crochet et la fourche.",
      "**Portez votre équipement de protection** : casque, bottes, gants, lunettes et dossard haute visibilité. Le dossard vous rend visible du poste de commande.",
    ],
    r: "Gardez tout le monde hors de la zone sous la charge, et délimitez-la.",
    img: "Vue de dessus : la zone de danger couvre la rotation complète de la flèche. Des cônes la délimitent.",
  },
  {
    id: 'Élingues et accessoires', t: 'Choisir et placer les élingues', w: 'Élingues', fig: 'Élingues et accessoires',
    d: "Une **élingue** relie la charge au crochet. Si elle est usée ou mal placée, elle peut **se rompre** ou laisser **glisser** la charge.",
    p: [
      "**Inspectez l'élingue** avant chaque usage : coupure, usure, fils cassés, maillon déformé ou nœud. Une élingue abîmée peut se rompre sous la charge.",
      "**Lisez la capacité** sur l'étiquette avant de lever. Retirez du service toute élingue dont l'étiquette est absente ou illisible.",
      "**Gardez un angle d'au moins 45°** avec l'horizontale, idéalement 60°. À 30°, chaque élingue porte **toute la charge**. Sous 45°, prenez des élingues plus longues ou une **poutre d'écartement**.",
      "**Protégez les arêtes vives** avec des coins de protection. Une arête vive coupe l'élingue.",
      "**Avec une fourche à palettes**, centrez la charge et gardez la fourche de niveau. Une charge décentrée ou inclinée glisse des fourches.",
      "**Placez le crochet à la verticale** d’une charge libre au sol. Soulevez-la d’**environ 15 cm** et vérifiez l’équilibre (CSA Z150.3). Si elle glisse, elle tombe de très bas.",
    ],
    r: "Inspectez chaque élingue, lisez sa capacité et gardez un angle d'au moins 45°.",
    img: "Plus l'angle des élingues est petit, plus la force dans chaque élingue est grande.",
  },
  {
    id: "Position de l'opérateur et dépôt", t: 'Se placer hors du trajet de la charge', w: 'Position', fig: 'Position du grutier',
    d: "Au poste de commande, une charge qui revient vers vous peut vous **coincer** contre la grue. Si vous **perdez le dépôt de vue**, vous perdez aussi de vue les personnes et les fils autour.",
    p: [
      "**Déplacez toujours la charge en l’éloignant de vous**. Une erreur de levier envoie alors la charge loin de vous.",
      "**Choisissez un poste** d'où vous **voyez la charge** pendant tout le levage, avec un **chemin de fuite** libre. Si la charge revient vers vous, vous pouvez vous éloigner.",
      "**Avec une télécommande**, restez hors de la zone de danger, sur un sol stable. Si la charge balance ou tombe, elle reste loin de vous.",
      "**Si le dépôt est hors de vue**, travaillez avec un **signaleur qualifié** : il voit ce que vous ne voyez pas.",
      "**Posez la charge sur des madriers**, sur une surface stable et de niveau. Les madriers laissent la place pour retirer les élingues. Sur un **toit**, vérifiez d'abord la capacité de la structure : un toit trop faible peut céder sous la charge.",
    ],
    r: "Déplacez la charge en l'éloignant de vous et gardez un chemin de fuite libre.",
    img: "Vue de dessus : la personne au poste de commande voit la charge et garde un chemin libre derrière elle.",
  },
  {
    id: 'Inspection et entretien', t: 'Inspecter la grue chaque jour', w: 'Inspection', fig: 'Inspection quotidienne',
    d: "Un boyau fissuré ou un crochet déformé peut **céder sans avertir**. Une commande coincée peut garder la grue en mouvement. L'huile sous pression peut **percer la peau**.",
    p: [
      "**Chaque jour d'utilisation, essayez** les commandes, l'**arrêt d'urgence** et le **limiteur** de moment de charge. Vérifiez aussi les boyaux, les vérins, les axes, le crochet, le **linguet** et l'**extincteur** (CSTC, art. 2.15.1 et annexe 9).",
      "**Remplissez la fiche d'inspection**. Si vous trouvez une défectuosité, mettez la grue hors service et avisez votre supérieur immédiat.",
      "**Cherchez les fuites avec un carton**, les mains à distance du boyau. Si de l’huile pénètre sous la peau, allez tout de suite à l’**hôpital**.",
      "**Inspection périodique** : une **personne qualifiée** inspecte la structure aux intervalles prévus par le fabricant (CSTC, art. 2.15.1). Les fissures de la structure se voient mal à l'inspection quotidienne. Le **registre** reste avec la grue.",
    ],
    r: "Chaque jour, essayez l'arrêt d'urgence et le limiteur, puis remplissez la fiche.",
    img: "Points de l'inspection quotidienne, du crochet aux stabilisateurs.",
  },
  {
    id: 'Plateau : accès et arrimage', t: 'Monter sur le plateau et arrimer', w: 'Plateau', fig: 'Accès au plateau',
    d: "En montant sur le plateau ou en descendant, une personne peut **glisser et tomber**. Une pièce mal bloquée peut aussi **basculer** sur le plateau ou tomber sur la route.",
    p: [
      "**Gardez trois points d'appui** sur le marchepied et les poignées pour monter sur le plateau et en descendre. Si un pied glisse, les mains vous retiennent.",
      "**Attendez l’arrêt complet** de la grue avant de monter sur le plateau. Une grue en mouvement peut vous heurter ou vous coincer.",
      "**Répartissez la charge** et placez les articles dans l'**ordre de livraison**. Vous déchargez ainsi chaque article sans déplacer les autres.",
      "**Bloquez chaque pièce instable** avant de retirer les élingues. Sinon, la pièce peut basculer quand l'élingue se relâche.",
      "**Arrimez la cargaison** selon la **Norme 10** du Code canadien de sécurité. Une pièce mal arrimée peut tomber sur la route.",
    ],
    r: "Gardez trois points d'appui pour monter et arrimez la cargaison selon la Norme 10.",
    img: "Pour monter, la personne garde trois points d'appui. Sur le plateau, les pièces sont bloquées et arrimées.",
  },
];
// ------------------------------------------------------------------ Tableau de charge (exemple)
// Exemple pour la formation, cohérent avec le modèle 3D. Ce n'est pas le tableau d'une vraie grue.
export const LOAD_CHART = {
  title: 'Exemple de tableau de charge',
  note: 'Exemple pour la formation, avec les stabilisateurs sortis au complet des deux côtés. Sur une vraie grue, utilisez seulement le tableau de son fabricant.',
  rows: [[3, 7200], [4, 5600], [5, 4500], [6, 3700], [7, 3150], [8, 2700], [9, 2350], [10, 2050], [11, 1800]],
};
// capacité à la portée r : celle de la portée du tableau égale ou plus grande (jamais de moyenne)
export function capacityAt(r) {
  const row = LOAD_CHART.rows.find(([m]) => m >= r - 1e-6);
  return row ? row[1] : 0;
}
// Plaque de capacité du poste de commande : portée maximale (flèches à l'horizontale) et capacité selon le
// nombre de rallonges sorties. Portées tirées du modèle 3D (flèches 4,6 m ; 4 rallonges de 1,55 m).
// Chaque rallonge sortie allonge la portée : la charge permise diminue.
export const EXT_STAGES = [0, 1, 2, 3, 4].map((n) => {
  const r = Math.round((4.62 + n * 1.55) * 10) / 10;
  return { n, r, kg: capacityAt(r) };
});
// Masses de l'exemple (schéma « Poids sur les stabilisateurs ») : camion porteur (centre de gravité en x,
// repère du camion), colonne et flèches de la grue. Valeurs de formation, pas celles d'un vrai camion-grue.
export const STAB_MASS = { truck: 9000, truckX: -1.0, column: 900, boom: 1100 };

// ------------------------------------------------------------------ Études d'accidents (CNESST)
// Résumés de rapports d'enquête publics de la CNESST. q : question ; a : choix (c = bonne réponse) ;
// e : explication ; lessons : mesures de prévention.
// Ordre (demande 264) : le risque le plus grave d'abord (électrisation), puis les cas de camion-grue, puis ceux d'autres grues.
export const ACCIDENTS = [
  {
    // Faits tirés du communiqué de la CNESST et du rapport ED004204 (RAP1242925). Le rapport complet n'a pas pu
    // être lu ici : faire valider les faits par le formateur.
    id: 'ligne', ref: 'Rapport d’enquête de la CNESST EN004204', year: 2018, place: 'La Rédemption',
    title: 'Décharger près de lignes électriques',
    risk: 'Risque : électrisation',
    facts: [
      "Un travailleur livre des **matériaux de construction** à un chantier résidentiel avec un camion-grue.",
      "Il décharge le camion avec la grue articulée **directement sous des lignes électriques**. Ces lignes sont sous tension.",
      "La flèche **touche une ligne** d'Hydro-Québec, et le **courant** traverse le camion-grue jusqu'au travailleur.",
      "La CNESST met en cause le déchargement sous les lignes. Elle relève aussi une **supervision** et une **formation** insuffisantes pour le travail près des lignes.",
    ],
    q: 'Quelle mesure aurait protégé ce travailleur ?',
    a: [
      "Placer le camion pour que la flèche, même toute déployée, reste hors de la distance d'approche",
      "Décharger plus lentement, avec un collègue qui surveille la flèche",
      "Porter des gants isolants pour actionner les leviers de la grue",
      "Utiliser la télécommande pour rester plus loin du camion",
    ],
    c: 0,
    e: "Un collègue, des gants ou une télécommande n'arrêtent pas un courant à haute tension. La position du camion, choisie avant de lever, vous protège. La flèche reste hors de la distance d'approche, même après une erreur de mouvement.",
    lessons: ["Placez le camion-grue pour que la flèche, même toute déployée, reste hors de la distance d'approche.", "Avant de lever, appelez le distributeur d'électricité si la tension est inconnue. Appelez-le aussi si le travail doit se faire plus près. Il peut alors mettre la ligne hors tension.", "Après un contact, ne touchez jamais le camion et le sol en même temps. Le courant passerait par votre corps.", "Faites reculer tout le monde loin du camion-grue, de la charge et des câbles. Le sol autour reste sous tension."],
  },
  {
    id: 'fourches', ref: 'Rapport d’enquête de la CNESST EN004130', year: 2016, place: 'Livraison de matériaux',
    title: 'Décharger un paquet avec une fourche à palettes',
    risk: 'Risque : chute de la charge',
    facts: [
      "Un camion-grue livre des **matériaux de construction**. Le travailleur commande la grue articulée avec une **télécommande**. Il lève un paquet avec une **fourche à palettes**.",
      "Pendant le levage, il reste **debout sur le plateau** du camion, **sous la charge**.",
      "À environ **7,9 m** au-dessus du plateau, le paquet **accroche le mât** de la grue. Il **tombe** en partie sur le travailleur.",
      "La CNESST retient deux causes : la chute du paquet et la position du travailleur **sous la charge**.",
    ],
    q: 'Quelle règle aurait protégé ce travailleur ?',
    a: [
      "Commander la grue du sol, hors du plateau et de l'espace sous la charge",
      "Lever le paquet plus lentement pour qu'il reste stable sur la fourche",
      "Surveiller le paquet de près pendant tout le levage",
      "Lever le paquet assez haut pour qu'il passe loin au-dessus du travailleur",
    ],
    c: 0,
    e: "Une charge peut glisser des fourches ou accrocher la grue à tout moment, même à basse vitesse. Aucun travailleur ne doit se tenir sous une charge (CSTC, art. 3.10.4).",
    lessons: ["Avec une télécommande, restez au sol, hors du plateau et de l'espace sous la charge.", "Pendant le déchargement, gardez le plateau libre de toute personne : il se trouve sous le trajet de la charge.", "Levez la charge d'environ 15 cm, puis vérifiez qu'elle est stable sur la fourche."],
  },
  {
    id: 'poste', ref: 'Rapport d’enquête de la CNESST EN004136', year: 2016, place: 'Amos',
    // titre : la situation de travail, sans nommer l'événement ni donner la réponse (le titre précède la question)
    title: 'Charger une pièce depuis le poste de commande',
    risk: 'Risque : coincement',
    facts: [
      "Un travailleur charge une grande **roue de moissonneuse-batteuse** avec un camion-grue. La grue articulée porte un manipulateur, un accessoire qui saisit la roue.",
      "Le travailleur se tient au **poste de commande**, sur le côté du camion.",
      "Il actionne un **levier** qui ramène le manipulateur **vers lui**. Le manipulateur le pousse, et la **flèche articulée le coince** contre le poste.",
      "La CNESST met en cause la **méthode de travail**.",
    ],
    q: 'Quelle mesure aurait protégé ce travailleur ?',
    a: [
      "Placer le poste et la charge pour que la charge s'éloigne toujours de lui",
      "Actionner les leviers plus lentement quand la charge est près de lui",
      "Garder une main sur l'arrêt d'urgence pendant tout le mouvement de la grue",
      "Demander à un collègue de guider la roue avec les mains",
    ],
    c: 0,
    e: "Un mouvement de levier est rapide, même à basse vitesse : la main atteint l'arrêt d'urgence trop tard. Choisissez une méthode où la charge s'éloigne toujours de vous : une erreur de levier l'éloigne alors de vous.",
    lessons: ["Déplacez toujours la charge en l’éloignant de vous et gardez un chemin de fuite derrière vous.", "Apprenez le sens de chaque levier à vide, avant de lever une charge."],
  },
  {
    // Cahier du participant camion-grue, p. 18 et 19 (rapport de la CNESST sur l'accident de Coffrages Synergy).
    // L'accident a eu lieu avec une grue à tour ; la leçon sur l'élingage vaut pour le camion-grue.
    id: 'elingues', ref: 'Rapport d’enquête de la CNESST (Coffrages Synergy)', year: null, place: 'Chargement de panneaux de coffrage',
    title: 'Élinguer solidement une pile de panneaux',
    risk: 'Risque : chute de la charge',
    facts: [
      "Un travailleur charge des **panneaux de coffrage** sur une semi-remorque à plateau. Une **grue à tour** lève et déplace la charge.",
      "La charge compte **huit panneaux** en pile. Elle est attachée avec **deux élingues synthétiques**, c'est-à-dire des courroies.",
      "Pendant la descente, une élingue **glisse** et la charge **tombe** sur le plateau. La charge tourne, et deux panneaux sont **projetés** sur le travailleur.",
      "La CNESST met en cause la **méthode d'élingage**, inappropriée et approximative. La manutention des panneaux en pile était aussi mal gérée sur le chantier.",
    ],
    q: 'Pourquoi la charge est-elle tombée ?',
    a: [
      "Les élingues étaient mal placées : une élingue a glissé de la pile",
      "Le vent a poussé la pile pendant la descente",
      "La grue à tour a descendu la charge trop vite",
      "Le plateau de la semi-remorque était trop étroit pour les panneaux",
    ],
    c: 0,
    e: "Une élingue mal placée peut glisser pendant le levage ou la descente, et la charge tombe. En tombant, la pile tourne et heurte ce qui est dessous. Des panneaux peuvent alors être projetés loin de la charge.",
    lessons: ["Élinguez la pile selon une méthode prévue pour cette charge, puis vérifiez chaque élingue avant de lever.", "Levez la charge d'environ 15 cm, puis vérifiez qu'elle est stable dans les élingues.", "Pendant la descente, restez loin de la charge et du plateau : une charge qui tombe peut projeter des pièces."],
  },
  {
    id: 'balancier', ref: 'Rapport d’enquête de la CNESST (Pronex Excavation)', year: null, place: 'Chargement de barges',
    title: 'Lever une barge avec deux machines',
    risk: 'Risque : coincement',
    facts: [
      "Deux travailleurs chargent deux barges sur une remorque. Ils utilisent **en même temps** une grue mobile et une **chargeuse sur roues**.",
      "La chargeuse soulève un peu la première barge. Un travailleur monte alors dessus pour installer le **gréage** de la grue, c'est-à-dire les élingues et les accessoires. Il redescend ensuite.",
      "Le **moufle n'est pas à la verticale** du centre de gravité de la barge.",
      "Au levage, la barge se balance comme un pendule et coince le travailleur contre le **châssis de la grue**. Le rapport relève aussi une grue défectueuse, un mauvais gréage et l'**absence de formation**.",
    ],
    q: "Pourquoi la barge s'est-elle balancée ?",
    a: [
      "Le moufle n'était pas à la verticale du centre de gravité de la barge",
      "La barge était trop légère pour rester stable pendant le levage",
      "Le vent a poussé la barge dès qu'elle a quitté le sol",
      "La chargeuse a soulevé la barge trop vite pendant le levage de la grue",
    ],
    c: 0,
    e: "Au décollage, la charge se déplace toujours sous le crochet. Si le crochet est décalé, la charge part de côté et balance vers les personnes.",
    lessons: ["Placez le crochet à la verticale du centre de gravité avant de lever.", "Suivez une méthode écrite dès que deux machines soulèvent une même charge.", "Restez hors du trajet possible de la charge."],
  },
];
// ------------------------------------------------------------------ Signaux à bras (ASME B30.5 et B30.22, CSA Z150 et Z150.3)
// src : 'norme' = signal normalisé ; 'usage' = usage courant, à confirmer avec l'employeur.
// Ordre (demande 264) : les signaux d'arrêt d'abord, puis les mouvements, le choix du treuil et la distance restante.
export const SIGNALS = [
  { id: 'urgence', t: "Arrêt d'urgence", d: "Tendez les deux bras à l'horizontale, paumes vers le bas, et bougez-les vite d'avant en arrière. Toute personne peut donner ce signal.", src: 'norme' },
  { id: 'arret', t: 'Arrêt', d: "Tendez le bras à l'horizontale, la paume vers le bas, et bougez-le d'avant en arrière.", src: 'norme' },
  { id: 'tout', t: 'Tout arrêter', d: "Joignez les mains devant le corps. Tous les mouvements restent arrêtés jusqu'au prochain signal.", src: 'norme' },
  { id: 'monter', t: 'Monter la charge', d: "Levez l'avant-bras à la verticale, l'index pointé vers le haut. Faites de petits cercles horizontaux avec la main.", src: 'norme' },
  { id: 'descendre', t: 'Descendre la charge', d: "Tendez le bras vers le bas, l'index pointé vers le sol. Faites de petits cercles horizontaux avec la main.", src: 'norme' },
  { id: 'lentement', t: 'Lentement', d: "Donnez le signal du mouvement d'une main et gardez l'autre main immobile devant la première. Par exemple, pour monter la charge lentement, faites le signal de montée d'une main, au-dessus de l'autre main immobile.", src: 'norme' },
  { id: 'leverfleche', t: 'Lever la flèche', d: "Tendez le bras, les doigts fermés et le pouce pointé vers le haut.", src: 'norme' },
  { id: 'baisserfleche', t: 'Abaisser la flèche', d: "Tendez le bras, les doigts fermés et le pouce pointé vers le bas.", src: 'norme' },
  { id: 'rotation', t: 'Rotation', d: "Tendez le bras à l'horizontale et pointez l'index dans le sens de la rotation. La charge va du côté que vous montrez.", src: 'norme' },
  { id: 'sortir', t: 'Sortir les rallonges', d: "Placez les deux poings devant le corps, les pouces pointés vers l'extérieur.", src: 'norme' },
  { id: 'rentrer', t: 'Rentrer les rallonges', d: "Placez les deux poings devant le corps, les pouces pointés l'un vers l'autre.", src: 'norme' },
  { id: 'principal', t: 'Treuil principal', d: "Tapez le dessus de votre tête avec le poing fermé, puis donnez le signal du mouvement.", src: 'norme' },
  { id: 'auxiliaire', t: 'Treuil auxiliaire', d: "Tapez votre coude avec l'autre main, puis donnez le signal du mouvement.", src: 'norme' },
  { id: 'distance', t: 'Distance restante', d: "Placez vos mains face à face devant votre corps. L'espace entre vos mains montre la distance qui reste entre la charge et l'objet.", src: 'usage' },
];

export const SIGNAL_RULES = [
  "**Une seule personne** donne les signaux : le signaleur désigné. Le grutier suit seulement ses signaux.",
  "**Toute personne** peut donner l'**arrêt d'urgence**, et le grutier arrête alors tout de suite.",
  "Si un signal n'est **pas clair**, le grutier arrête le mouvement et attend un signal clair.",
  "Le signaleur se place hors de la zone de danger. Il choisit un endroit où il voit la charge et où le grutier le **voit bien**.",
  "Le signaleur donne un **arrêt** entre deux mouvements, par exemple : lever la flèche, arrêt, puis rotation.",
];

export const RADIO = {
  rules: [
    "Quand le grutier ne voit pas la charge, parlez **sans arrêt**. S'il ne vous entend plus, il **arrête** tout de suite.",
    "Utilisez un **canal réservé** au levage. Nommez la grue au début de chaque message.",
    "Avant de lever, décrivez le **trajet** du point de prise au point de dépôt.",
    "Donnez des consignes **courtes et précises** : le mouvement, le sens et la distance.",
  ],
  example: [
    ['Avant', "Grue 2, levez le paquet à 4 mètres, rotation vers la droite, puis dépôt à côté du tas de gravier. Je vous guide jusqu'au dépôt."],
    ['Pendant', "Rotation à droite. Continuez. Continuez. Arrêt."],
    ['À l’arrivée', "Descendez lentement. 2 mètres. 1 mètre. 50 centimètres. 10 centimètres. Arrêt. Restez immobile, je détache la charge."],
  ],
};

// ------------------------------------------------------------------ Étape 4 : pièces du camion-grue
// id : nom de l'objet 3D (src/truck.js) ; g : groupe ; s : pièce clé (★) ;
// d : à quoi elle sert ; r : règle de sécurité ; anim : mouvement montré quand la pièce est choisie.
// Ordre (demande 264) : vue d'ensemble, puis ce qui protège (stabilisation, commandes et dispositifs de sécurité,
// levage), puis la structure de la grue et le camion porteur.
export const PART_GROUPS = ['Vue d’ensemble', 'Stabilisation', 'Commandes et sécurité', 'Levage', 'Grue articulée', 'Camion porteur'];
export const PARTS = [
  { id: 'camion', g: 0, s: true, n: 'Camion-grue, vue d’ensemble', d: "Le camion-grue est un camion porteur muni d'une grue articulée, fixée derrière la cabine. Sa flèche se plie comme un bras pour lever et déplacer des charges autour du camion.", r: "Le camion-grue reste stable seulement quand ses stabilisateurs reposent sur un sol solide. Avant chaque levage, vérifiez le sol sous chaque patin." },
  { id: 'stab', g: 1, s: true, n: 'Bras stabilisateurs', d: "Les bras stabilisateurs sortent à l'horizontale des deux côtés du camion pour élargir la base d'appui.", r: "Sortez les bras au complet des deux côtés, et restez loin des bras pendant leur sortie.", anim: 'stab' },
  { id: 'verinstab', g: 1, s: true, n: 'Vérins des stabilisateurs', d: "Les vérins verticaux descendent les patins au sol et mettent le camion de niveau.", r: "Gardez vos pieds à distance des patins pendant la descente. Vérifiez le niveau avant de lever.", anim: 'stab' },
  { id: 'patins', g: 1, s: true, n: 'Patins', d: "Les patins, au bout des vérins, appuient sur le sol.", r: "Placez toujours un calage sous chaque patin. Sans calage, le patin peut s'enfoncer dans le sol.", anim: 'stab' },
  { id: 'calage', g: 1, s: true, n: 'Calage', d: "Le calage est une plaque large sous le patin. Il répartit la force sur une plus grande surface de sol.", r: "Calculez la surface du calage selon la force du patin et la capacité du sol." },
  { id: 'limiteur', g: 2, s: true, n: 'Limiteur de moment de charge', d: "Le limiteur de moment de charge mesure la force dans la grue. Près de la capacité maximale, il bloque les mouvements qui éloignent ou montent la charge.", r: "Gardez toujours le limiteur de moment de charge actif : sans lui, rien ne bloque une surcharge. Au rouge, descendez la charge avec le treuil." },
  { id: 'temoins', g: 2, s: true, n: 'Témoins lumineux', d: "Les témoins vert, jaune et rouge montrent la charge par rapport à la capacité.", r: "Au témoin jaune, ralentissez et vérifiez la portée. Au rouge, le mouvement est bloqué : descendez la charge avec le treuil." },
  { id: 'tableau', g: 2, s: true, n: 'Tableau de charge', d: "Le tableau de charge donne la capacité de la grue pour chaque portée. Chaque rallonge sortie allonge la portée : la capacité diminue.", r: "Gardez le tableau en place et lisible. Lisez la capacité à la portée réelle." },
  { id: 'urgence', g: 2, s: true, n: "Bouton d'arrêt d'urgence", d: "Le bouton rouge arrête tous les mouvements de la grue.", r: "Essayez le bouton chaque jour : il doit arrêter tous les mouvements. En cas de doute, appuyez dessus." },
  { id: 'leviers', g: 2, s: true, n: 'Leviers de commande', d: "Chaque levier commande un mouvement : rotation, flèche principale, flèche secondaire, rallonges ou treuil. Une étiquette indique le sens.", r: "Lisez l'étiquette avant de bouger un levier. Quand vous le relâchez, le levier revient au neutre et le mouvement s'arrête." },
  { id: 'poste', g: 2, s: true, n: 'Poste de commande', d: "Le poste de commande, sur le côté du camion, porte les leviers de la grue et des stabilisateurs.", r: "Choisissez un poste d'où vous voyez la charge, avec un chemin de fuite libre." },
  { id: 'moufle', g: 3, s: true, n: 'Moufle et crochet', d: "Le moufle porte la poulie et le crochet. Le crochet reçoit les élingues.", r: "Si le crochet est ouvert, tordu ou fissuré, retirez-le du service. Placez toujours l'élingue au fond du crochet.", anim: 'crochet' },
  { id: 'linguet', g: 3, s: true, n: 'Linguet de sécurité', d: "Le linguet ferme l'ouverture du crochet et retient l'élingue.", r: "Si le linguet est absent, cassé ou bloqué ouvert, retirez le crochet du service." },
  { id: 'cable', g: 3, s: true, n: 'Câble de levage', d: "Le câble d'acier relie le treuil au moufle en passant sur la poulie, au bout de la flèche.", r: "Si le câble montre des fils cassés, un aplatissement, une boucle ou de la rouille, mettez la grue hors service.", anim: 'crochet' },
  { id: 'treuil', g: 3, s: true, n: 'Treuil', d: "Le treuil enroule le câble de levage. Il monte et descend le moufle.", r: "Le fabricant exige un nombre minimal de tours de câble sur le tambour. Gardez ces tours quand le moufle est au plus bas.", anim: 'crochet' },
  { id: 'embase', g: 4, s: true, n: 'Base de la grue', d: "La base fixe la grue au châssis. Elle porte la couronne d'orientation et les boîtiers des stabilisateurs avant.", r: "Vérifiez les boulons de fixation et les soudures de la base pendant l'inspection." },
  { id: 'couronne', g: 4, s: true, n: 'Couronne d’orientation', d: "La couronne d'orientation porte la colonne et la fait tourner sur la base.", r: "Un jeu ou un bruit anormal pendant la rotation indique une usure : avisez votre supérieur immédiat." },
  { id: 'colonne', g: 4, s: true, n: 'Colonne', d: "La colonne tourne sur la couronne. Elle porte la flèche principale et son vérin.", r: "Pendant la rotation, la flèche peut coincer une personne contre le camion. Gardez la zone libre.", anim: 'rotation' },
  { id: 'fleche1', g: 4, s: true, n: 'Flèche principale', d: "La flèche principale est articulée en haut de la colonne. Elle monte et descend.", r: "Une flèche basse donne une grande portée et moins de capacité. Vérifiez le tableau de charge.", anim: 'fleches' },
  { id: 'fleche2', g: 4, s: true, n: 'Flèche secondaire', d: "La flèche secondaire est articulée au bout de la flèche principale. Elle se plie et se déplie comme un coude.", r: "Pliez et dépliez la flèche secondaire lentement près des obstacles et des lignes électriques.", anim: 'fleches' },
  { id: 'rallonges', g: 4, s: true, n: 'Rallonges télescopiques', d: "Les rallonges sortent de la flèche secondaire pour augmenter la portée.", r: "Chaque mètre de rallonge sortie réduit la capacité : gardez les rallonges rentrées autant que possible.", anim: 'rallonges' },
  { id: 'verin1', g: 4, s: true, n: 'Vérin de la flèche principale', d: "Le vérin hydraulique lève et abaisse la flèche principale.", r: "Vérifiez l'état de la tige. Cherchez les fuites avec un carton, les mains à distance.", anim: 'fleches' },
  { id: 'verin2', g: 4, s: false, n: 'Vérin de la flèche secondaire', d: "Ce vérin plie et déplie la flèche secondaire.", r: "Un vérin qui descend seul sous charge indique une fuite interne. Arrêtez la grue et avisez votre supérieur immédiat." },
  { id: 'boyaux', g: 4, s: false, n: 'Boyaux hydrauliques', d: "Les boyaux amènent l'huile sous pression aux vérins.", r: "Si un boyau est fissuré ou gonflé, ou s'il fuit, mettez la grue hors service. Gardez vos mains à distance d’un boyau sous pression." },
  { id: 'reservoir', g: 4, s: false, n: 'Réservoir hydraulique', d: "Le réservoir contient l'huile de la grue. Une pompe entraînée par le moteur du camion envoie l'huile aux vérins.", r: "Vérifiez le niveau d'huile chaque jour, quand la grue est rangée." },
  { id: 'acces', g: 5, s: true, n: 'Marchepied et poignées', d: "Le marchepied et les poignées servent à monter sur le plateau.", r: "Gardez trois points d'appui pour monter sur le plateau et en descendre." },
  { id: 'plateau', g: 5, s: false, n: 'Plateau', d: "Le plateau transporte la cargaison derrière la grue.", r: "Gardez le plateau dégagé de toute personne pendant que la grue décharge." },
  { id: 'chassis', g: 5, s: true, n: 'Châssis', d: "Le châssis porte la grue, le plateau et les essieux. Il reçoit les forces de la grue pendant le levage.", r: "Si vous voyez une fissure dans le châssis ou le support de la grue, retirez le camion-grue du service." },
  { id: 'cabine', g: 5, s: false, n: 'Cabine', d: "La cabine sert à conduire le camion. Les leviers de la grue sont au poste de commande, sur le côté du camion.", r: "Avant de rouler, rangez la grue en position de transport et rentrez les stabilisateurs." },
];

// ------------------------------------------------------------------ Questionnaires
// s : étape ('review' = scénario de la révision) ; c : index de la bonne réponse (l'ordre est mêlé à
// l'affichage) ; e : pourquoi la bonne réponse est la bonne ; k : thème garanti dans la révision
// ('elec' = lignes électriques, 'charge' = tableau de charge, calage, poids).
// Distracteurs : erreurs réelles et plausibles, choix de longueurs semblables.
export const QUIZ = [
  // Étape 1
  { s: 'theory', r: 'Règlements et normes', q: "Au Québec, quel organisme fait respecter la Loi sur la santé et la sécurité du travail ?", a: ["La CNESST", "La Régie du bâtiment du Québec", "Le ministère des Transports du Québec", "L'association patronale du secteur"], c: 0, e: "La CNESST fait respecter la loi et ses règlements (LSST, RSST, CSTC). Ses inspecteurs visitent les lieux de travail et peuvent arrêter des travaux qui présentent un danger (LSST, art. 186)." },
  { s: 'theory', r: "Les obligations de l'employeur", q: "Que doit faire l'employeur avant de vous confier le camion-grue ?",
    a: ["Vous informer des risques, vous former et vous superviser", "Vous remettre le manuel du fabricant pour que vous le lisiez seul", "Vérifier que votre permis de conduire est valide", "Vous faire signer une attestation de lecture"], c: 0,
    e: "L'employeur doit informer le travailleur des risques, puis le former, l'entraîner et le superviser (LSST, art. 51, par. 9). Un manuel lu seul, une signature ou un permis de conduire ne remplacent pas cette formation." },
  { s: 'theory', r: "Les obligations de l'employeur", q: "Vous utilisez le camion-grue sur un chantier de construction. Quelle exigence s'ajoute ?",
    a: ["Un certificat de compétence de la CCQ", "Aucune : l'autorisation de l'employeur suffit", "Un permis de conduire de classe plus élevée", "Une attestation du fabricant de la grue"], c: 0,
    e: "Sur un chantier, la Commission de la construction du Québec exige un certificat de compétence, comme celui de grutier. Pour certaines grues, elle accepte aussi une qualification plus restreinte, appelée « camion-flèche ». La CCQ précise quelles grues elle couvre. Hors chantier, l'employeur autorise une personne formée." },
  { s: 'theory', r: 'Le droit de refus', q: "Le limiteur de moment de charge est en panne. On vous demande « juste un petit levage ». Que faites-vous ?",
    a: ["Je refuse et j'explique le danger à mon supérieur immédiat", "Je lève lentement, avec un signaleur qui me guide de près", "Je lève seulement si la charge semble légère", "Je lève, puis j'écris la panne dans la fiche"], c: 0,
    e: "Sans limiteur, la grue peut entrer en surcharge sans que rien la bloque. Cette situation présente un danger : vous pouvez refuser le travail. Avisez tout de suite votre supérieur immédiat (LSST, art. 12 et 15)." },
  { s: 'theory', r: 'Vos obligations', q: "Un collègue entre dans la zone de danger pendant un levage. Selon la loi, que faites-vous ?",
    a: ["J'arrête le mouvement jusqu'à sa sortie de la zone", "Je continue : sa sécurité est sa responsabilité", "Je finis le levage, puis j'avise mon supérieur immédiat", "Je klaxonne, puis je continue plus lentement"], c: 0,
    e: "Chaque travailleur protège la sécurité des personnes autour de lui (LSST, art. 49). Arrêtez d'abord le mouvement, puis parlez au collègue." },
  { s: 'theory', r: 'Règlements et normes', q: "Quelles normes portent sur la grue articulée de votre camion-grue ?",
    a: ["CSA Z150.3 et ASME B30.22", "CSA B167 et ASME B30.2", "CSA B335 et ASME B56.1", "CSA Z150 et ASME B30.5"], c: 0,
    e: "Deux normes visent les grues articulées (CSA Z150.3 et ASME B30.22). Les signaux à bras des normes des grues mobiles s'appliquent aussi (CSA Z150 et ASME B30.5). Les autres normes visent les ponts roulants (CSA B167, ASME B30.2) et les chariots élévateurs (CSA B335, ASME B56.1)." },
  { s: 'theory', r: 'Règlements et normes', q: "Quel document donne la vitesse de vent maximale et la force sur les patins de votre grue ?",
    a: ["Le manuel du fabricant de la grue", "Le Code de sécurité pour les travaux de construction", "La norme CSA Z150.3 des grues articulées", "Le programme de prévention de l'employeur"], c: 0,
    e: "Les lois et les normes donnent des règles générales. Les limites exactes d'une grue viennent de son fabricant, dans le manuel et le tableau de charge." },
  { s: 'theory', r: 'Pourquoi cette formation', q: "Lors d'une enquête après un incident, que doit démontrer l'employeur ?",
    a: ["Qu'il a pris toutes les précautions raisonnables", "Que le travailleur a signé une attestation de formation", "Que la grue a passé son inspection périodique", "Que le travailleur avait l'expérience demandée"], c: 0,
    e: "Cette obligation s'appelle la diligence raisonnable. L'employeur prévoit les dangers, vérifie que les méthodes sont appliquées et intervient au besoin. Une attestation ou une inspection seule ne le prouve pas." },

  // Étape 3
  { s: 'safety', r: 'Lignes électriques', k: 'elec', q: "Une ligne de 230 000 V passe près du lieu de levage. Quelle distance d'approche minimale gardez-vous ?",
    a: ["5 m", "3 m", "8 m", "12 m"], c: 0,
    e: "La tension de 230 000 V se situe entre 125 000 V et 250 000 V. La distance minimale est donc de 5 m. La distance de 3 m vaut seulement sous 125 000 V (CSTC, art. 5.2.1)." },
  { s: 'safety', r: 'Lignes électriques', k: 'elec', q: "Le camion-grue est à 10 m d'une ligne de 25 000 V. La flèche toute déployée atteint 11 m. Est-ce sécuritaire ?",
    a: ["Non : la flèche peut entrer dans la zone de 3 m", "Oui : le camion lui-même reste à plus de 3 m de la ligne", "Oui, si un signaleur surveille la flèche", "Oui, si la ligne a une gaine isolante"], c: 0,
    e: "Mesurez la distance à partir du point le plus proche que la flèche peut atteindre, pas à partir du camion. Une gaine isolante ne protège pas contre un contact. Déplacez le camion ou réglez le limiteur de portée. Le limiteur ne détecte pas les fils : il arrête la flèche seulement aux limites que vous avez réglées." },
  { s: 'safety', r: 'Lignes électriques', k: 'elec', q: "Vous livrez chez un client, hors d'un chantier. Une ligne passe au-dessus de l'entrée. Quelle distance gardez-vous ?",
    a: ["Les mêmes distances que sur un chantier", "Aucune : la règle vaut seulement sur un chantier", "La moitié des distances d'un chantier", "La distance que le client vous indique"], c: 0,
    e: "Une ligne présente le même danger hors d'un chantier : respectez les mêmes distances. En cas de doute, appelez le distributeur d'électricité." },
  { s: 'safety', r: 'Contact avec une ligne électrique : que faire', k: 'elec', q: "La flèche touche une ligne électrique. Vous êtes sur le camion-grue et il n’y a pas de feu. Que faites-vous ?",
    a: ["Je reste sur le camion et j'éloigne tout le monde du camion", "Je descends vite par les marches et je cours loin du camion", "Je descends pour arrêter le moteur dans la cabine", "Je demande à un collègue de m'aider à descendre"], c: 0,
    e: "Le camion-grue et le sol autour sont sous tension. Si vous touchez le camion et le sol en même temps, le courant traverse votre corps. Restez sur le camion et faites reculer tout le monde loin du camion-grue, de la charge et des câbles. Appelez ensuite le 911 et Hydro-Québec." },
  { s: 'safety', r: 'Contact avec une ligne électrique : que faire', k: 'elec', q: "Un feu commence sur le camion en contact avec une ligne. Comment quittez-vous le camion ?",
    a: ["Je saute pieds joints loin du camion, puis je pars à petits pas", "Je descends par les marches, avec trois points d'appui", "Je saute, puis je cours le plus vite possible", "Je tiens la poignée et je pose un pied au sol"], c: 0,
    e: "Si vous touchez le camion-grue et le sol en même temps, le courant passe par votre corps. Évitez donc les marches. Un grand pas fait le même effet, car la tension change d'un pied à l'autre. Sautez pieds joints loin du camion, puis éloignez-vous à petits pas." },
  { s: 'safety', r: 'Stabilisateurs et calage', q: "Dans quel ordre sortent les stabilisateurs ?",
    a: ["Les bras à l'horizontale, puis les vérins au sol", "Les vérins au sol, puis les bras à l'horizontale", "Seulement du côté de la charge, puis la grue au complet", "Les bras et les vérins en même temps"], c: 0,
    e: "Si les vérins descendent d'abord, le bras se bloque, et la base d'appui reste étroite. Sortez les bras au complet, des deux côtés, puis descendez les vérins." },
  { s: 'safety', r: 'Stabilisateurs et calage', k: 'charge', q: "Un patin pousse 60 kN. Le sol supporte 20 N/cm². Quel calage choisissez-vous ?",
    a: ["Un calage d'au moins 55 cm × 55 cm", "Un calage de 40 cm × 40 cm", "Un calage de la taille du patin", "Aucun calage, car le sol est compacté"], c: 0,
    e: "Divisez la force par la capacité du sol. Ici, 60 000 N divisés par 20 N/cm² donnent 3 000 cm², soit environ 55 cm sur 55 cm. Un calage de 40 cm sur 40 cm offre seulement 1 600 cm² : le sol peut céder." },
  { s: 'safety', r: 'Stabilisateurs et calage', k: 'charge', q: "Un patin doit se poser sur un remblai frais. Que faites-vous ?",
    a: ["Je déplace le camion sur un sol ferme", "J'ajoute un calage plus large sous le patin", "Je sors moins le stabilisateur de ce côté", "Je lève seulement des charges légères"], c: 0,
    e: "Un remblai frais peut céder sous presque toute charge, même avec un calage. Un stabilisateur sorti à moitié réduit la capacité. Choisissez un sol ferme." },
  { s: 'safety', r: 'Capacité et limiteur', q: "La charge est suspendue au crochet. Le témoin rouge du limiteur de moment de charge s'allume. Que faites-vous ?",
    a: ["Je descends la charge avec le treuil", "Je sors les rallonges vers le dépôt", "J'abaisse la flèche vers le dépôt", "Je tourne la grue vers le dépôt"], c: 0,
    e: "Au rouge, la grue porte tout ce qu'elle peut lever à cette portée. Descendez la charge avec le treuil : elle descend à la verticale, sans s'éloigner du camion. Si vous sortez les rallonges ou abaissez la flèche, la portée augmente, et la surcharge aussi. Une fois la charge au sol, rapprochez le camion-grue ou allégez la charge." },
  { s: 'safety', r: 'Capacité et limiteur', k: 'charge', q: "Le tableau donne 2 700 kg à 8 m et 2 350 kg à 9 m. La portée est de 8,5 m. Quelle capacité utilisez-vous ?",
    a: ["2 350 kg", "2 525 kg", "2 700 kg", "2 450 kg"], c: 0,
    e: "Entre deux portées du tableau, prenez la capacité de la portée la plus longue, ici 9 m. La moyenne de 2 525 kg donne une capacité trop élevée." },
  { s: 'safety', r: 'Capacité et limiteur', k: 'charge', q: "Le paquet pèse 2 200 kg, la fourche 120 kg et le moufle 40 kg. La capacité est de 2 350 kg. Pouvez-vous lever ?",
    a: ["Non : le poids total est de 2 360 kg", "Oui : le paquet pèse moins de 2 350 kg", "Oui, si le témoin jaune reste allumé", "Oui, si vous levez très lentement"], c: 0,
    e: "La grue porte le paquet et tous ses accessoires. Le total est de 2 200 kg plus 120 kg plus 40 kg, soit 2 360 kg. Ce poids dépasse la capacité de 2 350 kg. Rapprochez le camion ou réduisez la charge." },
  { s: 'safety', r: 'Capacité et limiteur', k: 'charge', q: "Vous sortez les rallonges pour atteindre le dépôt. Qu'arrive-t-il à la capacité ?",
    a: ["Elle diminue, car la portée augmente", "Elle augmente, car la flèche est plus longue", "Elle reste la même, car la charge est la même", "Elle diminue seulement au-delà de 10 m"], c: 0,
    e: "Comme un poids tenu à bout de bras, une charge éloignée pèse plus sur la grue. Vérifiez la capacité à la portée réelle." },
  { s: 'safety', r: 'Inspection et entretien', q: "Comment cherchez-vous une fuite sur un boyau hydraulique ?",
    a: ["Avec un carton, les mains à distance", "Avec la main, avec des gants épais", "Avec un chiffon passé sur le boyau", "Avec les doigts, pompe arrêtée"], c: 0,
    e: "Un jet d'huile très fin perce la peau, même à travers un gant. La pression peut aussi rester après l'arrêt de la pompe. Utilisez un carton." },
  { s: 'safety', r: 'Plateau : accès et arrimage', q: "Comment montez-vous sur le plateau ?",
    a: ["Par le marchepied, avec trois points d'appui", "Par le pneu arrière, avec les deux mains", "Par le stabilisateur sorti, en vous tenant", "Par le marchepied, un outil dans la main"], c: 0,
    e: "Montez par le marchepied et les poignées, les mains libres : vous gardez trois points d'appui. Avec un outil dans la main, il en reste seulement deux." },
  { s: 'safety', r: 'Plateau : accès et arrimage', q: "Un travailleur reste sur le plateau pendant que vous déchargez. Que faites-vous ?",
    a: ["J'arrête et je le fais descendre", "Je passe la charge à 3 m au-dessus de lui", "Je lève lentement et je klaxonne avant", "Je lui demande de surveiller la charge"], c: 0,
    e: "Une charge peut glisser des fourches ou des élingues à toute hauteur. Gardez toujours l'espace sous la charge et le plateau dégagés." },
  { s: 'safety', r: 'Élingues et accessoires', q: "Avant de lever la charge au complet, que faites-vous ?",
    a: ["Je la lève d'environ 15 cm et je vérifie", "Je la lève à 1 m pour voir si elle balance", "Je fais une rotation lente pour tester le frein de rotation", "Je sors les rallonges pour tester le limiteur"], c: 0,
    e: "Environ 15 cm suffisent pour voir si la charge est équilibrée et bien attachée. Si elle glisse, elle tombe de très bas (CSA Z150.3)." },
  { s: 'safety', r: 'Inspection et entretien', q: "Qui fait l'inspection périodique de la grue ?",
    a: ["Une personne qualifiée, aux intervalles prévus par le fabricant", "Le grutier, pendant son inspection quotidienne du matin", "Le fabricant, seulement pendant la garantie", "Le client, avant la livraison de la grue"], c: 0,
    e: "Aux intervalles prévus par le fabricant, une personne qualifiée vérifie la structure : soudures, axes et boulons. Les résultats vont au registre (CSTC, art. 2.15.1)." },
  { s: 'safety', r: 'Inspection et entretien', q: "Pendant l'inspection quotidienne, le linguet du crochet est cassé. Que faites-vous ?",
    a: ["Je retire le crochet du service et j'avise mon supérieur immédiat", "Je l'utilise seulement pour les charges légères", "Je l'attache avec du fil de fer, puis je continue le travail", "Je note le bris et je finis la journée"], c: 0,
    e: "Sans linguet, une élingue peut sortir du crochet, même avec une charge légère. En cas de défectuosité, retirez l'équipement du service jusqu'à la réparation." },
  { s: 'safety', r: 'Élingues et accessoires', k: 'charge', q: "Deux élingues de 1 000 kg chacune font un angle de 30° avec l'horizontale. À cet angle, combien peuvent-elles porter ensemble ?",
    a: ["1 000 kg", "2 000 kg", "1 730 kg", "1 500 kg"], c: 0,
    e: "À 30°, chaque élingue porte le poids de toute la charge. Les deux capacités s'additionnent, pour 2 000 kg, seulement si les élingues sont verticales. Gardez un angle d'au moins 45°, idéalement 60°. Sous 45°, changez le montage : prenez des élingues plus longues ou une poutre d'écartement." },
  { s: 'safety', r: 'Élingues et accessoires', q: "Une élingue en polyester a une coupure et son étiquette est illisible. Que faites-vous ?",
    a: ["Je la retire du service", "Je l'utilise sous 500 kg", "Je tourne la coupure vers l'extérieur", "J'écris la capacité au marqueur"], c: 0,
    e: "Une coupure réduit la capacité d'une valeur inconnue. Sans étiquette, la capacité de départ est aussi inconnue. Retirez l'élingue du service." },
  { s: 'safety', r: 'Élingues et accessoires', q: "Vous levez un paquet de matériaux avec une fourche à palettes. Que vérifiez-vous ?",
    a: ["Le paquet est centré, et retenu s'il peut glisser", "La fourche est inclinée vers l'avant pour mieux voir", "Le paquet dépasse les fourches pour mieux s'équilibrer", "Le paquet est plus haut que large pour moins de portée"], c: 0,
    e: "Un paquet décentré ou incliné glisse des fourches. Gardez la fourche de niveau, centrez le paquet et retenez les articles qui peuvent glisser." },
  { s: 'safety', r: 'Zone de danger et personnes', q: "Un collègue veut monter sur la charge pour la guider jusqu'au toit. Que répondez-vous ?",
    a: ["Non : la grue lève seulement du matériel", "Oui, s'il attache son harnais au crochet", "Oui, si la charge est stable et monte lentement", "Oui, s'il se tient aux élingues et au crochet"], c: 0,
    e: "La grue et ses accessoires lèvent du matériel, pas des personnes. Une nacelle est permise seulement si le fabricant et la loi l’autorisent. Guidez plutôt la charge du sol, avec un câble de guidage." },
  { s: 'safety', r: "Position de l'opérateur et dépôt", q: "Le crochet se trouve 2 m à côté de la charge. Pouvez-vous tirer la charge avec la grue ?",
    a: ["Non : je place d'abord le crochet au-dessus", "Oui, si je tire lentement avec le treuil", "Oui, si la charge est sous la moitié de la capacité", "Oui, si je tire avec les rallonges"], c: 0,
    e: "Une traction de côté force la flèche dans un sens non prévu. Le limiteur de moment de charge mesure mal cette force. Au décollage, la charge se balance aussi vers le crochet. Placez d'abord le crochet au-dessus de la charge." },
  { s: 'safety', r: 'Planifier le levage', q: "Le client vous demande d'avancer le camion de 5 m avec la charge suspendue. Que faites-vous ?",
    a: ["Je dépose la charge, je range tout, puis j'avance", "J'avance lentement, en gardant la charge près du sol", "J'avance avec un signaleur devant le camion", "J'avance, les stabilisateurs à 10 cm du sol"], c: 0,
    e: "Sans stabilisateurs au sol, le camion se renverse avec une charge bien plus petite. Une charge suspendue balance aussi quand le camion bouge. Déposez la charge, rangez la grue, puis avancez." },

  // Étape 5
  { s: 'signals', q: "Qui peut donner le signal d'arrêt d'urgence ?",
    a: ["Toute personne qui voit un danger", "Seulement le signaleur désigné", "Seulement le contremaître du chantier", "Seulement une personne qualifiée"], c: 0,
    e: "Un seul signaleur guide les mouvements. Par contre, toute personne qui voit un danger peut demander l'arrêt d'urgence. Le grutier arrête alors tout de suite." },
  { s: 'signals', q: "Le signal n'est pas clair. Que fait le grutier ?",
    a: ["Il arrête et attend un signal clair", "Il fait le mouvement le plus probable", "Il finit le mouvement en cours, puis arrête", "Il klaxonne et continue lentement"], c: 0,
    e: "Le grutier bouge seulement sur un signal clair. Un mouvement deviné peut atteindre le signaleur ou une autre personne." },
  { s: 'signals', q: "Pendant un guidage par radio, le grutier n'entend plus le signaleur. Que fait-il ?",
    a: ["Il arrête tous les mouvements", "Il finit le mouvement, lentement", "Il continue s'il voit la charge", "Il rappelle et continue le mouvement"], c: 0,
    e: "Le signaleur voit ce que le grutier ne voit pas : une personne, une ligne ou un obstacle. Quand la communication coupe, tous les mouvements s'arrêtent." },
  { s: 'signals', q: "Deux personnes vous donnent des signaux différents. Que faites-vous ?",
    a: ["J'arrête et je confirme qui est le signaleur", "Je suis le signal de la personne la plus proche", "Je suis le signal de mon supérieur immédiat", "Je fais le mouvement le plus sécuritaire"], c: 0,
    e: "Une seule personne donne les signaux : le signaleur désigné. Si deux signaux se contredisent, arrêtez, puis confirmez qui guide le levage." },

  // Révision : scénario intégré (toujours présent dans le quiz de révision)
  { s: 'review', k: 'scenario', q: "Scénario : le paquet pèse 2 200 kg. La fourche et le moufle pèsent ensemble 160 kg. La portée est de 8,5 m. Le tableau de charge indique 2 700 kg à 8 m et 2 350 kg à 9 m. Un patin doit se poser sur un remblai frais. Une ligne de 25 000 V passe à 6 m du dépôt. Que faites-vous ?",
    a: ["Je ne lève pas : je rapproche le camion sur un sol ferme", "Je lève : le paquet seul pèse moins que les 2 350 kg permis", "Je lève avec un calage plus large sous chaque patin", "Je lève : la moyenne des portées donne 2 525 kg"], c: 0,
    e: "Ce scénario contient trois problèmes. Le poids total est de 2 360 kg, ce qui dépasse la capacité de 2 350 kg. Entre deux portées du tableau, prenez la capacité de la portée la plus longue, sans moyenne. Enfin, un remblai frais peut céder, même avec un calage. Rapprochez le camion-grue sur un sol ferme pour réduire la portée et augmenter la capacité. Vérifiez ensuite que la flèche reste à plus de 3 m de la ligne." },
];

export const QUIZ_INVITE = "Vous avez vu toutes les vignettes de la section. Faites maintenant le quiz pour vérifier ce que vous avez retenu.";
// Résultat du test de placement, dit par la voix (src/main.js, placementResult) ; le nombre de bonnes réponses reste à l'écran
export const PLACEMENT_VOICE = {
  ok: 'Résultat du test : toutes vos réponses sont bonnes.',
  todo: 'Résultat du test : les notions à revoir sont marquées « À revoir » dans les sections.',
};
export const QUIZ_INVITE_PARTS = "Vous avez vu toutes les pièces clés. Faites le quiz « nommer la pièce » pour terminer la section.";

// ------------------------------------------------------------------ Révision : règles d'or
// Ordre de la journée de travail (demande 265) : inspection, planification, mise en place, levage, communication,
// puis la conduite à tenir après un contact avec une ligne électrique.
export const GOLDEN_RULES = [
  { r: 'Inspectez la grue chaque jour et remplissez la fiche', art: { th: 'Inspection quotidienne' } },
  { r: 'Connaissez le poids total et la portée avant de lever', art: { th: 'Planifier le levage' } },
  { r: 'Restez hors de la distance d’approche des lignes électriques', art: { th: 'Lignes électriques' } },
  { r: 'Sortez les stabilisateurs au complet, avec un calage', art: { th: 'Stabilisateurs' } },
  { r: 'Respectez le tableau de charge à la portée réelle', art: { th: 'Tableau de charge' } },
  { r: 'Gardez toujours le limiteur de moment de charge actif', art: { th: 'Limiteur de moment de charge' } },
  { r: 'Gardez l’espace sous la charge et le plateau dégagés', art: { th: 'Personne sous la charge' } },
  { r: 'Déplacez toujours la charge en l’éloignant de vous', art: { th: 'Position du grutier' } },
  { r: 'Suivez un seul signaleur et arrêtez si le signal n’est pas clair', art: { sig: 'arret' } },
  { r: 'Contact avec une ligne : ne touchez jamais le camion et le sol en même temps', art: { th: 'Contact avec une ligne électrique : que faire' } },
].map((g, i) => ({ ...g, v: `Règle ${i + 1}. ${g.r}.` }));

export const READY = [
  { s: 'J’explique mes obligations, celles de l’employeur et le droit de refus.', tab: 'safety' },
  { s: 'Je relie chaque cas étudié à sa mesure de prévention.', tab: 'accidents' },
  { s: 'Je lis un tableau de charge et je calcule un calage.', tab: 'safety' },
  { s: 'Je trouve la distance d’approche minimale d’une ligne électrique.', tab: 'safety' },
  { s: 'Je sais quoi faire si la grue touche une ligne électrique.', tab: 'safety' },
  { s: 'Je nomme les pièces clés du camion-grue et leur rôle.', tab: 'discover' },
  { s: 'Je fais et je reconnais les signaux à bras normalisés.', tab: 'signals' },
];

export const NEXT_PATH = [
  { t: 'Pratique supervisée', d: "Sur le camion-grue, avec votre formateur, vous pratiquez l'inspection, l'installation et des levages à vide, puis avec charge." },
  { t: 'Évaluation', d: "Le formateur évalue l'inspection, l'installation, les manœuvres et la communication." },
  { t: "Autorisation de l'employeur", d: "L'employeur vous autorise à utiliser les camions-grues de son milieu de travail. Sur un chantier de construction, la Commission de la construction du Québec exige aussi un certificat de compétence." },
  { t: 'Mise à jour', d: "Suivez une formation de rappel selon la politique de l'employeur, ou à l'arrivée d'une nouvelle grue ou d'un nouvel accessoire." },
];

// ------------------------------------------------------------------ Pratique : grue libre (src/libre.js)
// Charges de la cour : id, nom, masse (kg), dimensions [longueur x, hauteur, largeur z] (m), position [x, z].
// Axes du camion : x = avant, z = côté droit ; axe de rotation de la grue en x = 0,95.
export const FREE_LOADS = [
  { id: 'blocs', n: 'Palette de blocs', f: true, kg: 900, size: [1.1, 0.9, 1.1], at: [1.4, 5.2], kind: 'blocs' },
  { id: 'madriers', n: 'Paquet de madriers', kg: 1400, size: [3.0, 0.55, 0.9], at: [-4.6, 5.6], y: 1.2, kind: 'bois' },
  { id: 'bac', n: 'Bac à rebuts', kg: 600, size: [1.4, 0.8, 1.0], at: [-7.3, 5.6], y: 1.2, kind: 'bac' },
  { id: 'poutre', n: 'Poutre d’acier', f: true, kg: 2400, size: [4.0, 0.35, 0.35], at: [-4.4, -4.6], kind: 'acier' },
  { id: 'beton', n: 'Bloc de béton', kg: 3000, size: [1.2, 1.0, 1.2], at: [2.0, 9.6], kind: 'beton' },
  // cargaison du camion-grue : deux palettes de blocs sur le plateau (dessus du plateau : 1,38 m)
  { id: 'plateau-av', n: 'Palette de blocs du plateau', f: true, virg: true, kg: 900, size: [1.1, 0.88, 1.1], at: [-2.0, 0], y: 1.38, kind: 'blocs' },
  { id: 'plateau-ar', n: 'Palette de blocs du plateau', f: true, virg: true, kg: 900, size: [1.1, 0.88, 1.1], at: [-3.4, 0], y: 1.38, kind: 'blocs' },
];
// Message quand une charge est accrochée : « La palette de blocs de 900 kg est accrochée. Levez lentement… »
// (f : nom féminin ; virg : « La palette de blocs du plateau, 900 kg, est accrochée »)
export const hookedLoad = (L) => {
  const kilos = `${L.kg.toLocaleString('fr-CA')} kg`;
  const acc = L.f ? 'accrochée' : 'accroché', nom = `${L.f ? 'La' : 'Le'} ${L.n.charAt(0).toLowerCase()}${L.n.slice(1)}`;
  return `${L.virg ? `${nom}, ${kilos}, est ${acc}` : `${nom} de ${kilos} est ${acc}`}. ${HOOK_LIFT}`;
};
// Écarts des défis (note interne des étoiles du mode Individuel : grave 12, conseil 4, au plus 3 fois par sujet).
// t : ce qui s'est passé ; m : message au moment de l'écart ; g : le bon geste, montré au bilan (« À améliorer »)
export const FREE_FAULTS = {
  contact: { grave: true, t: 'La flèche ou la charge a touché un obstacle.', m: 'La flèche ou la charge touche un obstacle. Arrêtez, éloignez-la de l’obstacle, puis repartez lentement.', g: 'Gardez la flèche et la charge loin des obstacles. Près d’un obstacle, bougez lentement.' },
  heurt: { grave: true, t: 'La charge s’est balancée contre un obstacle.', m: 'La charge touche un obstacle en se balançant. Arrêtez et laissez-la se stabiliser.', g: 'Démarrez et arrêtez les mouvements en douceur. Une charge qui se balance frappe ce qui l’entoure.' },
  ligne: { grave: true, t: 'La grue ou la charge est entrée dans la distance d’approche de 3 m de la ligne électrique.', m: 'La grue est à moins de 3 mètres de la ligne électrique. Arrêtez, puis éloignez la grue des fils.', g: 'Gardez toute la grue et la charge à plus de 3 m des fils. Un contact cause une électrisation.' },
  pieton: { grave: true, t: 'La charge suspendue est passée à moins de 3 m d’une personne.', m: 'La charge passe près d’une personne. Arrêtez, puis gardez la charge à l’écart des personnes.', g: 'Arrêtez quand une personne approche de la charge. La chute de la charge peut l’atteindre.' },
  cabine: { grave: true, t: 'La charge est passée au-dessus de la cabine occupée du camion de livraison.', m: 'La charge passe au-dessus de la cabine, où le chauffeur est assis. Passez à côté de la cabine.', g: 'Passez à côté de la cabine occupée. La chute de la charge peut atteindre le chauffeur.' },
  'pieton-mouv': { t: 'La grue a bougé pendant qu’une personne était dans la zone de levage.', m: 'Une personne est dans la zone de levage. Arrêtez tous les mouvements {X}.', g: 'Arrêtez tous les mouvements quand une personne entre dans la zone. Reprenez quand elle est sortie.' },
  surcharge: { t: 'Le limiteur a bloqué un mouvement en surcharge.', m: '', g: 'Lisez le tableau de charge avant le levage. Une charge trop lourde pour la portée cause un renversement.' },
  vitesse: { t: 'La charge s’est balancée : les mouvements étaient trop brusques.', m: 'La charge se balance : ralentissez. Démarrez et arrêtez les mouvements en douceur.', g: 'Démarrez et arrêtez les mouvements en douceur. Un mouvement brusque fait balancer la charge.' },
  biais: { t: 'Le câble était incliné pendant le levage.', m: '', g: 'Placez le crochet à la verticale de la charge avant de lever. Un câble incliné fait balancer la charge.' },
  // inspection en cartes avant le défi (src/depart.js) : écarts reportés au bilan, sans message
  'insp-manque': { grave: true, t: 'L’inspection avant utilisation n’a pas repéré la défectuosité.', m: '', g: 'Regardez chaque dessin de l’inspection. Une grue défectueuse reste hors service.' },
  'insp-faux': { t: 'L’inspection a signalé à tort un point conforme.', m: '', g: 'Retournez la carte pour lire le constat avant de répondre.' },
};
// Suite du message « charge accrochée » (aussi après le nom et le poids de la charge : hookedLoad)
export const HOOK_LIFT = 'Levez lentement {Y}. Vérifiez le témoin du limiteur de moment de charge.';
// Messages de la grue libre (affichés et, si la narration est active, lus)
export const FREE_MSG = {
  start: 'Sortez d’abord les stabilisateurs {S} : la grue bouge seulement quand ils sont au sol.',
  stabFirst: 'Sans stabilisateurs, le camion-grue peut se renverser. Sortez d’abord les stabilisateurs {S}.',
  stabOut: 'Les bras sortent, puis les vérins descendent sur le calage. Vous pouvez maintenant utiliser la grue.',
  stowFirst: 'Rangez d’abord la grue {P}. Ensuite, rentrez les stabilisateurs.',
  loadFirst: 'Déposez la charge {H}. Ensuite, décrochez la charge {E} avant de ranger la grue.',
  stabIn: 'Les vérins remontent, puis les bras rentrent. Le camion peut rouler.',
  stowing: 'La grue revient en position de transport.',
  overload: 'Surcharge : le limiteur de moment de charge bloque ce mouvement. Rapprochez la charge du camion {G} ou descendez-la {H}.',
  side: 'Le câble est incliné. Placez la tête de flèche à la verticale de la charge avant de lever. Utilisez la rotation {ROT} et les rallonges {RAL}.',
  ground: 'La flèche touche un obstacle : le mouvement est bloqué. Levez la flèche principale {U} ou tournez dans l’autre sens {ROT}.',
  groundLoad: 'La charge touche un obstacle : le mouvement est bloqué. Montez la charge avec le treuil {Y}. Ensuite, déplacez la charge.',
  swingHit: 'La charge s’est balancée contre un obstacle. Arrêtez et laissez-la se stabiliser, puis montez-la plus haut {Y}.',
  hookFar: 'Le crochet est trop loin de la charge. Placez-le juste au-dessus, puis descendez-le {H}.',
  hooked: `La charge est accrochée. ${HOOK_LIFT}`,
  released: 'La charge est décrochée.',
  notDown: 'Déposez la charge au sol {H} avant de la décrocher.',
  stop: 'Tous les mouvements de la grue s’arrêtent.',
  hoistTop: 'Le treuil est en butée haute : la charge est au plus haut. Levez la flèche secondaire {R}, puis placez la tête de flèche au-dessus de la charge.',
  hookShort: 'Le câble est trop court pour lever. Levez d’abord la flèche secondaire {R}, puis descendez le crochet sur la charge {H}.',
  overloadHold: 'Surcharge : seule la descente de la charge reste possible {H}.',
  slack: 'Le câble est trop incliné. Placez la tête de flèche au-dessus de la charge. Utilisez la rotation {ROT} et les rallonges {RAL}.',
  paused: 'La pratique est en pause : la grue reste immobile.',
  padOn: 'La manette est connectée. Le bouton Menu met la pratique en pause.',
  padOff: 'La manette est déconnectée : la grue s’arrête.',
  lineNear: 'La grue approche de la ligne électrique. Gardez plus de 3 m entre la grue et les fils : le limiteur de portée ne les détecte pas.',
  zoneWarn: 'Une personne est dans la zone de levage. Arrêtez les mouvements tant qu’elle y est.',
};
// Inspection avant utilisation, en cartes à dessin (comme le chariot et le pont roulant ; src/depart.js) : avant chaque
// défi de la page Simulateur. 9 points en 3 pages : le tour visuel, grue rangée ; les élingues et le poste ; les essais.
// Sources : fiche « Inspecter la grue chaque jour » (SAFETY ; CSTC, art. 2.15.1 : commandes, arrêt d'urgence,
// limiteur, boyaux, vérins, axes, crochet, linguet) ; fiche des élingues ; extincteur : vérification journalière du
// carnet de bord de la grue mobile (CSTC, annexe 9) ; extincteur chargé et facilement accessible (CSTC, art. 3.4.4).
// ok : le point est conforme ; bad : les défectuosités possibles (une par dessin, src/inspection-art.js), une seule
// est tirée au hasard.
export const INSPECTION = [
  { k: 'sol', cat: 'Tour visuel', t: 'Sol et calage', ok: 'Le sol est ferme et plat. Une plaque de calage est prête pour chaque patin.', bad: ['Le patin est au bord d’une tranchée, sur un sol mou, sans plaque de calage.'] },
  { k: 'stab', cat: 'Tour visuel', t: 'Stabilisateurs', ok: 'Les goupilles sont en place. Les vérins sont sans fuite ni fissure.', bad: ['La goupille d’un stabilisateur manque.', 'Le vérin d’un stabilisateur perd de l’huile.'] },
  { k: 'boyau', cat: 'Tour visuel', t: 'Boyaux hydrauliques', ok: 'Les boyaux sont sans fissure ni fuite.', bad: ['Un boyau est fissuré et perd de l’huile.'] },
  { k: 'crochet', cat: 'Tour visuel', t: 'Crochet et linguet', ok: 'Le crochet est sans fissure ni déformation. Le linguet ferme le crochet.', bad: ['Le crochet est déformé : son ouverture est plus large que la normale.', 'Le linguet est cassé et reste ouvert.'] },
  { k: 'elingue', cat: 'Élingues et poste', t: 'Élingues', ok: 'Les élingues sont sans coupure ni nœud. Leur étiquette est lisible.', bad: ['Une élingue a une coupure.', 'Une élingue a un nœud.'] },
  { k: 'tableau', cat: 'Élingues et poste', t: 'Tableau de charge', ok: 'Le tableau de charge est en place et lisible au poste de commande.', bad: ['Le tableau de charge est absent : la capacité est inconnue.'] },
  { k: 'extincteur', cat: 'Élingues et poste', t: 'Extincteur', ok: 'L’extincteur est en place, bien fixé et facile à atteindre. L’aiguille du manomètre est dans le vert : il est chargé.', bad: ['L’aiguille du manomètre est dans le rouge : l’extincteur n’est pas chargé.', 'Le support est vide : l’extincteur manque.'] },
  { k: 'commandes', cat: 'Essais', t: 'Commandes et arrêt d’urgence', ok: 'Un levier relâché revient au neutre. L’arrêt d’urgence arrête tous les mouvements.', bad: ['Un levier relâché reste penché : la grue continue de bouger.', 'La grue continue de bouger après l’arrêt d’urgence.'] },
  { k: 'limiteur', cat: 'Essais', t: 'Limiteur de moment de charge', ok: 'À l’essai, le témoin passe au rouge et le limiteur bloque le mouvement.', bad: ['À l’essai, les témoins restent éteints : le limiteur ne fonctionne pas.'] },
];
// Fin d'un défi (src/libre.js, finish) : évaluation formative, sans verdict ni seuil (demandes 271 et 275) ;
// le bilan dit ce qui est à améliorer, avec le bon geste.
export const exerciseEndVoice = (clean) => (clean ? 'Défi terminé. Aucun écart : félicitations.' : 'Défi terminé. Le bilan montre ce qui est à améliorer, avec le bon geste.');
// Missions courtes de la grue libre : une à la fois, avec un retour de réussite. Le DÉPÔT est à environ 9 m de
// la colonne : la palette et les madriers y vont ; la poutre (2 400 kg) dépasse la capacité à cette portée.
export const FREE_MISSIONS = [
  { id: 'palette', t: 'Mission 1 : posez la palette de blocs de 900 kg dans l’aire DÉPÔT.', ok: 'Mission 1 terminée : la palette est posée dans le DÉPÔT.' },
  { id: 'madriers', t: 'Mission 2 : posez le paquet de madriers de 1 400 kg dans l’aire DÉPÔT.', ok: 'Mission 2 terminée : les madriers sont posés dans le DÉPÔT.' },
  { id: 'poutre', t: 'Mission 3 : accrochez la poutre d’acier {E}, qui pèse 2 400 kg. Levez-la {Y}, puis essayez de l’amener au DÉPÔT.', ok: 'Mission 3 terminée. À environ 9 m, la capacité est de 2 350 kg : la poutre de 2 400 kg dépasse cette capacité. Elle se pose seulement plus près du camion-grue.' },
  { id: 'beton', t: 'Mission 4 : accrochez le bloc de béton {E}, qui pèse 3 000 kg. Essayez de le lever {Y} en regardant le témoin du limiteur de moment de charge.', ok: 'Mission 4 terminée. Le limiteur de moment de charge empêche de lever le bloc. Ce bloc de 3 000 kg dépasse la capacité à cette portée. Décrochez-le.' },
  { id: 'ranger', t: 'Mission 5 : décrochez la charge {E} et rangez la grue {P}, puis rentrez les stabilisateurs {S}.', ok: 'Mission 5 terminée : le camion est prêt à rouler, et les cinq missions sont faites.' },
];
// Niveaux de la grue libre
export const FREE_LEVELS = {
  initiation: { n: 'Initiation', d: 'La grue va deux fois moins vite, la charge balance moins et un repère marque le sol sous le crochet.', speed: 0.5, damp: 1.6 },
  normal: { n: 'Normal', d: 'La grue bouge à la vitesse d’une vraie grue, et la charge balance comme sur le terrain.', speed: 1, damp: 0.35 },
};
// Aide de la manette (noms français, marquage entre parenthèses)
