'use client';

import { useRef } from 'react';
import { Box } from '@mui/material';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// COMPONENTS
import GalleryCenterItem from './galleryCenterItem';
// DATAS
import { galleryPotos } from './data/galleryZoomImages.data';

// HOOKS
import { useGalleryZoomGsap } from './hooks/useGalleryZoomGsap';

// STYLES
import { ScrollZoomContainer, PhotoCell } from './GallerySection.Styles';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function GalleryScrollZoomSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);

  useGalleryZoomGsap({
    sectionRef,
    imageRef,
  });

  return (
    <ScrollZoomContainer ref={sectionRef}>
      <Box className="gallery-grid">
        {galleryPotos.slice(0, 4).map((src, index) => (
          <PhotoCell className="gallery-photo-cell" key={`photo-${index}`}>
            <Box component="img" src={src} alt={`Photographie ${index + 1}`} />
          </PhotoCell>
        ))}

        <GalleryCenterItem imageRef={imageRef} />

        {galleryPotos.slice(4).map((src, index) => (
          <PhotoCell className="gallery-photo-cell" key={`photo-${index + 4}`}>
            <Box component="img" src={src} alt={`Photographie ${index + 5}`} />
          </PhotoCell>
        ))}
      </Box>
    </ScrollZoomContainer>
  );
}
