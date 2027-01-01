'use client';

import { RefObject } from 'react';
import { useGSAP } from '@gsap/react';

import { gsap } from '@/src/libs/gsap';

type UseScrollProgressProps = {
  trigger?: RefObject<HTMLElement | HTMLDivElement | null>;
  fill: RefObject<HTMLDivElement | null>;
};

export function useScrollProgress({ trigger, fill }: UseScrollProgressProps) {
  useGSAP(() => {
    if (!fill.current) return;

    gsap.to(fill.current, {
      height: '100%',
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
