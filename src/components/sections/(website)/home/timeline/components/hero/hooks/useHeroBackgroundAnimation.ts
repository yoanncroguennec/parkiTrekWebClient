'use client';

import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';

import gsap from 'gsap';

const BACKGROUND_IMAGES = [
  '/assets/imgs/home/timeline/hero/bg01.jpg',
  '/assets/imgs/home/timeline/hero/bg02.jpg',
  '/assets/imgs/home/timeline/hero/bg03.avif',
];

interface UseHeroBackgroundAnimationProps {
  firstImageRef: RefObject<HTMLDivElement | null>;
  secondImageRef: RefObject<HTMLDivElement | null>;
}

export function useHeroBackgroundAnimation({
  firstImageRef,
  secondImageRef,
}: UseHeroBackgroundAnimationProps) {
  useLayoutEffect(() => {
    const layers = [firstImageRef.current, secondImageRef.current];

    if (layers.some((layer) => !layer)) return;

    const [first, second] = layers as [HTMLDivElement, HTMLDivElement];

    let index = 0;
    let activeLayer = 0;
    let timer: gsap.core.Tween;

    // Préchargement des images
    BACKGROUND_IMAGES.forEach((src) => {
      const image = new Image();
      image.src = src;
    });

    gsap.set(first, {
      backgroundImage: `url("${BACKGROUND_IMAGES[0]}")`,
      opacity: 1,
    });

    gsap.set(second, {
      backgroundImage: `url("${BACKGROUND_IMAGES[1]}")`,
      opacity: 0,
    });

    const cycle = () => {
      const current = layers[activeLayer]!;
      const next = layers[1 - activeLayer]!;

      index = (index + 1) % BACKGROUND_IMAGES.length;

      gsap.set(next, {
        backgroundImage: `url("${BACKGROUND_IMAGES[index]}")`,
      });

      gsap.to(next, {
        opacity: 1,
        duration: 2,
        ease: 'power2.inOut',
      });

      gsap.to(current, {
        opacity: 0,
        duration: 2,
        ease: 'power2.inOut',
      });

      activeLayer = 1 - activeLayer;

      timer = gsap.delayedCall(5, cycle);
    };

    timer = gsap.delayedCall(5, cycle);

    return () => {
      timer.kill();
      gsap.killTweensOf(layers);
    };
  }, [firstImageRef, secondImageRef]);
}
