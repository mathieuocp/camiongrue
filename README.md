# Utilisation sécuritaire d'un camion-grue

Formation interactive en français sur l'utilisation sécuritaire d'un camion-grue (grue articulée).
Formation offerte par le Service aux entreprises Kamouraska–Rivière-du-Loup (Pavillon de l'Avenir).

Site : <https://mathieuocp.github.io/camiongrue/>

## Parcours

| Étape | Contenu | Durée |
|---|---|---|
| 1. Sécurité | Lois et responsabilités (5 fiches) : Formation obligatoire et diligence raisonnable, obligations du travailleur et de l'employeur, qualification au Québec (CCQ sur un chantier, autorisation de l'employeur ailleurs), droit de refus, règlements et normes. Quiz. Sécurité générale : 10 vignettes : planification (et vent), zone de danger et personnes (gestes interdits), lignes électriques (et limiteur de portée), contact avec une ligne (que faire), stabilisateurs et calage, capacité et limiteur, élingues, position de l'opérateur et dépôt, plateau (accès et arrimage), inspection et entretien. Outils : capacité au tableau de charge, surface de calage, distance des lignes électriques. Quiz. | 90 min |
| 2. Le camion-grue | Modèle 3D : 29 pièces nommées (fonction et règle de sécurité), mouvements (stabilisateurs, rotation, flèches, rallonges, crochet, transport) avec portée, capacité et témoins du limiteur. Quiz « nommer la pièce ». | 20 min |
| 3. Prévention | Accidents tirés de rapports d'enquête de la CNESST : faits, question « quelle mesure aurait protégé le travailleur ? », mesures de prévention. Quiz. | 25 min |
| 4. Signaux | 14 signaux à bras (ASME B30.5 et B30.22, CSA Z150 et Z150.3), règles des signaux, guidage par radio. Quiz des signaux. | 30 min |
| 5. Révision | Quiz de révision avec un scénario intégré, 10 règles d'or, « Suis-je prêt ? », suite de la formation. | 20 min |
| Simulateur | Le camion-grue dans une cour, avec 4 charges. Poste de commande à l'écran (souris, toucher), clavier et manette : stabilisateurs, rotation, flèches, rallonges, treuil, crochet. Portée, capacité et limiteur de moment de charge ; ordre sécuritaire imposé. | 15 min |

À l'accueil, **Votre expérience** adapte le chemin, comme le chariot : Je découvre (sections dans l'ordre) ou
J'utilise déjà (un test sur toute la matière, puis le quiz des pièces ; les notions manquées sont marquées
« À revoir » et le simulateur s'ouvre quand elles sont revues). Un quiz ne bloque jamais : une question manquée
ajoute la notion à revoir. Le bouton de l'accueil reprend à la première section pas terminée.
Deux modes (bouton en haut à droite) : **En classe** (toutes les étapes ouvertes) et **Individuel** (chaque
étape s'ouvre quand la précédente est terminée). Narration vocale optionnelle (voix fr-CA préenregistrée).
Fonctionne sur téléviseur interactif, ordinateur, iPad et téléphone.

## Utilisation

- Diapositives : toucher une vignette, ou flèches ← → du clavier.
- Outils : sur les vignettes Électricité, Sol et Capacité, bouton à côté de « Illustration ».
- Modèle 3D : glisser pour tourner, molette ou pincement pour zoomer, toucher une pièce pour la nommer.
  Angles de vue : Isométrique, Avant, Arrière, Gauche (poste de commande), Droite, Dessus.
- Barre du haut : taille du texte (A− / A+), narration et texte de la narration, plein écran, outils.
- Grue libre : maintenir un bouton du poste de commande pour faire le mouvement. Clavier : S stabilisateurs,
  ← → rotation, ↑ ↓ flèche principale, R F flèche secondaire, T G rallonges, Y H treuil, Espace accrocher,
  P ranger la grue, Échap arrêt, 1 à 5 vues (C : vue suivante), I inspection, Maj tenue = mouvement lent. Manette : manches, gâchettes,
  bouton du bas (A), de droite (B), de gauche (X), du haut (Y), bouton Affichage ⧉, bouton Menu ☰ = pause.
  Niveaux Initiation (vitesses réduites, balancement amorti, repère sous le crochet) et Normal ; 5 missions
  courtes avec message de réussite ; bouton Pause (niveau, aide de la manette, Recommencer, Quitter).
- Simulateur de la grue : visite guidée de l'écran au premier exercice (5 étapes, comme le chariot ; se revoit
  depuis la Pause) ;
  menu de 6 exercices notés (cartes avec plan) et pratique libre ; vues Caméraman,
  Poste, Crochet, Orbite, Dessus (glisser pour tourner, retour doux) ; plan du chantier ; bilan des fautes.
  Test : `node tests/simulateur.js`.
- Outils de l'animateur (roue dentée) : mode, narration, guide de séance, références, réglages.

## Journal des versions

