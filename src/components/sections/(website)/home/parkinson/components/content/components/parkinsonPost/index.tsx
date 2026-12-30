'use client';

import { useRef } from 'react';

// HOOKS
import { useParkinsonPostAnimation, useParkinsonPostParallax } from './hooks';

// STYLES
import {
  PostRoot,
  BackgroundGrid,
  GreenGlow,
  PostPaper,
  PaperMaterial,
  GreenSlice,
} from './ParkinsonPost.Styles';

// COMPONENTS
import { PostContent } from './components';

export default function ParkinsonPost() {
  const root = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useParkinsonPostAnimation({
    rootRef: root,
    paperRef: paper,
    titleRef: title,
    glowRef: glow,
  });

  const { handleMove, handleLeave } = useParkinsonPostParallax({
    rootRef: root,
    paperRef: paper,
    titleRef: title,
    glowRef: glow,
  });

  return (
    <PostRoot
      ref={root}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      component="section"
    >
      <BackgroundGrid aria-hidden="true" />

      <GreenGlow ref={glow} aria-hidden="true" />

      <PostPaper ref={paper}>
        <PaperMaterial aria-hidden="true" />

        <GreenSlice aria-hidden="true" />

        <PostContent titleRef={title} />
      </PostPaper>
    </PostRoot>
  );
}
