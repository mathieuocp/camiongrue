# Formation camion-grue — consignes pour les agents

Formation interactive « Utilisation sécuritaire d'un camion-grue » (grue à flèche articulée sur camion porteur),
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
- **Personnages** (demande 214) : `src/personnage.js` = copie exacte de celui du chariot (personnage commun, casque CSA Z94.1 avec visière, bandeau et serre-nuque). Ne pas le modifier ici : le changer au chariot, puis le recopier. Galerie : https://mathieuocp.github.io/chariotelevateur/partage/galerie.html
- `src/explore.js` : catalogue 3D des pièces, boutons de mouvement, quiz « nommer la pièce ».
- `src/main.js` : application (menus, niveaux d'expérience, diapositives, outils, accidents, signaux, quiz,
  révision, taille du texte, texte de la narration).
- `src/libre.js` : pratique « Grue libre » (cour, charges `FREE_LOADS`, poste de commande à l'écran, clavier,
  manette `src/gamepad.js` copiée du chariot, limiteur, pendule de la charge, vues poste / dessus / orbite).
  Rotation : `slew` positif = antihoraire vue de dessus = vers la **gauche** de l'opérateur qui regarde la charge.
- Départ d'un défi (`src/depart.js`, demande 270, comme le chariot et le pont) : inspection avant utilisation en pages
  (cartes dessinées de `src/inspection-art.js`, données `INSPECTION` de data.js, 4 par rangée, Conforme / Non conforme), puis
  fiche de départ (plan du défi, consigne, commandes dessinées `controlsArt` de `src/manette.js`, niveau). Réglage
  `settings.inspection`. Pas de tour d'inspection en 3D (retiré : il doublait l'inspection en cartes). Évaluation formative
  (demandes 271 et 275) : aucun score ni seuil ; bilan « Défi terminé », puis « À améliorer » (chaque écart avec son bon geste,
  `FREE_FAULTS[].g`). Points et étoiles seulement en mode Individuel (demande 276) ; mode Classe : crochet des défis faits
  (`freeExDone`), quiz sans score. Prochaine destination (demande 273) : flèche au-dessus de la cible et chevrons au sol
  (`Targets.chevrons`, chantier.js). Caméraman (demande 277) : cadre dans la partie de l'écran qu'aucun élément affiché ne
  couvre (`measureFree` : rectangles réels du HUD, de la visite guidée, etc. ; `CraneCam.frame`/`shift`) ; plan « Objectif »
  (`CraneCam.objectif`, environ 3 s, ce qui se déplace et sa destination) au début d'un défi seulement (et au retour de la
  visite guidée), interrompu par toute commande, puis retour en 1 s. Nouvelle destination (demande 281) : la caméra ne
  bouge pas ; `cueDest()` (`src/libre.js`) affiche « Prochaine destination : point N. » avec le pictogramme cible
  (`msg(…, ico)`), la cible du plan pulse plus fort 3 s (`destCue`, `Minimap.draw`) et la consigne « À faire maintenant »
  s'éclaire une fois (`.comm-now.dest-new` ; animations réduites : `.dest-still`, cadre fixe). Grilles de cartes (demande 278) : 6 = 3 + 3, 8 = 4 + 4, cartes d'environ 220 px.
- Démonstration et narration (demande 282, les quatre) : la voix n'est jamais coupée par un événement automatique. Le pilote
  (`src/pilote.js`) attend la fin de la phrase (`autoBusy`, garde-fou seulement si l'audio échoue, allongé pendant une pause) ;
  « Démonstration terminée » s'ouvre après la dernière phrase ; les voix du simulateur déclenchées par un événement (étape
  réussie, mission, bilan, conseil) passent par `app.speakNext()` (attendent la phrase en cours) ; seules les actions de la
  personne (Continuer, Arrêter, page, carte) coupent la voix (`speakPage`, `narrator.stop`). Continuer reprend de l'instant
  présent (aucun retour en arrière). Téléphone ou place insuffisante : la phrase devient un bandeau compact (`.compact`,
  `placeCaption`) posé sur le panneau Communication, masqué pendant ce temps (`body.cap-dock`), boutons en pictogrammes.
  Tests : `tests/simulateur.js` (voix lente simulée, Continuer, bandeau sur iPhone paysage).
