// ===================================================================
// 🔴🔴🔴 ÉCART ATELIERS — ce fichier entier (dictionnaire multilingue
// fr/de/en + classe Traducteur) n'a pas d'équivalent dans les ateliers du
// cours : aucun n'aborde l'internationalisation (voir 2-MODIF.md, section
// "Impossibles à corriger sans trop s'éloigner du cours"). Conservé car la
// fonctionnalité (changer de langue) est demandée et n'a pas d'alternative
// plus simple qui la garderait. 🔴🔴🔴
// ===================================================================


// ===================================================================
// CLASSE TRADUCTEUR
//
// Porte le dictionnaire {clé: {fr, de, en}} et la langue actuelle, et sait
// traduire un texte fixe (attribut data-traduire) ou un texte généré
// dynamiquement en JS (récap du menu, statistiques de fin, noms de
// joueurs...). Le HTML des règles garde ses balises <strong> : on utilise
// innerHTML pour que "10 coeurs" reste en gras dans les trois langues.
//
// Fichier : 4-traducteur.js (classe entière, dictionnaire de traductions
// compris, + l'instance globale "traducteur" juste en dessous).
// ===================================================================
class Traducteur {
  constructor(langues, etiquettesLangue) {
    this.langues = langues;
    this.etiquettesLangue = etiquettesLangue;
    this.langueActuelle = langues[0];

    // Dictionnaire {clé: {fr, de, en}} de tous les textes du jeu.
    this.traductions = {
      "titre-jeu": { fr: "Memory Multijoueur", de: "Memory Mehrspieler", en: "Memory Multiplayer" },
      "theme-visuel": { fr: "Thème visuel", de: "Visuelles Thema", en: "Visual theme" },
      "theme-anime": { fr: "Animé / Pop culture", de: "Anime / Popkultur", en: "Anime / Pop culture" },
      "theme-japon": { fr: "Japon", de: "Japan", en: "Japan" },
      "theme-mediamatique": { fr: "Médiamatique", de: "Medieninformatik", en: "Media technology" },
      "theme-communaute": { fr: "Communauté engagée", de: "Engagierte Gemeinschaft", en: "Engaged community" },
      "theme-youtube": { fr: "Youtube", de: "Youtube", en: "Youtube" },
      "mode-de-jeu": { fr: "Mode de jeu", de: "Spielmodus", en: "Game mode" },
      "mode-solo": { fr: "Solo", de: "Solo", en: "Solo" },
      "mode-ordinateur": { fr: "Contre l'ordinateur", de: "Gegen den Computer", en: "Against the computer" },
      "mode-multi": { fr: "Multijoueur", de: "Mehrspieler", en: "Multiplayer" },
      "nombre-joueurs": { fr: "Nombre de joueurs", de: "Anzahl der Spieler", en: "Number of players" },
      "difficulte-ordi": { fr: "Difficulté de l'ordinateur", de: "Schwierigkeit des Computers", en: "Computer difficulty" },
      "nombre-parties": { fr: "Nombre de parties", de: "Anzahl der Partien", en: "Number of games" },
      "ordi-naze": { fr: "Très naze", de: "Sehr schwach", en: "Very weak" },
      "ordi-moyen": { fr: "Très moyen", de: "Mittelmäßig", en: "Average" },
      "ordi-fort": { fr: "Très fort", de: "Sehr stark", en: "Very strong" },
      "nombre-cartes": { fr: "Nombre de cartes", de: "Anzahl der Karten", en: "Number of cards" },
      "cartes-mot": { fr: "cartes", de: "Karten", en: "cards" },
      "difficulte-melange": { fr: "Difficulté du mélange", de: "Mischschwierigkeit", en: "Shuffle difficulty" },
      "facile": { fr: "Facile", de: "Einfach", en: "Easy" },
      "moyen": { fr: "Moyen", de: "Mittel", en: "Medium" },
      "difficile": { fr: "Difficile", de: "Schwer", en: "Hard" },
      "valider": { fr: "Valider", de: "Bestätigen", en: "Confirm" },
      "titre-livre": { fr: "Livre des Règles", de: "Buch der Regeln", en: "Book of Rules" },
      "question-regles": { fr: "Voulez-vous lire les règles ?", de: "Möchtest du die Regeln lesen?", en: "Do you want to read the rules?" },
      "oui-regles": { fr: "Oui, je souhaite lire les règles", de: "Ja, ich möchte die Regeln lesen", en: "Yes, I want to read the rules" },
      "non-regles": { fr: "Non, je ne souhaite pas lire les règles", de: "Nein, ich möchte die Regeln nicht lesen", en: "No, I don't want to read the rules" },
      "bonne-chance": { fr: "Dans ce cas, bonne chance.", de: "Dann viel Glück.", en: "In that case, good luck." },
      "titre-regles": { fr: "Règles du jeu", de: "Spielregeln", en: "Game rules" },
      "regle-1": { fr: "Chaque joueur commence avec <strong>10 coeurs</strong>.", de: "Jeder Spieler beginnt mit <strong>10 Herzen</strong>.", en: "Each player starts with <strong>10 hearts</strong>." },
      "regle-2": { fr: "Une erreur (les 2 cartes ne correspondent pas) = <strong>-1 coeur</strong>.", de: "Ein Fehler (die 2 Karten passen nicht zusammen) = <strong>-1 Herz</strong>.", en: "A mistake (the 2 cards don't match) = <strong>-1 heart</strong>." },
      "regle-3": { fr: "Une paire trouvée = <strong>+1 coeur</strong>.", de: "Ein gefundenes Paar = <strong>+1 Herz</strong>.", en: "A pair found = <strong>+1 heart</strong>." },
      "regle-4": { fr: "Un joueur à <strong>0 coeur</strong> est éliminé.", de: "Ein Spieler mit <strong>0 Herzen</strong> scheidet aus.", en: "A player with <strong>0 hearts</strong> is eliminated." },
      "regle-5": { fr: "Le but : rester en vie jusqu'à la fin de la partie.", de: "Ziel: bis zum Ende der Partie am Leben bleiben.", en: "Goal: stay alive until the end of the game." },
      "regle-6": { fr: "Une lumière de couleur signale le joueur dont c'est le tour.", de: "Ein farbiges Licht zeigt den Spieler an, der am Zug ist.", en: "A coloured light shows whose turn it is." },
      "regle-7": { fr: "Chaque joueur a <strong>45 secondes</strong> pour retourner 2 cartes.", de: "Jeder Spieler hat <strong>45 Sekunden</strong>, um 2 Karten umzudrehen.", en: "Each player has <strong>45 seconds</strong> to flip 2 cards." },
      "lancer-partie": { fr: "Lancer la partie", de: "Spiel starten", en: "Start the game" },
      "relancer-partie": { fr: "Relancer la partie", de: "Spiel fortsetzen", en: "Resume the game" },
      "rejouer": { fr: "Rejouer", de: "Nochmal spielen", en: "Play again" },
      "etiquette-temps-jeu": { fr: "Temps de jeu :", de: "Spielzeit:", en: "Game time:" },
      "etiquette-temps-tour": { fr: "Joueur temps restant :", de: "Spieler verbleibende Zeit:", en: "Player time remaining:" },

      // Textes générés dynamiquement en JS (pas d'élément data-traduire fixe
      // en HTML) : ils sont traduits directement dans le code via traducteur.t(cle).
      "contre-ordinateur": { fr: "contre l'ordinateur", de: "gegen den Computer", en: "against the computer" },
      "joueurs-mot": { fr: "joueurs", de: "Spieler", en: "players" },
      "parties-mot": { fr: "parties", de: "Partien", en: "games" },
      "difficulte-mot": { fr: "difficulté", de: "Schwierigkeit", en: "difficulty" },
      "joueur-mot": { fr: "Joueur", de: "Spieler", en: "Player" },
      "ordinateur-mot": { fr: "Ordinateur", de: "Computer", en: "Computer" },
      "couleur-bleu": { fr: "Bleu", de: "Blau", en: "Blue" },
      "couleur-vert": { fr: "Vert", de: "Grün", en: "Green" },
      "couleur-rose": { fr: "Rose", de: "Rosa", en: "Pink" },
      "couleur-jaune": { fr: "Jaune", de: "Gelb", en: "Yellow" },
      "couleur-argente": { fr: "Argenté", de: "Silbern", en: "Silver" },
      "victoire-titre": { fr: "Toutes les paires sont trouvées !", de: "Alle Paare gefunden!", en: "All pairs found!" },
      "victoire-message": { fr: "Partie terminée en", de: "Partie beendet in", en: "Game finished in" },
      "defaite-titre": { fr: "Partie terminée", de: "Partie beendet", en: "Game over" },
      "defaite-message": { fr: "Tous les joueurs ont perdu leurs coeurs.", de: "Alle Spieler haben ihre Herzen verloren.", en: "All players have lost their hearts." },
      "serie-gagnant": { fr: "a gagné la série !", de: "hat die Serie gewonnen!", en: "won the series!" },
      "serie-egalite": { fr: "Série terminée (égalité)", de: "Serie beendet (Unentschieden)", en: "Series over (tie)" },
      "parties-jouees": { fr: "jouées", de: "gespielt", en: "played" },
      "partie-mot": { fr: "Partie", de: "Partie", en: "Game" },
      "paires-trouvees": { fr: "paire(s) trouvée(s)", de: "gefundene(s) Paar(e)", en: "pair(s) found" },
      "temps-moyen-paire": { fr: "s en moyenne par paire", de: "s im Schnitt pro Paar", en: "s on average per pair" },
      "aucune-paire": { fr: "aucune paire trouvée", de: "kein Paar gefunden", en: "no pair found" },
      "temps-reflexion-moyen": { fr: "s en moyenne entre les 2 cartes", de: "s im Schnitt zwischen den 2 Karten", en: "s on average between the 2 cards" },
      "aucun-temps-reflexion": { fr: "aucun temps de réflexion mesuré", de: "keine Überlegungszeit gemessen", en: "no thinking time measured" },
    };
  }

