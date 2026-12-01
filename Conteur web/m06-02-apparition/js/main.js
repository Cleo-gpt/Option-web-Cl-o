// M06-02 — Apparition des images prévues par la planche.
// Un IntersectionObserver remplace l'ancien écouteur scroll de l'agence.

const images = document.querySelectorAll("[data-apparition]");

const observateur = new IntersectionObserver((entrees) => {
  for (const entree of entrees) {
    if (entree.isIntersecting) {
      entree.target.classList.add("est-visible");
      observateur.unobserve(entree.target); // une seule fois : rien ne disparaît en remontant
    }
  }
}, { rootMargin: "0px 0px -20% 0px" }); // déclencheur : l'image atteint 80 % de la hauteur de l'écran

images.forEach((image) => observateur.observe(image));
