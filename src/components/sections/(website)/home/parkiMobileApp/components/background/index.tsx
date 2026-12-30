'use client';

import type { RefObject } from 'react';

// STYLES
import {
  BackgroundContainer,
  Brush,
  GreenGlow,
  Mountain,
  Orbit,
  PinkGlow,
} from './Background.Styles';

interface BackgroundProps {
  brushRef: RefObject<HTMLDivElement | null>;
  orbitRef: RefObject<HTMLDivElement | null>;
  mountainRef: RefObject<HTMLDivElement | null>;
}

export default function Background({
  brushRef,
  orbitRef,
  mountainRef,
}: BackgroundProps) {
  return (
    <BackgroundContainer>
      <GreenGlow />

      <PinkGlow />

      <Brush ref={brushRef} />

      <Orbit ref={orbitRef} />

      <Mountain ref={mountainRef} />
    </BackgroundContainer>
  );
}
