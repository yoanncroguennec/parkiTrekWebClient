/* =========================================================
   CONFIGURATION DU CENTER REVEAL
   Centralise tous les paramètres de l'animation
========================================================= */

export const CENTER_REVEAL_SETTINGS = {
  /* -------------------------------------------------------
     COMPTEUR
  ------------------------------------------------------- */

  counter: {
    from: 0,
    to: 100,
    duration: 1,
    ease: 'none',
  },

  /* -------------------------------------------------------
     DISPARITION DU COMPTEUR
  ------------------------------------------------------- */

  counterFade: {
    duration: 0.25,
    ease: 'power2.out',
  },

  /* -------------------------------------------------------
     OUVERTURE DES PANNEAUX
  ------------------------------------------------------- */

  panels: {
    topYPercent: -100,
    bottomYPercent: 100,
    duration: 1.4,
    ease: 'expo.inOut',
  },

  /* -------------------------------------------------------
     ANIMATION DES TITRES
  ------------------------------------------------------- */

  titles: {
    topY: -40,
    bottomY: 40,
    duration: 1,
    ease: 'power4.out',
  },

  /* -------------------------------------------------------
     DISPARITION DU PRELOADER
  ------------------------------------------------------- */

  preloader: {
    duration: 0.35,
    ease: 'power2.out',
    overlap: 0.2,
  },
} as const;

/* =========================================================
   POSITIONS DANS LA TIMELINE
   Calcule automatiquement les temps de déclenchement
========================================================= */

export const CENTER_REVEAL_TIMELINE = {
  // Début de la disparition du compteur
  counterFadeStart: CENTER_REVEAL_SETTINGS.counter.duration,

  // Début de l'ouverture après disparition du compteur
  panelsStart:
    CENTER_REVEAL_SETTINGS.counter.duration +
    CENTER_REVEAL_SETTINGS.counterFade.duration,

  // Début de la disparition finale du preloader
  preloaderStart:
    CENTER_REVEAL_SETTINGS.counter.duration +
    CENTER_REVEAL_SETTINGS.counterFade.duration +
    CENTER_REVEAL_SETTINGS.panels.duration -
    CENTER_REVEAL_SETTINGS.preloader.overlap,
} as const;
