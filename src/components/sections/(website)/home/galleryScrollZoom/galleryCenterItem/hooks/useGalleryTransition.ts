'use client';

import { useCallback, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

import { slides } from '../data/gallery.data';

const FADE_OUT_DURATION = 0.65;
const FADE_IN_DURATION = 1.1;

type UseGalleryTransitionProps = {
  active: number;
  setActive: (index: number) => void;
  root: React.RefObject<HTMLElement | null>;
};

export function useGalleryTransition({
  active,
  setActive,
  root,
}: UseGalleryTransitionProps) {
  const transitionRef = useRef(false);
  const activeRef = useRef(active);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const transitionTo = useCallback(
    (nextIndex: number) => {
      if (transitionRef.current || slides.length < 2) return;

      const normalizedIndex =
        ((nextIndex % slides.length) + slides.length) % slides.length;

      if (normalizedIndex === activeRef.current) return;

      const overlay = root.current?.querySelector<HTMLElement>(
        '.gallery-transition-overlay',
      );

      if (!overlay) {
        activeRef.current = normalizedIndex;
        setActive(normalizedIndex);
        return;
      }

      transitionRef.current = true;

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      const timeline = gsap.timeline({
        onComplete: () => {
          transitionRef.current = false;
          timelineRef.current = null;
        },
        onInterrupt: () => {
          transitionRef.current = false;
          timelineRef.current = null;
        },
      });

      timelineRef.current = timeline;

      timeline
        .to(overlay, {
          opacity: 1,
          duration: reducedMotion ? 0 : FADE_OUT_DURATION,
          ease: 'power2.inOut',
        })
        .call(() => {
          activeRef.current = normalizedIndex;
          setActive(normalizedIndex);
        })
        .to(overlay, {
          opacity: 0,
          duration: reducedMotion ? 0 : FADE_IN_DURATION,
          ease: 'power2.out',
          delay: reducedMotion ? 0 : 0.15,
        });
    },
    [root, setActive],
  );

  // Synchronisation de la référence si l'index change depuis l'extérieur.
  useGSAP(
    () => {
      activeRef.current = active;
    },
    { scope: root, dependencies: [active] },
  );

  // Nettoyage de la timeline au démontage.
  useGSAP(
    () => () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      transitionRef.current = false;
    },
    { scope: root },
  );

  return { transitionTo };
}
