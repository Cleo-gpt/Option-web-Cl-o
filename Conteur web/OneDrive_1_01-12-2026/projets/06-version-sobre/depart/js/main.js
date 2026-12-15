// Le funiculaire des Roches — effets de l'agence

// 1. Le titre se tape lettre par lettre
var titre = document.querySelector('.hero__titre');
var texte = titre.dataset.texte;
var lettre = 0;
var machine = setInterval(function () {
  titre.textContent = texte.slice(0, lettre + 1);
  lettre++;
  if (lettre >= texte.length) {
    clearInterval(machine);
  }
}, 120);

// 2. Au défilement : apparitions et largeur des images
window.addEventListener('scroll', function () {
  var chapitres = document.querySelectorAll('.chapitre');
  chapitres.forEach(function (chapitre) {
    var haut = chapitre.getBoundingClientRect().top;
    var elements = chapitre.querySelectorAll('.tourne, .glisse-gauche, .glisse-droite');

    if (haut < window.innerHeight * 0.8) {
      elements.forEach(function (el) { el.classList.add('visible'); });
    } else {
      elements.forEach(function (el) { el.classList.remove('visible'); });
    }

    // L'image s'élargit pendant qu'on la traverse : de 80 % à 130 %
    var image = chapitre.querySelector('.zoom');
    if (image) {
      var avance = 1 - haut / window.innerHeight;
      avance = Math.max(0, Math.min(1, avance));
      image.style.width = (80 + avance * 50) + '%';
    }
  });
});
