// ---------------------------------------------------------------------------
// « Remettre les étapes en ordre » (Révision, édition 1.0 bêta, demande 290 ; modèle : src/procedures.js du
// chariot élévateur) : le participant choisit les étapes dans l'ordre et évite les gestes à risque (pièges).
// Chaque étape a un rang : les étapes de même rang se font dans n'importe quel ordre.
// Les étapes et les pièges sont des libellés de boutons mélangés : ils gardent la même forme (infinitif, verbe en
// tête). L'explication (why) suit le ton des guides de la CNESST : « vous », impératif, raison technique.
// Aucune étape sans source : chaque procédure cite ses sources ci-dessous. « Cahier » = Camion-grue, Cahier du
// participant (docs/sources du dépôt du chariot, « Camion grue_Cahier du participant.pdf »), numéro de la diapositive.
// Les fiches de la section Sécurité (src/data.js, SAFETY) reprennent les mêmes règles, avec leurs articles.
// ---------------------------------------------------------------------------

export const PROCEDURES = [
  {
    // Sources : Cahier, p. 30 (stabilisateurs entièrement déployés ; sortie en deux temps, bras puis vérins ; pied
    // jamais sous un stabilisateur), p. 31 et 32 (capacité portante du sol, étaiement sous chaque patte), p. 36 (le
    // tableau de charge vaut seulement avec les stabilisateurs complètement déployés des deux côtés) ; CSA Z150 et
    // fiche « Stabiliser le camion sur un sol ferme » (data.js : sol, calage, mise de niveau).
    id: 'stabilisateurs',
    title: 'Mise en place des stabilisateurs',
    fig: 'Stabilisateurs',
    intro: "Vous arrivez chez un client pour décharger des palettes. Le camion-grue doit reposer sur ses stabilisateurs avant que la grue bouge. Si le sol cède sous un patin, le camion peut se renverser. Mettez le camion-grue en place.",
    steps: [
      { r: 1, t: "Vérifier le sol sous chaque patin : tranchée, fossé, cavité ou remblai frais", why: "Ces sols peuvent céder sous le patin. Restez loin du bord d'une tranchée ou d'un fossé." },
      { r: 2, t: "Placer un calage sous chaque patin, de la surface calculée pour ce sol", why: "Le calage répartit la force du patin sur une plus grande surface. Pour trouver sa surface, divisez la force sur le patin par la capacité du sol." },
      { r: 3, t: "Vérifier que personne ne se trouve près des stabilisateurs", why: "Pendant la sortie, un stabilisateur peut coincer un pied." },
      { r: 4, t: "Sortir les bras des stabilisateurs à l'horizontale, au complet, des deux côtés", why: "Le tableau de charge vaut seulement avec les stabilisateurs sortis au complet des deux côtés." },
      { r: 5, t: "Descendre les vérins jusqu'à ce que les patins appuient sur les calages", why: "Les bras sortent d'abord, puis les vérins descendent. Le camion repose alors sur ses stabilisateurs." },
      { r: 6, t: "Mettre le camion-grue de niveau", why: "Un camion penché est moins stable." },
      { r: 7, t: "Déplier la grue", why: "La grue se déplie seulement quand le camion repose sur ses stabilisateurs." },
    ],
    traps: [
      { t: "Sortir seulement les stabilisateurs du côté de la charge", why: "Le tableau de charge vaut seulement avec les stabilisateurs sortis au complet des deux côtés. Sinon, le camion peut se renverser." },
      { t: "Poser le patin sur le remblai frais avec un calage plus large", why: "Un remblai frais peut céder, même avec un calage. Déplacez le camion sur un sol ferme." },
      { t: "Guider le patin avec le pied pendant qu'il descend", why: "Ne placez jamais le pied sous un stabilisateur. Le patin peut le coincer." },
    ],
  },
  {
    // Sources : CSTC, art. 5.2.1 (distance d'approche minimale selon la tension) ; Cahier, p. 26 et 56 (limiteur de
    // portée près des lignes ; la grue ne doit pas pouvoir atteindre la ligne, même à 10 m de distance) ; fiche
    // « Garder la distance des lignes électriques » (data.js) ; rapport d'enquête de la CNESST EN004204 (pièges).
    id: 'ligne',
    title: 'Lever près d\'une ligne électrique',
    fig: 'Lignes électriques',
    intro: "Le dépôt se trouve près d'une ligne électrique. Un contact ou un arc électrique met le camion-grue sous tension, jusqu'à la personne au poste de commande. Préparez le levage.",
    steps: [
      { r: 1, t: "Repérer les lignes électriques autour du camion, du trajet de la charge et du dépôt", why: "Une ligne peut passer au-dessus du dépôt ou du trajet de la charge." },
      { r: 2, t: "Connaître la tension de la ligne, ou appeler le distributeur d'électricité si elle est inconnue", why: "La distance d'approche minimale dépend de la tension : 3 m sous 125 000 V, et plus pour une tension plus haute. Le distributeur connaît la tension et peut couper la ligne." },
      { r: 3, t: "Placer le camion-grue pour que la flèche toute déployée reste hors de la distance d'approche", why: "La flèche garde ainsi cette distance, même après une fausse manœuvre." },
      { r: 4, t: "Régler le limiteur de portée en hauteur, en portée et en rotation", why: "Le limiteur arrête la flèche avant la distance d'approche." },
      { r: 5, t: "Vérifier le limiteur à vide et lentement", why: "Vous voyez où le limiteur arrête la flèche, sans charge au crochet." },
      { r: 6, t: "Lever en gardant les yeux sur la ligne", why: "Le limiteur ne détecte pas les fils. Il arrête la flèche seulement aux limites que vous avez réglées." },
    ],
    traps: [
      { t: "Décharger sous la ligne avec un collègue qui surveille la flèche", why: "Un collègue n'arrête pas le courant. La position du camion, choisie avant de lever, vous protège." },
      { t: "Porter des gants isolants pour actionner les leviers près de la ligne", why: "Des gants n'arrêtent pas un courant à haute tension. Gardez toute la grue hors de la distance d'approche." },
    ],
  },
  {
    // Sources : Cahier, p. 37 (connaître la charge, l'extension possible, planifier le dépôt, rétracter la flèche) et
    // p. 38 (déposer la charge au sol) ; CSTC, art. 3.10.4 (personne sous la charge suspendue) ; CSA Z150.3 (essai à
    // environ 15 cm) ; fiches « Planifier le levage », « Lever dans la capacité du tableau », « Choisir et placer
    // les élingues », « Écarter les personnes de la zone » et « Se placer hors du trajet de la charge » (data.js).
    id: 'levage',
    title: 'Lever et déposer une charge',
    fig: 'Planifier le levage',
    intro: "Les stabilisateurs sont en place. Vous devez déposer une palette de blocs au sol, de l'autre côté du camion. Une charge mal évaluée peut causer une surcharge, et une élingue abîmée peut se rompre. Faites le levage.",
    steps: [
      { r: 1, t: "Calculer le poids total : charge, moufle, élingues et accessoires", why: "La grue porte tout ce qui pend sous la tête de flèche." },
      { r: 2, t: "Lire la capacité dans le tableau de charge, à la portée de prise et à la portée du dépôt", why: "Une charge permise au point de prise peut dépasser la capacité au dépôt." },
      { r: 3, t: "Délimiter la zone de danger et la dégager de toute personne", why: "Une charge peut glisser à tout moment. Gardez tout le monde hors de la zone sous la charge suspendue." },
      { r: 3, t: "Inspecter les élingues et lire leur capacité sur l'étiquette", why: "Une élingue abîmée peut se rompre sous la charge. Retirez du service toute élingue sans étiquette lisible." },
      { r: 4, t: "Placer le crochet à la verticale de la charge et accrocher les élingues avec un angle d'au moins 45°", why: "Plus l'angle est petit, plus la force dans chaque élingue est grande." },
      { r: 5, t: "Soulever la charge d'environ 15 cm et vérifier son équilibre", why: "Si la charge glisse, elle tombe de très bas." },
      { r: 6, t: "Déplacer la charge en l'éloignant de vous et surveiller les témoins du limiteur", why: "Une erreur de levier envoie alors la charge loin de vous. Au jaune, la charge approche de la capacité : ralentissez." },
      { r: 7, t: "Poser la charge sur des madriers, sur une surface stable et de niveau", why: "Les madriers laissent la place pour retirer les élingues." },
    ],
    traps: [
      { t: "Prendre la moyenne des capacités entre deux portées du tableau", why: "Entre deux portées, prenez la capacité de la portée la plus longue. Cette capacité est la plus faible, donc la plus sûre." },
      { t: "Arrêter le limiteur pour finir un levage lourd", why: "Sans limiteur, rien ne bloque une surcharge. Gardez-le actif en tout temps." },
      { t: "Faire passer la charge au-dessus du collègue qui la guide", why: "Personne ne reste sous une charge suspendue. Pour guider la charge, tenez un câble de guidage, hors de la zone." },
    ],
  },
];

// durée estimée d'une procédure : 30 s par choix (étapes et pièges), arrondie à la minute (DUREES de main.js)
export const procMinutes = (pr) => Math.max(1, Math.round((pr.steps.length + pr.traps.length) * 0.5));