- Mises en situation et gros plans (demande 283, les quatre) : chaque situation part d'une tâche normale. Le travailleur à pied
  va de la roulotte au coffre à outils (`SITE.patrol`, `SITE.toolbox`) et, au défi « Un travailleur entre dans la zone », entre
  pour remettre le bon de livraison au chauffeur (`SITE.enter`, `Walker.handing`). Limiteur : essai de levage à 15 cm d'un bloc
  destiné au DÉPÔT A (pas « essayez de lever »). Gros plans `CraneCam.gros` / `FreeCrane.closeShot(nom)` (`shotPts`, `SHOT_VIEW`,
  fondu 0,9 s, environ 2,4 s) : seulement dans la démonstration (`{ shot }` du plan : patin, crochet, essai, pose).
  Pendant un défi, la caméra ne bouge pas (demande 281) : l'écart est signalé par le message et le témoin (limiteur :
  `flashHud('#dv-lim')`). Prévention : `CASE_ILLUS` montre chaque élément nommé des faits, `CASE_GOOD` la bonne pratique, affichée avec
  la réponse. Tests : `tests/simulateur.js` (plans dans l'ordre, durées bornées, aucun gros plan pendant un défi, trajet du travailleur, bonne pratique).
- Plein écran et application web (demande 284, les quatre) : `app/plein-ecran.js` = **module commun**, copie exacte dans les
  quatre (le modifier ici ou ailleurs, puis le recopier dans les quatre ; il ne lit que le document : titre, icône, variables des thèmes).
  Ordinateur, Android, iPad : API plein écran ; iPhone : le bouton plein écran (`.fs-btn`) ouvre l'aide en images « Sur l'écran
  d'accueil » (téléphone : aussi la ligne « Plein écran » de la feuille Options, `.pe-row`, ajoutée par le module) ; lancée depuis l'icône (`app.webmanifest`, `display: fullscreen`), le bouton est caché. Icônes `assets/app/`
  (`npm run icones`, `tools/icones-app.js`, rendu de l'accueil 3D). Test : `tests/plein-ecran.js`.
- **Édition 1.0 bêta** (demandes 290 et 293 du chariot, les quatre) : historique du navigateur comme le chariot (`initHistory()`,
  `histState()`, `histSync()`, `histPop()`, `src/main.js` : section dans l'adresse `#safety`, le retour ferme la fenêtre ouverte,
  met la grue libre en pause) ; lecture guidée (`settings.readFocus`, `#opt-focus`, classe `reading` sur `.sec-text`, `pt-on` sur le
  point lu) ; « Remettre les étapes en ordre » (`src/procedures.js`, source de chaque étape en commentaire ; écran `#proc`,
  `startProcedure()`, durée `procMinutes()` ; cartes en dessins SVG de la Sécurité, choix du propriétaire) ; Quiz 3D « trouver
  la pièce » (`startQuiz(true)`, `touchAnswer()`, `src/explore.js`) et remise à zéro des pièces vues (`xp-reset`, `resetSeen()`) ;
  durées : `DUREES` (**`src/main.js`**, pas data.js ; calcul détaillé en commentaire au-dessus), affichées sous le bouton Débuter
  (`#home-dur`, comme le chariot 1.99.97 ; plus dans le menu) et dans le Guide de séance des Réglages (`td[data-dur]`, mêmes
  valeurs : une seule source). Réglages : plan du chariot, six sections `<details class="fold set-sec">` (Séance, Narration et son,
  Affichage, Aides au simulateur, Commandes, Avancé) plus Sources et licence ; Avancé reçoit le correcteur des formateurs et les
  Nouveautés (`app/nouveautes.json`, tiré du README par `tools/nouveautes.mjs` au build).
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
4. **Dessin ajouté ou modifié** (`src/illustrations.js`, cas, procédures) : appliquer `docs/qualite/illustrations.md`
   (une seule vue, rendu en image et regardé à côté d'une référence, relecteur neuf qui ne voit que l'image).

## Publier (le propriétaire veut que chaque modification soit publiée)

Utiliser `/publier` (`.claude/skills/publier/SKILL.md`) : version (`npm run version:bump`), tests, commit,
push, pull request vers `main`, **fusion**, vérification du déploiement GitHub Pages.

**Homogénéité des quatre formations** (demandes 198 et 199 du chariot) : regrouper les petites corrections et publier une seule fois par série. À la fin de chaque série, faire le tour des demandes marquées « les quatre » ou « toutes » dans le registre du chariot (mathieuocp/chariotelevateur, messagerie/demandes.md ; copie locale /home/user/chariotelevateur) et appliquer ici celles qui ne le sont pas encore.

## Narration

Enregistrements MP3 dans `assets/voix/`, générés par `narration.yml` après chaque fusion dans `main`.
`tools/narration-texts.mjs` doit lister toutes les phrases passées à `speakPage()`.
`forVoice` (`src/voice-text.js`) ne lit pas les références entre parenthèses (LSST, CSA…).
Comme le chariot (demande 243) : `watchNarrHL()` (`src/main.js`) éclaire (`narr-hl`) ce que la voix nomme : sections du menu
à l'accueil (`HOME_MARKS`), vignettes de la Sécurité (`cards` de l'étape `safety`, position `N.progress()`), règle d'or lue
(`#gold-grid .gold`). Menu rentré (`nav-rail`) ou masqué : la commande de narration va au coin supérieur droit (`#narr-dock`,
`placeNarr`, `src/phone-ui.js`). Réglages : `#opt-voix` (voix enregistrée ou voix de l'ordinateur ; une seule voix est
enregistrée). La voix attend un premier geste (`navigator.userActivation.hasBeenActive`, `speakPage` et `src/tour.js`).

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

## Images d'abord (consigne du propriétaire, prioritaire)

Une image claire vaut mille mots, et c'est un langage universel. Les participants ne lisent pas tous bien
le français ; certains ont des difficultés en lecture. La formation est utilisée dans une école : elle
enseigne (enseignement explicite), ce n'est pas un simple mode d'emploi.

- **L'image remplace le texte** partout où elle peut le faire : interface, fiches, consignes, commandes,
  bilans. Le texte reste pour ce qui ne se dessine pas (articles de loi, normes, définitions).
- **Une image qui démontre** quelque chose : la situation, le geste, la pièce, le bon et le mauvais
  exemple. Jamais un logo générique ni une icône décorative.
- **Commandes** : montrer le dessin de la commande (manette, clavier, pupitre) avec la fonction dessinée
  sur chaque bouton. Au clavier, la voix nomme aussi la touche (« Sortez les stabilisateurs, touche S. ») :
  un repère pour la mémoriser (décision D19, demande 70 du propriétaire).
- **À l'écran, seulement l'essentiel** : pas de remplissage, pas de mots superflus (« Aide du
  simulateur », « Voici… »), pas de notes de programmeur ni de reprise des consignes du propriétaire.
  Le titre d'une fiche = le titre de ce qu'elle montre.
- Avant de publier, relire chaque texte affiché : peut-il devenir une image ? peut-il perdre la moitié
  de ses mots ?

## Compétences communes aux quatre formations (compte claude.ai)

Les règles d'écriture et de création communes au chariot élévateur, au pont roulant, au chargeur sur roues
et au camion-grue sont dans un seul module, `redaction-formation-fr`, enregistré dans les compétences du
compte claude.ai (une seule source, mise à jour une fois pour les quatre dépôts) :
- **`/redaction-formation-fr`** : à appeler pour tout texte de formation (fiche, narration, quiz, bilan,
  consigne, légende, accueil), qu'on le crée ou qu'on le révise ;
- **`/formation-ecran`** (du même module) : pour concevoir ou mettre en page une section, une démonstration,
  un modèle 3D ou une nouvelle formation.

Ce dépôt garde seulement ce qui lui est propre : la terminologie de la machine (`/ste100-writer`,
`references/francais-quebec.md`), `/publier`, `docs/qualite/suivi.md` et `tools/qualite/extraire.mjs`.
En cas de différence, ce CLAUDE.md l'emporte.

## Ton et rédaction (français du Québec)

Terminologie de la machine : `/ste100-writer` (`.claude/skills/ste100-writer/`, `references/francais-quebec.md`).
- **Priorité : la qualité des textes, égale dans les quatre formations** (demande 200). Le propriétaire est satisfait du ton actuel : on le garde, sans changer le vocabulaire pour rien. Le but : un texte facile à comprendre, qui a du sens, cohérent avec les images et la narration, et branché sur le marché du travail. L'**intention** est bienveillante, pas le ton : les consignes restent directes. La conversation « Qualité rédactionnelle » veille à cette qualité dans les quatre formations. On ne passe plus par Copilot ni par les fichiers Excel de textes.
- **Ton de la CNESST, adressé au participant** (demande 157 du chariot) : le ton des guides de la CNESST (`docs/sources/`), neutre, factuel,
  précis, mais avec « vous » et l'impératif (« Vérifiez l'angle… »), jamais l'infinitif. **Chaque consigne est suivie de sa raison
  technique** : « Gardez l'élingue loin des coins vifs. Un coin vif coupe les fibres. » Le risque se nomme avec le mot exact
  (renversement, coincement, rupture, chute de la charge, électrisation), comme un fait, sans dramatiser ; pas de « mort », « décès »,
  « accident mortel », ni de récit à sensation.
