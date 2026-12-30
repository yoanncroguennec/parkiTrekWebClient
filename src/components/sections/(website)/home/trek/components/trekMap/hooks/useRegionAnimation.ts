'use client';

import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type UseRegionAnimationProps = {
  countryId: string;
  containerRef: RefObject<HTMLDivElement | null>;
  svgRef: RefObject<SVGSVGElement | null>;
};

export default function useRegionAnimation({
  countryId,
  containerRef,
  svgRef,
}: UseRegionAnimationProps): void {
  useLayoutEffect(() => {
    const container = containerRef.current;
    const svg = svgRef.current;

    if (!container || !svg) return;

    const ctx = gsap.context(() => {
      const regions = gsap.utils.toArray<SVGPathElement>('.country-region');

      const routes = gsap.utils.toArray<SVGPathElement>('.country-route');

      const dots = gsap.utils.toArray<SVGCircleElement>('.map-dot');

      const labels = gsap.utils.toArray<HTMLElement>('.route-label');

      // Préparation des tracés : masqués avant leur dessin
      routes.forEach((route) => {
        const length = route.getTotalLength();

        gsap.set(route, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(route, {
          strokeDashoffset: 0,
          duration: 3,
          ease: 'none',
          onUpdate: () => {
            console.log(
              'Progression :',
              Math.round(
                (1 -
                  Number(gsap.getProperty(route, 'strokeDashoffset')) /
                    length) *
                  100,
              ) + '%',
            );
          },
          onComplete: () => {
            console.log('Animation terminée');
          },
        });
      });
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      // Apparition des régions
      timeline.fromTo(
        regions,
        { opacity: 0, y: 25, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.045,
          ease: 'power3.out',
        },
      );

      // Dessin de chaque itinéraire, du départ vers l'arrivée
      routes.forEach((route) => {
        timeline.to(
          route,
          {
            strokeDashoffset: 0,
            duration: 2,
            ease: 'none',
          },
          '>',
        );
      });

      // Apparition des points de passage
      timeline.fromTo(
        dots,
        { opacity: 0, scale: 0 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          stagger: 0.1,
          ease: 'back.out(1.7)',
        },
        '-=0.5',
      );

      // Apparition des étiquettes
      timeline.fromTo(
        labels,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.15,
          ease: 'power2.out',
        },
        '-=0.25',
      );
    }, container);

    return () => ctx.revert();
  }, [countryId, containerRef, svgRef]);
}
