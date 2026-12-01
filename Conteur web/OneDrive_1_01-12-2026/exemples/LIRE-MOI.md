# Exemples du métier M06 · Conteur web

Ces exemples ne sont ni des exercices ni des solutions d'exercices. Ce sont des vitrines : des récits au fil du défilement tels qu'un conteur web peut les livrer à la fin du module. Ouvrez-les, faites défiler lentement, puis lisez leur code : chaque fichier est commenté.

| Dossier | Le récit | Le geste principal | Poids |
|---|---|---|---|
| `01-derniere-traversee/` | Un coucher de soleil sur le Léman | une scène SVG épinglée, une timeline GSAP | 250 Ko, sans image |
| `02-denise-1959/` | Une plongée à 350 mètres en 1959 | deux scènes GSAP, le défilement qui change de sens | 1,6 Mo |
| `03-macintosh-1984/` | La naissance du Macintosh | six scènes épinglées avec GSAP | 450 Ko |
| `04-friche-cables/` | Une usine vue à quatre époques | image collée et animations en CSS seul | 550 Ko |
| `05-friche-cables-sobre/` | Le même récit que 04 | la version sobre, sans animation | 240 Ko |

## 01-derniere-traversee : « La dernière traversée »

![Le Léman au crépuscule : ciel violet, Alpes en deux plans, un bateau à roues au milieu du lac et l'encadré du chapitre « Les premières lumières »](apercus/01-derniere-traversee-1440.png)

Un soir d'été, le bateau à roues *Simplon* traverse le Léman d'Ouchy à Évian. Quand vous faites défiler, la scène reste collée à l'écran et c'est le défilement qui fait avancer le temps : le soleil descend derrière les Alpes, le ciel passe à l'orange, au violet puis à la nuit, les fenêtres d'Évian et les hublots s'allument, les étoiles apparaissent. Quatre chapitres prennent le relais l'un après l'autre. Remontez : tout repart en arrière.

La vidéo `apercus/01-derniere-traversee.mp4` montre la traversée complète en 22 secondes.

### Les technologies utilisées

- **Une illustration SVG en calques** (ciel, soleil, deux plans de montagnes, lac, bateau), écrite à la main dans `index.html`. Chaque calque a un `id` : c'est ce qui permet de l'animer.
- **GSAP 3 et son extension ScrollTrigger**, enregistrés dans `js/vendor/` : la page fonctionne sans connexion. Une seule *timeline* décrit tout le coucher de soleil ; ScrollTrigger l'épingle (`pin`) et la lie au défilement (`scrub`).
- **Un état fixe complet** : sans JavaScript, ou si le système demande de réduire les animations, la page affiche l'illustration puis les quatre chapitres comme un article. Rien n'est caché derrière l'effet.
- **Des compteurs** qui montent une seule fois quand ils entrent à l'écran.

### Ce que vous saurez faire

Écrire la planche d'un récit avant de coder, décider ce qui bouge et ce qui reste immobile, faire apparaître un texte au bon moment, épingler une scène et dérouler une timeline avec GSAP, monter le même récit dans un constructeur, et prouver que la page reste lisible sans mouvement, sans JavaScript et sur téléphone. Ici, l'effet sert le récit : le défilement *est* le temps qui passe.

## 02-denise-1959 : « On ne plonge plus seulement avec ses poumons »

![Le hublot riveté de la soucoupe Denise à 47 mètres : un banc de sardines et des daurades traversent la lumière bleue ; à droite, le compteur de profondeur et la phrase « On ne descend plus. On avance. »](apercus/02-denise-1959-1440.png)

Juillet 1959, Marseille. Vous êtes allongé dans la SP-350 *Denise*, la soucoupe plongeante de Jacques-Yves Cousteau et de l'ingénieur Jean Mollard. La page commence sur le pont du bateau, puis la soucoupe touche l'eau, coule sous vos yeux et l'écran se referme comme un œil : vous voilà derrière le hublot. Le défilement fait d'abord descendre (la sonde et le compteur de mètres de fond avancent), puis il **change de sens** : à 45 mètres, la profondeur se fige et un second compteur, celui des mètres parcourus, démarre. On longe un herbier, un banc de sardines passe, le sable s'arrête au bord du tombant, on bascule dans le bleu, puis dans le noir. Vers 200 mètres, des points lumineux s'allument ; plus bas, une lampe suit votre souris (ou votre doigt) et balaie le noir. Arrivée à 350 mètres, la limite de la machine.

C'est la démonstration la plus spectaculaire du module, et la plus longue à lire en code. La vidéo `apercus/02-denise-1959.mp4` montre la plongée complète en 35 secondes.

### Les technologies utilisées

- **GSAP 3.15 et ScrollTrigger**, enregistrés dans `js/vendor/` avec leur licence. Deux scènes épinglées (`pin`) et liées au défilement (`scrub`) : la mise à l'eau, puis la descente. Une seule *timeline* pilote la descente ; ses étiquettes, de A à K, correspondent aux chapitres du récit.
- **Une valeur qui change de rôle** : la même progression du défilement sert d'abord à la profondeur, puis à la distance parcourue. C'est le geste à retenir : le défilement n'est pas toujours « vers le bas ».
- **Des calques empilés dans un hublot** (fond, plans, poissons, neige marine, points lumineux, lampe), chacun animé à part. La fermeture de l'écran est un `clip-path: circle()` animé.
- **Des animations qui ne dépendent pas du défilement** : les poissons nagent, la neige tombe, les points clignotent sur le *ticker* de GSAP. `gsap.quickTo()` fait suivre la lampe au pointeur sans à-coups.
- **Un état fixe complet** : un petit script dans le `<head>` pose la classe `anime` seulement si JavaScript tourne et si le mouvement est permis. Sinon, la page devient un article illustré, chaque fiche avec sa vue du hublot. Toutes les hauteurs épinglées sont rangées sous `.anime`.
- **Des images WebP** : 1,4 Mo pour 23 images, au lieu de 9,9 Mo en PNG et JPEG dans la première version.

### Ce que vous saurez faire

Découper un long récit en étapes nommées sur une timeline, faire jouer à un même défilement deux rôles successifs, superposer des calques qui bougent à des vitesses différentes, lier un effet au pointeur, et garder tout le récit lisible quand rien ne bouge.

## 03-macintosh-1984 : « Un ordinateur pour tout le monde »

![Une salle de spectacle dans la pénombre : sur la scène, un Macintosh beige posé sur un pupitre, écran allumé, et l'encadré « Une scène. Une machine. Un projecteur. »](apercus/03-macintosh-1984-1440.png)

Avant 1984, l'ordinateur parle une langue de commandes tapées au clavier. Le 24 janvier 1984, sur la scène du Flint Center de Cupertino, Steve Jobs sort un Macintosh d'un sac et le fait parler : « Hello, I'm Macintosh ». La page raconte ce passage en six scènes épinglées : la salle des terminaux, la souris posée sur la table, la scène et son projecteur, le « Hello. » qui s'ouvre dans un cercle, le bureau avec ses dossiers et sa corbeille, puis la main sur la souris. Chaque image se rapproche ou se dévoile pendant que vous défilez, et un encadré entre en scène au tiers du chemin pour rester lisible jusqu'à la scène suivante.

La vidéo `apercus/03-macintosh-1984.mp4` montre la page complète en 29 secondes.

### Les technologies utilisées

- **GSAP 3 et ScrollTrigger** en local : une scène épinglée par chapitre, avec des zooms, un masque circulaire qui s'ouvre (`clip-path`) et les lettres de « Hello. » qui arrivent une à une. Cette page montre où mène l'exercice 5, « Épingler, puis dérouler ».
- **Une barre de progression** liée au défilement de toute la page (`scaleX` de 0 à 1) et une année qui change dans l'en-tête quand on entre dans un chapitre (`onToggle`).
- **Un temps de lecture prévu dans la timeline** : l'encadré arrive, puis une pause vide (`.to({}, { duration: 0.4 })`) le laisse à l'écran. Sans elle, le texte ne serait lisible qu'à la toute fin du défilement.
- **Le même état fixe que Denise** : sans JavaScript ou en mouvement réduit, les chapitres illustrés se suivent comme un article.

### Ce que vous saurez faire

Épingler une scène, y dérouler une timeline de deux ou trois mouvements, laisser au texte le temps d'être lu, et relier un indicateur de progression au défilement.

## 04-friche-cables : « La même verrière. Quatre silences différents. »

![La nef d'une usine de câbles en 1924 : bobines de cuivre, poussière dans la lumière de la verrière et la date 1924 en grand filigrane](apercus/04-friche-cables-1440.png)

Une ancienne câblerie, au fond d'une vallée, vue quatre fois depuis le même endroit : en 1924, quand le cuivre tourne ; en 1981, au dernier quart ; en 2006, quand les ronces ont pris le béton ; aujourd'hui, avec des ateliers sous la même verrière. L'image reste collée à l'écran pendant que le texte du chapitre passe ; l'année, en grand filigrane, glisse plus lentement que le reste. Le chapitre de 2006 est le seul immobile : le silence fait partie du récit.

La vidéo `apercus/04-friche-cables.mp4` montre la page complète en 23 secondes.

### Les technologies utilisées

- **Aucun JavaScript.** L'image collée est un simple `position: sticky`.
- **Des animations liées au défilement en CSS seul** (`animation-timeline` et une `view-timeline` nommée `--chapitre`) : léger rapprochement de l'image, filigrane en parallaxe, encadré qui apparaît. Elles sont rangées dans `@supports (animation-timeline: view())` : un navigateur qui ne les connaît pas affiche la page immobile, complète.
- **`prefers-reduced-motion`** coupe toutes les animations.
- **Des images WebP chargées au bon moment** (`loading="lazy"` à partir de la deuxième) : 524 Ko pour les quatre.

### Ce que vous saurez faire

Construire un récit à image collée sans script, lier une animation au défilement en CSS avec son repli, et décider qu'un chapitre ne bouge pas. Cette page peut aussi servir de modèle pour les exercices 7 et 8, quand vous remontez un récit dans Elementor puis dans Bricks.

## 05-friche-cables-sobre : la version sobre

![La version sobre sur fond clair : le titre du récit, puis l'image de 1924 en petit à côté de son texte, comme dans un article](apercus/05-friche-cables-sobre-1440.png)

Le même récit que l'exemple 04, mis en page comme un article : pour chaque époque, une image et son texte, sans aucune animation. Ses images, en 960 pixels de large, pèsent 212 Ko au lieu de 524 Ko. Ouvrez les deux pages côte à côte : qu'avez-vous vraiment perdu ?

La vidéo `apercus/05-friche-cables-sobre.mp4` montre la page en 13 secondes.

### Les technologies utilisées

HTML et CSS seulement, un en-tête collé (`position: sticky`), des images WebP dimensionnées avec `width` et `height` (la page ne saute pas pendant le chargement), `loading="lazy"`.

### Ce que vous saurez faire

Mesurer le poids d'une page, couper ce qui ne sert pas le récit, et prouver par des chiffres que la version sobre tient. Cette page montre le genre de résultat attendu à l'exercice 6, « La version sobre ».


## Comment les ouvrir

Ouvrez le dossier d'un exemple dans VS Code ou Cursor, puis `index.html` avec Live Server (un double clic fonctionne aussi). Essayez ensuite, dans les outils de développement : la largeur de 390 pixels, l'onglet Rendering avec « prefers-reduced-motion: reduce », puis JavaScript désactivé. Dans les trois cas, le récit doit rester entier. Les captures `apercus/*-1440.png` et `apercus/*-390.png` montrent chaque page à ces deux largeurs.

## Crédits des images

Toutes les images des exemples 02 à 05 sont des images de synthèse **générées pour le cours**. Ce ne sont pas des photos de Jacques-Yves Cousteau, de la *Calypso* ou de la soucoupe *Denise*, ni des photos d'Apple ou du Macintosh. Dans l'image du bureau Macintosh, un mot mal écrit par le générateur a été corrigé à la main. La Friche des Câbles est un lieu fictif. Les faits historiques viennent de sources publiques : la Société Cousteau et la notice de la soucoupe SP-350 pour *Denise* ; la présentation du Macintosh 128K du 24 janvier 1984 pour le Macintosh.

GSAP et ScrollTrigger (exemples 01 à 03) sont distribués gratuitement par GreenSock (Webflow) ; leur licence est jointe dans les dossiers `js/vendor/` des exemples 02 et 03.
