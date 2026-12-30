'use client';

import { RefObject, useRef } from 'react';
// HOOKS
import { useScrollProgress } from './hooks/useScrollProgress';
// STYLES
import {
  ScrollProgressFill,
  ScrollProgressTrack,
} from './ScrollProgress.Styles';

type Props = {
  trigger?: RefObject<HTMLElement | HTMLDivElement | null>;
};

export default function ScrollProgress({ trigger }: Props) {
  const fillRef = useRef<HTMLDivElement>(null);

  useScrollProgress({
    trigger,
    fill: fillRef,
  });

  return (
    <ScrollProgressTrack>
      <ScrollProgressFill ref={fillRef} />
    </ScrollProgressTrack>
  );
}
