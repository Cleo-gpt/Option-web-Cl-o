// 1. Brancher ScrollTrigger sur GSAP
gsap.registerPlugin(ScrollTrigger);

// 2. Seulement si la personne accepte le mouvement
var mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', function() {

  // 3. Poser la classe anime sur <html>
 document.documentElement.classList.add('anime');     // ligne 10 : pose

  // 4. Cacher les trois phrases au départ
  gsap.set('.scene__texte', { opacity: 0 });

  // 5. Créer la timeline, épinglée et pilotée par le défilement
  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.scene',
      start: 'top top',
      end: '+=200%',
      pin: true,
      scrub: 1,
      markers: true
    }
  });

  // 6. Les animations, aux positions de l'étape 1
  // (tes lignes tl.to de timeline.md)

  tl.to(".scene__image", { scale: 1.12, duration: 6, ease: "none" }, 0);
  tl.to(".scene__texte:nth-child(1)", { opacity: 1, duration: 0.5 }, 0);
  tl.to(".scene__texte:nth-child(1)", { opacity: 0, duration: 0.5 }, 1.5);
  tl.to(".scene__texte:nth-child(2)", { opacity: 1, duration: 0.5 }, 2);
  tl.to(".scene__texte:nth-child(2)", { opacity: 0, duration: 0.5 }, 3.5);
  tl.to(".scene__texte:nth-child(3)", { opacity: 1, duration: 0.5 }, 4);


  // 7. Ce qu'on défait si la condition devient fausse
  return function () {
    document.documentElement.classList.remove('anime'); 
  };
});

 