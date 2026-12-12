# Critique du tour 3 — camion-grue (jury indépendant, dernier tour)

Date : 2026-12-12. Branche `claude/qualite-textes`, commit `265af70`.
Angle du tour : **deux lecteurs simulés**. Chaque texte est lu deux fois :

- **Lecteur 1** : un grutier d'expérience, 50 ans, qui lit difficilement et entend la narration une seule fois.
  La phrase se comprend-elle à la première écoute ? Y a-t-il de la condescendance ou une évidence expliquée ?
- **Lecteur 2** : un inspecteur ou un formateur de la CNESST. Les valeurs, la loi et les termes du métier sont-ils
  exacts et sourcés ? Chaque consigne porte-t-elle sa raison technique ? Le ton est-il neutre comme dans les guides
  de la CNESST, avec « vous » et l'impératif ?

Lu avant la notation : `grille.md`, `decisions.md` (D1 à D21), `processus.md`, `suivi.md` (« Tour 2 — corrections »),
`critiques/tour-1.md`, `critiques/tour-2.md`. Sources consultées dans `chariotelevateur/docs/sources/` : `INDEX.md`,
`guide-greage-levage.txt` (p. 141 à 145), `CSTC-S-2.1-r4.txt` (art. 2.15.7.2.2, 3.10.4, 5.2.1, 5.2.2), `LSST-S-2.1.txt`
(art. 12, 15, 49, 51, 186), `Grutier.txt` (sections 3.1 et 3.4), `fiche-tolerance-zero-danger-electrisation.txt`.
Code lu : `src/libre.js` (`step`, l. 1073-1125 ; `evalState`, l. 900-944 ; lampe, l. 1257-1264), `src/data.js` (`capacityAt`).

## 1. Note

| Critère | Note | Commentaire bref |
|---|---|---|
| **A** (outil du chariot) | **36,2 / 40** | A1 8,0 · A2 8,0 · A3 4,8 · A4 8,0 · A5 7,3. 727 textes, 1 249 phrases, moyenne 9,6 mots, 0 phrase de plus de 20 mots. |
| B1 Phrase complète | **9 / 10** | Phrases complètes partout ; deux sujets mal choisis (« un dépôt… cache », « une fausse manœuvre garde… »). |
| B2 Cohésion | **9 / 10** | Les « il » sont proches de leur nom ; reste une phrase en double mot pour mot (calage) et un cas qui redit « plateau ». |
| B3 Ton de manuel | **9,5 / 10** | Ton CNESST constant : risque nommé, raison technique, aucun reproche (« écart » partout), aucun mot d'emphase. |
| B4 Langue et norme | **9 / 10** | Termes justes (poutre d'écartement, grutier, Vue cinéma) ; restent « de l'avant vers l'arrière » (signal d'arrêt) et une étiquette d'image « Personne à moins de 10 m ». |
| B5 Pédagogie de sécurité | **8,5 / 10** | Témoin rouge et contact électrique cohérents d'un écran à l'autre ; reste le cas du poste latéral au sol après un contact, le « 10 m » sans source et une bonne réponse « loin » moins précise. |
| B6 Écoute, lecture difficile | **9 / 10** | Presque tout se comprend à la première écoute ; restent le signal « Lentement » (« monter… pour monter ») et deux phrases à sujet abstrait. |
| **Total B** | **54 / 60** | |
| **Total** | **90,2 / 100** | **Cible atteinte** : ≥ 90, aucun critère B sous 8, aucune barrière. |

Progression : tour 1 = 80,5 ; tour 2 = 84,6 ; **tour 3 = 90,2** (+ 5,6). A gagne 0,6 ; B gagne 5.

La marge est mince (0,2 point). Les cinq points de priorité 1 (section 5.1) ne bloquent pas la cible, mais ils touchent
des règles de sécurité : les corriger avant la publication protège la note et le sens.

## 2. Partie A, extraction et balayage

- `node tools/qualite/extraire.mjs` : 727 textes ; `--tout` : textes et libellés.
- `analyse.py --details` : **36,2 / 40**. Aucune phrase de plus de 20 mots. Les 28 négations sont justifiées : interdictions
  absolues (« Ne laissez jamais personne sous une charge suspendue », « Ne descendez jamais par les marches »), citations
  de loi (« Aucun travailleur ne doit se tenir sous une charge », CSTC 3.10.4), questions et distracteurs de quiz.
