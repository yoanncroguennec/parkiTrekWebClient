import { useLayoutEffect, type RefObject } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Props = {
  containerRef: RefObject<HTMLDivElement | null>;
};

export function useImageIllustrationAnimations({ containerRef }: Props) {
  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const context = gsap.context(() => {
      const image = container.querySelector('.hero-illustration-image');
      const label = container.querySelector('.hero-illustration-label');
      const labelIcon = container.querySelector(
        '.hero-illustration-label-icon',
      );
      const labelText = container.querySelector(
        '.hero-illustration-label-text',
      );

      const timeline = gsap.timeline({
        paused: true,
        defaults: {
          ease: 'power3.out',
        },
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
      });

      if (image) {
        timeline.fromTo(
          image,
          {
            autoAlpha: 0,
            scale: 1.12,
            y: 30,
          },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 1.2,
          },
          0,
        );
      }

      if (label) {
        timeline.fromTo(
          label,
          {
            autoAlpha: 0,
            y: 20,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
          },
          0.45,
        );
      }

      if (labelIcon) {
        timeline.fromTo(
          labelIcon,
          {
            scale: 0,
            rotation: -30,
          },
          {
            scale: 1,
            rotation: 0,
            duration: 0.6,
            ease: 'back.out(1.7)',
          },
          0.65,
        );
      }

      if (labelText) {
        timeline.fromTo(
          labelText,
          {
            autoAlpha: 0,
            x: 15,
          },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.6,
          },
          0.75,
        );
      }
    }, container);

    return () => {
      context.revert();
    };
  }, [containerRef]);
}
