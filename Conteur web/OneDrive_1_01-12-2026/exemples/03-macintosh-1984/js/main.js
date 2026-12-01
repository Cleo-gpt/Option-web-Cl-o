/* Exemple M06 · Macintosh, 1984.
   GSAP + ScrollTrigger : chaque chapitre est épinglé (pin) et une timeline
   avance au rythme du défilement (scrub). Remontez : tout se rembobine.

   Règle de rythme : l’image bouge d’abord, la carte de texte arrive vers le
   tiers de la scène, puis RESTE lisible jusqu’à la fin de l’épinglage. */

const racine = document.documentElement;

if (!window.gsap || !window.ScrollTrigger || !racine.classList.contains('anime')) {
  racine.classList.replace('anime', 'calme');
} else {
  gsap.registerPlugin(ScrollTrigger);
  demarrer();
}

function demarrer() {
  const anneeEl = document.getElementById('annee');
  const fixerAnnee = (v) => { if (anneeEl.textContent !== v) anneeEl.textContent = v; };

  // La barre de lecture : le récit a un début et une fin visibles.
  gsap.to('.progres__barre', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { trigger: '#recit', start: 'top top', end: 'bottom bottom', scrub: 0.2 }
  });

  // L’année, en haut, suit le chapitre affiché.
  document.querySelectorAll('[data-annee]').forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 45%',
      end: 'bottom 45%',
      onToggle: (self) => { if (self.isActive) fixerAnnee(section.dataset.annee); }
    });
  });

  // Une fabrique de scène épinglée : on lui donne la section, elle renvoie
  // une timeline déjà liée au défilement.
  const scene = (sel, cadre, scrub = 0.5) => gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sel, start: 'top top', end: 'bottom bottom', pin: cadre, scrub }
  });

  /* 1. L’ouverture : le titre est visible dès l’arrivée (rien n’est caché au
        chargement). En défilant, il recule et s’efface. */
  gsap.from(['.intro__date', '.intro__titre', '.intro__hint'], { opacity: 0, y: 24, duration: 0.9, stagger: 0.18, ease: 'power2.out' });
  scene('.intro', '.intro__cadre', 0.55)
    .to('.intro__hint', { opacity: 0, duration: 0.2 }, 0.1)
    .to('.intro__titre', { scale: 0.86, opacity: 0.15, duration: 0.7 }, 0.3)
    .to('.intro__date', { opacity: 0, y: -20, duration: 0.4 }, 0.4);

  /* 2. La salle verte : on s’approche, le terminal attend. */
  scene('#avant', '#avant .chapitre__cadre')
    .fromTo('#avant .chapitre__img', { scale: 1.18, opacity: 0.45 }, { scale: 1, opacity: 1, duration: 1 }, 0)
    .from('#avant .term', { opacity: 0, x: -24, duration: 0.25 }, 0.2)
    .from('#avant .chapitre__carte', { opacity: 0, y: 36, duration: 0.25 }, 0.35)
    .to({}, { duration: 0.4 }); // un temps de lecture, carte immobile

  /* 3. La souris : un seul objet, lumière rasante. */
  scene('#souris', '#souris .chapitre__cadre')
    .fromTo('#souris .chapitre__img', { scale: 1.22, xPercent: 6 }, { scale: 1, xPercent: 0, duration: 1 }, 0)
    .from('#souris .chapitre__carte', { opacity: 0, y: 40, duration: 0.25 }, 0.35)
    .to({}, { duration: 0.4 });

  /* 4. La scène : on s’approche de la machine, seule sous le projecteur. */
  scene('#scene', '#scene .chapitre__cadre', 0.65)
    .fromTo('#scene .chapitre__img--zoom', { scale: 1, transformOrigin: '50% 42%' }, { scale: 1.45, duration: 1.2 }, 0)
    .from('#scene .chapitre__carte', { opacity: 0, y: 50, duration: 0.25 }, 0.45)
    .to({}, { duration: 0.4 });

  /* 5. Hello : le masque circulaire s’ouvre, les lettres arrivent une à une. */
  scene('#machine', '.hello__cadre', 0.6)
    .fromTo('.hello__masque', { clipPath: 'circle(6% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 0.8 }, 0)
    .from('.hello__mot span', { opacity: 0, y: 28, stagger: 0.08, duration: 0.3, ease: 'power2.out' }, 0.55)
    .from('.hello__legende', { opacity: 0, y: 16, duration: 0.25 }, 1.05)
    .to({}, { duration: 0.5 });

  /* 6 et 7. Le bureau, puis le doigt : même recette, rythme calme. */
  ['#bureau', '#geste'].forEach((sel) => {
    scene(sel, `${sel} .chapitre__cadre`)
      .fromTo(`${sel} .chapitre__img`, { scale: 1.14 }, { scale: 1, duration: 1 }, 0)
      .from(`${sel} .chapitre__carte`, { opacity: 0, y: 36, duration: 0.25 }, 0.35)
      .to({}, { duration: 0.4 });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