- **0.8.6** : Quiz de la section 1 : quel organisme fait respecter la LSST et ses règlements (CNESST).
- **0.8.7** : Accueil : narration plus douce (« dommages importants et accidents graves ») qui présente chaque section. La pratique « Grue libre » devient **Opérer** (menu) : une mise en situation virtuelle pour appliquer les règles de sécurité, pas un cours de manœuvre (dit à l'accueil, dans la narration et dans la section). Les deux palettes de blocs du plateau du camion-grue sont maintenant de vraies charges : on peut les accrocher et décharger le camion (avant, « Accrocher » répondait « crochet trop loin »).
- **0.8.8** : Opérer la grue : **configuration de la manette** (Outils et Pause : commande de chaque mouvement, case Inverser, bouton de chaque fonction ; gardée sur l'appareil). Par défaut, tirer le manche vers soi monte la flèche, comme la levée au chariot élévateur et au chargeur (avant : pousser montait la flèche principale). **Plan** rapproché autour du crochet, comme au chariot : il tourne avec la flèche (comme un GPS) ou reste fixe, avec le chemin et la cible qui pulse. Bouton Vue : caméraman, crochet, poste (les trois vues de travail, dans l'ordre du chariot) ; Orbite et Dessus restent sur leurs boutons.
- **0.8.9** : Opérer la grue : le panneau de communication dit **quoi faire maintenant**, avec la commande exacte de l'appareil utilisé, comme au chariot élévateur : touche du clavier, ou pastille et nom du bouton ou du manche de la manette (selon la configuration choisie, marquage entre parenthèses) ; rien sur l'écran tactile. Ligne « À faire maintenant » selon l'état de la grue (sortir les stabilisateurs, placer le crochet, descendre, accrocher, lever, amener au point, poser, décrocher). Consignes des étapes, missions (« Mission 1 sur 5 ») et messages avec leur commande ; le bouton à utiliser clignote au poste de commande, qui reste toujours affiché et montre les commandes de la manette quand elle est branchée. Manette : bouton Inspection (pavé directionnel ↑ par défaut).
- **0.8.10** : Style synchronisé avec le simulateur de chariot élévateur (`app/style-chariot.css`, voir `docs/synchro-style.md`).
- **0.8.11** : Opérer la grue : l'écran a la même présentation que la conduite du chariot élévateur. Vue 3D plein écran, panneaux foncés translucides : **Communication** (en haut à gauche : objectif, « À faire maintenant » avec la touche ou le bouton à utiliser, étape ou mission, prochain point, messages, historique), **Évaluation** (en haut à droite : score ou fautes, temps, caméra, narration, pause, Terminer, Où suis-je ?, Tour, Inspection, Exercices), **Commandes** (à droite : appareil Clavier ou Manette, une ligne par fonction ; la ligne et la touche demandées s'allument ; jamais replié d'office), **Plan** (en bas à droite) et **État de la grue** (en bas à gauche : portée, charge au crochet, capacité à cette portée, % du tableau de charge, stabilisateurs, état de la grue). Nouvelle **console** en bas au centre, comme le tableau de bord du chariot : voyants-boutons Stabilisateurs, Crochet, Ranger, Limiteur et Arrêt, rotation vue de dessus, portée, hauteur du crochet, charge et % de la capacité ; le bouton demandé par la consigne clignote. Sur écran tactile, le poste de commande à l'écran remplace la console. Style synchronisé avec le chariot (`npm run style:check`).
- **0.8.27** : Modèle 3D, « Leviers de commande » : plan serré sur les leviers, vus de l'arrière gauche un peu en hauteur (environ 11 à 13 % de la vue au lieu de 0,5 %). Le levier penche et la flèche descend ; le cadre s'élargit un peu, au même angle, pour montrer le pied de la flèche qui bouge, puis revient sur les leviers.
- **0.8.26** : Contact avec une ligne électrique : aucune distance chiffrée (aucune source) ; faire reculer tout le monde loin du camion-grue, de la charge et des câbles (fiche, image, quiz). La distance d'approche de 3 m (moins de 125 000 V) reste : CSTC, art. 5.2.1, et fiche « Tolérance zéro » de la CNESST.
- **0.8.25** : Sécurité : chaque illustration a une petite scène pour le point lu (le risque, puis chaque règle), comme au chariot élévateur : le dessin reste immobile 3 s à l'ouverture de la fiche (0,8 s à un nouveau point), puis la scène joue une fois et s'arrête ; toucher l'image la rejoue ; toucher un point de la liste montre sa scène. Exemples : stabilisateurs qui sortent puis descendent, flèche qui s'approche d'une ligne, personne qui saute pieds joints en cas de feu (décision D21), colonnes du tableau de charge, élingue inspectée. Nouveau réglage « Figer les animations des illustrations ». Les animations des études de cas jouent une fois. Légendes revues. Modèle 3D : les leviers de commande se montrent avec la flèche qu'ils font bouger, dans le même cadre (la flèche descend, puis remonte). Accueil : « Révisé et approuvé par un formateur ».
- **0.8.5** : Sécurité : la CNESST a le mandat de faire respecter la LSST et ses règlements ; ses inspecteurs peuvent arrêter les travaux dangereux.
- **0.8.4** : Invitation au quiz : quand l'image est trop petite (téléphone), la carte s'affiche entière au centre de l'écran.
- **0.8.3** : Balisage québécois : cônes à bout arrondi avec deux bandes réfléchissantes, balises tubulaires orange (environ 1,2 m) autour des zones.
- **0.8.2** : Menu : logos sans déformation ; numéro de version toujours visible sous les logos.
- **0.8.1** : Narration : l'outil qui liste les phrases lit de nouveau les textes (les logos des modèles 3D le bloquaient) ; les enregistrements se refont après la fusion.
- **0.8.0** : Simulateur de la grue au niveau du chariot et du chargeur. Chantier : zone de levage balisée (cônes,
  ruban, entrée), cercle peint de la portée maximale, ligne électrique à 8,6 m derrière le camion (fils jaunes à
  moins de 4,5 m, rouges à moins de 3 m), camion de livraison avec chauffeur, plateforme B, DÉPÔT A et C, roulotte,
  panneaux, travailleur en dossard ; opérateur au poste, debout sur un marchepied, mains sur les leviers.
  Caméras : Caméraman (suit la charge et montre la cible, le travailleur, la ligne, les stabilisateurs), Poste,
  Crochet, Orbite, Dessus ; fondu de 0,9 s ; glisser, molette ou boutons supérieurs de la manette pour tourner.
  6 exercices notés (inspection et mise en place, palette, déchargement d'un camion, ligne électrique,
  travailleur dans la zone, charge trop lourde) : étapes, 2 prochaines cibles au sol, plan du chantier, fautes
  (contact, ligne, personne, cabine occupée, vitesse, surcharge, levage en biais), note sur 100, bilan.
  Éclairage du chariot (ombres sur tout le chantier, sol plus foncé). Accueil : les cartes ne bougent plus.

- **0.7.0** : Accueil : visite guidée lente du camion-grue en 3D (orbite d'un tour en 48 s, plans rapprochés de
  8 s : poste de commande et colonne, stabilisateur et calage, moufle et crochet, cabine ; transitions de 5 s,
  rotation de 10°/s au plus). Glisser, molette ou pincement arrêtent la visite ; elle reprend après 15 s ;
  double-clic : taille normale. Mouvement réduit : orbite très lente seulement. Cadre 3D plus large.
  Modèle : arêtes arrondies, pneus à flancs bombés, jantes avec moyeu et écrous, calandre, ailes, gyrophare,
  feux, bavettes, plaque de capacité ; logos du Pavillon de l'Avenir et du Centre de services scolaire sur les
  portières, logo du SAE sur la flèche.
- **0.6.1** : Texte de lecture agrandi (Lois, Accidents, Sécurité) au niveau du chariot. Sécurité : 20 fiches
  regroupées en 10, sur une rangée, textes raccourcis. Accidents en 2 temps : les faits d'abord, puis
  « Que fallait-il faire ? » (question à 85 % de la taille de lecture). Accueil : niveaux en 2 × 2, introduction
  plus courte. Menu : « Formation offerte par » et « En collaboration avec » restent visibles à 1912 × 905.
- **0.6.0** : Mise à niveau sur le chariot 1.96. Menu de gauche du chariot (SAE, titre et version en haut ;
  partenaires et outils en bas ; sections numérotées en rouge ; ↺ Recommencer la formation) ; libellés courts.
  « Section » au lieu de « étape » pour les parties du cours. Mêmes marges sur toutes les pages, en-tête ramassé ;
  une page = un écran, sans ascenseur sur ordinateur (sauf Révision) : le texte des fiches garde la même taille
  dans une section, l'image rapetisse avant le texte. Accidents : schéma à gauche, faits et question à droite ;
  après la réponse, l'explication et les mesures remplacent le schéma. Signaux : vignettes en rangées (14 signaux,
  Règles, Radio, Quiz) et fiche dessous, comme Sécurité. Le camion : tuiles des 6 catégories avec dessin et tuile
  Quiz en haut, fiche, vue 3D et bandeau de sécurité dessous. Quiz : voix arrêtée au départ ; « Section suivante »
  si réussi. Outils : bouton ✕ Retour. Grue libre : physique à pas fixe de 1/120 s ; message précis quand la
  flèche ou la charge touche un obstacle ; contacts mémorisés (fenêtre de pause) ; la voix se tait en pause ; la
  vue Orbite suit la charge ou le crochet.
