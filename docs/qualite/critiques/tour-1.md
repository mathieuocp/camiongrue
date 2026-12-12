# Critique du tour 1 — camion-grue (jury indépendant)

Date : 2026-12-12. Branche `claude/qualite-textes`, commit `5f61e44`.
Angle du tour : **phrase et norme** (construction, cohésion, OQLF). Toute la grille est notée.
Le suivi de l'auteur (`docs/qualite/suivi.md`) a été lu **après** la notation, seulement pour vérifier les décisions (section 5).

Sources : `chariotelevateur/docs/qualite/grille.md`, `decisions.md` (D1 à D14), `references-oqlf.md`, `CLAUDE.md` (« Écriture des textes »).

## 1. Note

| Critère | Note | Commentaire bref |
|---|---|---|
| **A** (outil du chariot, dernière version) | **34,5 / 40** | A1 8,0 · A2 7,2 · A3 4,7 · A4 7,7 · A5 7,0. 770 textes, 1 224 phrases, moyenne 9,5 mots, 1 % > 20 mots. |
| B1 Phrase complète | 8 / 10 | Bonne base ; une dizaine de phrases mal construites ou illogiques. |
| B2 Cohésion | 8 / 10 | Liens justes (puis, alors, donc, sinon) ; quelques points qui collent deux idées sans lien ; redites dans deux cas. |
| B3 Ton de manuel | 8,5 / 10 | Neutre, vouvoiement constant ; restes : « pièces essentielles », « Les chutes… sont fréquentes », titre « Charge trop lourde ». |
| B4 Langue et norme (OQLF) | **6,5 / 10** | D3/D10 (« Opération sécuritaire ») et D11 (« opérateur ») non appliqués ; « Caméraman » ; « toucher au » ; virgules ; ponctuation ; chiffres et « kilos ». |
| B5 Pédagogie de sécurité | **7,5 / 10** | Gestes clairs et vigilance terrain ; mais titres de fiches = sujets, et quatre règles se contredisent d'un écran à l'autre. |
| B6 Écoute, lecture difficile | **7,5 / 10** | Phrases courtes et claires ; un pronom ambigu, des ellipses à relire, des mots du métier jamais expliqués (palonnier, remblai, gréage, activité partagée). |
| **Total B** | **46 / 60** | |
| **Total** | **80,5 / 100** | Cible 90 non atteinte ; B4, B5, B6 sous 8. **Barrières : oui** (section 3). |

Note : l'outil `analyse.py` du chariot était en cours de modification pendant la mesure (premier passage : 33,4 ; second : 34,5).
La valeur retenue est la dernière. Le `analyse.py` du dépôt camion-grue est une copie plus ancienne.

## 2. Justification des notes (citations exactes)

### B1 Phrase complète et bien construite — 8
Forces : les consignes ont sujet, verbe et complément.
- `data:SAFETY[2] … .p2` « **Sinon, réglez le limiteur de portée** en hauteur, en portée et en rotation. Vérifiez-le **à vide et lentement**. » — modèle.
- `data:PARTS.leviers.r` « Lisez l'étiquette avant de bouger un levier. Quand vous le relâchez, le levier revient au neutre et le mouvement s'arrête. » — modèle.

Défauts :
- `data:SAFETY[1] … .p2` « Le crochet, la charge et la fourche servent seulement à lever du matériel. » — **la charge** ne lève rien : phrase illogique.
- `data:SAFETY[9] … .d` « Un boyau fissuré, un crochet déformé ou une commande coincée **cèdent** sans avertir. » — une commande coincée ne « cède » pas.
- `data:PARTS.limiteur.d` « il bloque les mouvements qui augmentent **la surcharge**. » — avant la capacité, il n'y a pas encore de surcharge.
- `data:SAFETY[5] … .p3` « Vert : la charge est dans la capacité. Jaune, vers 90 % : ralentissez. Rouge : … » — style télégraphique dans une fiche lue à voix haute.

### B2 Cohésion et fluidité — 8
- Bon : `data:ACCIDENTS.ligne.lessons` « Si la tension est inconnue ou si le travail doit se faire plus près, appelez le distributeur d'électricité avant le levage : il peut mettre la ligne hors tension. »
- `data:SAFETY[1] … .p2` : « Dirigez toujours la charge à l'écart des personnes. » puis « Le crochet, la charge et la fourche servent seulement à lever du matériel. » — deux règles sans lien dans un même point.
- `data:PARTS.camion.r` « Le camion-grue reste stable seulement quand ses stabilisateurs reposent sur un sol solide. Planifiez chaque levage. » — le geste ne découle pas du constat.
- `data:ACCIDENTS.poste.facts` « Le manipulateur le pousse contre le poste de commande, … La flèche articulée coince le travailleur contre le poste de commande. » — « poste de commande » trois fois en quatre phrases ; `ACCIDENTS.balancier.facts` : « barge » cinq fois de suite.

