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
- Ce qui bouge :
- Ce qui ne bouge pas :
- La plage d'animation (`animation-range`) choisie, et pourquoi :
- Le contraste du texte (rapport mesuré) :

## 3. Les tests
| Situation | Ce que je vois |
|---|---|
| Chrome, 1440 | |
| 390 (simulation téléphone) | |
| Mouvement réduit | |
| Sans prise en charge de `animation-timeline` (supprimez temporairement le `@supports` ou testez dans un navigateur ancien) | |
