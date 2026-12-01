# Les assets

> ⚠️ **Dimensions et poids réels non relevés.** Le dossier `images/` du pack reçu le 1er décembre 2026 est vide : les cinq fichiers annoncés dans `sources-images.md` n'y sont pas. Les colonnes « réel » sont à compléter dès que les images seront récupérées (Aperçu sur macOS : Outils → Afficher l'inspecteur ; ou `sips -g pixelWidth -g pixelHeight fichier.jpg` pour les dimensions et `ls -lh` pour le poids). Les textes alternatifs sont à relire en regardant chaque image.

| Fichier final | Chapitre | Rôle dans le récit | Dimensions | Format | Poids visé | Crédit et licence | Texte alternatif |
|---|---|---|---|---|---|---|---|
| `four.webp` (depuis `IMG_4471.jpg`) | 1 et 3 | Le feu qui ne s'arrête jamais (ch. 1, zoom), puis le silence (ch. 3, même image en noir et blanc). Un seul fichier : le noir et blanc est fait en CSS (`filter: grayscale(1)`), il n'y a donc pas de deuxième téléchargement. | Visé : 1920 px de large, plus une version téléphone de 800 px. Réel : *à relever* | WebP | 280 ko (800 px : 80 ko) | « Photo : Monique Jaccard. Maquette du four, Musée régional. » Licence : **à obtenir par écrit** (autorisation de Mme Jaccard, idéalement sous CC BY 4.0). Vérifier aussi que le Musée régional autorise la publication de photos de ses objets. | Ch. 1 : « Maquette du four de la Verrerie de Sainte-Croix, exposée au Musée régional. » Ch. 3 : image décorative (`alt=""`) : c'est la même image, et le texte porte l'information. |
| `souffleurs-1962.webp` (depuis `souffleurs-1962.jpg`) | 2 | Le geste : les verriers au travail, en 1962. | Visé : 1600 px de large au plus, sans agrandir au-delà de l'original (photo d'archive), plus une version de 800 px. Réel : *à relever* | WebP | 220 ko (800 px : 70 ko) | « Photo : Émile Bovet, 1962. » Licence : **à obtenir par écrit**. L'accord oral de sa fille ne suffit pas : il faut une autorisation écrite de la personne qui détient les droits, avec l'usage (site web) et le crédit exact. | « Une équipe de souffleurs de verre au travail dans la halle de la verrerie, en 1962. » *(à préciser : nombre de personnes, geste visible)* |
| `ateliers-2026.webp` (depuis `ateliers-2026.jpg`) | 4 | La vie revenue sous la charpente d'origine. | Visé : 1920 px de large, plus une version de 800 px. Réel : *à relever* | WebP | 280 ko (800 px : 80 ko) | « Photo : Coopérative La Halle, CC BY 4.0 », avec un lien vers la licence. Garder une trace écrite (courriel) de leur accord. | « Les ateliers installés sous la charpente d'origine de la halle, en 2026. » *(à préciser selon ce qu'on voit)* |

**Poids total visé** (versions 1920 px, premier chargement sur ordinateur) : 280 + 220 + 280 = **780 ko**. Le chapitre 3 réutilise `four.webp`, déjà en cache. On reste nettement sous le budget de 1,5 Mo de l'exercice. Sur téléphone (versions 800 px) : 80 + 70 + 80 = **230 ko**.

Aucune image retenue ne contient de texte. Les titres, dates et légendes sont en HTML.

## Les images que je n'utilise pas, ou que je dois remplacer

| Image reçue | Décision | Raison | Solution |
|---|---|---|---|
| `nef-vide.jpg` | **Écartée** | Auteur et licence inconnus : une image trouvée sur internet n'est pas libre parce qu'elle « ressemble ». En plus, ce n'est pas la verrerie de Sainte-Croix : la montrer comme telle serait faux. | Pas de remplacement nécessaire : le chapitre 3, « Le silence », montre le four de Sainte-Croix en noir et blanc. Si l'association retrouve plus tard une photo d'archive de la halle vide (1979-2013), avec auteur et autorisation, on pourra l'ajouter. |
| `affiche-anniversaire.jpg` | **Écartée en haut de page** | Le titre est écrit dans l'image : un lecteur d'écran ne le lit pas, on ne peut pas le traduire, et il devient illisible sur téléphone. Le crédit (graphiste) et la licence ne sont pas donnés. | Le titre de la page s'écrit en HTML. Demander à l'association la version sans texte et le nom du ou de la graphiste. L'affiche complète peut être proposée en lien (PDF) dans le bloc « Venir voir ». |
| `IMG_4471.jpg` | **Retenue, à condition** | C'est une maquette, pas le vrai four : la légende doit le dire. | Autorisation écrite de Mme Jaccard ; vérifier le règlement photo du Musée régional. |
| `souffleurs-1962.jpg` | **Retenue, à condition** | Accord seulement oral, donné par une proche. | Autorisation écrite de la personne qui détient les droits, avec le crédit exact. |
