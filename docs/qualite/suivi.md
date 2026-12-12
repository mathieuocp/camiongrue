# Suivi de la qualité des textes — formation camion-grue (demande 152)

**État : tour 3 critiqué (90,2 / 100, cible atteinte, aucune barrière). Tour 3 — corrections : 13 points faits, 1 refusé (section « Tour 3 — corrections », en fin de fichier). Publié (demande 154 : publier dès que la formation atteint le niveau).**

**Pour reprendre : lire `CLAUDE.md`, `docs/qualite/processus.md`, `docs/qualite/grille.md`, puis ce fichier,
et reprendre au lot marqué ▶ sans refaire ce qui est coché.**

Cible (demande 154) : **90 / 100**, aucun critère du jury sous **8 / 10**, aucune barrière.

Branche : `claude/qualite-textes`. Demande 154 : la formation se publie dès qu'elle atteint la cible (pull request et fusion après le tour 3).

Mesure :

```
node tools/qualite/extraire.mjs > /tmp/textes.json
python3 tools/qualite/analyse.py /tmp/textes.json            # note A sur 40
python3 tools/qualite/analyse.py /tmp/textes.json --details  # chaque signalement, avec son id
```

L'id dit où corriger : `data:SAFETY[3] … .p2` = `src/data.js`, tableau `SAFETY`, 4e fiche, 3e point ;
`main.js:115` = ligne 115 de `src/main.js` ; `index.html:53` = ligne 53 ; `tour:2 … .say1` = `src/tour.js` ;
`libre-ex:palette.steps[1]` = `src/libre-ex.js`.

## Lots (une section de la formation par lot)

États : `à faire` → `▶ en cours` → `réécrit` → `critiqué (note)` → `corrigé` → `validé`.

| Lot | Section | Fichiers et clés | État |
|---|---|---|---|
| 1 | Accueil, parcours, menus | `data.js` : `WELCOME_VOICE`, `STEPS` (lead, voice), `LEVELS`, `QUIZ_INVITE*` ; `index.html` (accueil, avertissement, révision, outils de l'animateur) ; `main.js` (messages de l'application, outils) ; `phone-ui.js` ; `voice-text.js` (`forVoice`) | réécrit |
| 2 | Sécurité : lois et responsabilités | `data.js` : `THEORY` ; `QUIZ` (`s: 'theory'`) | réécrit |
| 3 | Sécurité : sécurité générale et outils | `data.js` : `SAFETY`, `LOAD_CHART.note` ; `QUIZ` (`s: 'safety'`) ; `main.js` : `TOOLS` (tableau, calage, lignes) | réécrit |
| 4 | Le camion-grue (pièces) | `data.js` : `PARTS` ; `explore.js` (présentation, messages des mouvements) | réécrit |
| 5 | Prévention (cas de la CNESST) | `data.js` : `ACCIDENTS` | réécrit |
| 6 | Signaux | `data.js` : `SIGNALS`, `SIGNAL_RULES`, `RADIO` ; `QUIZ` (`s: 'signals'`) | réécrit |
| 7 | Révision | `data.js` : `GOLDEN_RULES`, `READY`, `NEXT_PATH`, `QUIZ` (`s: 'review'`) | réécrit |
| 8 | Simulateur | `data.js` : `FREE_MSG`, `FREE_FAULTS`, `HOOK_LIFT`, `FREE_MISSIONS`, `FREE_LEVELS` ; `libre-ex.js` ; `libre.js` (messages, inspection) ; `libre-cam.js` ; `tour.js` | réécrit |

## Notes

| Tour | Date | Textes | Phrases | Moyenne (mots) | A /40 | B1 | B2 | B3 | B4 | B5 | B6 | Total /100 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Départ (premier analyseur) | 2026-12-12 | 768 | 1 352 | 8,3 | 31,5 | | | | | | | |
| Départ (analyseur avec filtre « style IA ») | 2026-12-12 | 768 | 1 352 | 8,3 | 31,0 | | | | | | | |
| Critique initiale (direction) | 2026-12-12 | | | | 32,0 | 6 | 5 | 5 | 5 | 7 | 6 | 66,0 |
| Après lot 1 | 2026-12-12 | 768 | 1 331 | 8,4 | 31,8 | | | | | | | |
| Après lot 2 | 2026-12-12 | 767 | 1 325 | 8,5 | 32,0 | | | | | | | |
| Après lot 3 | 2026-12-12 | 769 | 1 309 | 8,8 | 32,6 | | | | | | | |
| Après lot 4 | 2026-12-12 | 769 | 1 300 | 8,8 | 32,9 | | | | | | | |
| Après lot 5 | 2026-12-12 | 769 | 1 292 | 8,9 | 33,3 | | | | | | | |
| Après lot 6 | 2026-12-12 | 769 | 1 278 | 9,0 | 33,8 | | | | | | | |
| Après lot 7 | 2026-12-12 | 769 | 1278 | 9,0 | 33,8 | | | | | | | |
| Après lot 8 (tous les lots réécrits) | 2026-12-12 | 770 | 1 225 | 9,5 | 33,4 | | | | | | | |
| Fin du premier passage (lots 1 à 8, D1, retouches) | 2026-12-12 | 770 | 1 224 | 9,5 | 33,4 | | | | | | | |
| Tour 1 (critique, `docs/qualite/critiques/tour-1.md`) | 2026-12-12 | 770 | 1 224 | 9,5 | 34,5 | 8 | 8 | 8,5 | 6,5 | 7,5 | 7,5 | 80,5 |
| Après les corrections du tour 1 | 2026-12-12 | 769 | 1 247 | 9,5 | 35,6 | | | | | | | |
| Après la demande 157 (raison après chaque consigne des fiches) | 2026-12-12 | 769 | 1 275 | 9,5 | 35,5 | | | | | | | |
| Après le balayage (extraction complète, textes coupés aux balises) | 2026-12-12 | 727 | 1 231 | 9,6 | 35,6 | | | | | | | |
| Tour 2 (critique, `docs/qualite/critiques/tour-2.md`) | 2026-12-12 | 727 | 1 231 | 9,6 | 35,6 | 8,5 | 8,5 | 8 | 8,5 | 7,5 | 8 | 84,6 |
| Après les corrections du tour 2 (33 points, D1 révisée, D19 à D21) | 2026-12-12 | 727 | 1 250 | 9,6 | 36,1 | | | | | | | |
| Après la passe A3 (« avant le levage » → « avant de lever ») | 2026-12-12 | 727 | 1 249 | 9,6 | 36,2 | | | | | | | |
| Tour 3 (critique, `docs/qualite/critiques/tour-3.md`) | 2026-12-12 | 727 | 1 249 | 9,6 | 36,2 | 9 | 9 | 9,5 | 9 | 8,5 | 9 | 90,2 |
| Après les corrections du tour 3 (14 points : 13 faits, 1 refusé) | 2026-12-12 | 727 | 1 252 | 9,6 | 36,2 | | | | | | | |

