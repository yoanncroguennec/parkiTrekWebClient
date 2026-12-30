import Image from 'next/image';
import { Box } from '@mui/material';

import {
  backgroundImageStyle,
  GalleryBackground,
  GalleryOverlay,
} from './Background.Styles';

type BackgroundProps = {
  current: {
    src: string;
    alt: string;
  };
  active: number;
};

export default function Background({ current, active }: BackgroundProps) {
  return (
    <>
      <GalleryBackground>
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          priority={active === 0}
          sizes="100vw"
          quality={90}
          style={backgroundImageStyle}
        />
      </GalleryBackground>

      <GalleryOverlay aria-hidden="true" />

      <Box
        className="gallery-transition-overlay"
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          bgcolor: '#000',
          opacity: 0,
          pointerEvents: 'none',
        }}
      />
    </>
  );
}
