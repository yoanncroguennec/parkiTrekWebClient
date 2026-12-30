'use client';

import { RefObject } from 'react';
import { useGSAP } from '@gsap/react';

import { gsap } from '@/src/libs/gsap';

type UseScrollProgressProps = {
  trigger?: RefObject<HTMLElement | HTMLDivElement | null>;
};

export function useScrollProgress_V1({ trigger }: UseScrollProgressProps) {
  useGSAP(() => {
    // Animation de la barre de progression
    gsap.to('.scroll-progress-fill', {
      height: '100%', // remplit progressivement la barre
      ease: 'none',
      scrollTrigger: {
        trigger: trigger?.current ?? document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    });
  });
}