Détail du départ : A1 6,2 · A2 7,7 · A3 4,1 · A4 6,9 · A5 6,6. Signalements : 293 nominalisations probables,
90 passifs probables, 55 négations, 8 mots alarmistes (« conséquences fatales », « accidents »).

## Décisions

- Extraction : les titres, libellés de bouton et étiquettes de moins de 4 mots, les étiquettes des schémas SVG
  (`src/illustrations.js`) et le tableau des touches (`index.html`, `cg-keys`) ne sont pas mesurés : la grille B1 ne
  s'applique pas à eux. Les choix de réponse des quiz sont mesurés s'ils ont 3 mots ou plus.
- Les références (`references-oqlf.md`) et la grille enrichie (gabarits, sources externes, contrôles de cohérence,
  consignes de rédaction pédagogique en SST) sont copiées du chariot ; `analyse.py` recopié (typographie OQLF corrigée,
  filtre « style IA »).
- Présentation d'une section au futur (« Vous y verrez… ») ; consignes à l'impératif avec « vous » ; descriptions au présent.
- Lot 1 : « l'enseignant », « l'élève », « Outils de l'animateur » → « le formateur », « le participant », « Outils du
  formateur » (règle du propriétaire). « accidents » → « situations » dans les messages de progression. Légende des cas :
  « Ce schéma est fait pour la formation. Il ne montre pas l'événement réel. »
- Les titres de page (`COURSE_TITLE`, `<title>`, accueil) ne changent pas dans ce travail.

