'use client';

import { useRef } from 'react';
// HOOKS
import { useImageIllustrationAnimations } from './hooks/useImageIllustrationAnimations';
// STYLES
import {
  HeroImage,
  ImageFrame,
  ImageHalo,
  ImageMask,
  HeroImageElement,
  ImageLabel,
  ImageLabelIcon,
  ImageLabelText,
} from './ImageIllustration.Styles';

const parkinson = '/assets/imgs/home/parkinson/parkinson.png';

export default function ImageIllustration() {
  const containerRef = useRef<HTMLDivElement>(null);

  useImageIllustrationAnimations({ containerRef });

  return (
    <HeroImage ref={containerRef}>
      <ImageFrame>
        {/* HALO / BORDURE */}
        <ImageHalo />

        {/* IMAGE */}
        <ImageMask>
          <HeroImageElement
            className="hero-illustration-image"
            src={parkinson}
            alt="Personne pratiquant le trek avec Parki Trek"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 48vw"
          />
        </ImageMask>
      </ImageFrame>

      <ImageLabel className="hero-illustration-label">
        <ImageLabelIcon className="hero-illustration-label-icon" />

        <ImageLabelText className="hero-illustration-label-text">
          SE BATTRE / VAINCRE
        </ImageLabelText>
      </ImageLabel>
    </HeroImage>
  );
}