- **0.5.0** : Vues 3D, même orientation que dans les autres formations. Pièce choisie : la caméra s'y déplace en
  douceur (0,8 s ; immédiat si le mouvement réduit est demandé) et la montre comme une personne la verrait : debout,
  yeux à 1,6 m, du côté de la pièce, plus haut pour les pièces hautes ; poste de commande vu du côté de l'opérateur ;
  stabilisateurs, vérins, patins et calage vus de près (celui de l'avant gauche). Si une autre pièce la masque,
  l'angle change (lancer de rayon). La pièce est au centre de la partie de la vue que les panneaux ne couvrent
  pas, c'est aussi le centre de rotation et du zoom (molette ou pincement) ; distance selon sa taille. Bouton
  « Vue d'ensemble » pour revenir au camion-grue entier. Téléphone : boutons de mouvement sur une ligne (plus de
  place pour la vue). Accueil : le camion-grue en 3D est grand et centré (cadrage calculé pour chaque angle depuis
  sa silhouette), aussi sur téléphone à l'horizontale. Nouveau test `npm run test:pieces`.
- **0.4.0** : Contenu revu (voir l'historique plus bas : ligne électrique, élingues, gestes interdits, CCQ, cas de
  La Rédemption, quiz de 40 questions). Grue libre : le limiteur ne peut plus être contourné (même calcul de la
  tête de flèche pour le limiteur et pour le décollage ; à 100 % et plus, seule la descente est permise) ;
  missions courtes avec réussite (palette et madriers au DÉPÔT, poutre trop lourde pour la portée du DÉPÔT,
  béton refusé par le limiteur, rangement) ; niveaux Initiation et Normal ; repère vertical et cercle au sol sous
  le crochet ; message quand le treuil est en butée haute (« levez la flèche secondaire ») et câble trop court
  refusé à l'accrochage ; flèches arrêtées par la cabine, le plateau, la cargaison et les charges ; câble incliné
  limité à 1 m ; état de la cour gardé quand on change de section ; Pause et Quitter ; Maj = mouvement lent ;
  manette : message connectée / débranchée, bouton Menu ☰ = pause, aide en français ; un conseil n'est lu
  qu'une fois. Téléphone : grue libre plein écran, commandes d'au moins 44 px en deux zones de pouce (gauche :
  rotation et flèche principale ; droite : flèche secondaire, rallonges, treuil), sans noms de touches.
  Étape 4 : le bouton Transport range la grue avant les stabilisateurs, aucun mouvement de grue avant les
  stabilisateurs, dépliage sans passer dans le plateau ; gros plans de la couronne et du réservoir ; panneaux
  replacés après un redimensionnement ; invitation au quiz des pièces centrée, avec son propre texte. Mode
  Individuel : les Outils restent ouverts. « Effacer la progression » efface tout (vignettes, pièces, « Suis-je
  prêt ? »). Chargement plus rapide : polices servies par le site, logos WebP, accueil affiché avant la
  préparation de la 3D.
