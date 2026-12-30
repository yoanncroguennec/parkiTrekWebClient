'use client';

import { RefObject, useLayoutEffect } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type UseParkiTrekAnimationProps = {
  rootRef: RefObject<HTMLDivElement | null>;
  introRef: RefObject<HTMLDivElement | null>;
  mainPhoneRef: RefObject<HTMLDivElement | null>;
  secondaryPhoneRef: RefObject<HTMLDivElement | null>;
  featureColumnRef: RefObject<HTMLDivElement | null>;
  mountainRef: RefObject<HTMLDivElement | null>;
  brushRef: RefObject<HTMLDivElement | null>;
  orbitRef: RefObject<HTMLDivElement | null>;
};

export function useParkiTrekAnimation({
  rootRef,
  introRef,
  mainPhoneRef,
  secondaryPhoneRef,
  featureColumnRef,
  mountainRef,
  brushRef,
  orbitRef,
}: UseParkiTrekAnimationProps) {
  useLayoutEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const introElements = introRef.current?.querySelectorAll(
        '.parki-intro-element',
      );

      gsap.from(introElements || [], {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power4.out',

        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      gsap.from(mainPhoneRef.current, {
        y: 120,
        opacity: 0,
        scale: 0.86,
        rotation: 7,
        duration: 1.4,
        ease: 'power4.out',

        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      gsap.from(secondaryPhoneRef.current, {
        x: -100,
        opacity: 0,
        rotation: -12,
        duration: 1.2,
        delay: 0.15,
        ease: 'power4.out',

        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      const cards = featureColumnRef.current?.querySelectorAll(
        '.parki-feature-card',
      );

      gsap.from(cards || [], {
        x: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: featureColumnRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from(mountainRef.current, {
        scale: 1.2,
        opacity: 0,
        duration: 2,
        ease: 'power2.out',

        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from(brushRef.current, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.2,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.to(mainPhoneRef.current, {
        y: -14,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(secondaryPhoneRef.current, {
        y: 12,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.parki-floating-card', {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        ease: 'sine.inOut',
      });

      gsap.to(orbitRef.current, {
        rotation: 360,
        duration: 40,
        repeat: -1,
        ease: 'none',
      });
    }, rootRef);

    return () => ctx.revert();
  }, [
    rootRef,
    introRef,
    mainPhoneRef,
    secondaryPhoneRef,
    featureColumnRef,
    mountainRef,
    brushRef,
    orbitRef,
  ]);
}
