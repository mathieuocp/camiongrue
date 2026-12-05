# Opération sécuritaire d'un camion-grue

Formation interactive en français sur l'opération sécuritaire d'un camion-grue à flèche articulée.
Formation offerte par le Service aux entreprises Kamouraska–Rivière-du-Loup (Pavillon de l'Avenir).

Site : <https://mathieuocp.github.io/camiongrue/>

## Parcours

| Étape | Contenu | Durée |
|---|---|---|
| 1. Lois et responsabilités | Formation obligatoire, diligence raisonnable, obligations du travailleur et de l'employeur, droit de refus, règlements et normes. Quiz. | 25 min |
| 2. Études d'accidents | Accidents tirés de rapports d'enquête de la CNESST : faits, question « quelle mesure aurait protégé le travailleur ? », mesures de prévention. Quiz. | 25 min |
| 3. Sécurité générale | 17 vignettes : planification, zone de travail, lignes électriques, stabilisateurs, sol et calage, vent, limiteur de moment de charge, tableau de charge, position de l'opérateur, inspections… Outils : capacité au tableau de charge, surface de calage, distance des lignes électriques. Quiz. | 60 min |
| 4. Le camion-grue | Modèle 3D : 29 pièces nommées (fonction et règle de sécurité), mouvements (stabilisateurs, rotation, flèches, rallonges, crochet, transport) avec portée, capacité et témoins du limiteur. Quiz « nommer la pièce ». | 25 min |
| 5. Signaux | 14 signaux à bras (ASME B30.5 / CSA Z150.3), règles des signaux, guidage par radio. Quiz des signaux. | 30 min |
| 6. Révision | Quiz de révision, 10 règles d'or, « Suis-je prêt ? », suite de la formation, 8 principes. | 25 min |
| Pratique : grue libre | Le camion-grue dans une cour, avec 4 charges. Poste de commande à l'écran (souris, toucher), clavier et manette : stabilisateurs, rotation, flèches, rallonges, treuil, crochet. Portée, capacité et limiteur de moment de charge ; ordre sécuritaire imposé. | 15 min |

À l'accueil, **Votre expérience** adapte le chemin : Je découvre (étapes dans l'ordre), Je connais déjà (quiz
d'abord), Je suis expérimenté (quiz de révision d'abord ; réussi, il ouvre tout), Je suis enseignant (tout ouvert).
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
  P ranger la grue, Échap arrêt, 1 2 3 vues. Manette : manches, gâchettes, boutons A B X Y, bouton Affichage ⧉.
- Outils de l'animateur (roue dentée) : mode, narration, guide de séance, références, réglages.

## Journal des versions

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

## Sources

LSST, RSST, Code de sécurité pour les travaux de construction (CSTC, art. 5.2.1), CSA Z150 et Z150.3,
ASME B30.5, rapports d'enquête de la CNESST (EN004136, EN004130, EN004300). Le tableau de charge est un
exemple de formation. Le manuel du fabricant de chaque grue donne ses limites réelles.
Cet outil complète la formation pratique ; il ne la remplace pas.

## Développement

```bash
npm ci
npm run build          # src/*.js → app/camion-grue.js
npm test               # build + test de l'interface (Playwright)
npm run version:bump   # nouvelle version (package.json, src/version.js, index.html)
npm run style:check    # style du simulateur de chariot élévateur à jour ?
```

Voir `CLAUDE.md` pour la structure du code et les règles de rédaction.