- A3 (4,8) reste bas pour de bonnes raisons : « la capacité » (39), « le levage » (17), « un calage » (15) sont des mots
  du métier ; les passifs sont des états visibles (D15). Aucun gain possible sans appauvrir le texte.
- `balayage.py` sur `--tout` : **7 textes hors de l'extraction**, tous des exclusions connues et justifiées au suivi :
  clé interne `SAFETY[7].id` (2 fois, jamais affichée), fragment de gabarit (`explore.js:478`, `main.js:854`, `truck.js:348`),
  commentaire de code (`main.js:118`), règle de prononciation (`voice-text.js:18`). **Aucun texte réel manquant.**

## 3. Justification des notes (citations exactes)

### B1 Phrase complète — 9
- Modèle : `SAFETY[3].p3` « Quittez le camion seulement en cas d'absolue nécessité, par exemple un feu. Sautez alors pieds
  joints, loin de la machine. Ne descendez jamais par les marches : vous toucheriez la grue et le sol en même temps. »
- Modèle : `QUIZ[26].e` « Les deux capacités s'additionnent, pour 2 000 kg, seulement si les élingues sont verticales. »
- Défaut : `SAFETY[7].d` « Un dépôt hors de votre vue cache aussi les personnes et les fils autour. » Le dépôt ne cache rien :
  c'est votre position qui vous empêche de voir (sujet mal choisi, correction du tour 2).
- Défaut : `SAFETY[2].p1` « Ainsi, même une fausse manœuvre garde la flèche loin de la ligne. » Une fausse manœuvre ne
  « garde » rien : c'est la position du camion qui protège.

### B2 Cohésion — 9
- Bon : `ACCIDENTS.ligne.lessons` « Avant de lever, appelez le distributeur d'électricité si la tension est inconnue.
  Appelez-le aussi si le travail doit se faire plus près. Il peut alors mettre la ligne hors tension. » (« il » tout près de son nom).
- Bon : `RADIO.rules[2]` « Quand le grutier ne voit pas la charge, parlez sans arrêt. S'il ne vous entend plus, il arrête tout de suite. »
- Défaut : la même phrase trois fois : `PARTS.patins.r` et `PARTS.calage.d` « Le calage répartit la force sur une plus grande
  surface de sol. » ; `SAFETY[4].p3` presque pareil (contrôle de cohérence : aucune phrase en double mot pour mot).
- Léger : `ACCIDENTS.fourches` dit « hors du plateau et de l'espace sous la charge » dans `a0` et `lessons[0]`, puis
  « gardez le plateau libre » dans `lessons[1]`. Acceptable : la leçon reprend la bonne réponse.

### B3 Ton de manuel — 9,5
- Bon : `SAFETY[6].p3` « Protégez les arêtes vives avec des coins de protection. Une arête vive coupe l'élingue. »
- Bon : `libre.js:748` « Dans un vrai levage, un écart grave peut causer un renversement, une électrisation ou la chute de la charge. »
  Le risque est nommé avec le mot exact, sans drame (demande 157).
- Bon : D20 appliqué partout (`libre.js:192`, `:708`, `:719`, `:747` ; « faute » ne reste que dans des commentaires de code).
- Recherche : aucun mot d'emphase (« essentiel », « crucial », « important »), aucun « voici », « bravo », « attention ».
- Lecteur 1 : rien de condescendant. Les évidences ne sont pas expliquées ; les explications portent sur le mécanisme utile
  (« Comme un poids tenu à bout de bras, une charge éloignée pèse plus sur la grue. »).
- Léger : `FREE_FAULTS.vitesse.t` « les mouvements étaient trop brusques » juge un peu ; acceptable dans un bilan.

### B4 Langue et norme — 9
- Bon : `SAFETY[6].p1` « poutre d'écartement » (D1 révisée, *Gréage et levage* p. 91) ; « palonnier » n'apparaît plus.
- Bon : `QUIZ[6].a1`, `QUIZ[10].a1` : plus de sigle lu par la voix.
- Défaut : `SIGNALS.arret` « bougez-le de l'avant vers l'arrière » et `SIGNALS.urgence` « bougez-les vite de l'avant vers
  l'arrière ». Le geste est un va-et-vient (D6 ; ASME B30.5 « back and forth ») ; « de l'avant vers l'arrière » décrit un
  seul aller. Texte d'origine, pas une barrière.
