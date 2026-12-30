'use client';

import gsap from 'gsap';
import type { SyntheticEvent, RefObject } from 'react';

interface UseFAQAccordionAnimationProps {
  iconRef: RefObject<HTMLDivElement | null>;
  lineRef: RefObject<HTMLDivElement | null>;
  answerRef: RefObject<HTMLDivElement | null>;
}

export function useFAQAccordionAnimation({
  iconRef,
  lineRef,
  answerRef,
}: UseFAQAccordionAnimationProps) {
  const handleChange = (_event: SyntheticEvent, expanded: boolean) => {
    const icon = iconRef.current;
    const line = lineRef.current;
    const answerElement = answerRef.current;

    if (!icon || !line || !answerElement) return;

    gsap.killTweensOf([icon, line, answerElement]);

    if (expanded) {
      // OUVERTURE DE L'ICÔNE

      gsap.to(icon, {
        rotate: 45,
        scale: 1.08,
        duration: 0.45,
        ease: 'back.out(1.7)',
      });

      // OUVERTURE DE LA LIGNE

      gsap.fromTo(
        line,
        {
          scaleX: 0,
          transformOrigin: 'left center',
        },
        {
          scaleX: 1,
          duration: 0.7,
          ease: 'power4.inOut',
        },
      );

      // APPARITION DE LA RÉPONSE

      gsap.fromTo(
        answerElement,
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
        },
      );
    } else {
      // FERMETURE DE L'ICÔNE

      gsap.to(icon, {
        rotate: 0,
        scale: 1,
        duration: 0.35,
        ease: 'power3.inOut',
      });

      // FERMETURE DE LA LIGNE

      gsap.to(line, {
        scaleX: 0,
        transformOrigin: 'right center',
        duration: 0.45,
        ease: 'power4.inOut',
      });

      // DISPARITION DE LA RÉPONSE

      gsap.to(answerElement, {
        y: 10,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
      });
    }
  };

  return { handleChange };
}
