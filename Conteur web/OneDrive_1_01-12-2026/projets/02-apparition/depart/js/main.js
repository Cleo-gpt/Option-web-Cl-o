var elements = document.querySelectorAll('[data-apparition]');

var observateur = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('est-visible');
      observateur.unobserve(entry.target);
    }
  });
}, { rootMargin: '0px 0px -20% 0px' }); elements.forEach(function (image) {
  observateur.observe(image);
});