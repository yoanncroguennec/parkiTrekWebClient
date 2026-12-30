'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Box } from '@mui/material';
// STYLES
import { GalleryOrbit } from './Compass.Styles';

gsap.registerPlugin(useGSAP);
export default function Compass() {
  const compass = useRef<HTMLElement | null>(null);

  // Animation de la boussole
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.compass-degree-ring', {
          rotation: 360,
          duration: 150,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });

        gsap.to('.compass-needle', {
          rotation: 3,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '50% 50%',
        });
      });

      return () => media.revert();
    },
    { scope: compass },
  );

  return (
    <GalleryOrbit ref={compass} aria-hidden="true" className="gallery-orbit">
      <Box className="compass-instrument" />
      <Box className="compass-bezel" />

      <Box className="compass-degree-ring" />
      <Box className="compass-major-ticks" />

      <Box className="compass-face" />
      <Box className="compass-rose-ring" />
      <Box className="compass-center-ring" />

      {/* Points cardinaux */}
      <Box component="span" className="compass-cardinal compass-n">
        N
      </Box>
      <Box component="span" className="compass-cardinal compass-e">
        E
      </Box>
      <Box component="span" className="compass-cardinal compass-s">
        S
      </Box>
      <Box component="span" className="compass-cardinal compass-w">
        W
      </Box>

      {/* Points intermédiaires */}
      <Box component="span" className="compass-intercardinal compass-ne">
        NE
      </Box>
      <Box component="span" className="compass-intercardinal compass-se">
        SE
      </Box>
      <Box component="span" className="compass-intercardinal compass-sw">
        SW
      </Box>
      <Box component="span" className="compass-intercardinal compass-nw">
        NW
      </Box>

      {/* Aiguille */}
      <Box className="compass-needle">
        <Box className="compass-needle-north" />
        <Box className="compass-needle-south" />
      </Box>

      <Box className="compass-pivot" />
      <Box className="compass-index" />

      <Box className="compass-caption">
        <Box component="span" className="compass-caption-accent">
          PARKI TREK
        </Box>
        <Box component="span">FIELD NAVIGATION · 48° N</Box>
      </Box>
    </GalleryOrbit>
  );
}
