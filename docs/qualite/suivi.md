# Suivi de la qualité des textes — formation camion-grue (demande 152)

**État : les 8 lots sont réécrits (premier passage). Prochaine étape : critique neuve (partie B), puis corrections.**

**Pour reprendre : lire `CLAUDE.md`, `docs/qualite/processus.md`, `docs/qualite/grille.md`, puis ce fichier,
et reprendre au lot marqué ▶ sans refaire ce qui est coché.**

Cible (demande 154) : **90 / 100**, aucun critère du jury sous **8 / 10**, aucune barrière.

Branche : `claude/qualite-textes` (aucune pull request, aucune fusion avant le « oui » du propriétaire).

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

- **Titre de la formation** : « Opération sécuritaire d'un camion-grue » est un calque selon l'OQLF (« opérer » une machine).
  Le titre reste tel quel (consigne de la direction) ; les phrases disent « utilisation sécuritaire ». Faut-il renommer la
  formation « Utilisation sécuritaire d'un camion-grue » ?
- **Nom de la personne qui commande la grue** : le projet dit « opérateur » (calque selon l'OQLF). La direction propose le
  nom du métier. « Grutier » est le titre d'un certificat de la CCQ (chantiers) et pourrait laisser croire que ce certificat
  est exigé partout ; le GDT donne « conducteur de grue sur camion ». En attendant, les textes disent « vous » ou
  « la personne au poste de commande » quand c'est naturel, et gardent « opérateur » là où il faut un nom de rôle
  (signaux : signaleur et opérateur). Quel terme retenir ?
- **Cas « Paquet tombé des fourches »** : l'ancien texte disait que le paquet « heurte le travailleur au sol », alors que le
  fait précédent le place debout sur le plateau. Le nouveau texte dit « Le paquet atteint le travailleur dans sa chute ».
  À vérifier dans le rapport EN004130 : où se trouvait le travailleur ?
- **Vue « Caméraman »** (simulateur) : la critique la signale comme anglicisme possible. L'OQLF propose « cadreur » ;
  le nom de la vue est un libellé d'interface partagé avec les autres formations (`CAMS`, `libre-cam.js`). Garder
  « Caméraman » ou passer à « Cadreur » partout ?
- **Exercices notés du simulateur** (`libre-ex.js`) : leurs textes sont dits par `speakPage()`, mais
  `tools/narration-texts.mjs` ne les liste pas ; ils sont donc lus par la voix de l'ordinateur, sans enregistrement.
  Les ajouter à la liste ? (hors du mandat de rédaction ; aucun changement fait.)
- **Titres des cas de prévention** : la règle « titre = le bon geste » donnerait la réponse avant la question. Les titres
  nomment la situation de travail. Ajouter un sous-titre « Risque : … » demanderait un petit changement d'interface.
- Tests après le lot 8 : `test:interface` et `test:simulateur` réussis ; `tools/narration-texts.mjs` tourne sans erreur.
