# Critique du tour 2 — camion-grue (jury indépendant)

Date : 2026-12-12. Branche `claude/qualite-textes`, commit `1c40fea` (plus `decisions.md` du dossier de travail : D1 révisée, D19, D20).
Angle du tour : **l'oreille**. Chaque texte est lu comme s'il était entendu une seule fois, par un travailleur adulte qui lit
difficilement. Toute la grille est notée.

Sources lues : `docs/qualite/grille.md` (avec « Consignes de rédaction pédagogique en SST » et « Ton de la CNESST, demande 157 »),
`decisions.md` (D1 à D20), `processus.md`, `suivi.md`, `critiques/tour-1.md`. Faits vérifiés dans
`chariotelevateur/docs/sources/` : `CSTC-S-2.1-r4.txt` (art. 3.10.4, 5.2.1), `guide-greage-levage.txt` (p. 91, 143 à 145),
`Grutier.txt`, `fiche-tolerance-zero-danger-electrisation.txt`.

## 1. Note

| Critère | Note | Commentaire bref |
|---|---|---|
| **A** (outil du chariot) | **35,6 / 40** | A1 8,0 · A2 7,8 · A3 4,7 · A4 8,0 · A5 7,1. 727 textes, 1 231 phrases, moyenne 9,6 mots, 5 phrases de plus de 20 mots. |
| B1 Phrase complète | 8,5 / 10 | Phrases complètes presque partout ; restent une redite (`SAFETY[7].d`), un infinitif sujet (`QUIZ[26].e`), un chiffre détaché de sa grandeur. |
| B2 Cohésion | 8,5 / 10 | Liens justes ; restent un « il » sans antécédent proche, une consigne dite trois fois dans un même cas, un deux-points qui relie deux idées sans lien. |
| B3 Ton de manuel | **8 / 10** | Sobre, vouvoiement, risque nommé sans drame ; mais « faute » reste dans tout le bilan du simulateur (D20). |
| B4 Langue et norme | 8,5 / 10 | Corrections du tour 1 appliquées (grutier, Vue cinéma, pièces clés, kg, nombres en lettres) ; restent « max. », « = », « avance », le terme « palonnier » mal employé (D1). |
| B5 Pédagogie de sécurité | **7,5 / 10** | Bonne structure geste – risque – geste, raisons ajoutées ; mais la conduite après un contact électrique se contredit à l'oreille, la règle du témoin rouge reste ambiguë (« la descendent »), le palonnier est donné comme remède à l'angle (contraire à la source et à D1). |
| B6 Écoute, lecture difficile | **8 / 10** | Phrases courtes ; mais une dizaine de phrases qu'il faut réentendre : « l'y amener », « Personne ne doit… », « avant de monter », deux superlatifs de suite, « à 2 m de la verticale du crochet ». |
| **Total B** | **49 / 60** | |
| **Total** | **84,6 / 100** | Cible non atteinte : B5 sous 8 ; **barrière 4 non franchie** (D1 révisée, D20). |

Progression : tour 1 = 80,5 ; tour 2 = 84,6 (+ 4,1). A gagne 1,1 ; B gagne 3.

## 2. Partie A et extraction

- `node tools/qualite/extraire.mjs` : 727 textes. `analyse.py --details` : 35,6 / 40.
- Phrases de plus de 20 mots (5) : `STEPS.synth.lead` (22), `SAFETY[7].d` (22), `THEORY[4].d` (21), `THEORY[4].p1` (21), `index.html:126` (21).
  Les deux descriptions de `THEORY[4]` restent sous 25 mots : acceptables. `SAFETY[7].d` et `STEPS.synth.lead` sont à couper (points 6 et 20).
