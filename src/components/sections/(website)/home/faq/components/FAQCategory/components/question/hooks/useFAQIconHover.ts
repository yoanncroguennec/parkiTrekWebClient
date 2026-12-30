'use client';

import type { RefObject } from 'react';
import gsap from 'gsap';

interface UseFAQIconHoverProps {
  iconRef: RefObject<HTMLDivElement | null>;
}

export function useFAQIconHover({ iconRef }: UseFAQIconHoverProps) {
  const handleMouseEnter = () => {
    if (!iconRef.current) return;

    gsap.to(iconRef.current, {
      scale: 1.08,
      duration: 0.3,
      ease: 'power3.out',
    });
  };

  const handleMouseLeave = () => {
    if (!iconRef.current) return;

    gsap.to(iconRef.current, {
      scale: 1,
      duration: 0.3,
      ease: 'power3.out',
    });
  };

  return {
    handleMouseEnter,
    handleMouseLeave,
  };
}
