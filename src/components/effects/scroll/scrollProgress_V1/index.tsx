'use client';

import { RefObject } from 'react';
// HOOKS
import { useScrollProgress_V1 } from './hooks/useScrollProgress_V1';
// STYLES
import {
  ScrollProgressFill,
  ScrollProgressTrack,
} from './ScrollProgress_V1.Styles';

type Props = {
  scrollProgressBgColor: string;
  trigger?: RefObject<HTMLElement | HTMLDivElement | null>;
};

export default function ScrollProgress_V1({
  scrollProgressBgColor,
  trigger,
}: Props) {
  useScrollProgress_V1({ trigger });

  return (
    <ScrollProgressTrack>
      <ScrollProgressFill
        scrollProgressBgColor={scrollProgressBgColor}
        className="scroll-progress-fill"
      />
    </ScrollProgressTrack>
  );
}
