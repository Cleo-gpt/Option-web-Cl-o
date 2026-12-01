// M06-02 — Apparition des images prévues par la planche.
// Un IntersectionObserver remplace l'ancien écouteur scroll de l'agence.

// Les images marquées, dans l'ordre de la page.
const images = [...document.querySelectorAll("[data-apparition]")];

function montrer(image) {
  image.classList.add("est-visible");
  observateur.unobserve(image); // une seule fois : rien ne disparaît en remontant
}

const observateur = new IntersectionObserver((entrees) => {
  for (const entree of entrees) {
    // L'image croise la zone de déclenchement, ou elle est déjà passée au-dessus
    // de l'écran (rechargement au milieu de la page).
    const atteinte = entree.isIntersecting || entree.boundingClientRect.bottom < 0;
    if (!atteinte) continue;

    // Saut avec la touche Fin : les images sautées n'ont jamais croisé l'écran,
    // l'observateur ne les signale pas. On montre donc aussi toutes celles d'avant.
    const position = images.indexOf(entree.target);
    images.slice(0, position + 1).forEach(montrer);
  }
}, { rootMargin: "0px 0px -20% 0px" }); // déclencheur : l'image atteint 80 % de la hauteur de l'écran

images.forEach((image) => observateur.observe(image));
