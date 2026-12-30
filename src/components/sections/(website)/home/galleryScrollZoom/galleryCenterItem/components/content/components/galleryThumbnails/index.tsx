'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { Box } from '@mui/material';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

import { slides } from '../../../../data/gallery.data';

import {
  GREEN,
  GalleryArrow,
  GalleryPreviousArrow,
  GallerySlideCounter,
  GalleryThumbnail,
  GalleryThumbnailsContainer,
} from './GalleryThumbnails.Styles';

const AUTOPLAY_DELAY = 7000;

type NavigationCTAProps = {
  current: {
    number: string;
    category: string;
  };
  active: number;
  onNavigate: (index: number) => void;
};

export default function GalleryThumbnails({
  current,
  active,
  onNavigate,
}: NavigationCTAProps) {
  useEffect(() => {
    if (slides.length < 2) return;

    const timer = window.setInterval(() => {
      onNavigate((active + 1) % slides.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [active, onNavigate]);

  if (!current) return null;

  const goTo = (direction: number) => {
    onNavigate((active + direction + slides.length) % slides.length);
  };

  return (
    <>
      <GalleryThumbnailsContainer>
        <GalleryPreviousArrow
          type="button"
          onClick={() => goTo(-1)}
          aria-label="Photo précédente"
          disabled={slides.length < 2}
        >
          <FiArrowLeft size={17} />
        </GalleryPreviousArrow>

        {slides.map((slide, index) => (
          <GalleryThumbnail
            key={slide.src}
            component="button"
            type="button"
            active={active === index}
            onClick={() => onNavigate(index)}
            aria-label={`Afficher la photo ${index + 1} : ${slide.category}`}
            aria-pressed={active === index}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              sizes="(max-width: 600px) 88px, 150px"
              style={{ objectFit: 'cover' }}
            />
          </GalleryThumbnail>
        ))}

        <GalleryArrow
          type="button"
          onClick={() => goTo(1)}
          aria-label="Photo suivante"
          disabled={slides.length < 2}
        >
          <FiArrowRight size={17} />
        </GalleryArrow>
      </GalleryThumbnailsContainer>

      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          margin: '20px 0',
        }}
      >
        <GallerySlideCounter aria-live="polite" aria-atomic="true">
          {current.number}{' '}
          <Box
            component="span"
            sx={{
              color: GREEN,
              fontSize: '28px',
              fontWeight: 700,
            }}
          >
            / {String(slides.length).padStart(2, '0')}
          </Box>
        </GallerySlideCounter>
      </Box>
    </>
  );
}