- Défaut (image) : `illustrations.js:145`, étiquette du schéma « Contact » : « Personne à moins de 10 m » se lit d'abord
  « une personne est à moins de 10 m » (même défaut que « Personne ne doit… » au tour 2).
- Léger : `index.html:202` (références) « CNESST et Hydro-Québec : conduite à tenir après un contact » ; la source réelle
  est le guide de la CNESST *Gréage et levage* (p. 144-145).

### B5 Pédagogie de sécurité — 8,5
- Bon : la règle du témoin rouge est la même aux quatre endroits et suit le code (section 4.1).
- Bon : D21 appliquée dans `SAFETY[3]`, `QUIZ[11]`, `QUIZ[12]`, `GOLDEN_RULES[5]`, `ACCIDENTS.ligne.lessons` (section 4.2).
- Bon : raisons ajoutées (`PARTS.patins.r`, `PARTS.urgence.r`, `SAFETY[8].p2`).
- Défaut (lecteur 2) : **poste latéral au sol**. La formation dit que la grue se commande « du poste de commande, sur le côté
  du camion » (`PARTS.cabine.d`, `PARTS.poste.d`), que le simulateur place le participant « au poste de commande, du côté
  gauche » (`STEPS.grue.voice`) et que le courant « peut alors traverser la personne au poste de commande » (`SAFETY[2].d`).
  Puis la règle dit « Restez sur le camion-grue sans toucher le sol » (`SAFETY[3].p0`, `ACCIDENTS.ligne.lessons`,
  `GOLDEN_RULES[5]`). Le schéma du cas 3 montre le travailleur debout au sol. Le lecteur 1 entend une consigne impossible
  pour sa position. D21 interdit d'inventer une consigne pour le poste au sol ; une formulation conditionnelle règle la
  contradiction sans rien inventer (point 1).
- Défaut (lecteur 2) : `ACCIDENTS.ligne.a0` « Placer le camion pour que la flèche reste toujours loin de la ligne » ; avant :
  « ne puisse pas atteindre la ligne ». « Loin » est vague ; la règle exacte est « hors de la distance d'approche, même flèche
  toute déployée » (`SAFETY[2].p1`). Correction du tour 2 qui adoucit une règle (point 2).
- Défaut (lecteur 2) : `QUIZ[16]` pose une question sur le comportement de la machine (« Quel mouvement reste possible ? »).
  La réponse dépend du limiteur et du fabricant ; le simulateur lui-même dit, dans le cas courant, « Rapprochez la charge du
  camion ou descendez-la » (`FREE_MSG.overload`). Une question sur le geste évite ce flou (point 3).
- Point ouvert : le « 10 m » après un contact reste sans source (section 4.3).

### B6 Écoute — 9
- Bon : `SAFETY[3].p4` « Éloignez-vous ensuite à petits pas, les pieds rapprochés. Un grand pas fait passer le courant d'un pied à l'autre. »
- Bon : `QUIZ[30].q` « Le crochet se trouve 2 m à côté de la charge. »
- Défaut : `SIGNALS.lentement` « Par exemple, faites ainsi le signal Monter la charge pour monter lentement. » À l'oreille :
  « monter la charge pour monter lentement » ; le nom du signal ne s'entend pas comme un nom.
- Défaut : `SAFETY[7].d` et `SAFETY[2].p1` (voir B1) : il faut réentendre pour comprendre qui fait quoi.
- Léger : `QUIZ[36].q` donne sept faits de suite ; c'est le principe du scénario de révision, à l'écran et sans narration.

## 4. Points demandés en particulier

### 4.1 Témoin rouge et QUIZ[16] : le texte et le code concordent

Code (`src/libre.js`, `step`) :
- l. 1101, règle `hold` : charge suspendue et `before.pct >= 1` → tout mouvement est refusé, **sauf la descente au treuil**
  (`a.k === 'drop' && vel > 0`).
- l. 1102, règle `overload` : un mouvement qui amène à 100 % ou plus est refusé s'il augmente le pourcentage, la portée
  ou la charge levée. Rentrer les rallonges, lever la flèche ou descendre restent permis.
- l. 1258 : lampe rouge à 100 % et plus, jaune à 90 % (texte : « Au jaune, vers 90 % ») ; la capacité dépend seulement de
  la portée (`capacityAt(r)`, l. 941).

