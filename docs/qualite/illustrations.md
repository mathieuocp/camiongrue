# Vérification des illustrations (dessins SVG des fiches, des cas et des procédures)

Demande du propriétaire (22 décembre 2026). Le dessin des stabilisateurs mélangeait deux vues : les stabilisateurs
sortaient des deux côtés comme vus de l'arrière, mais les roues étaient rondes comme vues de côté. Le camion était à
peine reconnaissable. Les relectures portaient sur le texte et n'ont pas regardé le dessin. Cette grille s'ajoute
à la grille des textes (`grille.md`) : on ne publie pas un dessin qui ne la passe pas.

Pourquoi l'erreur passe : l'agent écrit le dessin en coordonnées et ne le voit pas. Il faut donc **le rendre en image
et le regarder**, à côté d'une référence, et vérifier chaque point ci-dessous. Lire le code ne suffit pas.

## Qui vérifie

- **Dessinateur** (l'agent qui crée ou modifie le dessin) : rend l'image, la compare à la référence, coche la grille.
- **Relecteur** (un agent neuf, qui n'a pas dessiné) : reçoit seulement l'image rendue, la référence et le titre de la
  fiche, **pas le code**. Il décrit d'abord ce qu'il voit, sans aide (« un camion vu de… »), puis coche la grille.
  Si sa description ne correspond pas à l'intention, le dessin est refusé.
- **Propriétaire** : valide l'avant-après sur téléphone avant la publication.

## Grille (chaque point est éliminatoire)

1. **Une seule vue.** Tout le dessin est vu du même point : de côté, de l'arrière, de l'avant ou de dessus.
   Vérifier pièce par pièce. Exemples d'erreurs : roues rondes (vue de côté) avec stabilisateurs des deux côtés
   (vue de l'arrière) ; cabine de profil sur un camion vu de face.
2. **Pièces vues sous le bon angle.** Vue de l'arrière ou de l'avant : un pneu est un rectangle étroit, jumelé à
   l'arrière d'un camion porteur. Vue de côté : il est rond. Une pièce cachée dans cette vue n'est pas dessinée.
3. **Reconnaissable seul.** Sans le titre, un travailleur reconnaît la machine et la situation. Les pièces qui
   identifient la machine sont présentes (camion-grue vu de l'arrière : pneus jumelés, plateau, cabine et
   rétroviseurs, grue repliée, stabilisateurs avec patins).
4. **Proportions du modèle 3D.** Les cotes viennent de `src/truck.js` (même échelle pour tout le dessin, notée en
   commentaire). Le dessin et le modèle 3D montrent la même machine.
5. **Comparé à une référence.** Capture du modèle 3D dans la même vue (catalogue : Arrière, Avant, Gauche, Droite,
   Dessus) ou photo réelle consultée. La référence est nommée dans le commentaire du dessin.
6. **Gauche et droite.** Vue de l'arrière : le côté gauche du camion (poste de commande) est à gauche de l'image.
   Vue de l'avant : il est à droite. Chaque flèche va dans le sens du mouvement réel (bras qui sort vers
   l'extérieur, vérin qui descend).
7. **Chaque pièce tient.** Aucune pièce ne flotte ni ne traverse une autre, aussi aux étapes de l'animation
   (bras rentrés, vérins remontés, camion qui penche).
8. **Le texte dit ce que l'image montre.** Légende, alinéas et narration nomment ce qu'on voit, dans le même ordre
   (`grille.md`, barrière 3). Les repères (1, 2, flèches) correspondent à la légende.
9. **Lisible en petit.** Regardé à la taille de la vignette et sur téléphone (390 × 844) : la machine se reconnaît,
   le texte du dessin se lit (7,5 au moins dans le viewBox de 240 × 160).

## Comment regarder le dessin

- Rendu seul, en grand et en petit : extraire le SVG de `src/illustrations.js` et le convertir en PNG
  (`python3 -m pip install cairosvg`, puis `cairosvg.svg2png(…, output_width=960)` et `output_width=200`).
- Dans la page : `npm run test:interface` fait la capture de la fiche sur chaque écran
  (`tests/captures/*-fiche-stabilisateurs.png`). Ajouter une capture semblable pour toute fiche dont le dessin change.
- Joindre l'avant-après (téléphone et grand écran) à la demande au propriétaire.
