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

## 3. Les trois tests
- Sans JavaScript :
- Avec « réduire les animations » :
- En remontant la page :
