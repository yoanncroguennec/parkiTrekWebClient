'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export function useLogoAnimation() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      // PARKI
      tl.fromTo(
        '.paint-parki',
        {
          opacity: 0,
          y: 35,
          scale: 0.85,
          filter: 'blur(10px)',
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.9,
          ease: 'back.out(1.4)',
        },
      );

      // TREK
      tl.fromTo(
        '.paint-trek',
        {
          opacity: 0,
          y: 35,
          scale: 0.85,
          filter: 'blur(10px)',
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.9,
          ease: 'back.out(1.4)',
        },
        '-=0.4',
      );

      // PROJECTIONS DE PEINTURE
      tl.fromTo(
        '.paint-splash',
        {
          opacity: 0,
          scale: 0,
          rotation: -90,
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.7,
          stagger: {
            each: 0.08,
            from: 'random',
          },
          ease: 'back.out(2)',
        },
        '-=0.5',
      );

      return () => {
        tl.kill();
      };
    },
    {
      scope: container,
    },
  );

  return {
    container,
  };
}
