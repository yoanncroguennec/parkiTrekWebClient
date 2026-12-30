'use client';

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

type SupportAnimationRefs = {
  sectionRef: RefObject<HTMLElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  subTitleRef: RefObject<HTMLParagraphElement | null>;
  cardContainerRef: RefObject<HTMLDivElement | null>;
  cardsRef: RefObject<(HTMLDivElement | null)[]>;
  solidarityRef: RefObject<HTMLParagraphElement | null>;
};

export function useSupportAnimation({
  sectionRef,
  titleRef,
  subTitleRef,
  cardContainerRef,
  cardsRef,
  solidarityRef,
}: SupportAnimationRefs) {
  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subTitle = subTitleRef.current;
    const solidarity = solidarityRef.current;
    const cardContainer = cardContainerRef.current;

    const cardElements = cardsRef.current.filter(
      (element): element is HTMLDivElement => element !== null,
    );

    if (
      !section ||
      !title ||
      !subTitle ||
      !cardContainer ||
      !solidarity ||
      cardElements.length !== 3
    ) {
      return;
    }

    /* -------------------------------------------------------------- */
    /* LENIS                                                          */
    /* -------------------------------------------------------------- */

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
    });

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on('scroll', handleLenisScroll);
    gsap.ticker.add(ticker);

    /* -------------------------------------------------------------- */
    /* GSAP                                                           */
    /* -------------------------------------------------------------- */

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* DESKTOP */

      mm.add('(min-width: 1000px)', () => {
        gsap.set(title, {
          y: 40,
          opacity: 0,
        });

        gsap.set(subTitle, {
          y: 20,
          opacity: 0,
        });

        gsap.set(solidarity, {
          autoAlpha: 0,
          y: 15,
          scale: 0.95,
          transformOrigin: 'right center',
        });

        gsap.set(cardContainer, {
          width: '75%',
          gap: 0,
        });

        gsap.set(cardElements, {
          rotationY: 0,
          rotationZ: 0,
          y: 0,
          transformOrigin: 'center center',
        });

        gsap.set(cardElements[0], {
          borderRadius: '20px 0 0 20px',
        });

        gsap.set(cardElements[1], {
          borderRadius: 0,
        });

        gsap.set(cardElements[2], {
          borderRadius: '0 20px 20px 0',
        });

        const timeline = gsap.timeline({
          defaults: {
            ease: 'power3.inOut',
          },

          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${window.innerHeight * 3.5}`,
            pin: true,
            pinSpacing: true,
            scrub: 1.4,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 01 — Apparition du titre
        timeline.to(
          title,
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
          },
          0,
        );

        // 02 — Apparition du sous-titre
        timeline.to(
          subTitle,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
          },
          0.3,
        );

        // 03 — Réduction de la largeur des cartes
        timeline.to(
          cardContainer,
          {
            width: '60%',
            duration: 1.5,
            ease: 'power2.inOut',
          },
          0,
        );

        // 04 — Pause
        timeline.to({}, { duration: 0.45 });

        // 05 — Séparation des cartes
        timeline.to(
          cardContainer,
          {
            gap: 20,
            duration: 0.8,
            ease: 'power3.out',
          },
          '>',
        );

        // 06 — Arrondissement des cartes
        timeline.to(
          cardElements,
          {
            borderRadius: 20,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.04,
          },
          '<',
        );

        // 07 — Pause
        timeline.to({}, { duration: 0.35 });

        // 08 — Retournement 3D
        timeline.addLabel('flip');

        timeline.to(
          cardElements,
          {
            rotationY: 180,
            duration: 1.4,
            ease: 'power3.inOut',
            stagger: 0.12,
          },
          'flip',
        );

        // Apparition progressive de Solidarité
        timeline.to(
          solidarity,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1.1,
            ease: 'power2.out',
          },
          'flip+=0.25',
        );

        // 09 — Inclinaison de la première carte
        timeline.to(
          cardElements[0],
          {
            y: 30,
            rotationZ: -15,
            duration: 0.9,
            ease: 'power3.inOut',
          },
          '<0.15',
        );

        // 10 — Inclinaison de la troisième carte
        timeline.to(
          cardElements[2],
          {
            y: 30,
            rotationZ: 15,
            duration: 0.9,
            ease: 'power3.inOut',
          },
          '<',
        );
      });

      /* MOBILE ET TABLETTE */

      mm.add('(max-width: 999px)', () => {
        gsap.set(title, {
          clearProps: 'transform',
          opacity: 1,
          y: 0,
        });

        gsap.set(subTitle, {
          clearProps: 'transform',
          opacity: 1,
          y: 0,
        });

        gsap.set(solidarity, {
          autoAlpha: 0,
          clearProps: 'transform',
        });

        gsap.set(cardContainer, {
          clearProps: 'all',
        });

        gsap.set(cardElements, {
          clearProps: 'all',
        });
      });
    }, section);

    /* -------------------------------------------------------------- */
    /* CLEANUP                                                        */
    /* -------------------------------------------------------------- */

    return () => {
      ctx.revert();

      lenis.off('scroll', handleLenisScroll);
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, [
    sectionRef,
    titleRef,
    subTitleRef,
    solidarityRef,
    cardContainerRef,
    cardsRef,
  ]);
}
