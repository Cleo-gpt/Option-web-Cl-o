// Image collée : chaque étape qui passe au milieu de l'écran choisit l'image et la légende
var figure = document.querySelector('.recit__figure');
var legende = document.querySelector('.recit__legende');
var images = document.querySelectorAll('.recit__image');
var etapes = document.querySelectorAll('.etape');

// Montre l'image n° numeroEtape, met la légende, cache les autres images aux lecteurs d'écran
function montrer(numeroEtape, texteLegende) {
  figure.dataset.etat = numeroEtape;          // le CSS montre l'image qui correspond
  legende.textContent = texteLegende;

  images.forEach(function (image, numero) {
    if (numero == numeroEtape) {
      image.removeAttribute('aria-hidden');
    } else {
      image.setAttribute('aria-hidden', 'true');
    }
  });
}

var observateur = new IntersectionObserver(function (entrees) {
  entrees.forEach(function (entree) {
    if (entree.isIntersecting) {
      var etape = entree.target;
      montrer(etape.dataset.etape, etape.dataset.legende);
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' }); // une ligne au milieu de l'écran

etapes.forEach(function (etape) {
  observateur.observe(etape);
});

// État de départ : la 1re étape, avant que le moindre texte touche le milieu
montrer(etapes[0].dataset.etape, etapes[0].dataset.legende);