Textes : `SAFETY[5].p3`, `PARTS.limiteur.d/.r`, `PARTS.temoins.r`, `tour:2 say2` (« bloque les mouvements qui éloignent ou
montent la charge » ; « descendez la charge avec le treuil ») concordent avec les deux règles. `QUIZ[16]` (« La charge est
suspendue… Quel mouvement reste possible ? » → « Descendre la charge avec le treuil ») concorde avec la règle `hold` ; aucun
distracteur ne propose « Rentrer les rallonges », donc aucune réponse n'est fausse au regard du code. `FREE_MSG.overload`
(« Rapprochez la charge du camion {G} ou descendez-la {H} », {G} = rentrer les rallonges) suit la règle `overload` ;
`FREE_MSG.overloadHold` suit `hold`. **Verdict : concordance.**

Deux réserves :
1. D'après la lecture du code, la règle `hold` se déclenche rarement : une charge ne quitte le sol que sous 100 % (l. 1154)
   et `overload` refuse tout mouvement qui franchit 100 %. Le participant voit donc presque toujours le message `overload`,
   qui propose de rentrer les rallonges, alors que le quiz dit que seule la descente reste possible. Les deux sont vrais
   dans leur cas ; à l'oreille, ils semblent se contredire.
2. `QUIZ[16].e` « Une rotation peut amener la charge dans une zone de capacité plus faible. » Le simulateur n'a pas de zones
   de capacité (capacité selon la portée seulement) et aucune source de `docs/sources/` n'en parle. La phrase vient du texte
   d'origine (pas une barrière), mais elle justifie une réponse par un fait non montré.

Proposition (point 3) : faire de `QUIZ[16]` une question sur le geste.

### 4.2 Cohérence de D21

| Texte | Contenu | Conforme à D21 |
|---|---|---|
| `SAFETY[3].d` | camion, charge et sol sous tension ; le courant traverse qui touche ou marche à proximité | oui (*Gréage*, p. 144, point 2 ; p. 145) |
| `SAFETY[3].p0` | « Restez sur le camion-grue sans toucher le sol » ; « Si la grue répond, éloignez la flèche » | oui (p. 144, points 1 et 3) ; voir point 1 pour le poste au sol |
| `SAFETY[3].p1` | reculer à 10 m ; personne ne s'approche ni ne touche ; télécommande à la même distance | oui sur le fond (p. 142, points 7 et 8 ; p. 144, point 2) ; 10 m sans source |
| `SAFETY[3].p2` | 911 et Hydro-Québec, attendre la mise hors tension | oui (p. 144, point 4) |
| `SAFETY[3].p3` | quitter seulement en cas d'absolue nécessité ; sauter pieds joints loin ; « Ne descendez jamais par les marches » | oui (p. 145, mot pour mot sur le fond ; interdiction absolue gardée) |
| `SAFETY[3].p4` | petits pas, pieds rapprochés | oui (p. 145) |
| `QUIZ[11]` | « Vous êtes sur le camion-grue » ; a0 « Je reste sur le camion et j'éloigne tout le monde à 10 m » | oui ; la question fixe la position, donc pas de contradiction |
| `QUIZ[12]` | saut pieds joints loin du camion, petits pas ; « Ne descendez donc jamais par les marches » | oui |
| `GOLDEN_RULES[5]` | « Contact avec une ligne : restez sur le camion et éloignez tout le monde. » | oui ; même réserve que `SAFETY[3].p0` |
| `ACCIDENTS.ligne.lessons` | « Après un contact, restez sur le camion-grue sans toucher le sol. Faites reculer tout le monde à 10 m… » | oui sur le fond ; mais le cas montre un travailleur au sol (point 1) |

Les cinq textes disent la même chose, sans contradiction entre eux. La seule tension est celle du poste latéral au sol,
connue (question ouverte au formateur dans `suivi.md`).

Valeurs du « 10 m » : « à au moins 10 m » (`SAFETY[3].p1`), « à plus de 10 m » (`SAFETY[3].img`), « à 10 m » (`QUIZ[11].a0`,
`ACCIDENTS.ligne.lessons`), « Personne à moins de 10 m » (schéma). Même valeur, trois formulations (point 9).

### 4.3 Le « 10 m » : nouvelle recherche, toujours sans source

