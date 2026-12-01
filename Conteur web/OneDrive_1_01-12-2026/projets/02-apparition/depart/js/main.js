// Fait apparaître les éléments au défilement
var elements = document.querySelectorAll('.reveal');

window.addEventListener('scroll', function () {
  elements.forEach(function (el) {
    var position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      el.classList.add('visible');
    } else {
      el.classList.remove('visible');
    }
  });
});
