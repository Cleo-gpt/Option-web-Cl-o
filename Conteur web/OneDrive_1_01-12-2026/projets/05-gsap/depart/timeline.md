# Timeline : choix et tests

## 1. La planche traduite
Timeline de durée 6 : une unité = un tiers de hauteur d'écran, donc 6 = les deux hauteurs d'écran de l'épinglage. Chaque phrase a 2 unités ; un fondu dure 0,5.

| Moment de la timeline (0 → 6) | Ce qui se passe | Code |
|---|---|---|
| 0 → 6 | L'image se rapproche lentement, de 100 % à 112 %, pendant tout le chapitre, à vitesse constante | `tl.to(".scene__image", { scale: 1.12, duration: 6, ease: "none" }, 0)` |
| 0 → 0,5 | La phrase 1 entre en fondu | `tl.to(".scene__texte:nth-child(1)", { opacity: 1, duration: 0.5 }, 0)` |
| 1,5 → 2 | La phrase 1 sort en fondu | `tl.to(".scene__texte:nth-child(1)", { opacity: 0, duration: 0.5 }, 1.5)` |
| 2 → 2,5 | La phrase 2 entre en fondu | `tl.to(".scene__texte:nth-child(2)", { opacity: 1, duration: 0.5 }, 2)` |
| 3,5 → 4 | La phrase 2 sort en fondu | `tl.to(".scene__texte:nth-child(2)", { opacity: 0, duration: 0.5 }, 3.5)` |
| 4 → 4,5 | La phrase 3 entre en fondu | `tl.to(".scene__texte:nth-child(3)", { opacity: 1, duration: 0.5 }, 4)` |
| 4,5 → 6 | La phrase 3 reste affichée jusqu'à la fin (pas de sortie) | aucune ligne : rien ne la cache |

Avant la timeline, les trois phrases sont cachées : `gsap.set(".scene__texte", { opacity: 0 })`. Le déclencheur de la planche (« quand le haut de la scène touche le haut de l'écran ») devient `start: "top top"`, et les deux hauteurs d'écran deviennent `end: "+=200%"`.

## 2. Les mesures
- Position de la scène pendant l'épinglage (attendu : top = 0) :
- Échelle de l'image au début, au milieu, à la fin :
- Opacité des trois phrases à 10 %, 50 %, 90 % :

## 3. Les tests
| Situation | Ce que je vois |
|---|---|
| 1440 | |
| 390 | |
| Mouvement réduit | |
| Sans JavaScript | |
| En remontant | |
