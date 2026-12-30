// Gère le déplacement du papier, du titre et du halo au survol, puis leur retour à la position initiale.
'use client';

import { useCallback } from 'react';
import type { MouseEvent } from 'react';
import type { RefObject } from 'react';

import gsap from 'gsap';

interface UseParkinsonPostParallaxProps {
  rootRef: RefObject<HTMLDivElement | null>;
  paperRef: RefObject<HTMLDivElement | null>;
  titleRef: RefObject<HTMLDivElement | null>;
  glowRef: RefObject<HTMLDivElement | null>;
}

export function useParkinsonPostParallax({
  rootRef,
  paperRef,
  titleRef,
  glowRef,
}: UseParkinsonPostParallaxProps) {
  const handleMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const root = rootRef.current;

      if (!root) return;

      const rect = root.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      gsap.to(paperRef.current, {
        x: x * 14,
        y: y * 14,
        rotateY: x * 5,
        rotateX: -y * 5,
        duration: 0.7,
        ease: 'power3.out',
        overwrite: 'auto',
      });

      gsap.to(titleRef.current, {
        x: x * -18,
        y: y * -12,
        duration: 0.8,
        ease: 'power3.out',
        overwrite: 'auto',
      });

      gsap.to(glowRef.current, {
        x: x * 100,
        y: y * 80,
        duration: 1,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    },
    [rootRef, paperRef, titleRef, glowRef],
  );

  const handleLeave = useCallback(() => {
    gsap.to(paperRef.current, {
      x: 0,
      y: 0,
      rotateY: 0,
      rotateX: 0,
      duration: 1,
      ease: 'power4.out',
      overwrite: 'auto',
    });

    gsap.to(titleRef.current, {
      x: 0,
      y: 0,
      duration: 1,
      ease: 'power4.out',
      overwrite: 'auto',
    });

    gsap.to(glowRef.current, {
      x: 0,
      y: 0,
      duration: 1.2,
      ease: 'power4.out',
      overwrite: 'auto',
    });
  }, [paperRef, titleRef, glowRef]);

  return {
    handleMove,
    handleLeave,
  };
}