- **0.3.0** : Style et navigation du simulateur de chariot 1.86.0. Téléphone (iPhone et Android, portrait et paysage) : barre du
  haut mince (titre de la section, « Étape n sur N », fine barre de progression, bouton du narrateur en un toucher,
  bouton ⋯), barre d'onglets en bas (Accueil, Cours, Le camion, Pratique, Plus), feuille « Parcours de formation » et
  feuille d'options (narration, texte de la narration, taille du texte, mode En classe / Individuel, réglages et aide)
  qui se ferment en les glissant vers le bas. Plus de défilement de côté : les zones de la page ne défilent plus qu'à
  la verticale. Fiches : glisser du doigt pour passer à la suivante. Commande de la narration à une seule place, en
  haut à droite ; la barre flottante du bas est retirée. Icônes au trait uniques (lecture, pause, précédente,
  suivante, coche…) au lieu des symboles ◀ ▶ ⏸ 🎥. Allure plus légère : cartes blanches, filets fins, boutons d'au
  moins 44 px, texte à 100 % sur téléphone. Ordinateur, téléviseur et iPad : menu de gauche et barre d'outils
  inchangés (libellés du menu à la taille du menu).
- **0.2.1** : style du simulateur de chariot 1.85.0 (thème allégé) : menu des sections clair, section active en
  blanc avec un filet bleu, boutons blancs à contour bleu, filets bleus SAE au lieu des grands aplats marine
  (onglets Illustration / Outil, en-tête du tableau de charge, étiquette des pièces, bouton Transport, vue
  choisie de la grue libre) ; libellés du menu sur 2 lignes au besoin. Orientation vérifiée par un nouveau test
  automatique (`npm run test:orientation`) : vues Avant, Arrière, Gauche, Droite, Dessus et Isométrique, gros plan
  du poste de commande, commandes de la grue libre vues du poste (rotation, flèches, rallonges, treuil) et vue
  de dessus.
