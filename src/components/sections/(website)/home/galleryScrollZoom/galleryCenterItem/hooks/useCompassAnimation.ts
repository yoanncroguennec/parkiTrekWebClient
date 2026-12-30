'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

gsap.registerPlugin(useGSAP);

export function useCompassAnimation(root: React.RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.compass-degree-ring', {
          rotation: 360,
          duration: 150,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });

        gsap.to('.compass-needle', {
          rotation: 3,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '50% 50%',
        });
      });

      return () => media.revert();
    },
    { scope: root },
  );
}