- Abréviation lue : `libre-etat.js:110` « Capacité max. ici » (à l'écran seulement, mais inutile).
- Symboles : `libre.js:249` (infobulle) « droite et gauche = côtés du camion ».
- A3 (4,7) reste bas pour de bonnes raisons : « la capacité », « le levage », « le calage » sont des mots du métier ; la
  plupart des « passifs » sont des états visibles (D15). Aucun gain à chercher là sans appauvrir le texte.

**Balayage** (`balayage.py`) : 105 textes signalés hors de l'extraction. Vérifiés un à un contre `extraire.mjs --tout`
(1 385 textes) : **aucun texte réel manquant**. Ce sont des libellés extraits à part (`--libelles`), des étiquettes de
schéma, des chaînes déjà extraites mais lues avec leur `\'`, des fragments coupés entre deux champs, des commentaires de
code, la clé interne `SAFETY[7].id` et une règle de prononciation. Exemple contrôlé : `main.js:807` (« La voix de
l'ordinateur lit… ») est extrait sous `main.js:852` (numéro de ligne décalé).

## 3. Justification des notes (citations exactes)

### B1 Phrase complète — 8,5
- Modèle : `SAFETY[0].p1` « Mesurez la portée au point de prise et au point de dépôt. Vérifiez ensuite le tableau de charge pour ces deux portées. Une charge permise au point de prise peut dépasser la capacité au dépôt. »
- Modèle : `ACCIDENTS.poste.facts` « Il actionne un levier qui ramène le manipulateur vers lui. Le manipulateur le pousse, et la flèche articulée le coince contre le poste. »
- Défaut : `SAFETY[7].d` « Si le dépôt est hors de votre vue, les personnes et les fils autour du dépôt sont aussi hors de votre vue. » (22 mots, deux fois la même expression).
- Défaut : `QUIZ[26].e` « Additionner les capacités, soit 2 000 kg, vaut seulement pour des élingues verticales. » (infinitif sujet et incise).
- Défaut : `FREE_MISSIONS.beton.ok` « car 3 000 kg dépassent la capacité » (le chiffre n'est pas attaché à l'objet : le bloc).

### B2 Cohésion — 8,5
- Bon : `SAFETY[2].p4` « Si la tension est inconnue, appelez le distributeur d'électricité, par exemple Hydro-Québec, avant de lever. Il connaît la tension et peut couper la ligne. »
- Défaut : `ACCIDENTS.ligne.lessons` « Faites de même si le travail doit se faire plus près : il peut mettre la ligne hors tension. » (« il » renvoie au distributeur, deux phrases plus haut).
- Défaut : `ACCIDENTS.fourches` : « hors du plateau et de l'espace sous la charge » dit dans `a0`, dans `e` et deux fois dans `lessons`.
- Défaut : `SAFETY[1].p2` « Le crochet et la fourche lèvent seulement du matériel : guidez la charge du sol, avec un câble de guidage. » (le deux-points annonce une conséquence qui n'en est pas une).

### B3 Ton — 8
- Bon : `SAFETY[6].p3` « Protégez les arêtes vives avec des coins de protection. Une arête vive coupe l'élingue. » (ton CNESST, raison technique).
- Bon : `libre.js:748` remplace « blesser ou tuer » par « un renversement, une électrisation ou la chute de la charge ».
- Défaut : le bilan du simulateur parle de « faute » : `libre.js:264` « Chaque faute retire des points », `:708` « Le bilan présente chaque faute », `:719`, `:747` « les fautes sont comptées », `:748` « Fautes graves », « Aucune faute jusqu'ici », « une faute grave », `:1275` libellé « Fautes ». D20 : « écart ».
- Léger : `QUIZ[36].e` « Ce scénario contient trois pièges. » (le mot « piège » prête une intention au scénario ; acceptable).

### B4 Langue et norme — 8,5
- Bon : D3, D8, D10, D11, D12 appliqués dans tous les textes affichés et dits (recherche : « opérateur », « caméraman », « essentielle » ne restent que dans des commentaires de code et la clé interne `SAFETY[7].id`).
- Défaut : `SAFETY[6].p1` « un palonnier, une poutre placée entre le crochet et les élingues » : selon *Gréage et levage* (p. 91), c'est la **poutre d'écartement** qui évite les angles trop aigus ; le palonnier répartit la charge (D1 révisée).
- Défaut : `tour.js:19` « La barre montre votre avance dans l'exercice. » (« avance » se comprend comme « avance sur quelqu'un »).
- Défaut : `libre-etat.js:110` « Capacité max. ici » ; `libre.js:249` « = ».
- Hors texte : `CLAUDE.md` du dépôt, l. 121, « Pas de noms de touches dans une phrase. » contredit D19 (la visite guidée dit « touche S », conforme à D19). Le CLAUDE.md est à corriger.

### B5 Pédagogie de sécurité — 7,5
- Bon : 33 consignes ont reçu leur raison (demande 157) : `SAFETY[8].p0` « Si un pied glisse, les mains vous retiennent. » ; `SAFETY[4].p1` « un camion penché est moins stable ».
- Bon : `SAFETY[0].p3` « un grand panneau léger agit comme une voile » (vigilance terrain).
- Défaut grave (cohérence d'une règle de sécurité) : après un contact électrique, la formation dit « Restez au poste de commande » (`SAFETY[3].p0`, `QUIZ[11].a0`, `GOLDEN_RULES[5]`) mais aussi « un contact avec le camion fait passer le courant par le corps » (`QUIZ[11].e`) et « gardez les mains loin du camion-grue » (`ACCIDENTS.ligne.lessons`, juste après « restez au poste de commande »). Le poste de commande est sur le côté du camion, où l'on se tient debout ; à l'oreille, les deux consignes s'opposent. La source (*Gréage et levage*, p. 144) dit « Demeurer dans la cabine » : elle vise un poste isolé du sol.
- Défaut : règle du témoin rouge, « seuls les mouvements qui rapprochent la charge du camion ou la descendent fonctionnent » (`SAFETY[5].p3`, `QUIZ[16].e`, `PARTS.limiteur.r`, `PARTS.temoins.r`). Abaisser la flèche descend aussi la charge ; or `QUIZ[16].e` dit dans la phrase suivante qu'abaisser la flèche est refusé. Il faut dire « avec le treuil ».
- Défaut : `SAFETY[6].p1` et `QUIZ[26].e` donnent le palonnier comme remède à l'angle trop petit (voir B4, barrière 4).
- Consignes sans raison : `PARTS.patins.r`, `PARTS.urgence.r`, `SAFETY[8].p2`.

### B6 Écoute — 8
- Bon : `QUIZ[19].e` « Comme un poids tenu à bout de bras, une charge éloignée pèse plus sur la grue. »
- Bon : `SAFETY[4].p2` explique « remblai frais » ; `ACCIDENTS.balancier.facts` explique « gréage ».
- Défaut : `SAFETY[2].p1` « Une fausse manœuvre ne peut alors pas l'y amener. » (deux pronoms collés : « la » = la flèche, « y » = dans la distance).
- Défaut : `ACCIDENTS.fourches.e` « Personne ne doit se tenir sous une charge » : entendu, « Personne » se comprend d'abord comme « une personne ».
- Défaut : `ACCIDENTS.fourches.lessons` « Vérifiez que la charge est stable sur la fourche avant de monter. » : après « restez au sol, hors du plateau », « monter » s'entend « monter sur le plateau ».
- Défaut : `SAFETY[5].p1` « lisez la capacité de la portée la plus grande. C'est la plus petite des deux capacités. » (deux superlatifs opposés de suite).
- Défaut : `QUIZ[30].q` « La charge est à 2 m de la verticale du crochet. »
- Défaut : `RADIO.rules[2]` « parlez sans arrêt. S'il n'entend plus le signaleur… » (« vous » devient « le signaleur » dans le même point).

## 4. Vérification des points du tour 1 (64 vérifiés, dont 46 lus dans le texte extrait)

| N° | Point | État | Constat |
|---|---|---|---|
| 1 | Titre « Utilisation sécuritaire » | corrigé | `index.html:52`, `WELCOME_VOICE`. |
| 2 | « opérateur » → « grutier » | corrigé | `SIGNAL_RULES`, `RADIO`, `QUIZ[32..34]`, `STEPS.grue.voice` ; reste la clé interne `SAFETY[7].id`, jamais affichée. |
| 3 | « Caméraman » → « Vue cinéma » | corrigé | `STEPS.grue.lead`, `index.html:234`. |
| 4 | « pièces clés » | corrigé | `QUIZ_INVITE_PARTS`, `READY[5]`, `index.html:112`. |
| 5 | Textes dits dans `narration-texts.mjs` (D14) | corrigé | `FREE_FAULTS`, `INSPECT_TOUR`, `PLACEMENT_VOICE`, exercices (l. 9-40). |
| 6 | `QUIZ[26].q` à 30° | corrigé | « À cet angle, combien peuvent-elles porter ensemble ? » ; mais voir point 1 (palonnier). |
| 7 | `QUIZ[29].a0` | corrigé | « la grue lève seulement du matériel ». |
| 8 | Règle du témoin rouge, une seule formulation | corrigé en partie | Même phrase partout ; mais « la descendent » est ambigu (point 5). |
| 9 | « touche le » | corrigé | `SAFETY[2].d`, `QUIZ[12].e`. |
| 10 | Virgule « touche S, » | corrigé | `tour:3 say1`. |
| 11 | Virgule « touche Espace, » | corrigé | `tour:3 say2`. |
| 12 | Bouton Vue | corrigé | `tour:4 say2`. |
| 13 | Citation `index.html:113` | corrigé | « Demandez : « Quel geste aurait tout changé ? » » |
| 14 | Guide du formateur à l'impératif | corrigé | `index.html:111-116`. |
| 15 | Point final des missions | corrigé | `FREE_MISSIONS.palette.ok`, `.madriers.ok`. |
| 16 | « kilos » → « kg » | corrigé | missions et exercices. |
| 17 | Nombres en lettres | corrigé | « trois points d'appui », « les deux mains », « quatre noms ». |
| 18 | `padOff` | corrigé | « La manette est déconnectée : la grue s'arrête. » |
| 19 | `FREE_LEVELS.normal.d` | corrigé | et `index.html:150`. |
| 20 | « témoin » (mission 4) | corrigé | |
| 21 | « camion-flèche » | corrigé en partie | Un seul libellé ; terme de la CCQ toujours non sourcé (point ouvert du suivi). |
| 22 | `SAFETY[1].p2` | corrigé en partie | Phrase logique, mais le deux-points relie deux idées sans lien (point 17). |
| 23 | `SAFETY[9].d` | corrigé | |
| 24 | `SAFETY[5].p3` | corrigé | phrases complètes « Au vert… Au jaune… Au rouge… ». |
| 25 | `SAFETY[5].d` | corrigé | |
| 26 | `SAFETY[0].d` | corrigé | |
| 27 | `SAFETY[8].d` | corrigé | « une personne peut glisser et tomber ». |
| 28 | `SAFETY[7].d` ellipse | **non corrigé** | L'ellipse est remplacée par une redite de 22 mots (point 6). |
| 29 | `ACCIDENTS.poste.facts` | corrigé | pronoms clairs, « poste de commande » une fois. |
| 30 | `ACCIDENTS.fourches.a0` | corrigé | |
| 31 | `ACCIDENTS.ligne.e` | corrigé | « C'est donc la position du camion… qui vous protège. » |
| 32 | `ACCIDENTS.balancier.facts` | corrigé | « barge » allégé, gréage expliqué. |
| 33 | `FREE_MSG.stop` | corrigé | |
| 34 | `FREE_FAULTS.inspection.t` | corrigé | |
| 35 | `FREE_FAULTS.vitesse.t` | corrigé | |
| 36 | `PARTS.verin1.r` | corrigé | |
| 37 | `PARTS.camion.r` | corrigé | |
| 38 | `WELCOME_VOICE` | corrigé | |
| 39 | `STEPS.grue.lead` positif | corrigé | |
| 40 | Outil de calage | corrigé | `main.js:118`. |
| 41 | Fin de l'inspection | corrigé | `INSPECT_END`. |
| 42 | madrier → plaque de calage | corrigé | `INSPECT_TOUR[0]`. |
| 43 | `QUIZ[14].q` | corrigé | « Un patin pousse 60 kN. Le sol supporte 20 N/cm². » |
| 44 | `QUIZ[36].e` « peut céder » | corrigé | |
| 45 | Titres des fiches = bon geste | corrigé | 8 titres ; `id` stable pour la progression. |
| 46 | Palonnier expliqué | **à refaire** | Défini, mais D1 révisée demande « poutre d'écartement » (point 1). |
| 47 | Remblai frais expliqué | corrigé | |
| 48 | `QUIZ[4].q` sans sigle | corrigé | |
| 49 | `QUIZ[7].q` | corrigé | |
| 50 | Personne qui dirige le travail | corrigé | `THEORY[0].p2`. |
| 51 | Redite `THEORY[0].p1` | corrigé | point retiré. |
| 52 | `THEORY[0].d` | corrigé | « Au-delà de ses limites… ». |
| 53 | `SAFETY[4].d` | corrigé | « peut se renverser ». |
| 54 | `SAFETY[1].d` | corrigé | |
| 55 | `SAFETY[1].p4` | corrigé | règle déplacée dans `SAFETY[4].p4`. |
| 56 | `SAFETY[4].p1` | corrigé | |
| 57 | `SAFETY[7].p3` toit | corrigé | |
| 58 | « trouver la distance » | corrigé | `STEPS.safety`, `READY[3]`. |
| 59 | Titre de l'exercice limiteur | corrigé | « Respecter le blocage du limiteur. » |
| 60 | `PARTS.boyaux.r` | corrigé | |
| 61 | Légende des cas | corrigé | `main.js:723`. |
| 62 | `FREE_FAULTS.contact.m` | corrigé | |
| 63 | Clavier et souris | corrigé | `libre.js:643`. |
| 64 | 911 | corrigé | `forVoice` : « neuf-un-un ». |

Bilan : **59 corrigés**, 3 corrigés en partie (8, 21, 22), 2 non corrigés ou à refaire (28, 46).

## 5. Problèmes restants (33 points)

Priorité 1 = barrière ou règle de sécurité ; priorité 2 = compréhension à la première écoute ; priorité 3 = finition.

### 5.1 Priorité 1 (6)

| Id | Lieu | Actuel | Problème (règle) | Proposé |
|---|---|---|---|---|
| 1 | `data.js:209` `SAFETY[6].p1` ; `data.js:527` `QUIZ[26].e` | « Sous 45°, prenez des élingues plus longues ou un palonnier, une poutre placée entre le crochet et les élingues. » ; « … prenez des élingues plus longues ou un palonnier. » | D1 révisée ; source *Gréage et levage*, p. 91 : la poutre d'écartement évite les angles trop aigus, le palonnier répartit la charge. Barrière 4. | `SAFETY[6].p1` : « **Gardez un angle d'au moins 45°** avec l'horizontale, idéalement 60°. Sous 45°, prenez des élingues plus longues ou une **poutre d'écartement**. Cette poutre, sous le crochet, garde les élingues presque verticales. À 30°, chaque élingue porte **toute la charge**. » `QUIZ[26].e` (fin) : « Sous 45°, changez le montage : prenez des élingues plus longues ou une poutre d'écartement. » |
| 2 | `libre.js:264`, `:708` (2 phrases), `:719`, `:747`, `:748` (3 chaînes), `:1275` | « Chaque faute retire des points » ; « Le bilan présente chaque faute » ; « il présente chaque faute et le bon geste » ; « les fautes sont comptées, sans note » ; « Fautes graves » ; « Aucune faute jusqu'ici » ; « une faute grave peut causer… » ; libellé « Fautes » | D20 (« écart », pas « faute ») ; B3, aucun ton de reproche. Barrière 4. | « Chaque écart retire des points : 70 points pour réussir. » ; « Lisez le bilan : chaque écart retire des points. » ; « Sous 70 points, recommencez l'exercice. Le bilan présente chaque écart. » ; « Lisez le bilan : il présente chaque écart et le bon geste. » ; « Pratique libre : les écarts sont comptés, sans note. » ; « Écarts graves » ; « Aucun écart jusqu'ici. » ; « Dans un vrai levage, un écart grave peut causer un renversement, une électrisation ou la chute de la charge. » ; libellé « Écarts ». Vérifier que `narration-texts.mjs` suit (clés de voix). |
| 3 | `data.js:170` `SAFETY[3].p0` ; `data.js:482` `QUIZ[11].e` ; `QUIZ[11].a0` ; `data.js:340` `ACCIDENTS.ligne.lessons` ; `data.js:579` `GOLDEN_RULES[5]` | « Restez au poste de commande : un pas vers le sol peut faire passer le courant par votre corps. » ; « Un pas ou un contact avec le camion fait passer le courant par le corps. Restez au poste… » ; « Après un contact, restez au poste de commande. Faites reculer tout le monde à 10 m et gardez les mains loin du camion-grue. » | Règle de sécurité contradictoire à l'oreille (contrôles de cohérence ; B5). La source (*Gréage et levage*, p. 144) dit « Demeurer dans la cabine » : un poste isolé du sol. Au camion-grue, le poste est au sol, sur le côté (le modèle 3D montre le grutier debout sur un marchepied). Aucune source de `docs/sources/` ne traite du poste latéral. **À valider par le formateur et le manuel du fabricant avant de récrire** (barrière 1 si l'on invente). | Si le formateur confirme le poste sur marchepied : `SAFETY[3].p0` « **Restez sur le marchepied du poste de commande**, sans toucher le sol. Un pied au sol et une main sur le camion font passer le courant par votre corps. » ; `QUIZ[11].e` « … Un pied au sol pendant que la main touche le camion fait passer le courant par le corps. Restez sur le poste et faites reculer tout le monde. » ; `ACCIDENTS.ligne.lessons` (fin) « Faites reculer tout le monde à 10 m : personne ne touche le camion-grue. » Sinon, noter au suivi la procédure retenue et sa source. |
| 4 | `data.js:198` `SAFETY[5].p3` ; `QUIZ[16].e` (l. 497) ; `PARTS.limiteur.r`, `PARTS.temoins.r` (l. 434-435) | « Au rouge, seuls les mouvements qui rapprochent la charge du camion ou la descendent fonctionnent. » | Abaisser la flèche descend aussi la charge, et `QUIZ[16].e` dit qu'abaisser la flèche est refusé. Pronom et verbe ambigus (B5, B6). | « Au rouge, seuls deux mouvements fonctionnent : rapprocher la charge du camion et la descendre avec le treuil. » (même phrase aux quatre endroits) |
| 5 | `data.js:318` `ACCIDENTS.fourches.lessons` | « Vérifiez que la charge est stable sur la fourche avant de monter. » | « monter » s'entend « monter sur le plateau », le geste même que le cas interdit (B6, B5). | « Avant de lever la charge plus haut, vérifiez qu'elle est stable sur la fourche. » |
| 6 | `data.js:218` `SAFETY[7].d` | « Si le dépôt est hors de votre vue, les personnes et les fils autour du dépôt sont aussi hors de votre vue. » | 22 mots, redite (A2, B1) ; point 28 du tour 1 non réglé. | « Si vous ne voyez pas le dépôt, vous ne voyez pas non plus les personnes et les fils autour. » |

### 5.2 Priorité 2 — première écoute (16)

| Id | Lieu | Actuel | Problème | Proposé |
|---|---|---|---|---|
| 7 | `data.js:158` `SAFETY[2].p1` | « Une fausse manœuvre ne peut alors pas l'y amener. » | Deux pronoms collés (B6). | « Ainsi, même une fausse manœuvre ne peut pas amener la flèche trop près de la ligne. » |
| 8 | `data.js:317` `ACCIDENTS.fourches.e` | « Personne ne doit se tenir sous une charge (CSTC, art. 3.10.4). » | « Personne » entendu comme un nom (B6). | « Aucun travailleur ne doit se tenir sous une charge (CSTC, art. 3.10.4). » |
| 9 | `data.js:318` `ACCIDENTS.fourches.lessons` (et `.e`, `.a0`) | « hors du plateau et de l'espace sous la charge » dit quatre fois | Redite (B2). | `lessons` : « Avec une télécommande, restez au sol, hors du plateau et de l'espace sous la charge. Pendant le déchargement, personne ne reste sur le plateau. Avant de lever la charge plus haut, vérifiez qu'elle est stable sur la fourche. » ; `.e` (fin) : retirer « Avec une télécommande, choisissez une place hors de l'espace sous la charge. » |
| 10 | `data.js:340` `ACCIDENTS.ligne.lessons` | « Si la tension est inconnue, appelez le distributeur d'électricité avant le levage. Faites de même si le travail doit se faire plus près : il peut mettre la ligne hors tension. » | « il » trop loin de son nom (B6, B2). | « Si la tension est inconnue, ou si le travail doit se faire plus près, appelez le distributeur d'électricité avant le levage. Il peut mettre la ligne hors tension. » |
| 11 | `data.js:196` `SAFETY[5].p1` ; `QUIZ[17].e` (l. 500) ; `QUIZ[36].e` (l. 561) | « lisez la capacité de la portée la plus grande. C'est la plus petite des deux capacités. » | Deux superlatifs opposés de suite (B6). | « **Entre deux portées du tableau**, prenez la capacité de la **portée la plus longue**. Cette capacité est la plus faible, donc la plus sûre. » ; `QUIZ[17].e` : « … prenez la capacité de la portée la plus longue, ici 9 m. » |
| 12 | `data.js:527` `QUIZ[26].e` | « Additionner les capacités, soit 2 000 kg, vaut seulement pour des élingues verticales. » | Infinitif sujet, incise (B1, B6). | « Les deux capacités s'additionnent, pour 2 000 kg, seulement si les élingues sont verticales. » |
| 13 | `data.js:537` `QUIZ[30].q` | « La charge est à 2 m de la verticale du crochet. Pouvez-vous la tirer avec la grue ? » | « verticale du crochet » s'entend mal (B6). | « Le crochet n'est pas au-dessus de la charge : il est 2 m à côté. Pouvez-vous tirer la charge avec la grue ? » |
| 14 | `data.js:539` `QUIZ[30].e` | « Au décollage, la charge part aussi en balancier. » | Image figée « partir en balancier » (B6). | « Au décollage, la charge se balance aussi vers le crochet. » |
| 15 | `data.js:351` `ACCIDENTS.balancier.q` | « Quel principe de base explique le balancier ? » | Mot abstrait (« principe »), « le balancier » sans nom (B6). | « Pourquoi la barge s'est-elle balancée ? » |
| 16 | `data.js:394` `RADIO.rules[2]` | « Quand le grutier ne voit pas le mouvement, parlez sans arrêt. S'il n'entend plus le signaleur, il arrête tout de suite. » | « vous » puis « le signaleur » dans le même point (B6). | « Quand le grutier ne voit pas la charge, parlez sans arrêt. S'il ne vous entend plus, il arrête tout de suite. » |
| 17 | `data.js:147` `SAFETY[1].p2` | « Le crochet et la fourche lèvent seulement du matériel : guidez la charge du sol, avec un câble de guidage. » | Le deux-points relie deux idées sans lien (B2). | « Le crochet et la fourche lèvent seulement du matériel, jamais une personne. Pour guider la charge, restez au sol et tenez un câble de guidage. » |
| 18 | `data.js:687` `FREE_MISSIONS.beton.ok` ; `libre-ex.js:83` `limiteur.steps[2]` | « car 3 000 kg dépassent la capacité à cette portée » | Le chiffre doit rester attaché à l'objet (B5, CLAUDE.md « Le chiffre reste attaché »). | « … car le bloc de 3 000 kg dépasse la capacité à cette portée. » Attention : `libre.js` cherche « décroch » dans l'étape ; la fin « décrochez le bloc {E} » reste. |
| 19 | `tour.js:19` `tour:0 say2` | « La barre montre votre avance dans l'exercice. » | « avance » ambigu (B4, B6). | « La barre montre où vous en êtes dans l'exercice. » |
| 20 | `data.js:35` `STEPS.synth.lead` | « Objectif : réussir le quiz de révision avec une note de 80 % ou plus, puis vérifier si vous êtes prêt pour la pratique. » | 22 mots (A2). | « Objectif : réussir le quiz de révision avec 80 % ou plus. Vérifiez ensuite si vous êtes prêt pour la pratique. » |
| 21 | `data.js:327` `ACCIDENTS.ligne.facts` | « … directement sous des lignes électriques sous tension. » | « sous… sous » (B6). | « … directement sous des lignes électriques alimentées. » ou « … sous des lignes électriques. Les lignes sont sous tension. » |
| 22 | `data.js:346` `ACCIDENTS.balancier.facts` | « Deux travailleurs chargent deux barges sur une remorque. … La chargeuse soulève un peu la barge. » | « la barge » : laquelle ? (B6). | « … La chargeuse soulève un peu la première barge. » |

### 5.3 Priorité 3 — raison après la consigne, finition (11)

| Id | Lieu | Actuel | Problème | Proposé |
|---|---|---|---|---|
| 23 | `data.js:429` `PARTS.patins.r` | « Placez toujours un calage sous chaque patin. » | Consigne sans raison (demande 157). | « Placez toujours un calage sous chaque patin. Le calage répartit la force sur une plus grande surface de sol. » |
| 24 | `data.js:433` `PARTS.urgence.r` | « Essayez-le chaque jour. En cas de doute, appuyez dessus. » | Raison absente ; « -le », « dessus » sans nom (B6). | « Essayez le bouton chaque jour : il doit arrêter tous les mouvements. En cas de doute, appuyez dessus. » |
| 25 | `data.js:234` `SAFETY[8].p2` | « Répartissez la charge et placez les articles dans l'ordre de livraison. » | Raison absente (demande 157). | « … Vous déchargez ainsi chaque article sans déplacer les autres. » |
| 26 | `data.js:131` `SAFETY[0].d` | « Une surcharge ou un renversement commence souvent par une décision prise à la dernière minute. » | « souvent » : fait non sourcé présenté comme statistique (B5). | « Une décision prise à la dernière minute peut mener à une surcharge ou à un renversement. » |
| 27 | `data.js:464` `QUIZ[6].a1` ; `data.js:478` `QUIZ[10].a1` | « Le CSTC, à la section 3.10… » ; « Aucune : le CSTC ne s'applique pas ici. » | Sigle lu par la voix (B6 ; `forVoice` ne retire que les parenthèses). | « Le Code de sécurité pour les travaux de construction. » ; « Aucune : ce n'est pas un chantier de construction. » |
| 28 | `libre-etat.js:110` | « Capacité max. ici : » | Abréviation inutile (A5). | « Capacité maximale ici : » |
| 29 | `libre.js:249` (infobulle) | « … ; droite et gauche = côtés du camion. » | Symbole « = » (grille, contrôles). | « … La droite et la gauche sont les côtés du camion. » |
| 30 | `data.js:171` `SAFETY[3].p1` | « Faites reculer tout le monde à au moins 10 m. » | Valeur non trouvée dans `docs/sources/` (pas changée depuis le départ, donc pas une barrière). | Garder ; ajouter la source (Hydro-Québec) dans `docs/sources/` ou au suivi. |
| 31 | `data.js:559` `QUIZ[36].q` | « La fourche et le moufle pèsent 160 kg. » | Sept faits de suite à l'écoute ; « ensemble » aide le calcul (B6). | « La fourche et le moufle pèsent ensemble 160 kg. » |
| 32 | `data.js:370` `SIGNALS.lentement` | « Par exemple : monter lentement. » | Phrase sans verbe dans un texte dit (B1). | « Par exemple, faites ainsi le signal Monter la charge pour monter lentement. » |
| 33 | `CLAUDE.md:121` (dépôt camion-grue) | « Pas de noms de touches dans une phrase. » | Contredit D19 ; la visite guidée suit D19. | « Au clavier, la voix nomme aussi la touche (« Sortez les stabilisateurs, touche S »), selon D19. » |

**Décompte : priorité 1 : 6 · priorité 2 : 16 · priorité 3 : 11 · total : 33.**

## 6. Barrières

| # | Barrière | Constat | Verdict |
|---|---|---|---|
| 1 | Valeur, référence légale, règle changée sans source | `git diff 5f61e44 HEAD -- src index.html` : seules les unités changent (« kilos » → « kg ») ; aucune valeur perdue. Ajout sourcé : « Ne laissez jamais personne sous une charge suspendue (CSTC, art. 3.10.4) », conforme au par. 4 de l'article. Contrôlés : distances 3 / 5 / 8 / 12 m (CSTC 5.2.1, tableau exact), 230 000 V → 5 m, 60 kN / 20 N/cm² → 3 000 cm² ≈ 55 × 55 cm, 2 200 + 120 + 40 = 2 360 kg, 32 questions du test (15 fiches, 4 cas, 2 signaux : 26 + 4 + 2). Le « 10 m » n'a pas de source dans `docs/sources/` (point 30). | **Franchie** (le point 3 ne doit pas être récrit sans source) |
| 2 | Terme du métier remplacé | mât, flèche, élingue, stabilisateur, patin, calage, linguet, moufle, gréage, limiteur de moment de charge : gardés et expliqués. | **Franchie** |
| 3 | Texte ≠ image | `INSPECT_TOUR[0]` parle maintenant de plaque de calage, comme le modèle 3D ; l'illustration des élingues (« 60° ou plus », 30° refusé) concorde avec D1 ; étiquette « Au sol, sur des madriers » = `SAFETY[7].p4`. | **Franchie** |
| 4 | Consignes du propriétaire et décisions communes | **D1 révisée** (poutre d'écartement) non appliquée : `SAFETY[6].p1`, `QUIZ[26].e`. **D20** (« écart ») non appliquée : bilan du simulateur, 9 chaînes. D19 : textes conformes, `CLAUDE.md` du dépôt contraire. D2, D3, D8, D10, D11, D12, D13, D14 : respectées. Note : D1 révisée, D19 et D20 sont postérieures au tour de correction. | **NON franchie** |
| 5 | Chaînes utilisées comme clés | `libre.js:556-579` cherche `{I}`, `{S}`, `{E}`, `décroch`, `Levez|Amenez|lever`, `Posez|posez` : présents aux bons endroits. Fiches : clé `id` stable (`sheetKey`, `main.js:50`), `QUIZ[30].r` = `SAFETY[7].id`. Aucune clé cassée. Les points 2 et 18 changent des textes dits : régénérer la narration (clés `voiceKey`). | **Franchie** |

## 7. Conclusion

- **Total : 84,6 / 100** (A 35,6 + B 49).
- Critères B sous 8 : **B5 (7,5)**. B3 et B6 sont à 8, juste à la limite.
- Barrière 4 non franchie (D1 révisée, D20).
- **La formation n'atteint pas la cible** (≥ 90, aucun B < 8, aucune barrière).

Gain attendu : les 6 points de priorité 1 lèvent la barrière et remontent B5 à 8,5 ; la priorité 2 porte B6 à 9 et B2 à 9 ;
la priorité 3 et D20 portent B3 à 9. Avec A inchangé (35,6), la note visée est d'environ 89 à 91. Pour dépasser 90 avec
marge, A2 et A5 peuvent encore gagner : couper les deux phrases de plus de 20 mots (points 6 et 20) et retirer « max. » et « = ».

Question pour le propriétaire (une seule) : **au camion-grue, après un contact avec une ligne, le grutier au poste latéral
doit-il rester sur le marchepied sans toucher le sol, ou quitter le poste en sautant pieds joints ?** (point 3 ; le guide
de la CNESST ne parle que de la cabine).
