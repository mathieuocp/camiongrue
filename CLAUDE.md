# Formation camion-grue — consignes pour les agents

Formation interactive « Opération sécuritaire d'un camion-grue » (grue à flèche articulée sur camion porteur),
offerte par le Service aux entreprises Kamouraska–Rivière-du-Loup (Pavillon de l'Avenir).
Contenu, en 5 sections dans l'ordre du chariot : 1 Sécurité (fiches des lois et responsabilités, puis sécurité générale
avec outils : tableau de charge, calage, lignes électriques), 2 Le camion-grue (pièces en 3D avec mouvements),
3 Prévention (rapports CNESST), 4 Signaux (signaux à bras et radio), 5 Révision ; puis le Simulateur. Site statique publié par GitHub Pages depuis `main`.
Structure et style copiés du **simulateur de chariot élévateur** (`mathieuocp/chariotelevateur`) :
en cas de doute sur une interface, faire comme le chariot.
Le propriétaire dicte souvent ses retours à la voix (fautes de transcription possibles) : interpréter le sens.

## Structure

- `index.html` : toute la structure de la page (mêmes ID et classes que le chariot).
- `app/style-chariot.css` : **copie exacte** du style du chariot. Ne jamais la modifier à la main :
  `npm run style:sync` l'écrase. Les ajouts propres au camion-grue vont dans `app/style.css` (chargé après) :
  couleurs SAE (`--sae-marine`, `--sae-bleu`, `--sae-bleu-clair`…), outils, accidents, signaux, mouvements 3D.
- `app/camion-grue.js` : paquet **généré** par `npm run build` à partir de `src/*.js` (ne jamais le modifier
  à la main, mais le valider).
- `src/data.js` : tous les textes (étapes, diapositives `THEORY` et `SAFETY`, `ACCIDENTS`, `SIGNALS`, `RADIO`,
  `PARTS`, `QUIZ`, règles d'or, tableau de charge d'exemple `LOAD_CHART` et `capacityAt`).
- `src/illustrations.js` : illustrations SVG faites pour la formation (diapositives, accidents, signaux).
- `src/truck.js` : modèle 3D (pièces nommées = `PARTS[].id`), positions `TRANSPORT` et `WORK`.
- `src/explore.js` : catalogue 3D des pièces, boutons de mouvement, quiz « nommer la pièce ».
- `src/main.js` : application (menus, niveaux d'expérience, diapositives, outils, accidents, signaux, quiz,
  révision, taille du texte, texte de la narration).
- `src/libre.js` : pratique « Grue libre » (cour, charges `FREE_LOADS`, poste de commande à l'écran, clavier,
  manette `src/gamepad.js` copiée du chariot, limiteur, pendule de la charge, vues poste / dessus / orbite).
  Rotation : `slew` positif = antihoraire vue de dessus = vers la **gauche** de l'opérateur qui regarde la charge.
- `src/libre-etat.js` : schéma de l'« État de la grue » (colonne de gauche de la grue libre) : flèche et
  rallonges sorties avec la capacité de chaque palier (`EXT_STAGES` de data.js, mêmes valeurs que la plaque de
  capacité du poste dans truck.js) ; poids sur les 4 stabilisateurs (`STAB_PADS`, masses `STAB_MASS`) avec le
  triangle de stabilité colonne → stabilisateurs arrière. Répartition approximative, pour la formation.