- Lot 2 : chaque point des fiches commence par un verbe ou un mot clé en gras (structure d'écran) ; les obligations de l'employeur ont un sujet (défaut 8) ; « La sécurité n'est pas seulement l'affaire de l'employeur » est retiré (défaut 10) ; nom complet des règlements dit à la voix, sigle et article entre parenthèses (défaut 11). Fiche « Pourquoi cette formation » ramenée à 5 points. Nominalisations restantes : noms officiels des lois (« Loi sur la santé et la sécurité du travail »), gardées.
- Défaut 14 (apostrophes droites et courbes mélangées) : refusé pour l'instant. Les deux formes sont correctes ; les uniformiser dans les chaînes JavaScript risque de casser le code pour un gain invisible à l'oreille. À reprendre avec un script vérifié si le propriétaire le demande.
- Lot 3 : fiches de sécurité générale ramenées à 4 ou 5 points, chacun ouvert par un verbe ou un mot clé en gras ; « Entre deux portées du tableau, lisez la capacité de la portée la plus grande » (défaut 12, règle inchangée) ; « jamais avec la main » → « les mains à distance du boyau » ; « quand même » retiré de l'outil de calage ; « opérateur » → « la personne au poste de commande » dans les fiches. `forVoice` dit aussi degrés, newtons et « sur » pour ×. Les titres des fiches (`t`) ne changent pas : ils servent de clé aux illustrations et aux questions (`QUIZ[].r`).
- Lot 4 : fiches de pièces selon le gabarit « Le/La [pièce] [verbe] [quoi] », puis le geste ; phrases sœurs fusionnées (« Les rallonges sortent de la flèche secondaire pour augmenter la portée ») ; « Le tableau doit être en place » → « Gardez le tableau en place ». Les noms de pièces (`n`) ne changent pas (quiz « nommer la pièce »).
- Lot 5 : titres des cas = la situation de travail (« Décharger près de lignes électriques »), sans nommer l'événement. Le titre « bon geste » a été écarté ici : le titre s'affiche et se lit juste avant la question (et le quiz de placement l'y colle) ; il donnerait la réponse. Aucun sous-titre « Risque » ajouté (changement d'interface). « avec des conséquences fatales » et « violemment » retirés (défauts 3, 4) ; explication = le pourquoi, mesures de prévention = les gestes, sans redite (défauts 1, 2). Faits des rapports gardés.
- Lot 6 : tous les signaux à bras sont décrits à l'impératif, comme une consigne au signaleur (avant : mélange de descriptions sans verbe d'action et d'impératifs). Les gestes eux-mêmes ne changent pas. Dialogue radio au vouvoiement (« Continuez », « Restez immobile »), « on lève » retiré.
- Lot 7 : parcours « Et après ? » en phrases avec verbe ; explication du scénario de révision sans « On ne fait pas de moyenne » (règle dite au positif, la même que la fiche Capacité).
- Lot 8 : messages du simulateur en phrases complètes (« La charge est décrochée », « Le câble est trop court ») ; « Mission réussie » → « Mission N terminée » (défaut 13 : la mission 3 dit la capacité, puis le geste) ; « Danger : », « Attention : » retirés des messages ; « Aucun mouvement de grue sans stabilisateurs » → « la grue bouge seulement quand ils sont au sol » (défaut 9) ; visite guidée : « Voici… », « Ici, la caméra… », « Les touches à utiliser y sont » réécrits. Les mots que `libre.js` cherche dans les étapes (« Levez », « Amenez », « Posez », « décroch », « {E} ») et le préfixe « Mission N : » sont gardés.
- Signalements gardés : (1) « passifs » : presque tous sont « être + état » qui décrivent ce que l'image montre (« Le câble est incliné », « La charge est posée »), pas des passifs ; (2) « nominalisations » : termes du métier (capacité, levage, calage, rotation, mouvement), à garder ; (3) « pièces essentielles » : nom de la catégorie ★ du catalogue, pas une emphase ; (4) « Opération sécuritaire » : titre officiel (point ouvert).
- **Cas EN004130 (fourches), réglé avec le rapport** (`chariotelevateur/docs/sources/ed004130.txt`) : le travailleur commande
  la grue avec une télécommande, **debout sur la plateforme, sous la charge** ; à 7,9 m, le paquet **accroche le mât** et chute
  en partie sur lui (p. 11 du fichier, page 7 du rapport, déroulement) ; causes retenues : chute du paquet et position sous la
  charge (p. 6, abrégé des causes) ; CSTC, art. 3.10.4 : aucun travailleur sous une charge (p. 16). Faits, bon choix et
  explication du cas réécrits en conséquence. Point ouvert fermé.
- **Demande 157 (décision du propriétaire, grille et CLAUDE.md du chariot)** : ton des guides de la CNESST, « vous » et impératif ;
  chaque consigne importante suivie de sa raison technique ; risque nommé par son mot exact (renversement, coincement, rupture,
  chute de la charge, électrisation), sans dramatiser ; « Ne… jamais » permis pour une interdiction absolue ; phrases jusqu'à
  20 mots (consigne) ou 25 (description). Appliqué : les 10 fiches de sécurité repassées, une raison ajoutée à 33 consignes
  (ex. « Protégez les arêtes vives avec des coins de protection. Une arête vive coupe l'élingue. ») ; « se renverser »,
  « se rompre » dans les fiches. Nouvelle interdiction absolue citée : « Ne laissez jamais personne sous une charge suspendue
  (CSTC, art. 3.10.4) » — texte de l'article cité dans le rapport EN004130 (`docs/sources/ed004130.txt`, p. 16 du fichier).
  Raison des lignes électriques et de la sortie à pieds joints : guide *Gréage et levage* (p. 152 du fichier, « sauter pieds
  joints… à petits pas ») ; limiteur de portée : *Fiche explicative des risques – grutier* (Grutier.txt, p. 8).
- **D18** (cadenassage, RSST art. 195 à 207) : copiée dans `decisions.md` ; aucune référence au cadenassage ni aux art. 188.x
  dans les textes du camion-grue (recherche « 188. », « cadenass ») : rien à changer.
- Tour 1 : fiches de sécurité : le titre affiché (`t`) peut changer ; la clé de progression est `id` (ancien titre) quand il existe.
- Décisions communes de la direction (`docs/qualite/decisions.md`, copié) :
  - **D1** angle des élingues : fiche Élingues et explication du quiz → « au moins 45° avec l'horizontale, idéalement 60° ;
    sous 45°, élingues plus longues ou palonnier ». « À 30°, chaque élingue porte toute la charge » reste comme explication.
    L'illustration (`illustrations.js`, 60° bon, 30° mauvais) reste juste. Le simulateur du camion-grue ne mesure pas
    l'angle des élingues : rien à changer.
  - **D6** arrêt d'urgence : le texte dit déjà « les deux bras tendus à l'horizontale, paumes vers le bas, va-et-vient
    rapide de l'avant vers l'arrière » ; toute personne peut le donner. Conforme.
  - **D3** « opération », « opérateur » : phrases dites → « utilisation sécuritaire », « vous », « la personne au poste de
    commande ». Restent : le titre officiel (D4, point ouvert) et « opérateur » comme nom de rôle face au signaleur
    (signaux, radio, quiz des signaux) et dans les faits des rapports de la CNESST. Passer à « grutier » : voir points ouverts.
  - **D7** « élingage » : aucune occurrence de « élinguage » dans les textes.

## Critique initiale (direction, 12 décembre) : les 15 défauts

Source : `chariotelevateur/docs/qualite/critiques/2026-12-12-initiale.md`, section 4.

| # | Défaut | Traitement | État |
|---|---|---|---|
| 1 | Phrase répétée (cas balancier, explication) | lot 5 | fait |
| 2 | Triple redite (cas poste de commande) | lot 5 | fait |
| 3 | « avec des conséquences fatales » (2 cas) | lot 5 | fait |
| 4 | « heurte violemment » | lot 5 | fait |
| 5 | Titres des cas = accident | lot 5 : titre = la situation de travail (voir décisions) | fait |
| 6 | Calque « opération sécuritaire » | lot 1 : « utilisation sécuritaire » dans les phrases dites ; le **titre officiel** de la formation reste (consigne de la direction : ne pas renommer la formation) → point ouvert | fait (phrases) |
| 7 | « pour travailler en maîtrise », « pour valider un levage » | lot 1 : « qui gardent le levage sous votre maîtrise » ; « valider » retiré | fait |
| 8 | Infinitifs isolés (obligations de l'employeur) | lot 2 : mot clé en gras + phrase avec sujet | fait |
| 9 | « Aucun mouvement de grue sans stabilisateurs. » | lot 8 | fait |
| 10 | Morale « La sécurité n'est pas seulement l'affaire de l'employeur. » | lot 2 | fait |
| 11 | Sigles et articles lus (CSTC, RSST, art. 5.2.1) | lot 1 : `forVoice` retire aussi les parenthèses « (CCQ… », « (section… », épelle CNESST, CCQ, ASME, dit volts, tonnes, kilonewtons, newtons par centimètre carré ; lots 2-3 : nom complet du règlement, référence entre parenthèses | fait (voix) |
| 12 | « Entre 2 portées, prenez la plus grande » ambigu | lot 3 : « lisez la capacité de la portée la plus grande » | fait |
| 13 | « Mission réussie : la poutre ne peut pas aller au dépôt » | lot 8 | fait |
| 14 | Typographie : apostrophes mélangées ; « 30 t » lu | lot 1 : `forVoice` dit « tonnes » ; apostrophes : voir décisions | refusé en partie (voir décisions) |
| 15 | Introduction de 17 phrases | lot 1 : `WELCOME_VOICE` ramené à 6 phrases | fait |

## Points ouverts pour le propriétaire

Tranchés par la direction (`decisions.md`) et retirés d'ici : titre de la formation (D10 : « Utilisation sécuritaire d'un
camion-grue »), nom de la personne qui commande la grue (D11 : « grutier »), vue « Caméraman » (D12 : « Vue cinéma »),
« pièces essentielles » (D8 : « pièces clés »), exercices du simulateur absents de la narration (D14 : à ajouter),
titres des cas de prévention (D13 : titre = situation de travail, conforme).

- ~~Palonnier ou poutre d'écartement~~ : tranché par la direction (D1 révisée, « poutre d'écartement »), appliqué au tour 2.
- **Contact avec une ligne, poste de commande latéral (D21)** : le guide *Gréage et levage* (p. 143-145) parle seulement de la
  cabine. Le modèle 3D montre le grutier debout sur un marchepied grillagé posé au sol, à côté du camion : ce n'est pas une
  plateforme de la machine. Le texte dit donc « restez sur le camion-grue, sans toucher le sol » (D21), sans consigne propre au
  poste latéral. Question au formateur : au poste latéral, le grutier doit-il rester sur place, ou quitter le poste en sautant
  pieds joints ?
- **Distance de 10 m après un contact** (critique du tour 2, point 30) : valeur d'origine, gardée ; aucune source dans
  `docs/sources/` (le guide dit « éloigner toutes les autres personnes »). Source à fournir (Hydro-Québec).
- **Témoin rouge et rentrer les rallonges** : le simulateur bloque tout sauf la descente au treuil quand une charge suspendue est
  au rouge (voir Tour 2, point 4). Sur un vrai limiteur, rentrer les rallonges est souvent permis : à confirmer avec le manuel du
  fabricant, puis aligner le code et le texte.
- **« Camion-flèche »** (critique n° 21) : terme de la CCQ à confirmer auprès d'elle (certificat ou activité partagée).

## Tour 1 — corrections (critique du 12 décembre, 64 points)

Source : `docs/qualite/critiques/tour-1.md`, section 4. États : à faire / fait / refusé (raison).

| N° | Point (résumé) | État |
|---|---|---|
| 1 | D10 titre « Utilisation sécuritaire d'un camion-grue » partout | fait : `COURSE_TITLE`, `STEPS.grue.head`, `main.js` (téléphone), `index.html` (titre, en-tête, accueil, description), README, CLAUDE.md, package.json |
| 2 | D11 « opérateur » → « grutier » | fait : 17 textes (signaux, radio, quiz, libre-cam, main.js, index.html, cas ligne → « travailleur »). Fiche `SAFETY[7]` : nouveau titre (n° 45) ; **id stable** = ancien titre (`id`, fonction `sheetKey` de `main.js`) : `QUIZ[].r`, coches « lue » et « À revoir » gardées ; clé d'illustration → « Position du grutier » (`illustrations.js`, `fig`, `GOLDEN_RULES[6].art.th`). « opérateur » reste seulement dans des commentaires de code et cette clé interne |
| 3 | D12 « Caméraman » → « Vue cinéma » | fait : nom de la vue « Cinéma » (`CAMS`, menu, étiquette, infobulles), `STEPS.grue.lead/voice`, tableau des touches ; id interne `cameraman` gardé (choix mémorisé, tests) |
| 4 | D8 « pièces clés » | fait : `QUIZ_INVITE_PARTS`, `READY[5]`, `main.js` (étape), `explore.js` (filtre « ★ Pièces clés », infobulle, progression, fiche) |
| 5 | D14 textes dits ajoutés à narration-texts.mjs | fait : ajoutés : exercices (`${ex.t}. ${ex.d}` et chaque étape, même transformation que `keyText(t, false)`), `FREE_FAULTS[].m`, question seule des cas, visite d'inspection (`INSPECT_TOUR`, déplacée dans data.js), avertissements `lineNear` et `zoneWarn` (déplacés dans `FREE_MSG`), fin d'exercice (26 notes possibles, `exerciseEndVoice`). Résultat du test de placement : phrase fixe (`PLACEMENT_VOICE`), les nombres restent à l'écran. 301 textes |
| 6 | QUIZ[26] question à 30° (D1) | fait (question « À cet angle, combien peuvent-elles porter ensemble ? » ; explication : « Sous 45°, changez le montage… », D1) |
| 7 | QUIZ[29].a0 « la grue lève seulement du matériel » | fait |
| 8 | Règle du témoin rouge dite d'une seule façon | fait : « Au rouge, seuls les mouvements qui rapprochent la charge du camion ou la descendent fonctionnent. » dans `SAFETY[5].p3`, `QUIZ[16].e`, `PARTS.limiteur.r`, `PARTS.temoins.r` ; `PARTS.limiteur.d` : « bloque les mouvements qui éloignent ou montent la charge ». Simulateur : `overload` → « Rapprochez la charge du camion {G} ou descendez-la {H} » ; `overloadHold` gardé (cas voulu de `libre.js` : à 100 % et plus avec la charge suspendue, seule la descente marche) → « seule la descente de la charge reste possible ». Aucune règle nouvelle : description du limiteur ; rien sur le sujet dans Grutier.txt ni le guide Gréage et levage (recherche « limiteur ») |
| 9 | « touche au » → « touche le » | fait (3 textes) |
| 10 | tour say1 virgule « touche S, » | fait (`keyIn` dans `tour.js`) |
| 11 | tour say2 virgule « touche Espace, » | fait |
| 12 | tour:4 say2 bouton Vue | fait |
| 13 | index.html:113 citation | fait |
| 14 | Guide du formateur à l'impératif (D2) | fait (6 lignes du guide de séance) |
| 15 | Point final des missions palette, madriers | fait |
| 16 | « kilos » → « kg » à l'écran | fait : missions, exercices, message de charge accrochée (`hookedLoad`) ; la voix dit « kilos » (`forVoice`) |
| 17 | Nombres sans unité en lettres sous 10 | fait : fiche, pièce, deux choix de quiz, infobulle du quiz des pièces, schéma de l'état de la grue |
| 18 | FREE_MSG.padOff | fait |
| 19 | FREE_LEVELS.normal.d et index.html:150 | fait (`FREE_LEVELS.normal.d` et note d'`index.html`) |
| 20 | FREE_MISSIONS.beton.t « témoin » | fait |
| 21 | « camion-flèche » : un seul terme, expliqué | fait en partie : un seul libellé partout (« qualification plus restreinte, appelée « camion-flèche » ») ; terme officiel de la CCQ non vérifié (aucune source dans `docs/sources/`) → point ouvert |
| 22 | SAFETY[1].p2 crochet et fourche | fait |
| 23 | SAFETY[9].d « cèdent » | fait |
| 24 | SAFETY[5].p3 vert / jaune / rouge | fait (avec n° 8) |
| 25 | SAFETY[5].d « plus… plus » | fait |
| 26 | SAFETY[0].d improviser | fait |
| 27 | SAFETY[8].d chutes | fait |
| 28 | SAFETY[7].d ellipse | fait : « les personnes et les fils autour du dépôt sont aussi hors de votre vue » (sans ellipse, moins de 20 mots) |
| 29 | ACCIDENTS.poste.facts | fait : « un manipulateur, un accessoire qui saisit la roue » (« pince » non vérifié dans le rapport) |
| 30 | ACCIDENTS.fourches.a0 | fait, avec les faits du rapport EN004130 (voir décisions) : choix a0 « Commander la grue du sol, hors du plateau et de l'espace sous la charge » |
| 31 | ACCIDENTS.ligne.e | fait |
| 32 | ACCIDENTS.balancier.facts | fait |
| 33 | FREE_MSG.stop | fait (aussi les infobulles du bouton Arrêt) |
| 34 | FREE_FAULTS.inspection.t | fait |
| 35 | FREE_FAULTS.vitesse.t | fait |
| 36 | PARTS.verin1.r | fait |
| 37 | PARTS.camion.r | fait |
| 38 | WELCOME_VOICE maîtrise | fait |
| 39 | STEPS.grue.lead positif | fait (aussi la même phrase négative de l'accueil, `index.html`) |
| 40 | main.js:600 calage | fait (`main.js`, outil de calage) |
| 41 | libre.js:764 fin de l'inspection | fait (`INSPECT_END`) |
| 42 | libre.js:755 madrier → calage | fait (« une plaque de calage », comme le modèle 3D) |
| 43 | QUIZ[14].q chiffre et grandeur | fait |
| 44 | QUIZ[36].e remblai « peut céder » | fait |
| 45 | Titres des fiches SAFETY = le bon geste | fait : 8 titres au bon geste (« Écarter les personnes de la zone »… « Inspecter la grue chaque jour ») ; id stable (ancien titre) pour la progression et `QUIZ[].r` ; test d'interface mis à jour |
| 46 | Palonnier expliqué | fait : « un palonnier, une poutre placée entre le crochet et les élingues » (fiche et quiz). Source : guide CNESST *Gréage et levage*, p. 99 du fichier (p. 92 imprimée) : la **poutre d'écartement** évite les angles trop aigus ; le **palonnier** répartit la charge. Voir point ouvert pour la direction (D1) |
| 47 | Remblai frais expliqué | fait (« Un remblai frais, fait de terre rapportée récemment, peut aussi céder ») |
| 48 | QUIZ[4].q sans sigle | fait |
| 49 | QUIZ[7].q | fait |
| 50 | THEORY[0].p3 personne qui dirige | fait |
| 51 | THEORY[0].p1 redite | fait : point retiré (la phrase proposée sur l'expérience énonçait une règle sans source) |
| 52 | THEORY[0].d « Après une erreur » | fait |
| 53 | SAFETY[4].d « peut basculer » | fait |
| 54 | SAFETY[1].d charge qui glisse | fait |
| 55 | SAFETY[1].p4 deux règles | fait : la règle « Avant de déplacer le camion-grue, rangez la grue, puis rentrez les stabilisateurs » passe dans `SAFETY[4]` |
| 56 | SAFETY[4].p1 | fait |
| 57 | SAFETY[7].p3 toit | fait |
| 58 | Distance d'approche « trouver » | fait (`STEPS.safety.lead/voice`, `READY[3]`) |
| 59 | libre-ex limiteur titre | fait |
| 60 | PARTS.boyaux.r | fait |
| 61 | main.js:617 légende des cas | fait (légende et infobulle) |
| 62 | FREE_FAULTS.contact.m | fait |
| 63 | libre.js:643 clavier et souris | fait |
| 64 | forVoice 911 | fait |

Tests du tour de correction (dernière version) : `test:interface` et `test:simulateur` réussis ; `tools/narration-texts.mjs` sans erreur ; fiche de sécurité vérifiée à l'écran (1366 × 768, 1920 × 1080).

Autres demandes de la direction (tour de correction) :

| Point | État |
|---|---|
| Copier `grille.md`, `decisions.md` (D1 à D16), `references-oqlf.md`, `analyse.py` à jour du chariot | fait (A = 34,5 avec l'outil à jour) |
| `extraire.mjs` lit aussi `COURSE_TITLE`, `goal`, `head`, `w` et les tableaux d'`index.html` | fait : libellés extraits à part (`--libelles`, `--tout`), non mesurés ; contrôle des termes D8, D10, D11, D12 sur tout (avertissement `TERME` sur la sortie d'erreur) ; id des questions = titre affiché |
| Balayage (`tools/qualite/balayage.py`, outil commun copié) : textes visibles hors de l'extraction | fait : **139 → 89** au compte brut de l'outil, **0 texte réel manquant**. `extraire.mjs` lit maintenant tous les fichiers de `src/` (petit lecteur qui saute commentaires et expressions régulières, coupe aux balises et aux `${…}`, lit `title`, `aria-label`, `alt`, `placeholder`), tous les nœuds de texte et attributs d'`index.html`, les niveaux cachés (`LEVELS`), les références des cas. Les 89 restants sont des **exclusions justifiées**, toutes des erreurs de lecture de `balayage.py` : 46 chaînes déjà extraites mais lues avec leur `\'` ou `\n` (l'outil ne déséchappe pas ; vérifié une à une par un script qui déséchappe) ; 26 morceaux de commentaires de code avec une apostrophe (cadrage, home3d, hardhat, libre.js, tour.js, truck.js, data.js, voice-text.js) ; 15 fragments coupés entre deux champs d'un objet de `data.js` (`PARTS[].d` et `.r`, `QUIZ[].r`, couverts) ou d'un gabarit (`tour.js` 38 et 45, `main.js` 854, `truck.js` 348) ; 1 clé interne (`SAFETY[7].id`, jamais affichée) ; 1 règle de prononciation (`voice-text.js`). À signaler à la direction : `balayage.py` gagnerait à déséchapper `\'` et à sauter les commentaires. |
| Relecture des textes nouvellement couverts (338 libellés et phrases) | fait : « chaque faute grave peut blesser ou tuer » → « une faute grave peut causer un renversement, une électrisation ou la chute de la charge » (demande 157) ; infobulle du formateur à l'impératif (« remettez », D2) ; « cliquer » → « cliquez » (infobulles Stabilisateurs, Crochet) ; « parmi 4 noms », « les 3 sources » en lettres. Le reste est conforme (libellés, étiquettes de schéma, touches). |
| Phrases de plus de 20 mots (A2) | fait : 21 phrases coupées en deux (cas, quiz, fiches, accueil, outils) |

## Tour 2 — corrections (critique du 12 décembre, 33 points)

Source : `docs/qualite/critiques/tour-2.md`, section 5. Décisions de la direction appliquées : D1 révisée, D19, D20, D21 ;
témoin rouge selon le code ; « camion-flèche » inchangé (D4, question ouverte). `decisions.md` (D1 révisée, D19 à D21) et
`tools/qualite/balayage.py` (chaînes et commentaires lus correctement) commités au début du tour (`e30b023`).

| N° | Point | État |
|---|---|---|
| 1 | Poutre d'écartement (D1 révisée) | fait : `SAFETY[6].p1` « Sous 45°, prenez des élingues plus longues ou une poutre d'écartement. Cette poutre empêche les angles trop aigus. » (*Gréage et levage*, p. 91 : « les élingues ne risquent pas […] de former des angles trop aigus ») ; `QUIZ[26].e` idem. Plus aucun « palonnier » dans les textes |
| 2 | « écart », pas « faute » (D20) | fait : `libre.js` menu des exercices, fin d'exercice (2), pratique libre (2), « Écarts graves », « Aucun écart jusqu'ici », « un écart grave peut causer… », libellé « Écarts ». Ces textes ne sont pas dits (fin d'exercice dite : `exerciseEndVoice`, sans « faute ») |
| 3 | Contact avec une ligne (D21) | fait, selon *Gréage et levage* p. 143-145 : `SAFETY[3]` « Restez sur le camion-grue sans toucher le sol » (raison : main sur le camion + pied au sol) ; reculer à 10 m, ne laisser personne s'approcher ni toucher, télécommande à la même distance ; « Quittez le camion seulement en cas d'absolue nécessité, par exemple un feu. Sautez alors pieds joints, loin de la machine. Ne descendez jamais par les marches » ; « Éloignez-vous ensuite à petits pas, les pieds rapprochés ». `QUIZ[11]` (q : « Vous êtes sur le camion-grue », a0 « Je reste sur le camion… »), `QUIZ[12]` (« Comment quittez-vous le camion ? », « loin du camion », « Ne descendez donc jamais par les marches »), `GOLDEN_RULES[5]` « restez sur le camion », `ACCIDENTS.ligne.lessons`. Pas de « plateforme du poste » : le marchepied du modèle 3D repose au sol (point ouvert) |
| 4 | Témoin rouge | fait, **selon le code** et non selon la proposition du critique. `libre.js` (`update`, règle `hold`) : charge suspendue à 100 % et plus = seule la descente au treuil fonctionne ; règle `overload` : tout mouvement qui augmente le pourcentage, la portée ou la charge levée est refusé. « Rapprocher la charge » ne marche donc pas toujours. Texte : « Au rouge, le limiteur bloque les mouvements qui éloignent ou montent la charge. Descendez alors la charge avec le treuil : ce mouvement garde la même portée. » (`SAFETY[5].p3`) ; `PARTS.limiteur.r`, `PARTS.temoins.r` ; `QUIZ[16]` : « La charge est suspendue au crochet… », bonne réponse « Descendre la charge avec le treuil » (avant : « Rentrer les rallonges », refusé par le simulateur dans ce cas). `FREE_MSG.overload` (« Rapprochez la charge du camion ou descendez-la ») reste : il suit la règle `overload` |
| 5 | « avant de monter » | fait : « Levez la charge de quelques centimètres, puis vérifiez qu'elle est stable sur la fourche. » (fusion avec la leçon « quelques centimètres ») |
| 6 | `SAFETY[7].d` redite | fait : « Un dépôt hors de votre vue cache aussi les personnes et les fils autour. » |
| 7 | « l'y amener » | fait : « Ainsi, même une fausse manœuvre garde la flèche loin de la ligne. » |
| 8 | « Personne ne doit » | fait : « Aucun travailleur ne doit se tenir sous une charge (CSTC, art. 3.10.4). » |
| 9 | Redite du cas des fourches | fait : phrase télécommande retirée de `.e` ; leçons ramenées à 3 |
| 10 | « il » loin de son nom | fait : « Avant le levage, appelez le distributeur d'électricité si la tension est inconnue. Appelez-le aussi si le travail doit se faire plus près. Il peut alors mettre la ligne hors tension. » |
| 11 | Deux superlatifs | fait : « prenez la capacité de la portée la plus longue. Cette capacité est la plus faible, donc la plus sûre. » ; `QUIZ[17].e`, `QUIZ[36].e` |
| 12 | `QUIZ[26].e` infinitif sujet | fait : « Les deux capacités s'additionnent, pour 2 000 kg, seulement si les élingues sont verticales. » |
| 13 | « verticale du crochet » | fait : « Le crochet se trouve 2 m à côté de la charge. Pouvez-vous tirer la charge avec la grue ? » |
| 14 | « part en balancier » | fait : « la charge se balance aussi vers le crochet » |
| 15 | « principe de base » | fait : « Pourquoi la barge s'est-elle balancée ? » |
| 16 | `RADIO.rules[2]` | fait : « Quand le grutier ne voit pas la charge… S'il ne vous entend plus… » |
| 17 | Deux-points sans lien | fait : « …seulement du matériel, jamais une personne. Pour guider la charge, restez au sol et tenez un câble de guidage. » |
| 18 | Chiffre attaché au bloc | fait : « Le limiteur de moment de charge bloque le levage. Le bloc de 3 000 kg dépasse la capacité à cette portée. » (mission 4 et exercice ; « décrochez le bloc {E} » gardé pour `libre.js`) |
| 19 | « votre avance » | fait : « où vous en êtes » |
| 20 | `STEPS.synth.lead` | fait (deux phrases) |
| 21 | « sous… sous » | fait : « …directement sous des lignes électriques. Ces lignes sont sous tension. » |
| 22 | « la barge » | fait : « la première barge » |
| 23 | `PARTS.patins.r` raison | fait |
| 24 | `PARTS.urgence.r` | fait : « Essayez le bouton chaque jour : il doit arrêter tous les mouvements. » |
| 25 | `SAFETY[8].p2` raison | fait : « Vous déchargez ainsi chaque article sans déplacer les autres. » |
| 26 | « souvent » non sourcé | fait : « Une décision prise à la dernière minute peut mener à une surcharge ou à un renversement. » |
| 27 | Sigle CSTC dans des choix dits | fait : `QUIZ[6].a1` « Le Code de sécurité pour les travaux de construction » ; `QUIZ[10].a1` « Aucune : la règle vaut seulement sur un chantier » |
| 28 | « max. » | fait : « Capacité ici : » (étiquette du canevas, place comptée) |
| 29 | « = » de l'infobulle | fait |
| 30 | 10 m sans source | **refusé (gardé)** : valeur d'origine, non modifiable sans source ; aucune source dans `docs/sources/`. Point ouvert |
| 31 | « pèsent ensemble » | fait ; « trois pièges » → « trois problèmes » (remarque B3) |
| 32 | `SIGNALS.lentement` | fait : « Par exemple, faites ainsi le signal Monter la charge pour monter lentement. » |
| 33 | `CLAUDE.md` l. 121 (D19) | fait : « Au clavier, la voix nomme aussi la touche (« Sortez les stabilisateurs, touche S. ») » |

Points partiels et ouverts du tour 1 : 8 (témoin rouge) fait (point 4) ; 21 (« camion-flèche ») **gardé** (D4, question ouverte
pour le propriétaire, terme de la CCQ) ; 22 fait (point 17) ; 28 fait (point 6) ; 46 fait (point 1).

Partie A en plus (A2, A5) : phrases de plus de 20 mots ramenées à 0 (`THEORY[4].d` et `.p1`, mission 4, ligne, `index.html`
références) ; négations remplacées par la forme positive quand le sens le permet (« garde la flèche loin de la ligne »,
« elle reste loin de vous », « réduisez la portée », « la charge s'éloigne toujours de lui »…) ; interdictions absolues gardées
(« Ne descendez jamais par les marches », « Ne laissez jamais personne sous une charge »). Parenthèses longues d'`index.html`
réécrites. Passe A3 : « avant le levage » → « avant de lever » (cas, radio, signaux d'usage), « le levage lent » → « monte lentement », mission 4 « empêche de lever le bloc » ; dans l'étape de l'exercice du limiteur, « bloque le levage » reste (le mot « lever » y déclencherait l'aide « Levez la charge », `libre.js`, `hint`) et « Respectez le blocage » devient « Laissez le bloc au sol ». A3 (4,8) reste bas : termes du métier (capacité, levage, calage, mouvement) et états visibles (D15).

Mesures : A = 35,6 → **36,2** (A1 8,0 · A2 8,0 · A3 4,8 · A4 8,0 · A5 7,3) ; 727 textes, 1 249 phrases, 9,6 mots, 0 phrase de plus
de 20 mots. Balayage : 66 signalés sur l'extraction mesurée (libellés extraits à part), **7 sur `--tout`**, tous des exclusions
connues (clé interne `SAFETY[7].id`, fragments de gabarits, code, règle de prononciation) : aucun texte réel manquant.
Tests : `npm run build`, `tools/narration-texts.mjs` (301 phrases, sans erreur), `test:interface` et `test:simulateur` réussis ;
fiches « Contact » et « Capacité » vues à 1366 × 768 (150 %) et 1920 × 1080.

## Tour 3 — corrections (critique du 12 décembre, 14 points)

Source : `docs/qualite/critiques/tour-3.md`, section 6. Priorité 1 (1 à 5) et priorité 2 (6 à 10) avant la publication,
puis la finition (11 à 14). Aucune valeur ni référence légale changée ; le « 10 m » reste (question ouverte au propriétaire,
même valeur que le chargeur).

| N° | Point | État |
|---|---|---|
| 1 | Contact : consigne impossible au poste latéral au sol | fait, sans consigne inventée (D21 : « sans jamais toucher la machine et le sol en même temps ») : `SAFETY[3].p0` « **Si vous êtes sur le camion-grue, restez-y** sans toucher le sol. » (raison gardée) ; `GOLDEN_RULES[5]` « Contact avec une ligne : ne touchez jamais le camion et le sol en même temps » ; `ACCIDENTS.ligne.lessons` « Après un contact, ne touchez jamais le camion et le sol en même temps. Le courant passerait par votre corps. » La question au formateur sur le poste latéral reste ouverte |
| 2 | `ACCIDENTS.ligne.a0` « loin » vague | fait : « Placer le camion pour que la flèche, même toute déployée, reste hors de la distance d'approche » ; la leçon 1 dit la même règle (avant : « hors de portée des lignes ») |
| 3 | `QUIZ[16]` question sur la machine | fait : « Que faites-vous ? » ; choix au « je » (« Je descends la charge avec le treuil », « Je sors les rallonges vers le dépôt », « J'abaisse la flèche vers le dépôt », « Je tourne la grue vers le dépôt ») ; explication : « Au rouge, la grue porte tout ce qu'elle peut lever à cette portée. Descendez la charge avec le treuil : elle descend à la verticale, sans s'éloigner du camion. Si vous sortez les rallonges ou abaissez la flèche, la portée augmente, et la surcharge aussi. Une fois la charge au sol, rapprochez le camion-grue ou allégez la charge. » « Zone de capacité » (non sourcée) retirée. Rouge à 100 % (`libre.js`, lampe) : concorde. Le quiz n'est pas dit (`narration-texts.mjs`) |
| 4 | « 10 m » sans source | **refusé (gardé)** : valeur d'origine ; question ouverte au propriétaire (source à fournir ou « loin du camion-grue, de la charge et des câbles ») ; le chargeur garde la même valeur pour rester cohérent |
| 5 | Schéma Contact « Personne à moins de 10 m » | fait : « Zone interdite : 10 m · feu : sauter pieds joints » (`illustrations.js`) |
| 6 | `SAFETY[7].d` « un dépôt… cache » | fait : « Si vous **perdez le dépôt de vue**, vous perdez aussi de vue les personnes et les fils autour. » (sujet = vous ; sans négation ni passif, choisi plutôt que « vous ne voyez pas non plus ») |
| 7 | `SAFETY[2].p1` « une fausse manœuvre garde » | fait : « Ainsi, même après une fausse manœuvre, la flèche reste hors de cette distance. » |
| 8 | Phrase du calage en double | fait : `PARTS.patins.r` « Placez toujours un calage sous chaque patin. Sans calage, le patin peut s'enfoncer dans le sol. » |
| 9 | « 10 m » dit de trois façons | fait : « à au moins 10 m » partout (`SAFETY[3].p1`, `.img`, `QUIZ[11].a0`, `ACCIDENTS.ligne.lessons`) ; valeur inchangée |
| 10 | `SIGNALS.lentement` « monter… pour monter » | fait : « Par exemple, pour monter la charge lentement, faites le signal de montée d'une main et gardez l'autre main immobile. » |
| 11 | Arrêt : « de l'avant vers l'arrière » | fait : « bougez-le d'avant en arrière, à l'horizontale » ; « bougez-les vite d'avant en arrière » (D6, va-et-vient) ; le schéma montre déjà une flèche dans les deux sens |
| 12 | Référence « CNESST et Hydro-Québec » | fait : « CNESST, *Gréage et levage – Guide de sécurité* (p. 141 à 145) : travail près des lignes électriques et conduite à tenir après un contact. » (pages vérifiées dans `guide-greage-levage.txt`) |
| 13 | « 30 centimètres » contre « quelques centimètres » | **refusé (gardé)** : le simulateur valide l'étape quand la charge monte d'au moins 0,2 m (`lifted('blocs', 0.2)`, `lifted('poutre', 0.2)`, `libre-ex.js`) ; « quelques centimètres » ferait arrêter le participant avant ce seuil. Les fiches et le quiz gardent « quelques centimètres » (vrai levage) |
| 14 | Schéma Capacité | fait : « Portée plus longue : capacité plus faible » |

Mesures : A = **36,2** (A1 8,0 · A2 8,0 · A3 4,9 · A4 8,0 · A5 7,3) ; 727 textes, 1 252 phrases, 9,6 mots, 0 phrase de plus de
20 mots ; négations 29 (interdictions absolues « ne touchez jamais » ajoutées, « ne laissez personne » retiré de la leçon).
Balayage sur `--tout` : 7 textes hors de l'extraction, les mêmes exclusions connues. `npm run build`, `tools/narration-texts.mjs`
(sans erreur) et `test:interface` réussis. Captures (1366 × 768 à 150 %, 1920 × 1080) : fiches Électricité, Contact, Capacité,
Position ; cas 3 avec la réponse et les quatre mesures ; signaux.
