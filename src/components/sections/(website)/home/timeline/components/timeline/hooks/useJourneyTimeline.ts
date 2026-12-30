'use client';

import { RefObject, useLayoutEffect, useRef } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseJourneyTimelineProps {
  timelineRef: RefObject<HTMLDivElement | null>;
}

export function useJourneyTimeline({ timelineRef }: UseJourneyTimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!timelineRef.current || !trackRef.current) {
      return;
    }

    const section = timelineRef.current;

    const track = trackRef.current;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('.timeline-panel');

      const images = gsap.utils.toArray<HTMLElement>('.timeline-image');

      const cards = gsap.utils.toArray<HTMLElement>('.timeline-content');

      const numbers = gsap.utils.toArray<HTMLElement>('.timeline-number');

      const dots = gsap.utils.toArray<HTMLElement>('.timeline-dot');

      /* ===================================================
         INITIAL
      =================================================== */

      gsap.set(images, {
        // scale: 1.18,
        opacity: 0,
        y: 60,
      });

      gsap.set(cards, {
        opacity: 0,
        y: 60,
      });

      gsap.set(numbers, {
        opacity: 0,
        y: 60,
      });

      /* ===================================================
         DISTANCE
      =================================================== */

      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      /* ===================================================
         HORIZONTAL
      =================================================== */

      const horizontalTween = gsap.to(track, {
        x: () => -getDistance(),

        ease: 'none',

        scrollTrigger: {
          trigger: section,

          start: 'top top',

          end: () => `+=${getDistance()}`,

          pin: true,

          scrub: 1,

          invalidateOnRefresh: true,

          onUpdate: (self) => {
            if (progressRef.current) {
              gsap.set(progressRef.current, {
                scaleX: self.progress,
              });
            }
          },
        },
      });

      /* ===================================================
         PANELS
      =================================================== */

      panels.forEach((panel, index) => {
        const image = images[index];

        const card = cards[index];

        const number = numbers[index];

        const dot = dots[index];

        /* =================================================
             IMAGE ENTER
          ================================================= */

        if (image) {
          gsap.to(image, {
            // scale: 1,
            opacity: 1,

            y: 0,
            ease: 'none',

            scrollTrigger: {
              trigger: panel,

              containerAnimation: horizontalTween,

              start: 'left right',

              end: 'center center',

              scrub: true,
            },
          });

          /* ===============================================
               IMAGE EXIT
            =============================================== */

          gsap.to(image, {
            // scale: 1.1,

            ease: 'none',

            scrollTrigger: {
              trigger: panel,

              containerAnimation: horizontalTween,

              start: 'center center',

              end: 'right left',

              scrub: true,
            },
          });
        }

        /* =================================================
             CARD
          ================================================= */

        if (card) {
          gsap.to(card, {
            opacity: 1,

            y: 0,

            ease: 'power3.out',

            scrollTrigger: {
              trigger: panel,

              containerAnimation: horizontalTween,

              start: 'center 75%',

              end: 'center 45%',

              scrub: true,
            },
          });
        }

        /* =================================================
             NUMBER
          ================================================= */

        if (number) {
          gsap.to(number, {
            opacity: 1,

            y: 0,
            // scale: 1,

            ease: 'none',

            scrollTrigger: {
              trigger: panel,

              containerAnimation: horizontalTween,

              start: 'center 75%',

              end: 'center 40%',

              scrub: true,
            },
          });
        }

        /* =================================================
             DOT
          ================================================= */

        if (dot) {
          gsap.to(dot, {
            scale: 1.45,

            boxShadow:
              '0 0 0 8px rgba(114,200,137,.13), 0 0 30px rgba(114,200,137,.55)',

            ease: 'power2.out',

            scrollTrigger: {
              trigger: panel,

              containerAnimation: horizontalTween,

              start: 'center 65%',

              end: 'center 45%',

              scrub: true,
            },
          });
        }
      });

      ScrollTrigger.refresh();
    }, section);

    return () => {
      ctx.revert();
    };
  }, [timelineRef]);

  return {
    trackRef,
    progressRef,
  };
}