### B3 Ton de manuel — 8,5
- Bon : `data:ACCIDENTS.poste.e` « Une méthode où la charge s'éloigne toujours de vous protège, même en cas d'erreur. »
- `data:QUIZ_INVITE_PARTS` « Vous avez vu toutes les pièces **essentielles**. » — emphase (D8 : « pièces clés »).
- `data:SAFETY[8] … .d` « Les **chutes** depuis le plateau sont fréquentes. » — sujet abstrait au ton de statistique alarmante.
- `libre-ex:limiteur.d` « Charge trop lourde. » — titre qui nomme la faute.

### B4 Langue et norme — 6,5
- `main.js:160` « Opération sécuritaire d'un camion-grue » (aussi `COURSE_TITLE`, `<title>`, en-tête, accueil, `STEPS.grue.head`) — calque (BDL *opération*), contraire à D3 et D10.
- `data:SIGNAL_RULES[0]` « L'**opérateur** suit seulement ses signaux. » — calque (GDT) ; D11 impose « grutier ». Même défaut dans 14 autres textes (liste en 4.1).
- `data:STEPS.grue.lead` « La vue **Caméraman** montre le camion-grue de l'extérieur… » — D12 : « Vue cinéma ».
- `data:SAFETY[2] … .d` « toute personne qui **touche au** camion-grue » — contact physique : « touche le camion-grue » (BDL, *toucher* / *toucher à*).
- `tour:3 … .say2` « Le bouton du crochet, touche Espace accroche ou décroche la charge. » — virgule fermante manquante : le sujet est coupé de son verbe.
- `index.html:113` « Demander : « quel geste aurait tout changé ? ». » — minuscule initiale dans une citation-phrase et point après « ? ».

### B5 Pédagogie de sécurité — 7,5
- Bon : `data:SAFETY[0] … .p3` « Le vent souffle plus fort en hauteur, et un grand panneau léger agit comme une **voile**. » — point de vigilance terrain réussi.
- `data:QUIZ[29] … .a0` « Non : la grue ne lève **jamais** une personne. » contredit l'explication du même quiz : « Une nacelle est permise seulement si le fabricant et la loi l'autorisent. »
- `data:QUIZ[26] … .q` « Deux élingues … font un angle de 30° … Quelle charge maximale **levez-vous** ? » — la question fait lever à 30°, alors que D1 refuse tout levage sous 45°.
- Titres des fiches de sécurité : « Lignes électriques », « Capacité et limiteur », « Position de l'opérateur et dépôt » — des sujets, pas le bon geste (grille, gabarit « Fiche de sécurité »).

### B6 Écoute et lecture difficile — 7,5
- Bon : `data:QUIZ[19] … .e` « Comme un poids tenu à bout de bras, une charge éloignée pèse plus sur la grue. »
- `data:ACCIDENTS.poste.facts` « La grue articulée porte un manipulateur. **Il** se tient au poste de commande… » — « Il » renvoie d'abord au manipulateur.
- `data:SAFETY[7] … .d` « Si le dépôt est hors de votre vue, les personnes et les fils **le sont aussi**. » — ellipse qu'il faut relire.
- `data:SAFETY[6] … .p1` « prenez des élingues plus longues ou un **palonnier** » — mot rare jamais expliqué (comme « remblai frais », « gréage », « activité partagée », « manipulateur »).

## 3. Barrières

