# Deux plans : constats et choix

## 1. Ce que fait le départ (mesuré)
| Constat | Preuve | Pourquoi c'est un problème |
|---|---|---|
| Le texte (titre et phrase) glisse vers le bas pendant qu'on défile. | Après 400 px de défilement : `transform: matrix(1, 0, 0, 1, 0, 200)`, soit 200 px de déplacement, à 1440 et à 390 px. | La planche dit que le texte « suit la page normalement » (`transform: none`). Un texte qui fuit est plus difficile à lire et peut donner le vertige (section 10). |
| Le viaduc grossit pendant qu'on défile. | Après 400 px de défilement : `transform: matrix(1.2, 0, 0, 1.2, 0, 0)`, soit 120 % de sa taille, à 1440 et à 390 px. | La planche dit que le viaduc et le train suivent la page normalement : **seul le fond** doit bouger. |
| Le texte blanc est presque illisible sur le haut du ciel. | Blanc `#FFFFFF` sur `#F3C98B` : **1,55:1**. | La planche exige au moins **4,5:1**, le minimum WCAG pour du texte normal. En glissant, le texte passe en plus sur d'autres couleurs du ciel. |
| Le fond est collé à l'écran au lieu de glisser lentement, et ne fonctionne pas sur iPhone. | `style.css`, ligne 39 : `background-attachment: fixed;` | La planche demande que le fond glisse plus lentement que la page (environ 10 %), pas qu'il reste figé. Safari sur iOS ignore cette propriété, et le fond est redessiné à chaque défilement (section 10 : n'animer que `transform` et `opacity`). |
| À 390 px, le titre déborde de l'écran et se fait couper (« Le viaduc… »). | `style.css`, lignes 64 et 66 : `font-size: 5.5rem` (88 px quelle que soit la largeur) et `white-space: nowrap` (interdit le retour à la ligne). | La planche : « à 390 pixels, le titre tient sans déborder ». Une partie du titre est illisible sur téléphone (section 10 : tester à 390 px). |
| Tout le mouvement passe par JavaScript, recalculé à chaque événement de défilement. | `js/main.js` : `window.addEventListener('scroll', …)` qui modifie `style.transform` du texte et du viaduc. | La planche dit « aucun script » : le CSS sait lier une animation au défilement (`animation-timeline`, section 7). L'écouteur `scroll` se déclenche des dizaines de fois par seconde. Le script ne lit pas `prefers-reduced-motion` : avec mouvement réduit, tout bouge quand même. |

## 2. Mes choix
- **Ce qui bouge :** seulement le plan de fond (ciel et montagnes, `<img class="scene__fond" alt="">`). Il glisse verticalement de `translateY(-8%)` à `translateY(8%)` pendant qu'on défile : après 400 px de défilement, il n'est descendu que de 35 px. Il monte donc beaucoup moins vite que la page, ce qui donne la profondeur. Il a 10 % de marge en haut et en bas (`top: -10%; height: 120%`), donc 8 % de déplacement ne laissent jamais de bord vide.
- **Ce qui ne bouge pas :** le viaduc, le train et le bandeau de texte suivent la page normalement (`transform: none`), comme le demande la planche. Le texte ne fuit plus et reste lisible. Le viaduc porte l'information du récit : il a un texte alternatif, alors que le fond, décoratif, a `alt=""`.
- **La plage d'animation (`animation-range`) choisie, et pourquoi :** `cover 0% cover 100%`, avec `animation-timeline: view()`. L'animation dure toute la traversée de l'écran par le fond, du moment où il entre par le bas jusqu'à celui où il sort par le haut. Le mouvement est réparti sur la plus grande longueur possible, donc il est le plus lent et le plus calme. Pas de durée en secondes ni de boucle (`linear both`) : c'est le défilement qui fait avancer l'animation, dans les deux sens. Piège rencontré : avec `overflow: hidden` sur `.scene`, le fond ne bougeait pas, parce que `hidden` fait de la scène une zone de défilement et que `view()` suivait cette zone, qui ne défile jamais. `overflow: clip` coupe ce qui dépasse sans créer de zone de défilement.
- **Le contraste du texte (rapport mesuré) :** blanc `#FFFFFF` sur le bandeau opaque `#3B2F38` = **12,73:1** (minimum 4,5:1). Au départ, il était de 1,55:1, blanc sur le ciel `#F3C98B`.

## 3. Les tests
Tous les tests : console vide, aucune erreur.

| Situation | Ce que je vois |
|---|---|
| Chrome, 1440 | Le fond glisse lentement : `matrix(1, 0, 0, 1, 0, 34.9)` après 400 px de défilement. Le viaduc et le texte restent à `transform: none` et suivent la page. Le titre et la phrase sont lisibles sur le bandeau. |
| 390 (simulation téléphone) | Même mouvement : seul le fond glisse (34,9 px après 400 px), viaduc et texte à `none`. Le titre tient sur une ligne (358 px pour une boîte de 358 px), rien ne déborde : la page fait 390 px de large. |
| Mouvement réduit | Rien ne bouge : fond, viaduc et texte à `transform: none`, avant et après 400 px de défilement. Les deux plans sont superposés, immobiles, et le texte est lisible : c'est l'état fixe de la planche. |
| Sans prise en charge de `animation-timeline` (supprimez temporairement le `@supports` ou testez dans un navigateur ancien) | Bloc `@supports` mis temporairement en commentaire : la scène s'affiche complète et immobile (fond à `none`). Ciel, montagnes, viaduc, train et bandeau lisible sont là. Le repli fonctionne, puis le bloc a été remis. |
