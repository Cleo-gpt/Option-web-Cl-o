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
Mesures prises dans la console, à 1440 et à 390 pixels (mêmes résultats), en attendant une seconde après chaque défilement à cause de `scrub: 1`. Épinglage de 167 à 1967 px à 1440 (169 à 1969 px à 390) : 1800 px, soit deux hauteurs d'écran de 900 px.

- Position de la scène pendant l'épinglage (attendu : top = 0) : top = 0,36 px à 1440 et 0,28 px à 390, identique à 0 %, 10 %, 50 %, 90 % et 100 %. La scène ne bouge pas ; le reste de pixel vient de l'en-tête, dont la hauteur n'est pas un nombre entier. ✅
- Échelle de l'image au début, au milieu, à la fin : 1 (100 %) à 0 % ; 1,06 (106 %) à 50 % ; 1,12 (112 %) à 100 %. Avec 1,012 à 10 % et 1,108 à 90 %, l'échelle grandit à vitesse constante (`ease: "none"`). ✅
- Opacité des trois phrases à 10 %, 50 %, 90 % :

| Avancement | Position sur la timeline | Phrase 1 | Phrase 2 | Phrase 3 | Attendu |
|---|---|---|---|---|---|
| 10 % | 0,6 | 1 | 0 | 0 | phrase 1 seule ✅ |
| 50 % | 3 | 0 | 1 | 0 | phrase 2 seule ✅ |
| 90 % | 5,4 | 0 | 0 | 1 | phrase 3 seule ✅ |
| 100 % | 6 | 0 | 0 | 1 | la phrase 3 reste ✅ |

Au tout début (0 %), les trois phrases sont à 0 : la phrase 1 entre en fondu entre 0 et 0,5, comme le dit la planche.

## 3. Les tests
| Situation | Ce que je vois |
|---|---|
| 1440 | La scène s'épingle quand son haut touche le haut de l'écran et reste 1800 px (deux hauteurs d'écran de 900 px). Le four se rapproche lentement, les trois phrases se succèdent sur le bandeau sombre en bas à gauche, la troisième reste. À la fin de l'épinglage, la page repart sans saut : la scène remonte pixel par pixel avec le défilement. Console vide. |
| 390 | Même déroulé. L'épinglage dure 1688 px, soit deux hauteurs d'écran de 844 px : `+=200%` suit la taille de l'écran. Le bandeau prend toute la largeur moins 1 rem de chaque côté, la phrase la plus longue tient sur 3 lignes et reste lisible. Pas de saut à la fin (hauteur en `svh`, scène sans marge). Console vide. |
| Mouvement réduit | État fixe complet : pas de classe `anime`, pas d'épinglage, le titre, l'image à 100 % et les trois phrases l'une sous l'autre, visibles. Si on active le mouvement réduit pendant la lecture, la fonction retournée retire la classe et la page revient à l'état fixe. |
| Sans JavaScript | Même état fixe complet que le mouvement réduit : rien n'est caché, puisque la classe `anime` et `gsap.set` ne viennent que du script. |
| En remontant | La timeline se rembobine : à 75 % la phrase 3, à 50 % la phrase 2, à 25 % et 10 % la phrase 1, et l'image rétrécit (1,12 → 1,09 → 1,06 → 1,03 → 1). Tout en haut, la scène est revenue à sa place, sous l'en-tête. |

## 4. Ce que j'ai retiré

Une ligne qui faisait sortir la phrase 3 en fondu à 5,5 (`opacity: 0`). Elle n'est pas dans la planche : « les trois phrases se succèdent, sauf la dernière qui reste ». À la fin de l'épinglage, le bandeau était vide.
