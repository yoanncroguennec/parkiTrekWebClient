'use client';

import { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// ANIMATIONS
import { animateGalleryPhotos, animateGalleryZoom } from '../animations';

// Enregistre les plugins GSAP.
gsap.registerPlugin(ScrollTrigger, useGSAP);

interface UseGalleryZoomGsapProps {
  sectionRef: RefObject<HTMLElement | null>;
  imageRef: RefObject<HTMLElement | null>;
}

export function useGalleryZoomGsap({
  sectionRef,
  imageRef,
}: UseGalleryZoomGsapProps) {
  useGSAP(
    () => {
      // Récupère les éléments HTML.
      const section = sectionRef.current;
      const image = imageRef.current;

      // Arrête l'exécution si les éléments sont absents.
      if (!section || !image) return;

      // Crée une timeline qui synchronise les deux animations.
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=250%',
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // Ajoute la disparition des photos.
      timeline.add(animateGalleryPhotos(section), 0);

      // Ajoute l'agrandissement du conteneur central.
      timeline.add(animateGalleryZoom(image), 0);
    },
    {
      // Limite le contexte GSAP à la section.
      scope: sectionRef,

      // Nettoie et recrée les animations si nécessaire.
      dependencies: [sectionRef, imageRef],
      revertOnUpdate: true,
    },
  );
}