- **Formulation positive d'abord** (demandes 96, 157) : dire quoi faire. « Ne… jamais » est permis pour une **interdiction
  absolue** (« Ne passez jamais sous une charge suspendue. »), comme dans les guides de la CNESST ; pas de double négation.
  Une phrase peut réunir la cause et l'effet (jusqu'à 20 mots pour une consigne, 25 pour une description).
- Professionnel, bref ; vouvoiement ; le **pourquoi**, puis l'**action**. Mots clés en gras (`**…**`).
- Légendes : elles expliquent ce que l'image montre.
- **Loi 101** : noms de touches et de commandes en français.
- **Chaque fait vient d'une source consultée** (demande 187 du chariot, les quatre formations) : une exigence, une valeur, une fréquence ou un article se vérifie dans docs/sources/ (titre et page) ou dans le texte officiel. Sans source, on ne l'écrit pas comme une exigence : on dit qui décide (l'employeur, le fabricant) ou on le retire. Les textes suivent aussi les consignes du formateur, transmises par le propriétaire.

## Contraintes de l'environnement cloud

- GitHub : seulement `gh api` (REST). Pas de `gh pr`, pas de GraphQL.
- Si un heredoc est bloqué par le vérificateur, écrire le script dans un fichier (outil Write) puis l'exécuter.

## Corrections de texte des formateurs (demande 274, les quatre formations)

`app/correcteur.js` : **copie exacte** du module du chariot (le modifier au chariot, puis le recopier dans les quatre). Réglages › Avancé
(camion : Réglages) › « Corriger les textes » : le formateur touche un texte, le corrige, puis exporte un fichier
`corrections-<dépôt>-<version>-<date>.md` (formation, version, endroit, Avant, Après ; mêmes données en JSON à la fin).
Pour appliquer un fichier reçu : chercher chaque texte « Avant » dans `src/` (ou `index.html`) ; s'il a changé depuis la version
indiquée, ajuster la correction au texte actuel (garder l'intention du formateur) ; respecter les règles de rédaction ; puis
`npm run build`, tests, textes et narration, et publier. Signaler au propriétaire toute correction non appliquée et pourquoi.
