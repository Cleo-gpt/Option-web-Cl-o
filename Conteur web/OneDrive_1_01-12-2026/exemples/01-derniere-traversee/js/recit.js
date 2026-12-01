// Exemple M06 · la scène épinglée, pilotée par le défilement (GSAP + ScrollTrigger).
// Principe : UNE timeline décrit tout le coucher de soleil ; ScrollTrigger la
// fait avancer ou reculer au rythme du défilement (« scrub »).
const reduire = matchMedia("(prefers-reduced-motion: reduce)");

if (window.gsap && window.ScrollTrigger && !reduire.matches) {
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("anime");

  const chapitres = gsap.utils.toArray(".chapitre");
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: ".scene",
      start: "top top",
      end: "+=400%",        // la scène reste épinglée pendant quatre hauteurs d'écran
      pin: true,
      scrub: 0.8,           // 0,8 s de « retard » : le mouvement suit le doigt en douceur
    },
  });

  // Le bateau traverse pendant toute la timeline (durée totale : 4 unités).
  tl.to("#bateau", { attr: { transform: "translate(1180 640) scale(.55)" }, duration: 4 }, 0)
    // Le soleil descend derrière les Alpes, son reflet s'éteint.
    .to("#soleil", { y: 260, duration: 2.2 }, 0)
    .to("#reflet", { opacity: 0, duration: 1.8 }, 0.6)
    // Le ciel et le lac passent du couchant au violet, puis à la nuit.
    .to("#ciel-haut", { attr: { "stop-color": "#6b4a8c" }, duration: 1.6 }, 0.8)
    .to("#ciel-bas", { attr: { "stop-color": "#e48a6a" }, duration: 1.6 }, 0.8)
    .to("#ciel-haut", { attr: { "stop-color": "#0d1838" }, duration: 1.4 }, 2.4)
    .to("#ciel-bas", { attr: { "stop-color": "#24305e" }, duration: 1.4 }, 2.4)
    .to("#lac-haut", { attr: { "stop-color": "#1d2f4f" }, duration: 2 }, 1.6)
    .to("#lac-bas", { attr: { "stop-color": "#0a1428" }, duration: 2 }, 1.6)
    .to("#alpes-loin", { attr: { fill: "#2a2d52" }, duration: 2 }, 1.6)
    .to("#alpes-pres", { attr: { fill: "#161a36" }, duration: 2 }, 1.6)
    // Les lumières : d'abord Évian, puis les hublots, enfin les étoiles.
    .to("#evian", { opacity: 1, duration: 0.6 }, 2.1)
    .to("#hublots", { attr: { fill: "#ffd98a" }, duration: 0.4 }, 2.3)
    .to("#etoiles", { opacity: 1, duration: 1 }, 2.9)
    .to("#nuit", { opacity: 0.35, duration: 1 }, 3);

  // Chaque chapitre apparaît, reste lisible, puis cède la place au suivant.
  chapitres.forEach((c, i) => {
    tl.fromTo(c, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25 }, i)
      .to(c, { opacity: i === chapitres.length - 1 ? 1 : 0, y: -20, duration: 0.25 }, i + 0.75);
  });

  // Les compteurs : ils montent une seule fois, quand la section entre à l'écran.
  gsap.utils.toArray(".compteur").forEach((el) => {
    const fin = Number(el.dataset.valeur);
    const etat = { v: fin > 1000 ? 1850 : 0 };
    gsap.to(etat, {
      v: fin, duration: 1.6, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
      onUpdate: () => { el.textContent = Math.round(etat.v); },
    });
  });

  // Si la personne active « réduire les animations » en cours de route : on revient à l'état fixe.
  reduire.addEventListener("change", () => location.reload());
}
