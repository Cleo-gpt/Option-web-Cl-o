# Planche — à compléter avant le code

| Étape | Image (état) | Légende | Mouvement entre deux états | Déclencheur | Sans JavaScript |
|---|---|---|---|---|---|
| 1 | `ete.svg` — `data-etat="0"` : la plage de galets en été, rivière basse au pied de l'échelle de crue | Juillet : la rivière au pied de l'échelle | Aucun à l'arrivée : c'est l'image affichée au chargement. En revenant depuis l'étape 2 : fondu enchaîné (`opacity`, 0,6 s) | Le texte « Juillet : on vient s'y baigner » passe au milieu de l'écran (ligne à 50 % de la hauteur) | 1ʳᵉ image de la grille, en haut à gauche ; son texte est sous la grille, en 1ʳᵉ position |
| 2 | `crue.svg` — `data-etat="1"` : l'eau brune recouvre la plage et monte haut sur l'échelle | 12 mai : l'eau recouvre toute la plage | Fondu enchaîné : l'été disparaît pendant que la crue apparaît (`opacity`, 0,6 s), dans les deux sens | Le texte « 12 mai : l'eau monte de trois mètres en une nuit » passe au milieu de l'écran | 2ᵉ image de la grille, en haut à droite (ou 2ᵉ en colonne sur téléphone) ; texte en 2ᵉ position |
| 3 | `hiver.svg` — `data-etat="2"` : rivière basse et calme, plage enneigée, branches sous le pont | Janvier : rivière basse, plage sous la neige | Fondu enchaîné (`opacity`, 0,6 s), dans les deux sens | Le texte « Janvier : le calme trompeur » passe au milieu de l'écran | 3ᵉ image de la grille, en bas à gauche ; texte en 3ᵉ position |
| 4 | `repere.svg` — `data-etat="3"` : la plage d'été avec la ligne rouge du niveau du 12 mai | En rouge : le niveau de l'eau le 12 mai | Fondu enchaîné (`opacity`, 0,6 s), dans les deux sens. La ligne rouge apparaît sur la même plage que l'étape 1 : le lecteur compare | Le texte « Ce que la ligne rouge veut dire » passe au milieu de l'écran | 4ᵉ image de la grille, en bas à droite ; texte en 4ᵉ position |

Règles communes :
- Une seule image visible à la fois (avec JavaScript). Les trois autres sont cachées (`opacity: 0`) et reçoivent `aria-hidden="true"`.
- La légende sous l'image prend le texte de la colonne « Légende » de l'étape en cours. Sans JavaScript, c'est la légende générale du HTML qui s'affiche (« Les quatre états de la berge… »).
- Le déclencheur marche dans les deux sens : en remontant, l'étape qui repasse au milieu de l'écran remet son image.
- Sans JavaScript : les quatre images en grille (deux colonnes dès qu'il y a la place, une seule colonne à 390 px), la légende générale, puis les quatre textes à la suite. Rien n'est caché, rien ne bouge.
- Seule `opacity` est animée.

À 390 pixels, où se trouve l'image et où passe le texte ?
L'image est collée en haut de l'écran (`position: sticky; top: 0`) et occupe environ la moitié haute. Les textes défilent par-dessus, chacun sur un fond blanc opaque, pour rester lisibles. À partir de 60 rem de large, le texte est dans une colonne à gauche et l'image collée dans une colonne à droite, sur toute la hauteur de l'écran : le texte ne passe plus sur l'image.

Avec mouvement réduit, que change-t-on ?
Le fondu disparaît : l'image change d'un coup (changement net, sans transition), toujours au même déclencheur. Tout le reste est identique : l'image reste collée, une seule image visible, la légende change. L'image ne bouge jamais d'elle-même ; seul le texte défile, au rythme de la personne.
