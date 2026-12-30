'use client';

import { useRef } from 'react';
import gsap from 'gsap';

export function useFAQCategoryImageAnimation() {
  const imageRef = useRef<HTMLDivElement | null>(null);
  const imageInnerRef = useRef<HTMLImageElement | null>(null);
  const arrowRef = useRef<HTMLDivElement | null>(null);

  const handleMouseEnter = () => {
    if (imageInnerRef.current) {
      gsap.to(imageInnerRef.current, {
        scale: 1.06,
        duration: 1.2,
        ease: 'power3.out',
      });
    }

    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        rotate: 45,
        scale: 1.08,
        duration: 0.5,
        ease: 'back.out(1.7)',
      });
    }
  };

  const handleMouseLeave = () => {
    if (imageInnerRef.current) {
      gsap.to(imageInnerRef.current, {
        scale: 1,
        duration: 1.2,
        ease: 'power3.out',
      });
    }

    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        rotate: 0,
        scale: 1,
        duration: 0.45,
        ease: 'power3.inOut',
      });
    }
  };

  return {
    imageRef,
    imageInnerRef,
    arrowRef,
    handleMouseEnter,
    handleMouseLeave,
  };
}
