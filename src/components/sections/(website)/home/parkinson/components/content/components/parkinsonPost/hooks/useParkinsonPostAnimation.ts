// Gère l’animation GSAP avec ScrollTrigger.
'use client';

import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// CONSTANTS
import { PAPER_CLIP_PATH } from '../constants/parkinsonPost.constants';

gsap.registerPlugin(ScrollTrigger);

interface UseParkinsonPostAnimationProps {
  rootRef: RefObject<HTMLDivElement | null>;
  paperRef: RefObject<HTMLDivElement | null>;
  titleRef: RefObject<HTMLDivElement | null>;
  glowRef: RefObject<HTMLDivElement | null>;
}

export function useParkinsonPostAnimation({
  rootRef,
  paperRef,
  titleRef,
  glowRef,
}: UseParkinsonPostAnimationProps) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    const paper = paperRef.current;
    const title = titleRef.current;
    const glow = glowRef.current;

    if (!root || !paper || !title || !glow) return;

    const ctx = gsap.context(() => {
      gsap.set(paper, {
        opacity: 0,
        scale: 0.72,
        rotate: -8,
        y: 120,
        clipPath: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)',
      });

      gsap.set(title, {
        opacity: 0,
        y: 90,
        skewY: 8,
      });

      gsap.set(glow, {
        opacity: 0,
        scale: 0.5,
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 82%',
            end: 'bottom 24%',
            scrub: 1.2,
          },
        })
        .to(glow, {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
        })
        .to(
          paper,
          {
            opacity: 1,
            scale: 1,
            rotate: 1,
            y: 0,
            clipPath: PAPER_CLIP_PATH,
            duration: 2,
            ease: 'power3.out',
          },
          '-=0.4',
        )
        .to(
          title,
          {
            opacity: 1,
            y: 0,
            skewY: 0,
            duration: 1.2,
            ease: 'power3.out',
          },
          '-=1',
        );
    }, root);

    return () => ctx.revert();
  }, [rootRef, paperRef, titleRef, glowRef]);
}
