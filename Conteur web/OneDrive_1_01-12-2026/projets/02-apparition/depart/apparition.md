# Apparition : constats et corrections

## 1. Ce qui ne va pas dans le départ (avec la preuve)
| Constat | Comment je l'ai vu | Règle (support) |
|---|---|---|
| L'en-tête (titre et chapeau) est invisible à l'arrivée : le haut de la page est vide tant qu'on n'a pas défilé. | En ouvrant `index.html` sans défiler. | La planche dit « en-tête : rien, identique ». L'état fixe ne doit pas être une page vide (section 4). |
| Sans JavaScript, la page est vide : tout ce qui a la classe `reveal` reste à `opacity: 0`. | JavaScript désactivé (menu Développement), puis rechargement. | Amélioration progressive : la règle qui cache doit être préfixée par `.js` (section 6). |
| Tout apparaît : en-tête, sections, titres, paragraphes, les 5 images, le pied de page. Plus rien ne se distingue. | En lisant le HTML : la classe `reveal` est sur 25 éléments. | « Choisissez ce qui apparaît : si tout apparaît, plus rien ne se distingue » (section 6). La planche ne fait apparaître que 4 images ; titres et paragraphes sont « là quand on arrive ». |
| Le chapitre 2 (patineurs) bouge, alors que la planche dit **rien** : c'est la respiration du récit. | En défilant jusqu'au chapitre 2. | « Rien ne bouge » est une réponse valable de la planche (section 4). |
| L'image du chapitre 5 apparaît à la même vitesse que les autres. | En défilant jusqu'au chapitre 5 : même durée (1 s, `transition: all 1s`). | La planche demande 1,2 s pour le chapitre 5. |
| Les éléments disparaissent quand on remonte, puis réapparaissent. | En descendant puis en remontant ; dans `main.js`, le `else { el.classList.remove('visible') }`. | La planche : « une image apparue reste visible, même si l'on remonte ». L'observateur doit faire `unobserve`, « une seule fois » (section 6). |
| Avec « réduire les animations », tout bouge quand même. | Mouvement réduit activé (Accessibilité du Mac), puis défilement. | Avec mouvement réduit, la page affiche l'état fixe de chaque chapitre (section 10). |
| Le script écoute l'événement `scroll` et appelle `getBoundingClientRect` sur chaque élément, des dizaines de fois par seconde. | En lisant `main.js`. | Utiliser un `IntersectionObserver`, sans calcul à chaque pixel de défilement (section 6). |
| L'animation déplace `top` (60px) avec `transition: all`, au lieu de `transform`. | En lisant le CSS de `.reveal`. | N'animer que `transform` et `opacity` (section 10). |

## 2. Ce que j'ai changé
| Avant | Après | Pourquoi |
|---|---|---|
| Classe `reveal` sur 25 éléments, règles `.reveal` dans le CSS | Classes et règles retirées | Le contenu est visible d'abord, avec ou sans JavaScript. |
| `main.js` chargé deux fois (dans le `<head>` et en bas du `<body>`) | Dans le `<head>`, une seule ligne qui pose la classe `js` sur `<html>` ; `main.js` chargé une seule fois, en bas du `<body>` | Les règles qui cachent ne s'appliquent que si JavaScript tourne. |
| Rien ne dit quoi animer | `data-apparition` sur les images des chapitres 1, 3 et 4, `data-apparition="lente"` sur celle du chapitre 5 ; rien sur les patineurs, les titres et les paragraphes | Respecter exactement la planche : 4 lignes « apparaît ». |
| `.reveal { top: 60px; opacity: 0; transition: all 1s }` | `.js [data-apparition] { opacity: 0; transform: translateY(2rem); transition: opacity .6s, transform .6s }`, `.js [data-apparition].est-visible { opacity: 1; transform: none }`, `.js [data-apparition="lente"] { transition-duration: 1.2s }` | Valeurs de la planche (2 rem, 0,6 s, 1,2 s) ; seulement `opacity` et `transform`. |
| Règles toujours actives | Règles dans `@media (prefers-reduced-motion: no-preference)` | Avec mouvement réduit, rien ne bouge et tout est visible. |
| Écouteur `scroll` + `getBoundingClientRect`, avec `remove('visible')` | `IntersectionObserver` avec `rootMargin: '0px 0px -20% 0px'`, qui ajoute `est-visible` puis fait `unobserve` | Déclencheur à 80 % de la hauteur de l'écran ; une seule fois ; rien ne disparaît en remontant. |
| Une image sautée (touche Fin) restait cachée jusqu'à ce qu'on remonte vers elle | Quand une image apparaît, toutes les images marquées qui la précèdent reçoivent aussi `est-visible` (boucle `for` sur la liste, arrêtée avec `break`) | Après un saut, rien ne reste caché. |

## 3. Les trois tests
Vérifiés à 1440 et à 390 pixels de large. Console vide dans tous les cas.

- **Sans JavaScript :** les 5 images, les titres et les textes sont visibles dès le chargement, sans mouvement (`opacity` à 1 pour toutes les images, aucune transition).
- **Avec « réduire les animations » :** tout est visible dès le chargement, rien ne bouge en défilant (`opacity` à 1, aucune transition).
- **En remontant la page :** en descendant, les images 1, 3, 4 et 5 apparaissent une par une, la 5 plus lentement ; les patineurs ne bougent pas. Après être remontée en haut, `document.querySelectorAll('.est-visible').length` donne toujours 4 : rien n'a disparu.
- **Saut avec la touche Fin (4e test) :** avant la correction, les images 3 et 4 n'apparaissaient qu'en remontant vers elles. Après la correction, la console donne 4 juste après le saut, et les images 3 et 4 sont déjà visibles quand on remonte.
