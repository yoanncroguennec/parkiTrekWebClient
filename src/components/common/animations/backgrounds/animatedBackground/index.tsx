'use client';

import { ReactNode, useRef } from 'react';

import {
  AnimatedBackgroundContainer,
  BackgroundLayer,
  BackgroundLayerAnimated,
  Content,
} from './AnimatedBackground.Styles';

import { useAnimatedBackground } from '@/src/hooks';

interface AnimatedBackgroundProps {
  children: ReactNode;
}

export default function AnimatedBackground({
  children,
}: AnimatedBackgroundProps) {
  const backgroundRef = useRef<HTMLDivElement>(null);

  useAnimatedBackground({ backgroundRef });

  return (
    <AnimatedBackgroundContainer ref={backgroundRef}>
      <BackgroundLayer />

      <BackgroundLayerAnimated className="background-layer-2" />

      <Content>{children}</Content>
    </AnimatedBackgroundContainer>
  );
}
