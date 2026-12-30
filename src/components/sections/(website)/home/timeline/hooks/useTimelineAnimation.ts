'use client';

import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseTimelineAnimationProps {
  rootRef: RefObject<HTMLDivElement | null>;
  heroRef: RefObject<HTMLDivElement | null>;
  heroContentRef: RefObject<HTMLDivElement | null>;
  heroBackgroundRef: RefObject<HTMLDivElement | null>;
  timelineRef: RefObject<HTMLDivElement | null>;
}

export function useTimelineAnimation({
  rootRef,
  heroRef,
  heroContentRef,
  heroBackgroundRef,
  timelineRef,
}: UseTimelineAnimationProps) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    const hero = heroRef.current;
    const content = heroContentRef.current;
    const background = heroBackgroundRef.current;
    const timeline = timelineRef.current;

    if (!root || !hero || !content || !background || !timeline) return;

    const ctx = gsap.context(() => {
      const transition = gsap.timeline({
        scrollTrigger: {
          trigger: timeline,
          start: 'top bottom',
          end: 'top top',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      transition
        // Réduction progressive du Hero
        .to(
          hero,
          {
            scale: 0.6,
            borderBottomLeftRadius: 50,
            borderBottomRightRadius: 50,
            ease: 'none',
          },
          0,
        )
        // Disparition progressive du contenu
        .to(
          content,
          {
            y: -40,
            autoAlpha: 0,
            ease: 'none',
          },
          0.35,
        )
        // Zoom du fond pour conserver l'effet immersif
        .to(
          background,
          {
            scale: 0.5,
            opacity: 0.1,
            ease: 'none',
          },
          0,
        );
    }, root);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [rootRef, heroRef, heroContentRef, heroBackgroundRef, timelineRef]);
}