  // Raccourci pour récupérer un texte traduit dans la langue actuelle.
  // Si la clé n'existe pas, affiche la clé elle-même plutôt que de planter.
  t(cle) {
    const textes = this.traductions[cle];
    return textes !== undefined ? textes[this.langueActuelle] : cle;
  }

  // Passe à la langue suivante (cycle : fr -> de -> en -> fr -> ...).
  passerALaLangueSuivante() {
    const indexActuel = this.langues.indexOf(this.langueActuelle);
    this.langueActuelle = this.langues[(indexActuel + 1) % this.langues.length];
  }

  // Applique la langue courante à tous les éléments marqués data-traduire, et
  // au bouton de langue lui-même (qui affiche l'abréviation de la langue actuelle).
  appliquerLangue() {
    document.documentElement.lang = this.langueActuelle;
    document.querySelectorAll("[data-traduire]").forEach((element) => {
      const cle = element.dataset.traduire;
      element.innerHTML = this.traductions[cle][this.langueActuelle];
    });
    elementsHTML.boutonLangue.textContent = this.etiquettesLangue[this.langueActuelle];

    // Retraduit aussi les textes générés dynamiquement en JS, mais seulement
    // s'ils sont déjà affichés (une partie n'a pas forcément commencé).
    menu.mettreAJourRecapMenu();
    if (etatPartie.partieActuelle !== null) {
      etatPartie.partieActuelle.afficherJoueurs();
      etatPartie.partieActuelle.allumerLumiereJoueurActuel();
    }
    if (gestionnaireEcrans.actuel === "fin") {
      affichageFin.afficherResultat();
      affichageFin.afficherStatistiques();
    }
  }

  // Écoute le clic sur le bouton de langue : passe à la langue suivante et
  // réapplique la traduction partout. Appelée une seule fois, à la
  // création de l'instance globale "traducteur".
  initialiserEcouteur() {
    elementsHTML.boutonLangue.addEventListener("click", () => {
      this.passerALaLangueSuivante();
      this.appliquerLangue();
    });
  }
}

const traducteur = new Traducteur(
  ["fr", "de", "en"],
  { fr: "Fr", de: "All", en: "Ang" }
);

traducteur.initialiserEcouteur();