- Caméra des vues (explore.js) : yaw 0 = côté droit (+z), π/2 = avant, π = côté gauche, −π/2 = arrière. Cadrage
  (`src/cadrage.js`, même logique dans les 4 formations) : le point visé (centre de rotation et du zoom) est le
  centre de la pièce, projeté au centre de la partie de la vue que les panneaux ne couvrent pas (`setViewOffset`) ;
  distance calculée depuis la boîte de la pièce (environ 50 % de la zone ; vue d'ensemble environ 80 %) ; gros
  plan « à hauteur d'humain » (yeux à 1,6 m, poste de commande vu du côté gauche), angle changé par lancer de
  rayon si une autre pièce masque la pièce. `npm run test:pieces` (`tests/pieces.js`) le vérifie pour chaque pièce.
- `src/home3d.js` : accueil, camion-grue seul en 3D qui tourne (calque 7, rendu dans un coin puis copié dans
  `#home-3d`) ; l'image fixe reste en secours.
- Thème allégé du chariot (1.84.1 et plus) : menu clair, boutons blancs à contour bleu, filets bleus SAE aux
  points d'accent. Dans `app/style.css`, ne pas remettre de grands aplats marine (menus, onglets, en-têtes) ;
  le marine plein reste seulement pour une commande tenue au poste de la grue libre.
- Axes du modèle : x = avant du camion (cabine à +x), y = hauteur, z = côté droit. Conducteur et poste de
  commande à gauche (-z). `slew` positif = flèche vers la droite du camion. Vérifier l'orientation avec des
  captures (côté gauche, côté droit, dessus) après tout changement du modèle. `npm run test:orientation`
  (`tests/orientation.js`, inclus dans `npm test`) vérifie par projection à l'écran le modèle, les 6 vues du
  catalogue, le gros plan du poste, les commandes de la grue libre (vue du poste) et sa vue de dessus.
- Ordre sécuritaire des mouvements (respecté par `explore.js`) : stabilisateurs sortis avant la grue ; grue
  rangée avant de rentrer les stabilisateurs.

## Signature de la formation du chariot (consigne du propriétaire)

Guide à suivre : `docs/signature-formation.md` du dépôt du chariot (mathieuocp/chariotelevateur), liste à cocher en
7 parties (A à G). Le camion-grue vient en 3e, après le pont roulant (mathieuocp/pontsroulants, déjà converti : s'en
servir comme modèle). En cas de doute sur une interface, faire comme le chariot.
- Apparences : **Nuit** par défaut, Classique et Claire (réglages, `settings.lookChosen`) ; `app/theme-clair.css` et
  `app/theme-nuit.css` sont des copies exactes du chariot (`npm run style:sync`). Les cases propres au camion-grue
  ont leur version Nuit à la fin de `app/style.css`. Toute modification de style se vérifie dans les trois.
- Menu escamotable en rail étroit (`#nav-fold`, `setNavRail`, choix mémorisé `navRail`).
- Sections : 5, choisies par le propriétaire (le chariot en a 4 ; Signaux est propre au camion-grue). Noms courts au
  menu : Sécurité, Camion-grue, Prévention, Signaux, Révision, Simulateur. Les identifiants internes restent
  (`safety`, `discover`, `accidents`, `signals`, `synth`, `grue`) ; la section `theory` n'existe plus.
- Partout où le guide et le chariot donnent la réponse, suivre le chariot sans demander (consigne du propriétaire).

## Règles de contenu

- **Aucune image des PowerPoint de l'enseignant** : ils servent seulement de plan des sujets. Toutes les
  illustrations sont faites ici (SVG, captures du modèle 3D).
- Contenu fondé sur LSST, RSST, CSTC (art. 5.2.1 : lignes électriques), CSA Z150 / Z150.3, ASME B30.5 (signaux),
  rapports d'enquête publics de la CNESST. Citer la source. Ce qui n'est pas normalisé est marqué « usage courant ».
- Le tableau de charge est un **exemple** de formation, jamais celui d'une vraie grue.

## Après chaque modification

1. `npm run build`.
2. `npm test` : compilation + test de l'interface (téléviseur 1920×1080, bureau, iPad, iPhone portrait et
   paysage ; outils ; ordre des mouvements) + test d'orientation (vues et commandes). Regarder les captures `tests/captures/*.png` des pages touchées.
3. Style du chariot : `npm run style:check` ; s'il a changé, `npm run style:sync` puis lire `docs/synchro-style.md`.

