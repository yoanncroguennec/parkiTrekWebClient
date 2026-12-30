'use client';

import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

interface UseHeroTypographyAnimationProps {
  heroRef: RefObject<HTMLDivElement | null>;
  textEyebrowRef: RefObject<HTMLParagraphElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  textDescriptionRef: RefObject<HTMLParagraphElement | null>;
  textScrollRef: RefObject<HTMLSpanElement | null>;
}

export function useHeroTypographyAnimation({
  heroRef,
  textEyebrowRef,
  titleRef,
  textDescriptionRef,
  textScrollRef,
}: UseHeroTypographyAnimationProps) {
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const textEyebrow = textEyebrowRef.current;
    const title = titleRef.current;
    const textDescription = textDescriptionRef.current;
    const textScroll = textScrollRef.current;

    if (!hero || !textEyebrow || !title || !textDescription || !textScroll) {
      return;
    }

    const ctx = gsap.context(() => {
      // Split typography
      const eyebrowSplit = new SplitType(textEyebrow, {
        types: 'chars',
      });

      const titleSplit = new SplitType(title, {
        types: 'chars',
      });

      const eyebrowChars = eyebrowSplit.chars ?? [];
      const titleChars = titleSplit.chars ?? [];

      const descriptionLines = textDescription.querySelectorAll(
        '.description-line > span',
      );

      // Initial states
      gsap.set(eyebrowChars, {
        opacity: 1,
        y: 0,
        letterSpacing: '0.15em',
      });

      gsap.set(titleChars, {
        display: 'inline-block',
        transformPerspective: 600,
        transformOrigin: '50% 50% -20px',
        rotationX: 0,
        backfaceVisibility: 'hidden',
        willChange: 'transform, opacity',
      });

      gsap.set(descriptionLines, {
        yPercent: 0,
        opacity: 1,
      });

      gsap.set(textScroll, {
        y: 0,
        opacity: 1,
      });

      // Scroll timeline
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // 1. Eyebrow
      timeline.to(
        eyebrowChars,
        {
          opacity: 0,
          y: 15,
          letterSpacing: '0.35em',
          stagger: {
            each: 0.008,
            from: 'start',
          },
          ease: 'none',
        },
        0,
      );

      // 2. Title 3D rotation
      timeline.to(
        titleChars,
        {
          rotationX: -90,
          y: -25,
          autoAlpha: 0,
          stagger: {
            each: 0.025,
            from: 'start',
          },
          ease: 'none',
        },
        0.15,
      );

      // 3. Description
      timeline.to(
        descriptionLines,
        {
          yPercent: 110,
          opacity: 0,
          stagger: 0.06,
          ease: 'power2.in',
        },
        0.1,
      );

      // 4. Scroll indicator
      timeline.to(
        textScroll,
        {
          y: 25,
          opacity: 0,
          ease: 'none',
        },
        0.2,
      );
    }, hero);

    return () => {
      ctx.revert();
    };
  }, [heroRef, textEyebrowRef, titleRef, textDescriptionRef, textScrollRef]);
}
