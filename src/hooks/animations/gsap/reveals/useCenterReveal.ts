'use client';

import { RefObject, useEffect } from 'react';
import gsap from 'gsap';

// CONSTANTS
import {
  CENTER_REVEAL_SETTINGS,
  CENTER_REVEAL_TIMELINE,
} from './constants/useCenterReveal.constants';

/* =========================================================
   TYPES ET PROPRIÉTÉS DU HOOK
========================================================= */

interface UseCenterRevealProps {
  // Référence du conteneur principal du preloader
  rootRef: RefObject<HTMLDivElement | null>;

  // Références des panneaux supérieur et inférieur
  topRef: RefObject<HTMLDivElement | null>;
  bottomRef: RefObject<HTMLDivElement | null>;

  // Références des titres supérieur et inférieur
  titleTopRef: RefObject<HTMLHeadingElement | null>;
  titleBottomRef: RefObject<HTMLHeadingElement | null>;

  // Callback exécuté à la fin de l'animation
  onComplete?: () => void;

  // Référence du compteur de progression
  counterRef: RefObject<HTMLDivElement | null>;
}

/* =========================================================
   HOOK : CENTER REVEAL
   Gère la séquence d'animation du preloader
========================================================= */

export function useCenterReveal({
  rootRef,
  topRef,
  bottomRef,
  titleTopRef,
  titleBottomRef,
  onComplete,
  counterRef,
}: UseCenterRevealProps) {
  useEffect(() => {
    /* =====================================================
       1. VERROUILLAGE DU SCROLL
    ===================================================== */

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    /* =====================================================
       2. INITIALISATION DU COMPTEUR
    ===================================================== */

    const counter = {
      value: CENTER_REVEAL_SETTINGS.counter.from,
    };

    /* =====================================================
       3. CRÉATION DE LA TIMELINE GSAP
    ===================================================== */

    const tl = gsap.timeline({
      onComplete: () => {
        // Réactive le défilement de la page
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';

        // Désactive les interactions avec le preloader
        gsap.set(rootRef.current, {
          pointerEvents: 'none',
        });

        // Exécute le callback de fin
        onComplete?.();
      },
    });

    /* =====================================================
       4. ANIMATION DU COMPTEUR
       Progression de 0 à 100
    ===================================================== */

    tl.to(
      counter,
      {
        value: CENTER_REVEAL_SETTINGS.counter.to,
        duration: CENTER_REVEAL_SETTINGS.counter.duration,
        ease: CENTER_REVEAL_SETTINGS.counter.ease,

        // Actualise la valeur affichée à chaque frame
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = `${Math.floor(counter.value)}`;
          }
        },
      },
      0,
    );

    /* =====================================================
       5. DISPARITION DU COMPTEUR
    ===================================================== */

    tl.to(
      counterRef.current,
      {
        autoAlpha: 0,
        duration: CENTER_REVEAL_SETTINGS.counterFade.duration,
        ease: CENTER_REVEAL_SETTINGS.counterFade.ease,
      },
      CENTER_REVEAL_TIMELINE.counterFadeStart,
    );

    /* =====================================================
       6. OUVERTURE DES PANNEAUX
       Déplacement simultané depuis le centre
    ===================================================== */

    // Panneau supérieur
    tl.to(
      topRef.current,
      {
        yPercent: CENTER_REVEAL_SETTINGS.panels.topYPercent,
        duration: CENTER_REVEAL_SETTINGS.panels.duration,
        ease: CENTER_REVEAL_SETTINGS.panels.ease,
      },
      CENTER_REVEAL_TIMELINE.panelsStart,
    );

    // Panneau inférieur
    tl.to(
      bottomRef.current,
      {
        yPercent: CENTER_REVEAL_SETTINGS.panels.bottomYPercent,
        duration: CENTER_REVEAL_SETTINGS.panels.duration,
        ease: CENTER_REVEAL_SETTINGS.panels.ease,
      },
      CENTER_REVEAL_TIMELINE.panelsStart,
    );

    /* =====================================================
       7. ANIMATION DES TITRES
       Accompagne l'ouverture des panneaux
    ===================================================== */

    // Titre supérieur
    tl.to(
      titleTopRef.current,
      {
        y: CENTER_REVEAL_SETTINGS.titles.topY,
        opacity: 0,
        duration: CENTER_REVEAL_SETTINGS.titles.duration,
        ease: CENTER_REVEAL_SETTINGS.titles.ease,
      },
      CENTER_REVEAL_TIMELINE.panelsStart,
    );

    // Titre inférieur
    tl.to(
      titleBottomRef.current,
      {
        y: CENTER_REVEAL_SETTINGS.titles.bottomY,
        opacity: 0,
        duration: CENTER_REVEAL_SETTINGS.titles.duration,
        ease: CENTER_REVEAL_SETTINGS.titles.ease,
      },
      CENTER_REVEAL_TIMELINE.panelsStart,
    );

    /* =====================================================
       8. DISPARITION DU PRELOADER
    ===================================================== */

    tl.to(
      rootRef.current,
      {
        autoAlpha: 0,
        duration: CENTER_REVEAL_SETTINGS.preloader.duration,
        ease: CENTER_REVEAL_SETTINGS.preloader.ease,
      },
      CENTER_REVEAL_TIMELINE.preloaderStart,
    );

    /* =====================================================
       9. NETTOYAGE
    ===================================================== */

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';

      tl.kill();
    };
  }, [
    rootRef,
    topRef,
    bottomRef,
    titleTopRef,
    titleBottomRef,
    onComplete,
    counterRef,
  ]);
}
