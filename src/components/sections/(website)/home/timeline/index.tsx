'use client';

import { useRef } from 'react';
import { Box } from '@mui/material';

import { Hero, Timeline } from './components';
import { useTimelineAnimation } from './hooks/useTimelineAnimation';

export default function HorizontalTimelineSection() {
  const rootRef = useRef<HTMLDivElement>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroBackgroundRef = useRef<HTMLDivElement>(null);

  const timelineRef = useRef<HTMLDivElement>(null);

  useTimelineAnimation({
    rootRef,
    heroRef,
    heroContentRef,
    heroBackgroundRef,
    timelineRef,
  });

  return (
    <Box
      ref={rootRef}
      sx={{
        width: '100%',
        background: '#F4F2EC',
      }}
    >
      <Hero
        heroRef={heroRef}
        contentRef={heroContentRef}
        heroBackgroundRef={heroBackgroundRef}
      />

      <Timeline timelineRef={timelineRef} />
    </Box>
  );
}
