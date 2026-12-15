# Version sobre : audit et coupes

## 1. Les mesures du départ
| Mesure | Valeur | Comment je l'ai obtenue |
|---|---|---|
| Poids au premier chargement, 1440 | **13,2 Mo** (budget : 1 Mo, soit 13 fois trop). Détail : 3 JPEG de 3,5 Mo chacun (`IMG_0001.jpg` 3 541 ko, `IMG_0002.jpg` 3 523 ko, `IMG_0003.jpg` 3 542 ko), `ciel.mp4` 2 625 ko, HTML + CSS + JS 5 ko | onglet Réseau, « Disable cache » coché, rechargement, total « transferred » en bas, 6 s après le chargement (le temps que la vidéo se télécharge) |
| Poids au premier chargement, 390 | **13,2 Mo** (budget : 600 ko, soit 22 fois trop). Exactement les mêmes fichiers : aucune image plus petite pour le téléphone | pareil, en vue mobile à 390 × 844 |
| Nombre de mouvements différents | **7** (la planche en prévoit 2) : 1. vidéo en boucle ; 2. titre tapé lettre par lettre ; 3. chapeau et flèche qui flottent sans arrêt ; 4. titres qui arrivent de la gauche (`left`) ; 5. paragraphes qui arrivent de la droite (`left`) ; 6. images qui tournent en grandissant ; 7. images qui s'élargissent pendant le défilement, de 80 % à 130 % (`width`) | en défilant toute la page, et en lisant les classes de `index.html` (`flotte`, `tourne`, `zoom`, `glisse-gauche`, `glisse-droite`, `data-texte`, `autoplay loop`) et `main.js` (`setInterval`, écouteur `scroll`) |
| Mouvement réduit respecté ? | **Non : 7 mouvements sur 7 restent.** La vidéo joue, le titre se tape, le flottement continue, les glissements, rotations et changements de largeur ont lieu. Aucune règle `prefers-reduced-motion` dans le CSS ni dans le JS | Rendering › « prefers-reduced-motion: reduce », rechargement, défilement ; recherche de « reduced » dans `style.css` et `main.js` : 0 résultat |
| Contenu sans JavaScript | **Titre absent** (le `<h1>` est vide : son texte n'est que dans `data-texte`) et **8 textes sur 8 invisibles** (les 4 titres et les 4 paragraphes restent à `opacity: 0`, hors de l'écran). Les 3 images restent à moitié de leur taille et penchées de 12°. Seuls le chapeau et le pied de page se lisent | Cmd + Maj + P › « Disable JavaScript », rechargement |
| Largeur de la page à 390 | **756 px pour un écran de 390** : la page déborde de 366 px et se décale au doigt. À 1440, elle mesure même 2 610 px. Causes : les paragraphes placés à `left: 100vw` avant d'apparaître, et les images élargies à 130 % | console, en vue mobile : `document.documentElement.scrollWidth` ; pour trouver les coupables : `[...document.querySelectorAll("*")].filter(e => e.getBoundingClientRect().right > innerWidth)` |

## 2. Les écarts avec la planche
| Ce que fait la page | Ce que dit la planche | Décision (couper, garder, adapter) | Raison (planche, mesure, critère WCAG) |
|---|---|---|---|

## 3. Après
| Mesure | Avant | Après |
|---|---|---|
| Poids, 1440 | | |
| Poids, 390 | | |
| Mouvements | | |

## 4. L'idée de chaque chapitre est-elle toujours là ?