| # | Barrière | Constat | Verdict |
|---|---|---|---|
| 1 | Valeurs techniques, références légales, règles | `git diff origin/main...HEAD -- src index.html` : **aucune valeur perdue ni changée** ; seule valeur ajoutée : 45° (D1, voulue). Références gardées (LSST art. 12, 15, 49, 51 par. 3, 7, 9, 186 ; Code criminel 217.1 ; CSTC section 3.10 et art. 5.2.1 ; CSA Z150.3 ; Norme 10). Distances 3/5/8/12 m, 10 m, 30 t, 2 350/2 700 kg, 60 kN, 20 N/cm² : intactes. | **Franchie** |
| 1 bis | Règle de sécurité contredite | `QUIZ[29].a0` (« jamais ») contre `QUIZ[29].e` (nacelle permise) ; `QUIZ[26].q` fait lever à 30° (contraire à D1) ; règle du témoin rouge dite de quatre façons (voir 4.1, n° 8). Défauts antérieurs en partie, mais présents dans le texte livré. | **À corriger** (priorité 1) |
| 2 | Terme du métier remplacé | « basculement », « balancement », « pincement » retirés seulement comme nominalisations ; mât, flèche, élingue, stabilisateur, patin, calage, linguet, moufle, limiteur de moment de charge : tous gardés. | **Franchie** |
| 3 | Texte ≠ image ou animation | Étapes des exercices : mêmes gestes, mêmes touches, même ordre. `SAFETY[3].img` corrigé en accord avec l'image (« Tout le monde reste à plus de 10 m »). Reste un écart antérieur : `libre.js:755` « un **madrier** sous chaque patin » alors que le modèle 3D montre une plaque de calage grise (`truck.js:317`, « calage »). | Franchie ; 1 écart mineur à corriger |
| 4 | Consignes du CLAUDE.md du dépôt et décisions communes | **D10** : titre « Opération sécuritaire… » partout (6 endroits). **D11** : « opérateur » dans 15 textes, dont le titre d'une fiche et la vignette « Opérateur ». **D12** : « Caméraman » (6 endroits). **D8** : « pièces essentielles » (5 endroits). **D14** : textes dits sans enregistrement (exercices `libre-ex.js`, `FREE_FAULTS.m`, question seule des cas `main.js:738`, visite d'inspection `libre.js:755-764`). **D2** : guide du formateur (`index.html:111-116`) à l'infinitif. D1, D5, D6, D7, D9, D13 : respectées. | **NON franchie** |
| 5 | Chaînes utilisées comme clés | `libre.js:556-579` cherche `{I}`, `{S}`, `{E}`, `décroch`, `Levez|Amenez|lever`, `Posez|posez` : toutes les étapes réécrites gardent ces mots aux bons endroits. Les titres de cas ont changé, mais la progression suit `c.id` : rien de cassé. Les titres `SAFETY[].t` (clés de progression `read[s.t]`, `todo 'safety:'+t`, `QUIZ[].r`, `GOLDEN_RULES[].art.th`, illustrations `fig || t`) n'ont pas changé. | **Franchie** |

**Conclusion : refus en l'état** (barrière 4). Les corrections de priorité 1 la lèvent.

Limite de l'extraction : `extraire.mjs` ne lit pas `COURSE_TITLE`, les champs `goal`, `head`, `w`, `fig`, ni les tableaux
de `index.html` (lignes 189, 234). C'est là que se cachent une partie des « Opération », « opérateur » et « caméraman » :
l'outil ne les voit pas.

## 4. Corrections pour atteindre 90

Gain attendu : priorité 1 lève les barrières et remonte B4 et B5 ; priorités 2 et 3 amènent B1 à B6 à 8,5–9.
A gagne surtout par A3 (passifs « être + état » et nominalisations du métier : la plupart sont justifiés, voir 5).

### 4.1 Priorité 1 — barrières, décisions communes, règles contradictoires (8)