## Publier (le propriétaire veut que chaque modification soit publiée)

Utiliser `/publier` (`.claude/skills/publier/SKILL.md`) : version (`npm run version:bump`), tests, commit,
push, pull request vers `main`, **fusion**, vérification du déploiement GitHub Pages.

## Narration

Enregistrements MP3 dans `assets/voix/`, générés par `narration.yml` après chaque fusion dans `main`.
`tools/narration-texts.mjs` doit lister toutes les phrases passées à `speakPage()`.
`forVoice` (`src/voice-text.js`) ne lit pas les références entre parenthèses (LSST, CSA…).

## Taille du texte (A− / A+) : le menu ne grossit pas avec le contenu (consigne du propriétaire)

Les boutons A− / A+ agrandissent le **contenu** des pages, pas le menu de gauche.

- **Menu de gauche, deux paliers seulement** : taille normale (100 %) jusqu'au palier suivant inclus (115 %) ;
  plus petit seulement si l'écran l'exige (taille automatique sous 100 %). À 130 % et à 150 %, le menu a
  **une seule et même taille**, un peu plus grande (115 %). Il ne suit jamais le pourcentage au-delà.
- **Le contenu grossit à chaque palier** (titres, paragraphes, fiches, cartes, images).
- **Le texte du contenu n'est jamais plus petit que celui du menu.** Une page qui se réduit pour tenir dans
  l'écran (accueil, fiches) s'arrête à la taille du menu ; s'il manque de place, la page défile.
- Vérifier à 100 % et à 150 %, sur un grand écran (1920 × 1080) et un petit portable (1366 × 768) :
  mesurer la taille réelle du texte (taille de police × zoom) du menu et des pages.
