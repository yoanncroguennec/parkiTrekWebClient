'use client';

import { RefObject, useLayoutEffect } from 'react';

import gsap from 'gsap';

import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface UseFAQAnimationsProps {
  sectionRef: RefObject<HTMLElement | null>;

  titleRef: RefObject<HTMLHeadingElement | null>;

  categoriesRef: RefObject<HTMLDivElement | null>;
}

export function useFAQAnimations({
  sectionRef,
  titleRef,
  categoriesRef,
}: UseFAQAnimationsProps) {
  useLayoutEffect(() => {
    const section = sectionRef.current;

    const title = titleRef.current;

    const categories = categoriesRef.current;

    if (!section || !title || !categories) {
      return;
    }

    const ctx = gsap.context(() => {
      /*
      ==========================================================
      TITLE
      ==========================================================
      */

      // const titleSplit = SplitText.create(title, {
      //   type: "lines",

      //   mask: "lines",

      //   autoSplit: true,

      //   aria: "auto",

      //   onSplit(self) {
      //     return gsap.from(self.lines, {
      //       yPercent: 110,

      //       opacity: 0,

      //       duration: 1.1,

      //       stagger: 0.12,

      //       ease: "power4.out",

      //       scrollTrigger: {
      //         trigger: section,

      //         start: "top 75%",

      //         once: true,
      //       },
      //     });
      //   },
      // });

      /*
      ==========================================================
      CATEGORIES
      ==========================================================
      */

      const categoryElements = categories.querySelectorAll<HTMLElement>(
        '[data-faq-category]',
      );

      categoryElements.forEach((category) => {
        const number = category.querySelector('[data-category-number]');

        const content = category.querySelector('[data-category-content]');

        const image = category.querySelector('[data-category-image]');

        const questions = category.querySelector('[data-category-questions]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: category,

            start: 'top 82%',

            once: true,
          },
        });

        /*
          ======================================================
          CATEGORY
          ======================================================
          */

        tl.fromTo(
          category,
          {
            opacity: 0,

            y: 80,
          },
          {
            opacity: 1,

            y: 0,

            duration: 1,

            ease: 'power4.out',
          },
        );

        /*
          ======================================================
          NUMBER
          ======================================================
          */

        if (number) {
          tl.from(
            number,
            {
              x: -30,

              opacity: 0,

              duration: 0.6,

              ease: 'power3.out',
            },
            '-=0.7',
          );
        }

        /*
          ======================================================
          CONTENT
          ======================================================
          */

        if (content) {
          tl.from(
            content,
            {
              x: 40,

              opacity: 0,

              duration: 0.8,

              ease: 'power4.out',
            },
            '-=0.7',
          );
        }

        /*
          ======================================================
          IMAGE
          ======================================================
          */

        if (image) {
          tl.fromTo(
            image,
            {
              clipPath: 'inset(100% 0 0 0)',

              scale: 1.1,
            },
            {
              clipPath: 'inset(0% 0 0 0)',

              scale: 1,

              duration: 1.1,

              ease: 'power4.inOut',
            },
            '-=0.9',
          );
        }

        /*
          ======================================================
          QUESTIONS
          
          IMPORTANT :
          Pas de opacity: 0.
          
          MUI doit pouvoir afficher normalement
          les AccordionSummary.
          ======================================================
          */

        if (questions) {
          tl.from(
            questions,
            {
              y: 25,

              duration: 0.7,

              ease: 'power3.out',
            },
            '-=0.45',
          );
        }
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [sectionRef, titleRef, categoriesRef]);
}
