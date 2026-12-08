// Parallaxe de la scène d'ouverture
var texte = document.querySelector('.scene__texte');
var viaduc = document.querySelector('.scene__viaduc');

window.addEventListener('scroll', function () {
  var y = window.scrollY;

  // Le texte glisse vers le bas, deux fois moins vite que la page
  texte.style.transform = 'translateY(' + (y * 0.5) + 'px)';

  // Le viaduc grossit pendant qu'on défile
  viaduc.style.transform = 'scale(' + (1 + y * 0.0005) + ')';
});