Recherché dans tous les `.txt` de `docs/sources/` (« 10 m », « 10 mètres », « dix mètres ») :
- CSTC, art. 5.2.1 : distances d'approche minimales de 3, 5, 8 et 12 m selon la tension ; rien sur la distance des
  personnes après un contact. Art. 5.2.2 : conditions pour travailler plus près (mise hors tension, entente avec le
  distributeur, dispositif limiteur) ; rien non plus.
- *Gréage et levage*, p. 142 (point 7) : « éloigner tout le personnel à bonne distance de la grue » ; p. 144 (point 2) :
  « Éloigner toutes les autres personnes de l'équipement, des câbles et de la charge ». Aucune distance chiffrée. Les seuls
  « 10 m » du guide sont un exemple de calcul de poids (l. 813-837).
- *Grutier* (p. 7-8) : « Avoir une procédure en cas de contact avec une ligne électrique » ; aucune distance.
- Fiche *Tolérance zéro, électrisation* : distances d'approche seulement (3 m sous 125 kV).

**Conclusion : le « 10 m » n'a aucune source dans `docs/sources/`.** Valeur d'origine, jamais modifiée : ce n'est pas une
barrière 1. Le refus du rédacteur (point 30 du tour 2) est correct. Il faut une source (Hydro-Québec, *Travailler à proximité
des lignes* ou équivalent) ou une décision du propriétaire. Solution d'attente sans chiffre, fidèle au guide : « Faites
reculer tout le monde loin du camion-grue, de la charge et des câbles. » À trancher par le propriétaire, pas par le rédacteur.

## 5. Vérification des corrections du tour 2 (33 points vérifiés dans le texte extrait)

| N° | Point | État | Constat |
|---|---|---|---|
| 1 | Poutre d'écartement | corrigé | `SAFETY[6].p1`, `QUIZ[26].e` ; plus de « palonnier ». Source : *Gréage* p. 91. |
| 2 | « écart » (D20) | corrigé | `libre.js:192`, `:708` (2), `:719`, `:747`, `:748`, libellé « Écarts ». |
| 3 | Contact avec une ligne (D21) | corrigé | Section 4.2 ; voisinage : poste au sol (point 1). |
| 4 | Témoin rouge | corrigé | Section 4.1 ; voisinage : `QUIZ[16]` (point 3). |
| 5 | « avant de monter » | corrigé | « Levez la charge de quelques centimètres, puis vérifiez qu'elle est stable sur la fourche. » |
| 6 | `SAFETY[7].d` redite | corrigé, défaut voisin | 15 mots, plus de redite ; mais « un dépôt… cache » (point 6). |
| 7 | « l'y amener » | corrigé, défaut voisin | Pronoms réglés ; « une fausse manœuvre garde la flèche loin » (point 7). |
| 8 | « Personne ne doit » | corrigé | « Aucun travailleur ne doit se tenir sous une charge (CSTC, art. 3.10.4). » Conforme au par. 4. |
| 9 | Redite du cas des fourches | corrigé | `.e` raccourci ; trois leçons. |
| 10 | « il » loin de son nom | corrigé | `ACCIDENTS.ligne.lessons`. |
| 11 | Deux superlatifs | corrigé | `SAFETY[5].p1`, `QUIZ[17].e`, `QUIZ[36].e`. |
| 12 | Infinitif sujet | corrigé | `QUIZ[26].e`. |
| 13 | « verticale du crochet » | corrigé | `QUIZ[30].q`. |
| 14 | « part en balancier » | corrigé | `QUIZ[30].e`. |
| 15 | « principe de base » | corrigé | `ACCIDENTS.balancier.q`. |
| 16 | `RADIO.rules[2]` | corrigé | |
| 17 | Deux-points sans lien | corrigé | `SAFETY[1].p2` ; « jamais une personne » garde l'interdiction. |
| 18 | Chiffre attaché au bloc | corrigé | `FREE_MISSIONS.beton.ok`, `libre-ex:limiteur.steps[2]`. |
| 19 | « votre avance » | corrigé | `tour:0 say2`. |
| 20 | `STEPS.synth.lead` | corrigé | 9 et 10 mots. |
| 21 | « sous… sous » | corrigé | « Ces lignes sont sous tension. » |
| 22 | « la barge » | corrigé | « la première barge ». |
| 23 | `PARTS.patins.r` raison | corrigé, défaut voisin | Même phrase que `PARTS.calage.d` (point 8). |
| 24 | `PARTS.urgence.r` | corrigé | |
| 25 | `SAFETY[8].p2` raison | corrigé | |
| 26 | « souvent » non sourcé | corrigé | `SAFETY[0].d`. |
| 27 | Sigle CSTC dit | corrigé | `QUIZ[6].a1`, `QUIZ[10].a1`. |
| 28 | « max. » | corrigé | « Capacité ici : » (`libre-etat.js:110`). |
| 29 | « = » | corrigé | `libre.js:192`. |
| 30 | 10 m sans source | refusé (justifié) | Section 4.3 : toujours sans source ; refus correct. |
| 31 | « pèsent ensemble » | corrigé | `QUIZ[36].q` ; « trois problèmes ». |
| 32 | `SIGNALS.lentement` | corrigé, défaut voisin | Phrase verbale, mais « monter… pour monter » (point 10). |
| 33 | `CLAUDE.md` (D19) | corrigé | l. 121. |

