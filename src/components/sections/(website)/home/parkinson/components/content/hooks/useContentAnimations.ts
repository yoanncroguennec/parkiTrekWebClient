'use client';

import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseContentAnimationsProps {
  containerRef: RefObject<HTMLDivElement | null>;
}

export function useContentAnimations({
  containerRef,
}: UseContentAnimationsProps) {
  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const ctx = gsap.context(() => {
      const quote = container.querySelector('.content-quote');
      const label = container.querySelector('.content-label');
      const title = container.querySelector('.content-title');
      const paragraphs = container.querySelectorAll('.content-paragraph');
      const highlightedWords = container.querySelectorAll(
        '.content-highlighted-word',
      );
      const button = container.querySelector('.content-button');

      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
      });

      // Citation flottante
      if (quote) {
        timeline.fromTo(
          quote,
          {
            autoAlpha: 0,
            y: -35,
            rotation: 8,
          },
          {
            autoAlpha: 1,
            y: 0,
            rotation: 4,
            duration: 0.8,
          },
          0,
        );
      }

      // Label
      if (label) {
        timeline.fromTo(
          label,
          {
            autoAlpha: 0,
            x: -35,
          },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.6,
          },
          0.15,
        );
      }

      // Titre
      if (title) {
        timeline.fromTo(
          title,
          {
            autoAlpha: 0,
            y: 45,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
          },
          0.3,
        );
      }

      // Paragraphes
      if (paragraphs.length) {
        timeline.fromTo(
          paragraphs,
          {
            autoAlpha: 0,
            y: 25,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.2,
          },
          0.55,
        );
      }

      // Mots mis en évidence
      if (highlightedWords.length) {
        timeline.fromTo(
          highlightedWords,
          {
            autoAlpha: 0,
            y: 10,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.08,
          },
          0.9,
        );
      }

      // Bouton
      if (button) {
        timeline.fromTo(
          button,
          {
            autoAlpha: 0,
            y: 20,
            scale: 0.96,
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
          },
          1.1,
        );
      }
    }, container);

    return () => ctx.revert();
  }, [containerRef]);
}
