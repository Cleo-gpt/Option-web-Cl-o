# La planche

Une ligne par chapitre. Aucune case vide : « rien » est une réponse.

Unités : une **hauteur d'écran** = la hauteur de la fenêtre (100vh). Les pourcentages de déclencheur se lisent depuis le haut de l'écran (0 % = haut, 50 % = milieu, 100 % = bas).

| Chapitre | Écran | Mouvement | Durée | Déclencheur | État fixe (sans mouvement) |
|---|---|---|---|---|---|
| 1 — Le four ne s'éteint jamais | La maquette du four en plein cadre, la bouche du four au centre. Le titre et trois courts paragraphes passent par-dessus, sur un bandeau sombre à gauche. | L'image du four se rapproche lentement, de 100 % à 115 % (agrandissement centré), au rythme du défilement : on s'approche de la chaleur. Le texte, lui, ne bouge pas. | 1,5 hauteur d'écran (le temps des trois paragraphes). La scène reste épinglée pendant toute cette durée. | Quand le haut du chapitre atteint le haut de l'écran (0 %). Fin quand le dernier paragraphe atteint le milieu de l'écran. | La photo du four à 100 %, plein cadre, avec le titre et les trois paragraphes lisibles sur le bandeau. |
| 2 — Quatre mains pour un verre | À gauche, la photo des souffleurs (1962) reste collée à l'écran. À droite, cinq étapes de texte : cueilleur, souffleur, façonnier, porteur, puis les chiffres (600 verres par jour ; 140 personnes, dont 30 femmes). Sur téléphone, la photo est en haut et les étapes défilent par-dessous. | La photo ne bouge pas. Chaque étape de texte apparaît : opacité de 0 à 1 et montée de 2rem, en 0,6 s. | Cinq étapes, environ une hauteur d'écran chacune : 5 hauteurs d'écran. | Chaque étape quand son haut arrive à 80 % de la hauteur de l'écran (20 % avant le bas). L'apparition ne se joue qu'une fois. | La photo des souffleurs, puis les cinq étapes l'une sous l'autre, toutes visibles, avec la légende « Photo : Émile Bovet, 1962 ». |
| 3 — Le silence | La même photo du four qu'au chapitre 1, à 100 %, en noir et blanc (traitement fixe en CSS, pas animé). Le texte défile par-dessus, sur un bandeau sombre, en trois temps : la concurrence des machines (dès 1970) ; une ligne seule, « Vendredi 15 décembre 1978, 16 h. », puis « Il ne s'est jamais rallumé. » ; les vingt ans de halle vide (vitres cassées, neige par le toit) et « La commune a failli la démolir en 1999. » | **Rien.** Ni l'image ni le texte ne bougent : le texte avance seulement avec le défilement normal de la page. Après le zoom du chapitre 1 et les apparitions du chapitre 2, l'immobilité fait le silence. | 1,5 hauteur d'écran (le temps des trois temps de texte). | Aucun : rien ne démarre. Le chapitre arrive par le simple défilement de la page. | Identique à l'écran : le four en noir et blanc et les trois temps de texte. |
| 4 — Onze ateliers sous la même charpente | La photo des ateliers (2026) en plein cadre, la charpente visible. Texte : le rachat en 2014, puis la liste des ateliers. En pied de page, le bloc « Venir voir » : visite chaque premier samedi du mois, verres au Musée régional. | Inverse du chapitre 1 : l'image recule, de 115 % à 100 %, au rythme du défilement, et la charpente entière apparaît. Le texte ne bouge pas. | 1,5 hauteur d'écran, scène épinglée. | Quand le haut du chapitre atteint le haut de l'écran (0 %). Fin quand la liste des ateliers atteint le milieu de l'écran. | La photo des ateliers à 100 % (charpente entière), le texte, la liste des ateliers et le bloc « Venir voir ». |

## Règles pour toute la page

- **Mouvement réduit** (`prefers-reduced-motion: reduce`) : chaque chapitre affiche directement son état fixe, sans zoom ni apparition.
- **Sans JavaScript** : le contenu reste visible (les apparitions ne masquent le texte que si la classe `js` est présente sur `<html>`).
- **Téléphone (390 px)** : pas de bandeau à côté de l'image. Le texte passe sous l'image ou sur un fond opaque, et reste lisible pendant l'épinglage.
- **Rythme** : mouvement (1) → apparitions (2) → rien (3) → mouvement (4). Le chapitre 3 ne bouge pas, exprès.
- **Écho** : le chapitre 1 et le chapitre 3 montrent la même photo du four, en couleur puis en noir et blanc. On reconnaît le lieu, et on voit que le feu est éteint.
- Seuls `transform` et `opacity` sont animés.