Bilan : **33 vérifiés ; 32 corrigés, 1 refus justifié.** Cinq corrections ont créé un défaut voisin léger (6, 7, 23, 32 ;
et `ACCIDENTS.ligne.a0`, adouci dans la passe A5). **Aucune interdiction absolue adoucie** : « Ne laissez jamais personne
sous une charge suspendue », « Ne descendez jamais par les marches », « jamais une personne » sont gardées. **Aucune valeur
déplacée** (section 7).

## 6. Problèmes restants (14 points)

### 6.1 Bloquants pour la cible : aucun

### 6.2 Priorité 1 — règle de sécurité, à corriger avant la publication (5)

| Id | Lieu | Actuel | Problème (règle) | Proposé |
|---|---|---|---|---|
| 1 | `data.js` `SAFETY[3].p0` ; `GOLDEN_RULES[5]` ; `ACCIDENTS.ligne.lessons` | « **Restez sur le camion-grue** sans toucher le sol. » ; « Contact avec une ligne : restez sur le camion et éloignez tout le monde. » ; « Après un contact, restez sur le camion-grue sans toucher le sol. » | La formation place le grutier au poste latéral, au sol (`STEPS.grue.voice`, `SAFETY[2].d`, schéma du cas 3). Une consigne inconditionnelle devient impossible pour lui (B5, cohérence). D21 : ne rien inventer pour le poste au sol. | `SAFETY[3].p0` : « **Si vous êtes sur le camion-grue, restez-y** sans toucher le sol. Une main sur le camion et un pied au sol font passer le courant par votre corps. Si la grue répond, éloignez la flèche de la ligne. » `GOLDEN_RULES[5]` : « Contact avec une ligne : ne touchez jamais le camion et le sol en même temps. » `ACCIDENTS.ligne.lessons` : « Après un contact, ne touchez jamais le camion et le sol en même temps. » La question au formateur sur le poste au sol reste ouverte. |
| 2 | `data.js` `ACCIDENTS.ligne.a0` | « Placer le camion pour que la flèche reste toujours loin de la ligne. » | Avant : « ne puisse pas atteindre la ligne ». « Loin » est vague ; la règle exacte est la distance d'approche, flèche toute déployée (B5 ; correction qui adoucit une règle). | « Placer le camion pour que la flèche, même toute déployée, reste hors de la distance d'approche. » |
| 3 | `data.js` `QUIZ[16]` | q « … Quel mouvement reste possible ? » ; e « … Une rotation peut amener la charge dans une zone de capacité plus faible. » | Question sur la machine, dont la réponse varie selon le limiteur ; le simulateur dit d'ordinaire « Rapprochez la charge du camion ou descendez-la » ; « zone de capacité » non sourcée et absente du simulateur (B5, lecteur 2). | q : « La charge est suspendue au crochet. Le témoin rouge du limiteur de moment de charge s'allume. Que faites-vous ? » ; a0 « Je descends la charge avec le treuil. » ; a1 « Je sors les rallonges vers le dépôt. » ; a2 « J'abaisse la flèche vers le dépôt. » ; a3 « Je continue la rotation vers le dépôt. » ; e : « Au rouge, la charge atteint la capacité à cette portée. Descendez la charge avec le treuil : ce mouvement ne change pas la portée. Sortir les rallonges ou abaisser la flèche augmente la portée, donc la surcharge. Une fois la charge au sol, rapprochez le camion-grue ou allégez la charge. » (Vérifier `narration-texts.mjs` : le quiz n'est pas dit.) |
| 4 | `data.js` `SAFETY[3].p1`, `.img`, `QUIZ[11].a0`, `ACCIDENTS.ligne.lessons` ; `illustrations.js:145` | « 10 m » | Valeur sans source (section 4.3). Pas une barrière (valeur d'origine). | Demander au propriétaire : garder « 10 m » avec une source à ajouter à `docs/sources/`, ou écrire « Faites reculer tout le monde loin du camion-grue, de la charge et des câbles » (*Gréage*, p. 144, point 2). |
| 5 | `illustrations.js:145` (schéma de la fiche Contact) | « Personne à moins de 10 m · feu : sauter pieds joints » | « Personne » se lit « une personne » (B6, B4) ; c'est l'inverse du sens voulu. | « Zone interdite : 10 m · feu : sauter pieds joints » |

### 6.3 Priorité 2 — première écoute et cohérence (5)

| Id | Lieu | Actuel | Problème | Proposé |
|---|---|---|---|---|
| 6 | `data.js` `SAFETY[7].d` | « Un **dépôt hors de votre vue** cache aussi les personnes et les fils autour. » | Le dépôt ne cache rien (B1, B6). | « Si vous ne voyez pas le dépôt, vous ne voyez pas non plus les personnes et les fils autour. » |
| 7 | `data.js` `SAFETY[2].p1` | « Ainsi, même une fausse manœuvre garde la flèche loin de la ligne. » | Sujet illogique (B1). | « Ainsi, même après une fausse manœuvre, la flèche reste hors de cette distance. » |
| 8 | `data.js` `PARTS.patins.r`, `PARTS.calage.d` | « Le calage répartit la force sur une plus grande surface de sol. » (deux fois, plus `SAFETY[4].p3`) | Phrase en double mot pour mot (contrôle de cohérence, B2). | `PARTS.patins.r` : « Placez toujours un calage sous chaque patin. Sans calage, le patin peut s'enfoncer dans le sol. » |
| 9 | `data.js` `SAFETY[3].p1`, `.img`, `QUIZ[11].a0`, `ACCIDENTS.ligne.lessons` | « à au moins 10 m » ; « à plus de 10 m » ; « à 10 m » | Une même distance dite de trois façons (contrôle de cohérence). | Si la valeur reste (point 4) : « à au moins 10 m » partout. |
| 10 | `data.js` `SIGNALS.lentement` | « Par exemple, faites ainsi le signal Monter la charge pour monter lentement. » | À l'oreille, « monter… pour monter » ; le nom du signal ne s'entend pas (B6). | « Par exemple, pour monter la charge lentement, faites le signal de montée d'une main et gardez l'autre main immobile. » |

### 6.4 Priorité 3 — finition (4)

| Id | Lieu | Actuel | Problème | Proposé |
|---|---|---|---|---|
| 11 | `data.js` `SIGNALS.arret`, `SIGNALS.urgence` | « bougez-le de l'avant vers l'arrière » ; « bougez-les vite de l'avant vers l'arrière » | Un seul aller ; le signal est un va-et-vient (D6, ASME B30.5). Texte d'origine. | « bougez-le d'avant en arrière, à l'horizontale » ; « bougez-les vite d'avant en arrière ». Vérifier l'animation du signal. |
| 12 | `index.html:202` | « CNESST et Hydro-Québec : conduite à tenir après un contact avec une ligne électrique. » | La source réelle est le guide de la CNESST (lecteur 2). | « CNESST, *Gréage et levage – Guide de sécurité* (p. 141 à 145) : travail près des lignes électriques et conduite à tenir après un contact. » |
| 13 | `libre-ex:palette.d`, `palette.steps[1]`, `ligne.steps[1]` | « levez-la de 30 centimètres pour faire l'essai » | Les fiches et le quiz disent « quelques centimètres » (`SAFETY[1].p3`, `QUIZ[23]`, *Gréage* l. 4847). 30 cm n'est pas faux, mais deux valeurs pour un même geste. | Garder 30 cm si le simulateur s'en sert pour valider l'étape ; sinon « de quelques centimètres ». |
| 14 | `illustrations.js` (schéma Capacité) | « Portée plus grande : capacité plus petite » | Le texte dit « portée la plus longue », « capacité la plus faible ». | « Portée plus longue : capacité plus faible » |

**Décompte : bloquants : 0 · priorité 1 : 5 · priorité 2 : 5 · priorité 3 : 4 · total : 14.**

## 7. Barrières

| # | Barrière | Constat | Verdict |
|---|---|---|---|
| 1 | Valeur, référence légale, règle changée sans source | `git diff aced2e3 HEAD -- src index.html` : **aucun chiffre modifié** (seul changement de chiffre : la référence « EN004204, au centre… » réécrite). Références contrôlées dans les textes source : LSST art. 12, 15, 49, 51 (par. 3, 7, 9), 186 ; CSTC art. 3.10.4 (par. 4, mot pour mot sur le fond), 5.2.1 (3 / 5 / 8 / 12 m, seuils 125 000, 250 000, 550 000 V) ; calculs : 60 kN ÷ 20 N/cm² = 3 000 cm² ≈ 55 × 55 cm ; 2 200 + 120 + 40 = 2 360 kg > 2 350 kg ; 230 000 V → 5 m ; deux élingues de 1 000 kg à 30° → 1 000 kg ; mission 3 : 2 400 kg > 2 350 kg à 9 m (tableau du simulateur). Règles changées au tour 2 : D21 (sourcée, *Gréage* p. 144-145) ; `QUIZ[16]` (bonne réponse changée selon le code du simulateur, décision de la direction notée au suivi ; geste plus prudent, pas moins). Le « 10 m » est sans source mais inchangé depuis le départ. | **Franchie** (réserve : points 3 et 4) |
| 2 | Terme du métier remplacé | Gardés et justes : mât, flèche principale et secondaire, rallonges, colonne, couronne d'orientation, stabilisateur, patin, calage, élingue, linguet, moufle, gréage, limiteur de moment de charge, limiteur de portée, poutre d'écartement (remplace « palonnier », terme mal employé : correction du métier, pas un appauvrissement). | **Franchie** |
| 3 | Texte ≠ image | Captures Playwright (Chromium) à 1366 × 768 et 1920 × 1080 des fiches modifiées (Personnes, Électricité, Contact, Capacité, Élingues, Position) et des cas 2 et 3 : schéma Contact = 10 m et saut pieds joints, comme le texte ; schéma Élingues = 60° conforme, 30° refusé « Chaque élingue porte toute la charge », comme le texte ; schéma Capacité = capacité qui baisse avec la portée ; cas 3 = déchargement sous une ligne, travailleur au sol, comme les faits. Écarts de mots seulement (points 5 et 14). | **Franchie** |
| 4 | Consignes du propriétaire et décisions communes | D1 révisée, D2, D3, D8, D10, D11, D12, D13, D14, D19 (CLAUDE.md corrigé), D20, D21 : respectées. D6 : bon signal (deux bras pour l'arrêt d'urgence) ; formulation du mouvement à préciser (point 11), pas une violation. | **Franchie** |
| — | Clés de narration | `node tools/narration-texts.mjs` : 301 phrases, aucune erreur ; aucun sigle, « ° » ni « = » dans le texte dit (« 45 degrés », « 10 mètres »). 261 clés n'ont pas encore d'enregistrement : normal, `narration.yml` les crée après la fusion dans `main`. | **Franchie** |
| — | Compilation | `npm run build` : réussi, `app/camion-grue.js` identique au paquet commité (aucun fichier modifié). | **Franchie** |

## 8. Conclusion

- **Total : 90,2 / 100** (A 36,2 + B 54).
- Critères B : 9 · 9 · 9,5 · 9 · 8,5 · 9 ; aucun sous 8.
- Aucune barrière.
- **La formation atteint la cible** (≥ 90, aucun B < 8, aucune barrière).

La marge est faible. Les points 1 à 3 (priorité 1) portent sur des règles de sécurité et se corrigent sans source nouvelle :
ils devraient passer avant la publication, avec les points 6 à 10. Corrigés, B5 et B6 montent à 9, pour un total
d'environ 91.

Question pour le propriétaire (une seule) : **après un contact avec une ligne, gardez-vous « faites reculer tout le monde
à au moins 10 m » (il faut alors une source), ou écrit-on « loin du camion-grue, de la charge et des câbles », comme le
guide *Gréage et levage* ?**