- Style du menu : simple, carré, clair, sans effet à la mode (l'instructeur le veut ainsi).
- Ici : `applyLook()` (`src/main.js`) fixe `--ui-scale` (contenu) et `--nav-scale` (menu, `NAV_BIG` = 1,15) ;
  `#side-nav` prend `--ui-scale: var(--nav-scale)` (`app/style.css`) ; `navTextPx()` et `slideZMin()` donnent le plancher
  de `fitHome()` et de l'ajustement des fiches.

## Écriture des textes (consigne du propriétaire, commune aux 4 formations)

Mêmes règles que le chariot élévateur (`mathieuocp/chariotelevateur`, CLAUDE.md, « Écriture des textes ») : les 4 formations
du SAE (chariot élévateur, pont roulant, camion-grue, chargeur sur roues) suivent ces règles. Si elles changent dans
un dépôt, les reporter dans les 3 autres.

- **Mandat** : l'utilisation sécuritaire, pas l'apprentissage de la manœuvre. Trois choses : comment la machine fonctionne, ses limites, les conditions qui rendent son usage risqué et le geste qui l'évite.
- **Public** : des travailleurs adultes, souvent expérimentés, dont certains lisent difficilement. Le texte est une voix qui accompagne des images : chaque phrase se comprend à la première écoute.
- **Registre** : langage clair, comme une publication gouvernementale de qualité ; vouvoiement ; français du Québec. On dit « formateur » et « participant » (pas « enseignant », « élève », « instructeur », « apprenant », « animateur »).
- **Respectueux** : des professionnels d'expérience, pas des enfants. Pas de morale, pas d'explication de l'évident.
- **Ton neutre ou légèrement bienveillant** : les phrases techniques restent neutres et exactes ; les autres (accueil, transitions, rétroaction, bilans) sont tournées de façon positive, sans excès (pas de « Bravo ! »).
- **Doux et positif** : aucun mot alarmiste (accident, mort, décès, écraser, blessure grave, conséquence). On parle de situation à risque, de limite, de ce qui arrive. On parle de jugement, d'observation et de bonnes habitudes de travail (pas de « bons réflexes »).
- **Formulation positive** : dire quoi faire, pas seulement quoi éviter. « Cherchez les fuites avec un carton, les mains à distance », pas « jamais avec la main ». Éviter « jamais », « ne… pas » et la double négation quand une consigne d'action dit la même chose.
- **Aucun ton de reproche** : pas de petits mots qui jugent la personne (« quand même », « encore », « pourtant »). On décrit ce qui se passe.
- **Pas de nominalisation** : un verbe plutôt qu'un nom abstrait.
- **Titres = le bon geste ou la situation de travail**, jamais l'accident ou la faute. Ici, les cas de la section Prévention ont pour titre la situation de travail (« Livraison près de lignes électriques ») : le titre ne donne pas la réponse de la question du cas.
- **Structure geste – risque – geste** : ouvrir sur le bon geste, montrer le risque sans s'y attarder, conclure sur le geste à l'impératif.
- **Écrire directement en français du Québec**, jamais en traduisant de l'anglais (pas de calques : « faire du sens », « opérer une grue »).
- **Une idée par phrase** (environ 9 mots en moyenne).
- **Le sujet est l'objet visible**, pas le concept : « le patin s'enfonce », pas « la capacité portante est dépassée ».
- **Le visible avant le mécanisme**, et le mécanisme seulement s'il aide le geste.
- **Le geste à la fin, à l'impératif, en une phrase** : « Rentrez les rallonges. »
- **Le chiffre reste attaché à la grandeur qu'il mesure**. Les valeurs et les références légales ne changent pas sans vérification.
- **Pas d'abréviation ni de symbole dans une phrase dite**. À l'écran, les unités restent abrégées (kg, m) et « art. » pour les articles de loi.
- **Le vocabulaire du métier reste** : flèche, colonne, vérin, rallonges, moufle, linguet, patin, calage, limiteur de moment de charge. Simplifier ne veut pas dire appauvrir.
- **À l'écran, seulement l'essentiel** : les images démontrent, le texte reste court. La question à se poser : qu'est-ce que la personne voit, et que doit-elle faire ?

## Images d'abord (consigne du propriétaire, prioritaire)

Une image claire vaut mille mots, et c'est un langage universel. Les apprenants ne lisent pas tous bien
le français ; certains ont des difficultés en lecture. La formation est utilisée dans une école : elle
enseigne (enseignement explicite), ce n'est pas un simple mode d'emploi.

- **L'image remplace le texte** partout où elle peut le faire : interface, fiches, consignes, commandes,
  bilans. Le texte reste pour ce qui ne se dessine pas (articles de loi, normes, définitions).
- **Une image qui démontre** quelque chose : la situation, le geste, la pièce, le bon et le mauvais
  exemple. Jamais un logo générique ni une icône décorative.
- **Commandes** : montrer le dessin de la commande (manette, clavier, pupitre) avec la fonction dessinée
  sur chaque bouton. Pas de noms de touches dans une phrase.
- **À l'écran, seulement l'essentiel** : pas de remplissage, pas de mots superflus (« Aide du
  simulateur », « Voici… »), pas de notes de programmeur ni de reprise des consignes du propriétaire.
  Le titre d'une fiche = le titre de ce qu'elle montre.
- Avant de publier, relire chaque texte affiché : peut-il devenir une image ? peut-il perdre la moitié
  de ses mots ?

## Ton et rédaction (français du Québec)

Pour tout texte destiné au participant : `/ste100-writer` et `/formation-ecran`.
- Professionnel, bref ; vouvoiement ; le **pourquoi**, puis l'**action**. Mots clés en gras (`**…**`).
- Légendes : elles expliquent ce que l'image montre.
- **Loi 101** : noms de touches et de commandes en français.

## Contraintes de l'environnement cloud

- GitHub : seulement `gh api` (REST). Pas de `gh pr`, pas de GraphQL.
- Si un heredoc est bloqué par le vérificateur, écrire le script dans un fichier (outil Write) puis l'exécuter.
