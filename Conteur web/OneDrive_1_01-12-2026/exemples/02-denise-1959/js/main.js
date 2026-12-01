/* Exemple M06 · Denise, 1959 — par le hublot.
   Le défilement ne fait pas toujours la même chose :
   il fait descendre, puis AVANCER sur le fond, puis basculer dans le gouffre.
   La légende le dit : la sonde se fige pendant qu’on avance, le compteur
   de mètres parcourus démarre, la flèche tourne.

   Organisation du fichier :
   1. les données du récit (phases, paliers de profondeur) ;
   2. les fonctions qui mettent la légende à jour ;
   3. les décors vivants (poissons, bulles, lucioles, neige, phare) ;
   4. les deux timelines GSAP liées au défilement (le pont, puis le hublot). */

const racine = document.documentElement;

// Sans GSAP (fichier absent) ou si le mouvement est réduit : on reste en article.
if (!window.gsap || !window.ScrollTrigger || !racine.classList.contains('anime')) {
  racine.classList.replace('anime', 'calme');
} else {
  gsap.registerPlugin(ScrollTrigger);
  demarrer();
}

function demarrer() {
  const $ = (id) => document.getElementById(id);
  const metresEl = $('metres');
  const avanceEl = $('avance');
  const profEl = $('prof-m');
  const modeEl = $('mode');
  const curseurEl = $('curseur');
  const verre = $('verre');
  const essaim = $('essaim');
  const hublot = $('hublot');
  const torche = $('torche');
  const fiches = gsap.utils.toArray('.fiche');
  const mots = gsap.utils.toArray('.mot');

  const FOND = 350;

  /* ---------- 1. Les données du récit ---------- */

  // Les phases : à chaque tranche du défilement (0 → 1), le geste change.
  const PHASES = [
    { fin: 0.05, nom: 'pont', texte: 'à la surface' },
    { fin: 0.10, nom: 'immersion', texte: 'l’eau monte' },
    { fin: 0.26, nom: 'descente', texte: 'on descend' },
    { fin: 0.50, nom: 'avance', texte: 'on avance sur le fond' },
    { fin: 0.62, nom: 'tombant', texte: 'le fond se dérobe' },
    { fin: 0.78, nom: 'chute', texte: 'on plonge dans le noir' },
    { fin: 0.86, nom: 'phares', texte: 'on allume' },
    { fin: 1.01, nom: 'fond', texte: 'on longe la paroi' }
  ];

  // La profondeur n’est pas proportionnelle au défilement : on s’attarde près
  // de la surface, la profondeur se fige pendant qu’on avance, puis on tombe vite.
  const PALIERS = [
    { p: 0.00, m: 0 }, { p: 0.05, m: 3 }, { p: 0.10, m: 16 }, { p: 0.20, m: 38 },
    { p: 0.26, m: 45 }, { p: 0.50, m: 56 }, { p: 0.56, m: 80 }, { p: 0.62, m: 106 },
    { p: 0.72, m: 170 }, { p: 0.80, m: 208 }, { p: 0.86, m: 240 }, { p: 0.95, m: 312 },
    { p: 1.00, m: FOND }
  ];

  // Pendant la marche avant, c’est la distance qui monte, pas la profondeur.
  const MARCHE = { debut: 0.26, fin: 0.50, metres: 420 };

  const borner = (v) => Math.max(0, Math.min(1, v));

  function profondeur(p) {
    for (let i = 1; i < PALIERS.length; i += 1) {
      const bas = PALIERS[i - 1];
      const haut = PALIERS[i];
      if (p <= haut.p) {
        const t = borner((p - bas.p) / (haut.p - bas.p));
        return Math.round(bas.m + (haut.m - bas.m) * t);
      }
    }
    return FOND;
  }

  function parcours(p) {
    return Math.round(borner((p - MARCHE.debut) / (MARCHE.fin - MARCHE.debut)) * MARCHE.metres);
  }

  const phaseDe = (p) => PHASES.find((ph) => p < ph.fin) || PHASES[PHASES.length - 1];

  /* ---------- 2. La légende ---------- */

  // On n’écrit dans le DOM que si la valeur change : c’est ce qui garde
  // le défilement fluide (écrire 60 fois par seconde la même chose coûte cher).
  function ecrire(el, texte) {
    if (el.textContent !== texte) el.textContent = texte;
  }

  function afficherFiche(m) {
    fiches.forEach((f) => f.classList.toggle('is-on', m >= +f.dataset.from && m < +f.dataset.to));
  }

  function afficherMot(m) {
    let actif = mots[0];
    mots.forEach((el) => { if (m >= +el.dataset.m) actif = el; });
    mots.forEach((el) => el.classList.toggle('is-on', el === actif));
  }

  let dernierM = -1;
  let phaseCourante = 'pont';

  function mettreAJour(p) {
    const q = borner(p);
    const m = profondeur(q);
    const d = parcours(q);
    const phase = phaseDe(q);

    ecrire(metresEl, String(m));
    ecrire(avanceEl, String(d));
    ecrire(profEl, phase.nom === 'pont' ? 'surface' : `${m} m · ${phase.texte}`);
    ecrire(modeEl, phase.texte);
    // translate plutôt que top : la carte graphique déplace le point sans recalculer la page.
    curseurEl.style.translate = `0 ${(m / FOND) * curseurEl.parentElement.clientHeight}px`;

    if (phaseCourante !== phase.nom) {
      phaseCourante = phase.nom;
      hublot.dataset.phase = phase.nom;
      hublot.classList.toggle('is-phares', phase.nom === 'phares' || phase.nom === 'fond');
    }
    hublot.classList.toggle('a-avance', d > 0 && phase.nom !== 'avance');

    if (m !== dernierM) {
      dernierM = m;
      afficherFiche(m);
      afficherMot(m);
      essaim.style.opacity = (m >= 44 && m < 79) || m >= 210 ? '1' : '0';
      reveillerPassagers(m);
    }
  }

  /* ---------- 3. Les décors vivants ---------- */

  const hasard = (a, b) => a + Math.random() * (b - a);
  const tailleVerre = () => {
    const r = verre.getBoundingClientRect();
    return { w: r.width || 400, h: r.height || 400 };
  };

  // Les poissons : chacun a sa tranche de profondeur. Hors de sa tranche, il dort.
  // Premiers poissons à 44 m : rien tant que le hublot montre le bateau.
  const FLOTTES = [
    { src: 'images/sardine.webp', from: 44, to: 76, n: 5, w: [70, 120], sens: 1 },
    { src: 'images/banc.webp', from: 46, to: 74, n: 2, w: [150, 230], sens: 1 },
    { src: 'images/daurade.webp', from: 45, to: 78, n: 3, w: [80, 140], sens: -1 },
    { src: 'images/bar.webp', from: 50, to: 78, n: 3, w: [85, 150], sens: 1 },
    { src: 'images/labre.webp', from: 62, to: 76, n: 2, w: [100, 170], sens: -1 },
    { src: 'images/merou.webp', from: 232, to: 312, n: 2, w: [130, 210], sens: 1 },
    { src: 'images/meduse.webp', from: 214, to: 340, n: 4, w: [70, 140], sens: 0 },
    { src: 'images/gorgone.webp', from: 312, to: FOND, n: 2, w: [150, 230], sens: 0, ancre: true }
  ];
  const passagers = [];

  function creerPassager(spec) {
    const img = document.createElement('img');
    img.src = spec.src;
    img.className = 'passager';
    img.alt = '';
    img.decoding = 'async';
    const largeur = hasard(spec.w[0], spec.w[1]);
    img.style.width = `${largeur}px`;
    essaim.appendChild(img);
    const p = { img, spec, largeur, occupe: false };
    passagers.push(p);
    return p;
  }

  // Un passage complet d’un poisson à travers le hublot, puis il recommence
  // tant que la profondeur est dans sa tranche.
  function nager(p) {
    const { img, spec } = p;
    const m = dernierM;
    if (m < spec.from || m > spec.to) { img.classList.remove('is-on'); p.occupe = false; return; }
    p.occupe = true;
    const { w, h } = tailleVerre();
    // Les tailles sont pensées pour un hublot de 480 px : on les adapte au hublot réel.
    const largeur = p.largeur * Math.min(1.2, Math.max(0.45, w / 480));
    img.style.width = `${largeur}px`;
    img.classList.add('is-on');
    const fin = () => { p.occupe = false; nager(p); };
    if (spec.ancre) {
      const x = w * hasard(0.15, 0.6);
      gsap.set(img, { x, y: h * 0.58, scaleX: 1, rotation: 0 });
      gsap.to(img, { rotation: 5, x: x + 10, duration: 3.6, yoyo: true, repeat: 3, ease: 'sine.inOut', onComplete: fin });
      return;
    }
    const gauche = spec.sens >= 0;
    const x0 = gauche ? -largeur - 20 : w + 20;
    const x1 = gauche ? w + 20 : -largeur - 20;
    const y0 = spec.sens === 0 ? h * hasard(0.15, 0.7) : h * hasard(0.38, 0.88);
    const y1 = spec.sens === 0 ? y0 - h * hasard(0.25, 0.45) : -largeur * 0.4 - hasard(0, 80);
    gsap.set(img, { x: x0, y: y0, scaleX: spec.sens === -1 ? -1 : 1, rotation: spec.sens === 0 ? 0 : (gauche ? -8 : 8) });
    gsap.to(img, { x: x1, y: y1, duration: spec.sens === 0 ? hasard(9, 14) : hasard(5.5, 10), ease: 'none', onComplete: fin });
  }

  function reveillerPassagers(m) {
    passagers.forEach((p) => {
      const dans = m >= p.spec.from && m <= p.spec.to;
      if (!dans && p.occupe) {
        if (p.depart) p.depart.kill();
        gsap.killTweensOf(p.img);
        p.img.classList.remove('is-on');
        p.occupe = false;
      } else if (dans && !p.occupe) {
        p.occupe = true; // réservé tout de suite : évite de lancer deux fois le même poisson
        p.depart = gsap.delayedCall(hasard(0, 1.6), () => nager(p));
      }
    });
  }

  FLOTTES.forEach((spec) => { for (let i = 0; i < spec.n; i += 1) creerPassager(spec); });

  // Marche avant : la matière file du centre vers les bords.
  // C’est ce détail qui fait lire « on avance » plutôt que « on descend ».
  const marche = $('marche');
  for (let i = 0; i < 30; i += 1) {
    const el = document.createElement('i');
    el.className = 'mote';
    marche.appendChild(el);
    const cycle = () => {
      const { w, h } = tailleVerre();
      const a = Math.random() * Math.PI * 2;
      const r0 = hasard(8, 32);
      const r1 = w * hasard(0.5, 0.78);
      gsap.fromTo(el,
        { x: Math.cos(a) * r0, y: Math.sin(a) * r0 * (h / w), opacity: 0, scale: 0.3 },
        { x: Math.cos(a) * r1, y: Math.sin(a) * r1 * (h / w), opacity: 0.9, scale: 1.8, duration: hasard(1.5, 3.3), ease: 'power1.in', onComplete: cycle });
    };
    gsap.delayedCall(hasard(0, 2.4), cycle);
  }

  // Chute : des traits qui filent vers le HAUT, donc c’est nous qui descendons.
  const chute = $('chute');
  for (let i = 0; i < 26; i += 1) {
    const el = document.createElement('i');
    el.className = 'trait';
    chute.appendChild(el);
    const cycle = () => {
      const { h } = tailleVerre();
      const longueur = hasard(14, 60);
      el.style.left = `${hasard(0, 100)}%`;
      el.style.height = `${longueur}px`;
      gsap.fromTo(el, { y: h + 30, opacity: 0.15 }, { y: -longueur - 30, opacity: 0.8, duration: hasard(0.5, 1.6), ease: 'none', onComplete: cycle });
    };
    gsap.delayedCall(hasard(0, 1.2), cycle);
  }

  // Les lucioles : des éclats bleus et verts qui s’allument puis s’éteignent,
  // comme les animaux bioluminescents dans le noir.
  const lucioles = $('lucioles');
  for (let i = 0; i < 30; i += 1) {
    const el = document.createElement('i');
    el.className = i % 4 === 0 ? 'luciole luciole--vert' : 'luciole';
    el.style.left = `${hasard(8, 92)}%`;
    el.style.top = `${hasard(8, 92)}%`;
    el.style.scale = String(hasard(0.5, 1.4));
    lucioles.appendChild(el);
    gsap.timeline({ repeat: -1, delay: hasard(0, 4), repeatDelay: hasard(0.8, 4) })
      .to(el, { opacity: 1, duration: 0.25, ease: 'power2.out' })
      .to(el, { opacity: 0, duration: hasard(0.6, 1.6), ease: 'power1.in' })
      .to(el, { y: hasard(-30, 30), x: hasard(-20, 20), duration: 0.01 });
  }

  // Les algues balancent, la neige marine tombe, les bulles montent.
  gsap.to('.algue--a', { rotate: 8, x: 16, duration: 3.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  gsap.to('.algue--b', { rotate: -7, x: -14, duration: 3.9, yoyo: true, repeat: -1, ease: 'sine.inOut' });

  const neige = document.querySelector('.neige');
  for (let i = 0; i < 46; i += 1) {
    const g = document.createElement('i');
    g.className = 'grain';
    const t = hasard(1, 3.6);
    Object.assign(g.style, { left: `${hasard(0, 100)}%`, top: `${hasard(-10, 90)}%`, width: `${t}px`, height: `${t}px` });
    neige.appendChild(g);
    gsap.to(g, { y: hasard(180, 440), opacity: 0, duration: hasard(5, 11), repeat: -1, delay: hasard(0, 4), ease: 'none' });
  }

  function bullesDans(couche, n, hauteur) {
    for (let i = 0; i < n; i += 1) {
      const b = document.createElement('i');
      b.className = 'bulle';
      const t = hasard(4, 14);
      Object.assign(b.style, { width: `${t}px`, height: `${t}px`, left: `${hasard(8, 92)}%` });
      couche.appendChild(b);
      gsap.to(b, { y: -hauteur - hasard(0, 180), x: hasard(-20, 20), opacity: 0, duration: hasard(4.5, 8), repeat: -1, delay: hasard(0, 4), ease: 'sine.out' });
    }
  }
  bullesDans($('bulles'), 14, 420);
  bullesDans($('bulles-surface'), 22, window.innerHeight);

  // Le phare suit la souris ou le doigt. quickTo crée une animation réutilisée :
  // le disque rattrape le pointeur en douceur au lieu de sauter.
  const lumiere = { x: 50, y: 45 };
  const peindreTorche = () => {
    torche.style.setProperty('--tx', `${lumiere.x}%`);
    torche.style.setProperty('--ty', `${lumiere.y}%`);
  };
  const versX = gsap.quickTo(lumiere, 'x', { duration: 0.5, ease: 'power3.out', onUpdate: peindreTorche });
  const versY = gsap.quickTo(lumiere, 'y', { duration: 0.5, ease: 'power3.out', onUpdate: peindreTorche });
  let dernierGeste = 0;
  const viser = (e) => {
    const r = verre.getBoundingClientRect();
    versX(Math.max(-10, Math.min(110, ((e.clientX - r.left) / r.width) * 100)));
    versY(Math.max(-10, Math.min(110, ((e.clientY - r.top) / r.height) * 100)));
    dernierGeste = performance.now();
  };
  document.querySelector('.oeil').addEventListener('pointermove', viser);
  document.querySelector('.oeil').addEventListener('pointerdown', viser);
  // Sans geste depuis 2,5 s, le phare balaie tout seul (téléphone, clavier, vidéo).
  gsap.ticker.add((temps) => {
    if (!hublot.classList.contains('is-phares') || performance.now() - dernierGeste < 2500) return;
    versX(50 + Math.sin(temps * 0.6) * 26);
    versY(48 + Math.sin(temps * 0.9) * 16);
  });

  /* ---------- 4. Les timelines liées au défilement ---------- */

  gsap.to('.progres__barre', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { trigger: '#recit', start: 'top top', end: 'bottom bottom', scrub: 0.1 }
  });

  // A. Le pont : le navire, la grue, le plongeon, puis l’écoutille se referme.
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.surface', start: 'top top', end: 'bottom bottom', pin: '.surface__cadre', scrub: 0.4 }
  })
    .fromTo('.surface__img--pont', { scale: 1.12 }, { scale: 1, duration: 0.3 }, 0)
    .to('.surface__hint', { opacity: 1, duration: 0.05 }, 0)
    .to('.surface__hint', { opacity: 0, duration: 0.05 }, 0.16)
    .to('.surface__carte', { opacity: 0, y: -20, duration: 0.08 }, 0.26)
    .to('.surface__img--mise', { opacity: 1, duration: 0.08 }, 0.3)
    .fromTo('.surface__img--mise', { scale: 1.02, transformOrigin: '46% 55%' }, { scale: 1.25, duration: 0.24 }, 0.3)
    // Sous l’eau : la soucoupe s’éloigne vers le fond et rapetisse.
    .to('.plongeon', { opacity: 1, duration: 0.06 }, 0.52)
    .fromTo('.plongeon__denise', { yPercent: -40, scale: 1.15, rotation: -4 }, { yPercent: 95, scale: 0.42, rotation: 3, duration: 0.36 }, 0.52)
    .fromTo('.plongeon__eau', { scale: 1.05 }, { scale: 1.2, yPercent: -6, duration: 0.4 }, 0.52)
    // L’iris : l’écran se referme en cercle, comme l’écoutille.
    .to('.surface__cadre', { clipPath: 'circle(0% at 50% 50%)', duration: 0.12, ease: 'power2.in' }, 0.86);

  // B. Le hublot : bateau → descente → marche avant → gouffre → phares → fond.
  const descente = gsap.timeline({
    scrollTrigger: {
      trigger: '.descente',
      start: 'top top',
      end: 'bottom bottom',
      pin: '.hublot',
      scrub: 0.3,
      invalidateOnRefresh: true,
      onUpdate: (self) => mettreAJour(self.progress)
    }
  });

  descente
    /* 0. On ouvre les yeux dans la cabine : le hublot recule jusqu’à sa place. */
    .fromTo('.oeil', { scale: 1.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.035, ease: 'power2.out' }, 0)
    .fromTo('.legende', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.03 }, 0.015)

    /* A. Le hublot montre le bateau. Pas un poisson. */
    .fromTo('.plan--air', { scale: 1.02 }, { scale: 1.14, duration: 0.05, ease: 'none' }, 0)
    .to('.nappe', { height: '112%', duration: 0.05 }, 0.02)
    .to('.plan--coque', { opacity: 1, duration: 0.03 }, 0.035)
    .to('.plan--air', { opacity: 0, duration: 0.03 }, 0.045)

    /* B. On quitte l’air. Le soleil traverse encore. */
    .to('.plan--sous', { opacity: 1, yPercent: -8, duration: 0.06 }, 0.07)
    .to('.plan--coque', { opacity: 0, duration: 0.04 }, 0.075)
    .to('.nappe', { opacity: 0, duration: 0.04 }, 0.075)
    .to('.bulles', { opacity: 1, duration: 0.04 }, 0.08)
    .to('.voile', { backgroundColor: 'rgba(0, 40, 55, 0.10)', duration: 0.06 }, 0.07)

    /* C. On descend jusqu’à l’herbier. */
    .to('.plan--herbier', { opacity: 1, duration: 0.07 }, 0.14)
    .to('.algue', { opacity: 0.95, duration: 0.05 }, 0.15)
    .to('.plan--sous', { opacity: 0, duration: 0.05 }, 0.17)
    .to('#monde', { scale: 1.12, duration: 0.10, ease: 'none' }, 0.14)
    .to('.voile', { backgroundColor: 'rgba(0, 35, 48, 0.16)', duration: 0.06 }, 0.18)

    /* D. Le défilement change de sens : on ne descend plus, on avance.
          Travelling avant, algues qui s’écartent, matière qui file. */
    .to('.plan--route', { opacity: 1, duration: 0.05 }, 0.25)
    .to('.plan--herbier', { opacity: 0, duration: 0.05 }, 0.28)
    .to('.marche', { opacity: 1, duration: 0.03 }, 0.27)
    .fromTo('.plan--route', { scale: 1, yPercent: 4 }, { scale: 2.05, yPercent: -12, duration: 0.24, ease: 'none' }, 0.26)
    .to('#monde', { scale: 1.16, duration: 0.24, ease: 'none' }, 0.26)
    .fromTo('.algue--a', { xPercent: 0, scale: 1 }, { xPercent: -55, scale: 1.3, duration: 0.07, ease: 'none' }, 0.26)
    .fromTo('.algue--b', { xPercent: 0, scale: 1 }, { xPercent: 55, scale: 1.3, duration: 0.07, ease: 'none' }, 0.26)
    .to('.algue', { opacity: 0, duration: 0.05 }, 0.28)
    .to('.bulles', { opacity: 0.2, duration: 0.06 }, 0.30)
    .to('.voile', { backgroundColor: 'rgba(0, 32, 44, 0.18)', duration: 0.14 }, 0.30)

    /* E. Le tombant : le sable s’arrête, le fond se dérobe. */
    .to('.marche', { opacity: 0, duration: 0.03 }, 0.49)
    .to('.plan--tombant', { opacity: 1, duration: 0.05 }, 0.50)
    .to('#monde', { scale: 1.06, duration: 0.05, ease: 'none' }, 0.50)
    .to('.plan--route', { opacity: 0, duration: 0.04 }, 0.52)
    .to('#monde', { scale: 1.18, duration: 0.05, ease: 'none' }, 0.54)
    .to('.voile', { backgroundColor: 'rgba(0, 14, 30, 0.24)', duration: 0.05 }, 0.53)
    .to('.bulles', { opacity: 0, duration: 0.04 }, 0.54)

    /* F. Le bord du gouffre : le trou se lit encore en entier. */
    .to('#monde', { scale: 1.02, duration: 0.04, ease: 'none' }, 0.56)
    .to('.plan--gouffre', { opacity: 1, duration: 0.04 }, 0.56)
    .to('.plan--tombant', { opacity: 0.12, duration: 0.04 }, 0.58)
    .fromTo('.plan--gouffre', { scale: 1 }, { scale: 1.1, duration: 0.04, ease: 'none' }, 0.57)

    /* G. On bascule : le trou grandit, la nuit entre, la chute commence. */
    .to('.plan--gouffre', { scale: 4.2, duration: 0.08, ease: 'power1.in' }, 0.62)
    .to('#monde', { scale: 1.9, duration: 0.08, ease: 'power1.in' }, 0.62)
    .to('#profond', { opacity: 1, duration: 0.06 }, 0.63)
    .to('.chute', { opacity: 1, duration: 0.04 }, 0.63)
    .to('.voile', { backgroundColor: 'rgba(0, 3, 12, 0.5)', duration: 0.05 }, 0.63)
    .to('#monde', { opacity: 0, duration: 0.05 }, 0.66)

    /* H. Plus bas, plus sombre, mais jamais vide : des éclats vivants. */
    .to('.plan--abysse', { opacity: 0.4, duration: 0.05 }, 0.68)
    .to('.lucioles', { opacity: 1, duration: 0.05 }, 0.68)
    .to('.voile', { backgroundColor: 'rgba(0, 2, 9, 0.66)', duration: 0.05 }, 0.69)
    .fromTo('.plan--nuit', { yPercent: 12, scale: 1.22 }, { yPercent: -16, scale: 1, duration: 0.15, ease: 'none' }, 0.63)
    .to('.voile', { backgroundColor: 'rgba(0, 1, 6, 0.85)', duration: 0.05 }, 0.74)
    .to('.plan--abysse', { opacity: 0.2, yPercent: -8, duration: 0.05 }, 0.74)

    /* I. On allume les phares. Ce n’est pas pour se rassurer : c’est pour voir. */
    .to('.voile', { backgroundColor: 'rgba(0, 4, 16, 0.2)', duration: 0.04 }, 0.79)
    .to('.torche', { opacity: 1, duration: 0.03 }, 0.79)
    .to('.faisceau', { opacity: 0.6, duration: 0.03 }, 0.79)
    .to('.plan--phares', { opacity: 1, duration: 0.05 }, 0.80)
    .to('.neige', { opacity: 1, duration: 0.04 }, 0.80)
    .to('.plan--abysse', { opacity: 0.5, duration: 0.06 }, 0.80)
    .to('.chute', { opacity: 0.45, duration: 0.04 }, 0.80)
    .to('.lucioles', { opacity: 0.35, duration: 0.04 }, 0.80)

    /* J. On continue à descendre, phares allumés : la vie entre dans le faisceau. */
    .to('.plan--phares', { yPercent: -10, scale: 1.1, duration: 0.14, ease: 'none' }, 0.84)
    .to('.plan--abysse', { yPercent: -20, duration: 0.14 }, 0.84)
    .to('.chute', { opacity: 0.2, duration: 0.06 }, 0.90)

    /* K. Le fond, 350 m. Le phare s’élargit : on voit enfin la paroi. */
    .to('.plan--fond', { opacity: 1, yPercent: -6, duration: 0.10 }, 0.94)
    .to('.torche', { opacity: 0.55, duration: 0.06 }, 0.95);

  // Un onglet ouvert en arrière-plan peut mesurer faux : après chaque
  // recalcul de ScrollTrigger, on recale la légende sur la vraie position.
  ScrollTrigger.addEventListener('refresh', () => mettreAJour(descente.scrollTrigger ? descente.scrollTrigger.progress : 0));
  window.addEventListener('load', () => ScrollTrigger.refresh());
  mettreAJour(0);
}