- **0.2.0** : pratique « Grue libre » (cour, 4 charges, poste de commande à l'écran, clavier, manette ;
  stabilisateurs d'abord, limiteur de moment de charge, balancement de la charge ; vues poste de commande,
  dessus, orbite). Accueil : choix « Votre expérience ». Barre du haut : taille du texte A− / A+ et texte
  de la narration ; vitesse de la narration. Menu : groupe « Pratique ». Vue 3D des pièces : angles de vue
  corrigés (« Face » montrait le côté droit, « Côté » montrait l'avant) et nouveaux angles Avant, Arrière,
  Gauche, Droite, Dessus ; leviers du poste de commande dans le même ordre que leur étiquette.
  Vues centrées sur la silhouette du camion ou de la pièce (environ 80 % du cadre). Accueil : le camion-grue
  en 3D tourne lentement, avec un mouvement léger de temps en temps (fixe si « réduire les animations »).
- **0.1.1** : première version (6 étapes, modèle 3D, quiz, narration).

- **0.8.28** : Sécurité, chaque valeur vient d'une source (demande 187 du chariot) : le témoin jaune du limiteur n'a plus de seuil chiffré (« près de la capacité » ; le manuel du fabricant donne le seuil) ; l'inspection de la structure est **périodique, aux intervalles du fabricant** (CSTC, art. 2.15.1), et non plus « annuelle » ; l'inspection de chaque jour d'utilisation cite le CSTC (art. 2.15.1) ; la qualification « camion-flèche » de la CCQ n'a plus de limite de 30 tonnes. Pas d'extincteur ni de films de Prévention dans cette formation (demandes 184 et 190 : rien à changer).
## Sources

LSST, RSST (hors chantier), Code de sécurité pour les travaux de construction (CSTC, section 3.10 : appareils
de levage ; art. 5.2.1 : lignes électriques), CSA Z150.3 et ASME B30.22 (grues articulées), CSA Z150 et
ASME B30.5 (grues mobiles, signaux à bras), CCQ (qualification sur les chantiers), rapports d'enquête de la
CNESST (EN004136, EN004130, EN004204). Le tableau de charge est un
exemple de formation. Le manuel du fabricant de chaque grue donne ses limites réelles.
Cet outil complète la formation pratique ; il ne la remplace pas.

## Historique des versions

### 0.4.0 : contenu

Contenu revu pour la sécurité et l'exactitude. Nouvelles vignettes : **Contact avec une ligne électrique :
que faire** (rester au poste, éloigner tout le monde à 10 m, appeler le 911 et Hydro-Québec, sortir pieds
joints seulement s'il y a un feu), **Élingues et accessoires** (capacité, angle, inspection, fourche à
palettes) et **Gestes interdits** (lever une personne, tirer de côté, rouler avec la grue sortie). Les
distances des lignes s'appliquent aussi hors chantier. Qualification au Québec ajoutée (CCQ sur un chantier,
autorisation de l'employeur ailleurs). Références corrigées : CSTC section 3.10 pour les appareils de levage,
section 5 pour les lignes ; ASME B30.22 pour les grues articulées. Étude de cas du parc éolien remplacée par
l'électrocution d'un livreur à La Rédemption (EN004204) ; cas EN004136 corrigé (coincé par la flèche
articulée). Étape 1 réduite à 15 min (« Pourquoi » et « Diligence raisonnable » fusionnées), 8 principes
retirés (doublon des règles d'or), objectifs observables. Quiz réécrits : distracteurs plausibles, choix de
longueur semblable, questions de décision, explication du pourquoi ; la révision contient toujours un
scénario intégré, une question sur les lignes et une sur la capacité.

## Développement

```bash
npm ci
npm run build          # src/*.js → app/camion-grue.js
npm test               # build + test de l'interface (Playwright)
npm run version:bump   # nouvelle version (package.json, src/version.js, index.html)
npm run style:check    # style du simulateur de chariot élévateur à jour ?
```

Voir `CLAUDE.md` pour la structure du code et les règles de rédaction.
- **0.8.29** : Homogénéité avec le chariot élévateur : après un contact avec une ligne électrique, aucune distance chiffrée (« loin du camion-grue, de la charge et des câbles » ; demande 172) ; ligne de licence au bas de l'accueil et section « Sources et licence » dans les Outils du formateur, avec la Note de l'auteur (demandes 174, 176, 202) ; zoom à deux doigts permis partout sauf pendant la pratique de la grue, vue 3D nommée pour les lecteurs d'écran (demande 196) ; règle 200 au CLAUDE.md ; style du chariot synchronisé. Inspection avant usage : 6 points gardés (demande 186 : aucun regroupement sans perte).
- **0.8.50** : Accueil : bouton « Écouter la narration » à côté de « Débuter », discret, qui active la narration sans l'imposer (demande 255). Téléphone : « Tout décocher » devient une petite icône ronde en haut à droite de la Sécurité (demande 254).
- **0.8.51** : Sceau de l'accueil : « En attente de révision par un formateur » (horloge) au lieu de « Révisé et approuvé ». Avertissement : le contenu doit d'abord être vu en classe, sous la supervision d'un formateur ; en cas d'écart, les consignes du formateur ont priorité (demande 261, les quatre formations).
- **0.8.71** : Édition 1.0 bêta, harmonisation des quatre formations (demande 290) : le bouton Retour du navigateur (ou le geste) ferme d'abord la fenêtre ouverte, puis revient à la section précédente ; pendant un défi, il met la grue en pause (section dans l'adresse). Lecture guidée (Sécurité) : le paragraphe lu reste net, les autres pâlissent (case dans les Réglages). Commandes du simulateur sur ordinateur : à gauche, sous Communication, une ligne par fonction avec son dessin, en groupes de couleur. Révision : « Remettre les étapes en ordre » (stabilisateurs, ligne électrique, levage), avec sources. Le camion-grue : quiz 3D « Trouver la pièce » et bouton pour remettre les pièces à « non vue ». Accueil : durée estimée de chaque section et durée totale. Cartes des défis : rendu 3D de la scène (`tools/cartes.js`).
- **0.8.72** : Films de prévention : les descriptions disent « une situation dangereuse, puis la méthode de travail sécuritaire » (section Prévention, guide du formateur, narration) ; les parties gardent leurs titres « Situation dangereuse » (rouge) et « Méthode sécuritaire » (vert).
- **0.8.73** : Films vraisemblables (demande 295) : film « Garder la flèche loin des lignes électriques », l'opérateur décharge la palette de son plateau (cas EN004204) au lieu de la prendre au sol ; film 2, la légende dit que la grue tourne vers le dépôt.
- **0.8.74** : Règle d'or 8 : « Contact avec une ligne : ne touchez jamais le camion et le sol en même temps », comme la fiche de la ligne électrique.
- **0.8.63** : Prévention : les sept consignes en « jamais » reformulées au positif ; seule la charge suspendue garde « Ne passez jamais sous une charge suspendue ».
- **0.8.65** : Films de prévention (comme le chariot, sans ralentis) : bouton « Voir le film » dans le cas de la ligne électrique ; le passage à risque, puis la méthode sécuritaire, à vitesse normale.
- **0.8.66** : Film 2, le travailleur sur le plateau sous la charge (cas EN004130) ; il commande ensuite la grue du sol.
- **0.8.70** : Films : titres « Situation dangereuse » (rouge) et « Méthode sécuritaire » (vert), voix et écran de fin.
- **0.8.75** : Film 3, le poste de commande (cas EN004136) : la charge ramenée vers l'opérateur le coince contre le poste ; puis la charge s'éloigne toujours de lui. Film 2 refait sur le cas réel : la palette accroche le mât de la grue et tombe sur le travailleur.
- **0.8.76** : Sécurité en quatre groupes (Vos droits et obligations, Avant de commencer, Pendant le travail, À la fin du travail) : 10 vignettes au lieu de 15, 5 points au plus par fiche, un court quiz par groupe ; les cinq fiches sur les lois deviennent une seule fiche.
- **0.8.77** : Sécurité : les vignettes des quatre groupes gardent leur taille d'avant à tous les zooms (elles devenaient très grandes à 150 %) ; le titre d'un groupe passe à la ligne au besoin.
- **0.8.78** : Prévention : nouveau film « Élinguer solidement une pile de panneaux », tiré du cas réel de Coffrages Synergy (CNESST) ; l'élingue glisse à la descente, la pile tombe sur le plateau et deux panneaux sont projetés sur le travailleur. Lisibilité au téléphone : textes des vignettes à 7,5 au moins, lettres rapprochées ; capitales moins espacées.
- **0.8.79** : Durées affichées pour des participants qui lisent en langue seconde : lecture, écoute et quiz comptés une fois et demie plus lents ; le simulateur garde sa durée. Total : environ 2 h 45.
- **0.8.80** : Prévention, caméra de spectateur : le gros plan du mauvais levier (ligne) est pris de l'avant du camion, celui de la palette qui arrive (poste) de profil ; le travailleur projeté (élingues) reste dans le cadre. Gauche et droite vérifiées du point de vue du grutier.
- **0.8.81** : Films en 1/3 – 2/3 (choix du propriétaire, les quatre formations) : à l'horizontale, l'étiquette, le titre, la phrase dite en gros caractères et le lecteur sont dans le tiers de gauche ; la scène occupe les deux tiers de droite, sans texte par-dessus. Mise en page plus aérée. À la verticale, la scène est en haut et le texte dessous.
- **0.8.69** : Extincteur (demande 287) : nouvelle carte de l'inspection avant utilisation, « Élingues et poste » (extincteur en place, bien fixé, aiguille du manomètre dans le vert), d'après le carnet de bord de la grue mobile, vérification journalière (CSTC, annexe 9) et l'art. 3.4.4 ; fiche « Inspecter la grue chaque jour » complétée. L'inspection passe à trois pages : tour visuel, élingues et poste, essais.
- **0.8.68** : Prévention, ligne électrique : la consigne après un contact redevient une interdiction absolue (« ne touchez jamais le camion et le sol en même temps »), cohérente avec sa raison.
- **0.8.64** : Textes et narration : révision « de-AI » (demande 285, les quatre) : retrait des formules creuses, des débuts de phrase de remplissage (« Ainsi, », « De plus, ») et des fins qui redisent la phrase ; tournures négatives centrées sur la personne réécrites au positif (le bon geste, puis sa raison). Faits, valeurs et vocabulaire du métier inchangés.
- **0.8.62** : Plein écran sur téléphone : ligne « Plein écran » dans la feuille Options (module commun, demande 284), car le bouton de la barre est caché sur iPhone.
- **0.8.61** : Narration toujours complète (demande 282) : une phrase n'en coupe jamais une autre ; la phrase de la démonstration s'écrit dans le panneau des consignes, aucune carte sur la scène. Mises en situation (demande 283) : le travailleur entre dans la zone pour remettre le bon de livraison au chauffeur ; l'essai du limiteur devient l'essai de levage normal ; gros plans de la démonstration sur chaque bon geste (patins, crochet, essai à 15 cm, pose) ; cas de la CNESST : dessins complétés et dessin « Bonne pratique ». Plein écran sur téléphone (demande 284) : la formation s'installe sur l'écran d'accueil (icône du camion-grue) et s'ouvre sans barre du navigateur ; sur iPhone, le bouton plein écran montre comment faire, en trois dessins.
- **0.8.60** : Prochaine destination (demande 281) : la caméra ne bouge plus ; le plan « Objectif » se joue seulement au départ du défi. À chaque nouvelle destination : message « Prochaine destination » avec une cible dessinée, cible qui pulse plus fort sur le plan pendant 3 s, consigne « À faire maintenant » mise en évidence (fixe si les animations sont figées).
- **0.8.59** : Étoiles des défis (mode Individuel, demande 280) : 2 étoiles à 75 points et plus (au lieu de 85), 3 à 95 et plus.
- **0.8.58** : Défi « Mise en place de la grue » : le tour d'inspection en 3D est retiré (l'inspection en cartes reste avant chaque défi). Évaluation formative (demande 275) : le bilan dit « Défi terminé », puis « À améliorer » avec le bon geste ; plus de seuil aux quiz. Étoiles et notes seulement en mode Individuel (demande 276). Plan « Objectif » (demande 277) : la caméra montre la charge et la destination, puis revient à la vue de conduite ; l'image évite tous les menus. Cartes d'inspection plus petites, 3 + 3 (demande 278).
- **0.8.57** : Simulateur sans score (demande 271) : le bilan dit « Exercice réussi » ou « Exercice à reprendre », avec la liste des écarts. Inspection avant utilisation en images, comme au chariot : quatre pages, cartes dessinées à retourner, aucun point affiché. Fiche de départ d'un défi : plan, consigne courte et commandes dessinées. Caméra : la charge et la prochaine destination restent dans l'image ; trois chevrons au sol vers la destination. Démonstration : la suite attend la fin de la phrase dite, la dernière phrase n'est plus coupée.
- **0.8.56** : Corriger les textes (formateur) : dans les Réglages, « Corriger les textes » permet de toucher un texte et de le corriger dans la page. Les corrections restent dans le navigateur ; « Exporter » crée un fichier (formation, version, avant, après) à transmettre.
- **0.8.55** : Page Simulateur : la carte Découvrir montre une manette, un clavier et une souris (les deux façons de piloter). Accueil : le bouton « Écouter la narration » est retiré ; « Débuter la section 1 » devient « Débuter ».
- **0.8.54** : Page d'entrée du Simulateur (demande 266) : la même que dans les quatre formations. Titre « Simulateur » et objectif ; quatre cartes (Regarder d'abord, Découvrir, Apprendre, Pratiquer) ; défis regroupés par niveau, avec étoiles. Les longs textes sont retirés de la page ; les consignes se lisent dans la fiche de départ de chaque défi. Les cartes passent sur deux colonnes quand le texte est grand (texte coupé à 150 % sur 1366 × 768). Le menu Simulateur ouvre maintenant une vraie page ; la grue s'ouvre quand on choisit une carte.
- **0.8.53** : Ordre d'importance (demandes 264 et 265) : vignettes de la Sécurité dans l'ordre du risque (lignes électriques, contact, stabilisateurs d'abord) ; dans chaque fiche, le geste qui protège la vie d'abord ; phrase clé de chaque fiche dans la barre du bas, comme au chariot ; pièces, signaux et films de Prévention réordonnés ; règles d'or dans l'ordre de la journée ; environ 30 phrases corrigées, textes de loi inchangés.
- **0.8.52** : Parité de l'expérience (demande 263) : l'objectif de chaque section sous son titre, avec un verbe d'action ; titres au même endroit sur toutes les pages. Mode En classe par défaut, sans les cartes « Je découvre / J'utilise déjà » (elles reviennent en mode Individuel) ; accueil centré en hauteur. Menu rentré : narration, taille du texte, plein écran, réglages. Sécurité : barre du bas pour passer d'un point à l'autre et tuile Quiz. Prévention : en-tête et tuile Quiz. Révision : quiz en tête, règles d'or et « Suis-je prêt ? » ouverts, en images. Camion-grue : section « Le camion-grue » avec son en-tête, bouton « Débuter la section 1 », barre du téléphone comme les autres formations (Cours · Simulateur · Narration · Options), vignettes de la Sécurité avec leur mot dessous.
- **0.8.49** : Style synchronisé avec le simulateur de chariot (publication automatique).
- **0.8.48** : Voix du narrateur : homme par défaut, vitesse 1× (demande 259, les quatre formations) ; un choix fait dans les Réglages est gardé. Voix au choix : homme, femme, neutre ou voix de l'ordinateur ; les voix homme et neutre sont enregistrées (voix du Québec).
- **0.8.47** : Accueil : le parcours choisi n'est plus répété sous les cartes « Je découvre » et « J'utilise déjà ». Sécurité : la présentation lue nomme les quinze vignettes par le mot écrit dessous, dans l'ordre de la bande (Formation, Travailleur, Employeur… Inspection) ; la vignette nommée s'éclaire au même moment (demande 144 du chariot). Test ajouté : `npm run test:vignettes`.
- **0.8.45** : Simulateur : plus de chronomètre dans le panneau Évaluation, seulement le score, comme au chariot (demande 244). Limiteur de portée : il ne détecte pas les fils, il arrête la flèche seulement aux limites réglées (demande 245, cahier du participant p. 57) ; dit dans le quiz des lignes électriques et dans le message du simulateur près de la ligne. Prévention : 5e cas, **Élinguer solidement une pile de panneaux** (Coffrages Synergy, cahier p. 18 et 19 ; demande 246), avec son schéma ; chaque cas affiche son risque en sous-titre ; il entre aussi dans le quiz des cas. Levage d'essai : **environ 15 cm** partout (CSA Z150.3, cahier p. 24 ; demande 250) : fiche, quiz, exercices, démonstration et seuil du simulateur (10 cm).
- **0.8.44** : Narration pareille au chariot (demande 243). Sécurité : pendant la présentation lue, la vignette du thème que la voix nomme s'éclaire (obligations, employeur, droit de refus, normes, tableau de charge, calage, lignes électriques, planification). Révision : la règle d'or lue s'éclaire. Menu rentré : la commande de narration va au coin supérieur droit (`#narr-dock`). Réglages : choix de la voix du narrateur (voix enregistrée du Québec ou voix de l'ordinateur), avec un bouton Écouter. La voix attend un premier geste de la personne avant de parler (pages et visite guidée).
- **0.8.43** : Simulateur, écran de conduite sans doublon (demande 237, étape 4) : l'**État de la grue** garde seulement son schéma (capacité de chaque palier, poids sur les stabilisateurs) ; portée, charge au crochet, pourcentage et limiteur sont dans la console du bas (témoin « Bloqué » au rouge). Sur écran tactile, où la console est cachée, ces mesures tiennent en une ligne dans l'État. Étiquettes de masse : la charge accrochée n'a plus la sienne et deux étiquettes qui se chevauchent n'en montrent qu'une. Console centrée entre l'État et le plan (elle couvrait le plan), sur deux lignes si l'écran est étroit ; liste des Commandes qui défile au lieu de rapetisser ; Communication qui défile. iPhone à l'horizontale : État et Communication ne se chevauchent plus et ne couvrent plus le poste de commande.
- **0.8.42** : Simulateur : **démonstration d'une mission** (demande 237, comme le chariot ; `src/pilote.js`, plans dans `DEMO_PLANS`). Première carte du menu des exercices : la grue fait seule l'exercice « Palette au DÉPÔT A » (stabilisateurs sur les plaques de calage, dépliage, accrochage, levage d'essai de 30 cm et lecture du limiteur, rotation lente, rallonges, pose et décrochage), avec la même physique et les mêmes étapes que l'apprenant. Une phrase courte explique chaque geste ; la voix parle même si la narration des pages est coupée, le bouton **Son** la coupe. Arrêter (Échap) ou Continuer (Entrée) ; à la fin : « À vous de faire l'exercice » ou « Revoir la démonstration ». La visite guidée nomme la démonstration (bouton Exercices).
- **0.8.41** : Accueil, mode classe (demande 238) : les choix « Je découvre » et « J'utilise déjà » sont désactivés, avec la mention « Mode classe activé » et le lien « Passer au mode individuel » ; le bouton En classe / Individuel garde le niveau cohérent. En mode individuel : « Je découvre » commence par la section 1, « J'utilise déjà » par le test de classement (cartes texte, sans dessin : demande 239). Mention de l'auteur : en collaboration avec Gilbert Michaud, formateur (demande 241).
- **0.8.40** : Simulateur : bouton **Son** (demande 237), libellé et icône, dans le panneau Évaluation ; il coupe ou remet la voix qui lit les consignes (le simulateur n'a pas d'autres bruits), comme la nouvelle touche M (aussi dans le panneau Commandes). Tests automatiques portés du chariot : débordements des pages et des fenêtres (`npm run test:debordements`) et place de la commande de la narration (`npm run test:narration`), ajoutés à `npm test` et au flux « Tests ».
- **0.8.39** : Accueil : quand la narration lit la présentation, chaque section nommée par la voix s'éclaire dans le menu de gauche au moment où elle est nommée (Sécurité, Camion-grue, Prévention, Signaux, Révision, Simulateur), comme au chariot élévateur (demande 234) ; aussi dans le menu rentré. Narration : CNESST se dit lettre par lettre, le E se dit « e », jamais « é » (demande 235).
- **0.8.38** : Bas de l'accueil : la mention de l'auteur et de la licence est seulement dans les Réglages ; le texte sur l'outil prend toute la largeur, avec les liens Code source et Sources et licence (demande 233).
- **0.8.37** : Lignes électriques : le limiteur de portée ne détecte pas les fils ; il arrête la flèche seulement aux limites réglées (cahier du formateur, p. 57 ; décision du propriétaire).
- **0.8.36** : Planifier le levage : mesurez le vent avec un anémomètre, à la hauteur du travail (CSTC, art. 2.15.1) ; la limite reste celle du fabricant (décision du propriétaire, rapport des sources).
- **0.8.35** : Manette dessinée, comme au chariot élévateur (demande 224) : chaque manche, gâchette et bouton porte le dessin de sa fonction (rotation, flèches principale et secondaire, rallonges, treuil, accrocher, arrêt, ranger, stabilisateurs, inspection, vues, pause). Le dessin suit la disposition choisie dans la configuration de la manette. Affichée dans le panneau Commandes de la conduite (la commande demandée clignote ; s'il manque de place, le plan se replie), dans les Réglages et dans la configuration de la pause.
- **0.8.34** : Personnages : la bouche du personnage commun reste entière vue de face (copie du chariot 1.99.58).
- **0.8.32** : Personnages : le travailleur, l'opérateur au poste et le chauffeur du camion de livraison reprennent le personnage commun des quatre formations (`src/personnage.js`, copie du chariot, demande 214) : corps articulé, veste haute visibilité à bandes réfléchissantes, casque de sécurité de type casquette (CSA Z94.1) avec visière courte au-dessus des yeux, bandeau et serre-nuque. L'opérateur pose les mains sur les leviers avec le coude plié.
- **0.8.31** : Bas de l'accueil plus compact : plus de ligne vide sous la licence, une seule taille de texte, pictogrammes plus discrets (demande 218 du chariot).
- **0.8.30** : Consignes : ton des guides de la CNESST, chaque consigne suivie de sa raison technique (demande 157 du chariot) ; site inchangé.
- **0.8.82** : Téléphone et tablette : aucun clavier ni nom de touche ; on voit les commandes à l'écran et la manette. Mise en conformité avec le chariot : durées sous Débuter (une seule source pour le Guide de séance), Réglages en six sections repliables (Avancé : correcteur, Nouveautés), accueil réécrit, section 2 en 4 + 4 cartes et en-tête en haut sur téléphone, Révision en une rangée de cartes, volet « Comment les défis sont évalués », porte-voix en traits sur téléphone, style du chariot recopié, personnage commun identique.
- **0.8.83** : Sécurité : vignettes à la taille du chariot, rangée qui défile ; « Plateau » rejoint « Pendant le travail » (trois groupes). Pièces clés : 16 sur 29, celles qui touchent la sécurité. Menu : le titre de la formation reste visible sur un portable. Téléphone : pictogramme Options en curseurs, comme au chariot.
- **0.8.84** : Mode participant : sur téléphone ou iPad à la verticale, la Sécurité montre un point par écran, comme le chariot élévateur. Le dessin d'abord, puis le titre de la fiche et le point en cours, en grand, avec de l'air autour ; glisser passe au point suivant. Le format formateur, à l'horizontale, ne change pas.
- **0.8.85** : Réglages alignés sur les autres formations (demande 293, point 9) : bouton « Réglages », vitesse de la narration choisie dans les Réglages (la même que le bouton de vitesse du menu).
- **0.8.86** : Sécurité, fiche « Stabiliser le camion sur un sol ferme » : le dessin est une vraie vue de l'arrière, aux proportions du modèle 3D. On reconnaît les pneus jumelés de face, le plateau, la cabine et ses rétroviseurs, la grue repliée, puis les stabilisateurs sortis à l'horizontale et descendus sur leurs patins et le calage.