| N° | Id | Actuel | Proposé | Critère |
|---|---|---|---|---|
| 1 | `data.js:15 COURSE_TITLE`, `STEPS.grue.head` (l. 38), `index.html:6`, `:88`, `:127`, `main.js:160` (et `CLAUDE.md` du dépôt, l. 3) | « Opération sécuritaire d'un camion-grue » | « Utilisation sécuritaire d'un camion-grue » | D10, D3, B4 |
| 2 | « opérateur » → « grutier » (D11) : `SAFETY[7].t` et `.w`/`.fig` ; `QUIZ[30].r` ; `GOLDEN_RULES[7].art.th` ; clé dans `illustrations.js:243` ; `STEPS.signals.goal` et `.lead` ; `index.html:189` ; `STEPS.grue.voice` ; `SIGNAL_RULES[0..3]` ; `RADIO.rules[2]` ; `QUIZ[24].a1` ; `QUIZ[32].e` ; `QUIZ[33].q/.e` ; `QUIZ[34].q/.e` ; `libre-cam.js:18` ; `main.js:787` ; `ACCIDENTS.ligne.facts` | « Position de l'opérateur et dépôt » ; « L'opérateur suit seulement ses signaux. » ; « guider l'opérateur par radio » ; « télécommande portée par l'opérateur » ; « Vue de l'opérateur au poste de commande » ; « Un opérateur livre… jusqu'à l'opérateur. » | « Se placer hors du trajet de la charge » (titre, voir n° 45) ; « Le grutier suit seulement ses signaux. » ; « guider le grutier par radio » ; « télécommande portée par le grutier » ; « Vue du grutier au poste de commande » ; cas : « Un travailleur livre… jusqu'au travailleur. » (même mot que les trois autres cas ; ce n'est pas une citation du rapport). **Attention** : changer `SAFETY[7].t` demande de changer en même temps `QUIZ[30].r`, `GOLDEN_RULES[7].art.th` et la clé d'illustration, et efface la coche « lue » de cette fiche chez les participants (clé `read[s.t]`). | D11, B4 |
| 3 | « Caméraman » → « Vue cinéma » (D12) : `STEPS.grue.lead`, `STEPS.grue.voice`, `libre-cam.js:16` (infobulle), `libre.js:288` (infobulle), `libre.js:1280` (nom affiché), `index.html:234` (tableau des touches) | « La vue Caméraman montre le camion-grue de l'extérieur… » ; « Vue suivante : caméraman, crochet, poste » | « La vue cinéma montre le camion-grue de l'extérieur… » ; « Vue suivante : cinéma, crochet, poste » | D12, B4 |
| 4 | « pièces essentielles » → « pièces clés » (D8) : `QUIZ_INVITE_PARTS`, `READY[5]`, `main.js:397`, `explore.js:78`, `explore.js:182` | « Vous avez vu toutes les pièces essentielles. » ; « Je nomme les pièces essentielles du camion-grue et leur rôle. » | « Vous avez vu toutes les pièces clés. » ; « Je nomme les pièces clés du camion-grue et leur rôle. » ; « ★ … clés vues » | D8, B3 |
| 5 | `tools/narration-texts.mjs` (D14) | Ne liste pas : exercices notés (`${ex.t}. ${ex.d}` et `keyText(step.text)`), `FREE_FAULTS[].m` (dits par `msg(F.m, true)`), question seule d'un cas (`main.js:738`, `c.q`), visite d'inspection (`libre.js:755-764`). | Ajouter ces quatre familles, avec la même transformation que `speakPage` (`keyText(t, false)`) pour que la clé corresponde. | D14 |
| 6 | `data:QUIZ[26] … .q` et `.e` | « Deux élingues de 1 000 kg chacune font un angle de 30° avec l'horizontale. Quelle charge maximale levez-vous ? » | Q : « Deux élingues de 1 000 kg chacune font un angle de 30° avec l'horizontale. À cet angle, combien peuvent-elles porter ensemble ? » E (ajout final) : « Sous 45°, changez le montage : prenez des élingues plus longues ou un palonnier. » | D1, B5, barrière 1 bis |
| 7 | `data:QUIZ[29] … .a0` | « Non : la grue ne lève jamais une personne. » | « Non : la grue lève seulement du matériel. » (accord avec l'explication sur la nacelle ; formulation positive) | B5, barrière 1 bis |
| 8 | Règle du témoin rouge, à dire **une seule façon** : `SAFETY[5].p3`, `QUIZ[16].e`, `PARTS.limiteur.d`, `PARTS.limiteur.r`, `PARTS.temoins.r`, `FREE_MSG.overload`, `FREE_MSG.overloadHold` | « seuls les mouvements qui réduisent la charge fonctionnent » / « réduisent la portée ou la charge » / « augmentent la surcharge » / « seule la descente de la charge est permise » / « Rentrez les rallonges ou descendez la charge » | Partout : « Au rouge, seuls les mouvements qui rapprochent la charge du camion ou la descendent fonctionnent. » `PARTS.limiteur.d` : « Près de la capacité maximale, il bloque les mouvements qui éloignent ou montent la charge. » `overloadHold` : vérifier dans `libre.js:1116` quel cas il couvre ; s'il est voulu (seule la descente), le dire : « Surcharge : seule la descente de la charge reste possible {H}. » | B5, contrôles de cohérence |

### 4.2 Priorité 2 — norme (B4), construction (B1), règles d'écran (B5), écoute (B6) (37)

| N° | Id | Actuel | Proposé | Critère |
|---|---|---|---|---|
| 9 | `SAFETY[2].d`, `SAFETY[3].d`, `QUIZ[12].e` | « toute personne qui touche au camion-grue » ; « Si vous touchez au camion-grue et au sol » | « toute personne qui touche le camion-grue » ; « Si vous touchez le camion-grue et le sol » | B4 |
| 10 | `tour:3 … .say1` (`tour.js:37`) | « Sortez les stabilisateurs, touche S avant de déplier la grue. » | « Sortez les stabilisateurs, touche S, avant de déplier la grue. » | B4 |
| 11 | `tour:3 … .say2` (`tour.js:38`) | « Le bouton du crochet, touche Espace accroche ou décroche la charge. » | « Le bouton du crochet, touche Espace, accroche ou décroche la charge. » | B4, B1 |
| 12 | `tour:4 … .say2` (`tour.js:44`) | « Ces boutons règlent la caméra, touche C, la narration et la pause, touche Pause. » | « Le bouton Vue, touche C, change la caméra. Les deux autres boutons règlent la narration et la pause, touche Pause. » (à l'oreille, « touche C » se confond avec un élément de la liste) | B6, B4 |
| 13 | `index.html:113` | Demander : « quel geste aurait tout changé ? ». | Demandez : « Quel geste aurait tout changé ? » | B4 |
| 14 | `index.html:111-116` (guide du formateur) | « Commencer par les fiches des lois : demander des exemples… Faire nommer la pièce allumée… Lire les faits à voix haute. Faire voter le groupe… » | Impératif : « Commencez par les fiches des lois : demandez des exemples du milieu… Faites nommer la pièce allumée… Lisez les faits à voix haute. Faites voter le groupe… » | D2, B4 |
| 15 | `FREE_MISSIONS.palette.ok`, `.madriers.ok` | « … la palette est posée dans le DÉPÔT » (sans point) | « … la palette est posée dans le DÉPÔT. » ; idem madriers | B4 |
| 16 | `FREE_MISSIONS.*.t/.ok`, `libre-ex` (palette, livraison, ligne, pieton, limiteur) | « 900 kilos », « 1 400 kilos », « 2 400 kilos », « 3 000 kilos », « 600 kilos » | À l'écran : « 900 kg », etc. (`forVoice` dit déjà « kilos ») ; « kilo » est familier à l'écrit (GDT) et le reste de la formation écrit « kg » | B4 |
| 17 | `SAFETY[8].p0`, `PARTS.acces.r`, `QUIZ[21].a0`, `QUIZ[12].a1` ; `QUIZ[21].a1` ; `index.html:181` ; `libre.js:241` | « 3 points d'appui » ; « avec les 2 mains » ; « parmi 4 noms » ; « chacun des 4 stabilisateurs » | « trois points d'appui » (déjà écrit ainsi dans `SAFETY[8].img` et `QUIZ[21].e`) ; « les deux mains » ; « quatre noms » ; « quatre stabilisateurs » (BDL : nombre sans unité en lettres sous 10 dans un texte suivi) | B4 |
| 18 | `FREE_MSG.padOff` | « La manette est débranchée : ses mouvements s'arrêtent. » | « La manette est déconnectée : la grue s'arrête. » (paire avec « connectée » ; « ses mouvements » = de la manette ?) | B4, B6 |
| 19 | `FREE_LEVELS.normal.d`, `index.html:150` | « La grue a les vitesses d'un poste réel et la charge balance normalement. » ; « Au niveau Normal, la grue a les vitesses d'un poste réel. » | « La grue bouge à la vitesse d'une vraie grue, et la charge balance comme sur le terrain. » | B1, B6 |
| 20 | `FREE_MISSIONS.beton.t` | « … en regardant la jauge du limiteur de moment de charge. » | « … en regardant le témoin du limiteur de moment de charge. » (un seul mot pour une chose) | B4, B6 |
| 21 | `THEORY[2].p4`, `QUIZ[2].e`, `index.html:126` | « le certificat « camion-flèche » » / « l'activité partagée « camion-flèche » » | Un seul terme, vérifié auprès de la CCQ, expliqué une fois : « Pour une grue de 30 tonnes ou moins, la CCQ accepte aussi une qualification plus restreinte, appelée « camion-flèche ». » | B4, B6, cohérence |
| 22 | `SAFETY[1].p2` | « **Dirigez toujours la charge à l'écart des personnes** (CSTC, section 3.10). Le crochet, la charge et la fourche servent seulement à lever du matériel. » | « **Dirigez toujours la charge à l'écart des personnes** (CSTC, section 3.10). Le crochet et la fourche lèvent seulement du matériel : guidez la charge du sol, avec un câble de guidage. » | B1, B2 |
| 23 | `SAFETY[9].d` | « Un boyau fissuré, un crochet déformé ou une commande coincée cèdent sans avertir. L'huile sous pression peut percer la peau. » | « Un boyau fissuré ou un crochet déformé peut céder sans avertir. Une commande coincée peut garder la grue en mouvement. L'huile sous pression peut percer la peau. » | B1 |
| 24 | `SAFETY[5].p3` | « **Surveillez le limiteur de moment de charge**. Vert : la charge est dans la capacité. Jaune, vers 90 % : ralentissez. Rouge : seuls les mouvements qui **réduisent la charge** fonctionnent. » | « **Surveillez le limiteur de moment de charge**. Au vert, la charge reste dans la capacité. Au jaune, vers 90 %, ralentissez. Au rouge, seuls les mouvements qui **rapprochent ou descendent la charge** fonctionnent. » | B1, B5 |
| 25 | `SAFETY[5].d` | « Plus la charge est **loin**, plus la capacité de la grue **diminue**. » | « Plus la charge est **loin** du camion, plus la capacité de la grue est **faible**. » (corrélation « plus… plus » avec un état, pas un verbe de variation) | B1 |
| 26 | `SAFETY[0].d` | « Un levage planifié d'avance évite d'**improviser** sous la charge. Les surcharges et les renversements commencent souvent par une improvisation. » | « Planifiez le levage avant de commencer : vous n'aurez pas à **improviser** sous la charge. Une surcharge ou un renversement commence souvent par une décision prise à la dernière minute. » | B1, B5 |
| 27 | `SAFETY[8].d` | « Les **chutes** depuis le plateau sont fréquentes. Une pièce mal bloquée peut aussi **basculer** sur le plateau ou tomber sur la route. » | « En montant sur le plateau ou en descendant, une personne peut **glisser et tomber**. Une pièce mal bloquée peut aussi **basculer** sur le plateau ou tomber sur la route. » | B3, B1 |
| 28 | `SAFETY[7].d` | « Si le dépôt est **hors de votre vue**, les personnes et les fils le sont aussi. » | « Si le dépôt est **hors de votre vue**, vous ne voyez pas non plus les personnes et les fils près du dépôt. » | B6 |
| 29 | `ACCIDENTS.poste.facts` | « La grue articulée porte un manipulateur. Il se tient au **poste de commande** … Le manipulateur le pousse contre le poste de commande, et la flèche continue sa course. La **flèche articulée coince** le travailleur contre le poste de commande. » | « La grue articulée porte un manipulateur, une pince qui saisit la roue. Le travailleur se tient au **poste de commande**, sur le côté du camion. Il actionne un **levier** qui ramène le manipulateur **vers lui**. Le manipulateur le pousse, et la **flèche articulée le coince** contre le poste. » | B6, B2 |
| 30 | `ACCIDENTS.fourches.a0` | « Faire descendre le travailleur : personne sur le plateau ni sous la charge. » | « Faire descendre le travailleur et garder le plateau dégagé sous la charge. » | B1 |
| 31 | `ACCIDENTS.ligne.e` | « La protection vient donc de la position du camion, choisie avant le levage. » | « C'est donc la position du camion, choisie avant le levage, qui vous protège. » | B1 (sujet visible) |
| 32 | `ACCIDENTS.balancier.facts` | « … La chargeuse soulève un peu la barge. Un travailleur monte alors sur la barge pour installer le **gréage** de la grue … centre de gravité de la barge. Au levage, la barge part en **balancier**. La barge coince… » | Remplacer deux « barge » par « elle » ; expliquer une fois : « pour installer le **gréage**, c'est-à-dire les élingues et les accessoires » ; « Au levage, la barge se balance comme un pendule et coince le travailleur contre le **châssis de la grue**. » | B2, B6 |
| 33 | `FREE_MSG.stop` | « Arrêt : tous les mouvements s'arrêtent. » | « Tous les mouvements de la grue s'arrêtent. » | B1 (répétition) |
| 34 | `FREE_FAULTS.inspection.t` | « Les stabilisateurs sont sortis avant l'inspection avant usage. » | « Les stabilisateurs sont sortis avant le tour d'inspection. » | B1, B4 |
| 35 | `FREE_FAULTS.vitesse.t` | « La charge s'est balancée : elle allait trop vite. » | « La charge s'est balancée : les mouvements étaient trop brusques. » (accord avec le geste du `.m` : « Démarrez et arrêtez les mouvements en douceur ») | B1, B5 |
| 36 | `PARTS.verin1.r` | « Vérifiez les fuites et l'état de la tige avec un carton, en gardant vos mains à distance. » | « Vérifiez l'état de la tige. Cherchez les fuites avec un carton, les mains à distance. » | B1 |
| 37 | `PARTS.camion.r` | « Le camion-grue reste stable seulement quand ses stabilisateurs reposent sur un sol solide. Planifiez chaque levage. » | « Le camion-grue reste stable seulement quand ses stabilisateurs reposent sur un sol solide. Avant chaque levage, vérifiez le sol sous chaque patin. » | B2, B5 |
| 38 | `WELCOME_VOICE` | « Cette formation présente les règles qui gardent le levage sous votre maîtrise. » | « Cette formation présente les règles pour lever une charge en sécurité. » | B1, B6 |
| 39 | `STEPS.grue.lead` | « Ce simulateur n'est pas un cours de manœuvre : la grue virtuelle ne réagit pas toujours comme une vraie grue. » | « Ce simulateur sert à appliquer les règles. La manœuvre s'apprend sur un vrai camion-grue, avec votre formateur. » (positif ; deux négations retirées) | B3, CLAUDE.md « Formulation positive » |
| 40 | `main.js:600` (outil de calage) | « ✔ Le patin suffit. Placez aussi un calage pour protéger la surface. » | « ✔ Le patin suffit pour ce sol. Placez un calage sous chaque patin, comme à chaque levage. » (la règle de la fiche est « toujours », pas « pour la surface ») | B5, cohérence |
| 41 | `libre.js:764` | « L'inspection est terminée. Notez tout défaut avant d'utiliser la grue. » | « L'inspection est terminée. Si vous trouvez un défaut, mettez la grue hors service et avisez votre supérieur immédiat. » (même geste que `SAFETY[9].p1`) | B5, cohérence |
| 42 | `libre.js:755` | « Sol et calage : le sol est ferme et plat, avec un madrier sous chaque patin. » | « Sol et calage : le sol est ferme et plat, avec un calage sous chaque patin. » (le modèle montre une plaque de calage) | barrière 3, B4 |
| 43 | `QUIZ[14].q` | « Un patin pousse 60 kN sur un sol de 20 N/cm². » | « Un patin pousse 60 kN. Le sol supporte 20 N/cm². » (le chiffre reste attaché à sa grandeur) | B5, B6 |
| 44 | `QUIZ[36].e` | « Enfin, un remblai frais cède, même avec un calage. » | « Enfin, un remblai frais peut céder, même avec un calage. » (même formulation que `SAFETY[4].p2` et `QUIZ[15].e`) | B5, cohérence |
| 45 | Titres des fiches `SAFETY[1..9].t` (gabarit « Titre = le bon geste ») | « Zone de danger et personnes », « Lignes électriques », « Stabilisateurs et calage », « Capacité et limiteur », « Élingues et accessoires », « Position de l'opérateur et dépôt », « Plateau : accès et arrimage », « Inspection et entretien » | « Écarter les personnes de la zone », « Garder la distance des lignes électriques », « Stabiliser le camion sur un sol ferme », « Lever dans la capacité du tableau », « Choisir et placer les élingues », « Se placer hors du trajet de la charge », « Monter sur le plateau et arrimer », « Inspecter la grue chaque jour ». Mêmes précautions de clés que n° 2 (changer `QUIZ[].r`, `GOLDEN_RULES[].art.th`, clés d'illustration et accepter la perte des coches « lue »), ou ajouter un champ d'affichage distinct de la clé. | B5 |

### 4.3 Priorité 3 — écoute (B6), cohésion fine, ton (B3) (19)

| N° | Id | Actuel | Proposé | Critère |
|---|---|---|---|---|
| 46 | `SAFETY[6].p1`, `QUIZ[26].e` | « prenez des élingues plus longues ou un palonnier » | « … ou un palonnier, une poutre qui écarte les élingues. » (une fois, dans la fiche) | B6 |
| 47 | `SAFETY[4].p2` | « un remblai frais, une tranchée, un fossé ou une cavité peuvent céder » | « un remblai frais (de la terre rapportée récemment), une tranchée, un fossé ou une cavité peuvent céder » | B6 |
| 48 | `QUIZ[4].q` | « Selon la LSST, que faites-vous ? » | « Selon la loi, que faites-vous ? » (sigle inutile ; la référence est dans l'explication) | B6 |
| 49 | `QUIZ[7].q` | « Après un événement ou une enquête, que doit démontrer l'employeur ? » | « Lors d'une enquête après un incident, que doit démontrer l'employeur ? » | B6 |
| 50 | `THEORY[0].p3` | « **Direction du travail** : toute personne qui dirige le travail… » | « **Personne qui dirige le travail** : elle prend les mesures raisonnables pour protéger son équipe (Code criminel, art. 217.1). » (« Direction du travail » se lit comme le nom d'un service) | B6 |
| 51 | `THEORY[0].p1` | « **Formation** : l'employeur doit vous **former** et vous **superviser** avant de vous confier le camion-grue (LSST, art. 51, par. 9). » | Redit `THEORY[2].p2` presque mot pour mot : remplacer par la vigilance terrain « **Expérience** : un grutier d'expérience suit aussi une formation pour chaque nouveau modèle de grue. » ou retirer | B2, grille (redondance) |
| 52 | `THEORY[0].d` | « Après une erreur, le camion peut **basculer**… » | « Au-delà de ses limites, le camion peut **basculer**… » (sans pointer une faute) | B3 |
| 53 | `SAFETY[4].d` | « … si le sol cède sous un patin, le camion **bascule**. » | « … le camion peut **basculer**. » | B3 |
| 54 | `SAFETY[1].d` | « Une charge qui **glisse** tombe au sol avec toute sa masse. » | « Une charge qui **glisse** tombe tout droit sur ce qui se trouve dessous. » (visible ; « toute sa masse » ne veut rien dire) | B1, B6 |
| 55 | `SAFETY[1].p4` | « **Surveillez toujours une charge suspendue**. Rangez la grue et rentrez les stabilisateurs **avant de déplacer** le camion-grue. » | Deux règles sans lien : garder la première ; déplacer la seconde dans « Stabilisateurs et calage ». | B2 |
| 56 | `SAFETY[4].p1` | « **Restez loin des stabilisateurs** pendant la manœuvre, puis mettez le camion-grue **de niveau**. » | « **Restez loin des stabilisateurs** pendant leur sortie. Mettez ensuite le camion-grue **de niveau**. » | B2 |
| 57 | `SAFETY[7].p3` | « … travaillez avec un **signaleur qualifié**. Sur un **toit**, connaissez la capacité de la structure. » | « … Sur un **toit**, vérifiez la capacité de la structure avant le dépôt. » | B1, B2 |
| 58 | `STEPS.safety.lead`, `STEPS.safety.voice`, `READY[3]` | « choisir la distance d'une ligne électrique » ; « Je choisis la distance d'approche d'une ligne électrique. » | « trouver la distance d'approche minimale d'une ligne électrique » ; « Je trouve la distance d'approche minimale d'une ligne électrique. » (la distance est fixée par le règlement : on la trouve, on ne la choisit pas) | B6, B5 |
| 59 | `libre-ex:limiteur.d` (titre) | « Charge trop lourde. » | « Respecter le blocage du limiteur. » | B5, B3 |
| 60 | `PARTS.boyaux.r` | « Si un boyau est fissuré, gonflé ou fuit, … » | « Si un boyau est fissuré ou gonflé, ou s'il fuit, … » | B1 |
| 61 | `main.js:617` | « Ce schéma est fait pour la formation. Il ne montre pas l'événement réel. » | « Ce schéma simplifie la situation pour la formation. » | B3 (positif) |
| 62 | `FREE_FAULTS.contact.m` | « La flèche ou la charge touche un obstacle. Arrêtez, levez la charge plus haut, puis repartez lentement. » | « La flèche ou la charge touche un obstacle. Arrêtez, éloignez-la de l'obstacle, puis repartez lentement. » (valable aussi quand c'est la flèche) | B1 |
| 63 | `libre.js:643` | « Souris : maintenez une touche de ce tableau pour bouger la grue. » | « Clavier et souris : maintenez une touche de ce tableau pour bouger la grue. » | B6 |
| 64 | `voice-text.js` `forVoice` | « Appelez le 911… » est lu par la synthèse | Ajouter `.replace(/\b911\b/g, 'neuf-un-un')` (usage québécois à l'oral) | B6 |

**Décompte : priorité 1 : 8 · priorité 2 : 37 · priorité 3 : 19 · total : 64.**

Facultatif (non compté) : apostrophes droites et courbes mélangées (« l'employeur » et « l’employeur » dans un même écran) ;
le refus de l'auteur est défendable (invisible à l'oreille), mais un script vérifié réglerait la question une fois pour toutes.

## 5. Vérification des décisions de l'auteur (lu après la notation)

| Décision du suivi | Tient ? |
|---|---|
| « Les titres de page ne changent pas dans ce travail » ; titre officiel = point ouvert | **Non** : D10 tranche (« Utilisation sécuritaire… »). À appliquer (n° 1). |
| « opérateur » gardé comme nom de rôle face au signaleur ; point ouvert grutier / conducteur de grue sur camion | **Non** : D11 tranche (« grutier »). L'inquiétude sur le certificat CCQ se règle par la phrase « Hors chantier, l'employeur autorise une personne formée » déjà présente. À appliquer (n° 2). |
| « Caméraman » : point ouvert (cadreur ?) | **Non** : D12 tranche (« Vue cinéma »). À appliquer (n° 3). |
| « pièces essentielles » = nom de la catégorie ★, pas une emphase | **Non** : D8 tranche (« pièces clés » partout, catégorie comprise). |
| Exercices `libre-ex.js` absents de la narration : hors mandat | **Non** : D14 en fait une obligation. |
| Titres des cas = situation de travail, sans sous-titre « Risque » | **Oui** : conforme à D13 (le sous-titre est facultatif). |
| D1 appliqué (fiche et explication du quiz) | **Oui** pour la fiche ; **en partie** pour le quiz 26 (la question fait encore lever à 30°, n° 6). |
| D6 : arrêt d'urgence conforme | **Oui** (`SIGNALS.urgence`). |
| D7 : aucune graphie « élinguage » | **Oui**. |
| Signalements gardés : passifs « être + état », nominalisations du métier | **Oui** dans l'ensemble (« Le câble est incliné », « la capacité », « le calage » décrivent ce que l'écran montre). A3 ne montera pas beaucoup sans appauvrir le texte ; viser plutôt A2 (phrases > 20 mots, voir `--details`) et A5. |
| Défaut 14 (apostrophes) refusé | Défendable ; voir facultatif. |
