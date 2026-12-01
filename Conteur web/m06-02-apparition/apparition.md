# Apparition : constats et corrections

> ⚠️ **Pack incomplet.** Dans l'archive d'origine (`OneDrive_1_01-12-2026.zip`), les dossiers `css/`, `js/` et `images/` de `projets/02-apparition/depart/` sont vides : `style.css` et `main.js` (le code de l'agence) et les cinq illustrations manquent. Seuls `index.html` et `planche.md` sont fournis.
> Conséquences :
> - les constats de la partie 1 sont relevés **dans `index.html`** (preuve : numéro de ligne), et ceux qui portent sur le CSS et le JS de l'agence viennent de la description de la fiche et de `LISEZ-MOI` ; on n'a pas pu les voir dans le navigateur ;
> - `css/style.css` et `js/main.js` sont écrits de zéro ;
> - les cinq images sont des **SVG provisoires**, à remplacer par les originales.

## 1. Ce qui ne va pas dans le départ (avec la preuve)

| Constat | Comment je l'ai vu | Règle (support) |
|---|---|---|
| **Tout apparaît** : 25 éléments portent la classe `reveal` (en-tête, ses 3 enfants, les 5 sections, leurs 5 images, 5 titres, 5 paragraphes, le pied de page). Si tout apparaît, plus rien ne se distingue. | `grep -c reveal` : 25 occurrences, lignes 10 à 42 de `index.html`. | Section 6 : « Choisissez ce qui apparaît : si tout apparaît, plus rien ne se distingue. » |
| **L'en-tête est caché** au chargement : le `<header>` et son titre ont `reveal`, alors que la planche dit « En-tête : rien ». | `index.html` lignes 10 à 13 ; la fiche décrit l'en-tête « invisible tant qu'on n'a pas défilé ». | Planche, ligne « En-tête ». |
| **Les titres et les paragraphes apparaissent**, alors que la planche dit : « Les titres et les paragraphes n'apparaissent jamais : ils sont là quand on arrive. » | `<h2 class="reveal">` et `<p class="reveal">` dans chaque section (lignes 18-19, 23-24, 28-29, 33-34, 38-39). | Planche, dernière remarque. |
| **Le chapitre 2 bouge** : l'image des patineurs a `reveal`, alors que la planche dit « rien : c'est la respiration du récit ». | `index.html` ligne 22. | Planche, chapitre 2. |
| **Apparitions emboîtées** : chaque `<section>` a `reveal`, et ses enfants aussi. Le bloc et son contenu s'animent en même temps, deux fois. | Lignes 16-19 (même chose pour chaque section). | Section 6 : un seul élément apparaît, pas tout le bloc. |
| **Pas d'amélioration progressive** : aucune classe `js` n'est posée sur `<html>`, et le seul script est en fin de `<body>`. L'état caché de `.reveal` ne dépend donc pas de la présence du JavaScript : sans JS, ou si le script échoue, le contenu reste caché. | `index.html` : pas de script dans le `<head>`, `<script src="js/main.js">` ligne 43. La fiche le confirme (« il peut cacher le contenu à qui n'a pas de JavaScript »). | Section 6 : préfixe `.js`, « la page fonctionne sans l'effet ». |
| **Le chapitre 5 n'a rien de particulier** : la planche demande une apparition lente (1,2 s) ; dans le HTML, son image a la même classe que les autres. | `index.html` ligne 37. | Planche, chapitre 5. |
| **Le script écoute l'événement `scroll`** au lieu d'un `IntersectionObserver` : il se déclenche des dizaines de fois par seconde et force un calcul de mise en page à chaque fois. | `LISEZ-MOI` de la fiche : « js/main.js ← écoute l'événement scroll ». Fichier absent du pack : pas vu directement. | Section 6 : « sans calcul à chaque pixel de défilement ». |
| **En remontant, les éléments disparaissent** (d'après la fiche) : la planche demande qu'une image apparue reste visible. | Fiche, étape 1 et critère « Rien ne disparaît en remontant ». Pas vérifiable : `main.js` absent. | Planche : « Une image apparue reste visible, même si l'on remonte. » |
| **Mouvement réduit non respecté** (d'après la fiche) : rien dans le départ ne lit `prefers-reduced-motion`. | Fiche, étape 1. `style.css` absent : pas vérifiable directement. | Section 10 : avec mouvement réduit, on affiche l'état fixe. |

## 2. Ce que j'ai changé
| Avant | Après | Pourquoi |
|---|---|---|
| 25 classes `reveal` (en-tête, sections, images, titres, paragraphes, pied de page) | 0 classe `reveal`. Seules 4 images portent `data-apparition` (ch. 1, 3, 4) ou `data-apparition="lente"` (ch. 5) | Respecter la planche : les titres, les paragraphes, l'en-tête et l'image des patineurs ne bougent pas. |
| Aucune classe `js` sur `<html>` | `<script>document.documentElement.classList.add("js");</script>` dans le `<head>` | Amélioration progressive : l'état caché ne s'applique que si le JavaScript tourne. |
| État caché de `.reveal` sans condition (d'après la fiche) | `.js [data-apparition]` à l'intérieur de `@media (prefers-reduced-motion: no-preference)` | Sans JS ou avec « réduire les animations », rien n'est caché : l'état fixe s'affiche. |
| Même apparition partout | 0,6 s pour les ch. 1, 3, 4 ; 1,2 s pour le ch. 5 (`[data-apparition="lente"]`) | La planche demande une apparition lente au ch. 5. |
| `main.js` : écouteur `scroll` (d'après la fiche) | `IntersectionObserver`, `rootMargin: "0px 0px -20% 0px"` | Déclenchement à 80 % de la hauteur de l'écran, sans calcul à chaque pixel de défilement. |
| Les éléments disparaissent en remontant (d'après la fiche) | `unobserve()` dès qu'une image est montrée, et la classe `est-visible` n'est jamais retirée | Planche : « Une image apparue reste visible, même si l'on remonte. » |
| Étape 4 : saut avec la touche Fin → les images des ch. 3 et 4 restent cachées | Quand une image est atteinte, toutes celles d'avant sont montrées aussi ; une image déjà passée au-dessus de l'écran compte comme atteinte | Les images sautées ne croisent jamais la zone de déclenchement : l'observateur ne les signale pas. |
| Seuls `index.html` et `planche.md` fournis | `css/style.css` écrit de zéro ; 5 SVG provisoires ; `<link rel="icon" href="data:,">` | Pack incomplet ; l'icône vide évite une erreur 404 `favicon.ico` dans la console. |

Propriétés animées : `opacity` et `transform` uniquement. Plus aucun écouteur `scroll` (`grep scroll js/main.js` ne trouve que le commentaire).

## 3. Les tests

> ⚠️ **Résultats attendus, à confirmer dans le navigateur.** Ils viennent de la lecture du code : aucun navigateur pilotable (Chrome, Firefox) n'était installé sur la machine pour les jouer automatiquement. Le script passe `node --check` (pas d'erreur de syntaxe). Refaire chaque test dans Chrome et corriger cette partie si un résultat diffère.

- **Sans JavaScript** (DevTools → Ctrl+Maj+P → « Disable JavaScript », recharger) : la classe `js` n'est pas posée, la règle `.js [data-apparition]` ne s'applique à rien. Toute la page est visible tout de suite : en-tête, 5 images, 5 titres, 5 paragraphes, pied de page.
- **Avec « réduire les animations »** (onglet Rendering → `prefers-reduced-motion: reduce`) : le bloc `@media (prefers-reduced-motion: no-preference)` ne s'applique pas. Rien n'est caché, rien ne bouge ; le script ajoute `est-visible` sans effet visible.
- **En remontant la page** : chaque image montrée garde `est-visible` et n'est plus observée. Rien ne disparaît.
- **Saut avec la touche Fin, puis remonter** : la dernière image (ch. 5) croise la zone de déclenchement, le script montre aussi les images des ch. 1, 3 et 4. En remontant, toutes sont visibles. (Avec le script de l'étape 4, les images des ch. 3 et 4 restaient cachées.)
- **Chargement** : l'image du ch. 1 est en général déjà dans l'écran ; elle apparaît tout de suite, c'est normal.
- **Console à 1440 et à 390 px** : aucun message attendu (images, CSS, JS et icône existent tous). À vérifier dans l'onglet Console.

## Utilisation de l'IA

Le constat, le CSS, le script et les SVG provisoires ont été écrits par l'assistant (Claude), en lui donnant la planche et les règles de la fiche (uniquement `data-apparition`, une seule fois, contenu visible sans JS, mouvement réduit respecté). La fiche prévient que les propositions courantes oublient le saut avec la touche Fin : la correction est dans `main.js`. **Les quatre tests restent à faire soi-même.**
