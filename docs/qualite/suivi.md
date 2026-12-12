# Suivi de la qualité des textes — formation camion-grue (demande 152)

**Pour reprendre : lire `CLAUDE.md`, `docs/qualite/processus.md`, `docs/qualite/grille.md`, puis ce fichier,
et reprendre au lot marqué ▶ sans refaire ce qui est coché.**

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
| 1 | Accueil, parcours, menus | `data.js` : `WELCOME_VOICE`, `STEPS` (lead, voice), `LEVELS`, `QUIZ_INVITE*` ; `index.html` (accueil, avertissement, révision, outils de l'animateur) ; `main.js` (messages de l'application, outils) ; `phone-ui.js` | à faire |
| 2 | Sécurité : lois et responsabilités | `data.js` : `THEORY` ; `QUIZ` (`s: 'theory'`) | à faire |
| 3 | Sécurité : sécurité générale et outils | `data.js` : `SAFETY`, `LOAD_CHART.note` ; `QUIZ` (`s: 'safety'`) ; `main.js` : `TOOLS` (tableau, calage, lignes) | à faire |
| 4 | Le camion-grue (pièces) | `data.js` : `PARTS` ; `explore.js` (présentation, messages des mouvements) | à faire |
| 5 | Prévention (cas de la CNESST) | `data.js` : `ACCIDENTS` | à faire |
| 6 | Signaux | `data.js` : `SIGNALS`, `SIGNAL_RULES`, `RADIO` ; `QUIZ` (`s: 'signals'`) | à faire |
| 7 | Révision | `data.js` : `GOLDEN_RULES`, `READY`, `NEXT_PATH`, `QUIZ` (`s: 'review'`) | à faire |
| 8 | Simulateur | `data.js` : `FREE_MSG`, `FREE_FAULTS`, `HOOK_LIFT`, `FREE_MISSIONS`, `FREE_LEVELS` ; `libre-ex.js` ; `libre.js` (messages, inspection) ; `libre-cam.js` ; `tour.js` | à faire |

## Notes

| Tour | Date | Textes | Phrases | Moyenne (mots) | A /40 | B1 | B2 | B3 | B4 | B5 | B6 | Total /100 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Départ | 2026-12-12 | 768 | 1 352 | 8,3 | 31,5 | | | | | | | |

Détail du départ : A1 6,2 · A2 7,7 · A3 4,1 · A4 6,9 · A5 6,6. Signalements : 293 nominalisations probables,
90 passifs probables, 55 négations, 8 mots alarmistes (« conséquences fatales », « accidents »).

## Décisions

- Extraction : les titres, libellés de bouton et étiquettes de moins de 4 mots, les étiquettes des schémas SVG
  (`src/illustrations.js`) et le tableau des touches (`index.html`, `cg-keys`) ne sont pas mesurés : la grille B1 ne
  s'applique pas à eux. Les choix de réponse des quiz sont mesurés s'ils ont 3 mots ou plus.

## Points ouverts pour le propriétaire

- (aucun pour l'instant)
