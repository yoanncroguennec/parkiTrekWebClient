'use client';

import { RefObject } from 'react';

import {
  ProgressBar,
  ProgressFill,
  ScrollIndicator,
  ScrollLine,
} from './Progress.Styles';

interface JourneyProgressProps {
  progressRef: RefObject<HTMLDivElement | null>;
}

export default function JourneyProgress({ progressRef }: JourneyProgressProps) {
  return (
    <>
      <ProgressBar>
        <ProgressFill ref={progressRef} />
      </ProgressBar>

      <ScrollIndicator spacing={2}>
        SCROLLEZ POUR EXPLOREZ
        <ScrollLine />
      </ScrollIndicator>
    </>
  );
}
