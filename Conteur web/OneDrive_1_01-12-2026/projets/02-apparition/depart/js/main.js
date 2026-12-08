// Fait apparaître les images marquées data-apparition, une seule fois
var elements = document.querySelectorAll('[data-apparition]');

var observateur = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      // Montre cette image ET toutes celles qui la précèdent
      // (cas du saut avec la touche Fin : rien ne reste caché)
      for (var i = 0; i < elements.length; i++) {
        elements[i].classList.add('est-visible');
        observateur.unobserve(elements[i]);
        if (elements[i] === entry.target) {
          break;
        }
      }
    }
  });
}, { rootMargin: '0px 0px -20% 0px' });

elements.forEach(function (image) {
  observateur.observe(image);
});
