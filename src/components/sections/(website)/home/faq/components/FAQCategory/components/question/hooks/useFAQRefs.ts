'use client';

import { useRef } from 'react';

export function useFAQRefs() {
  const iconRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const answerRef = useRef<HTMLDivElement | null>(null);

  return {
    iconRef,
    lineRef,
    answerRef,
  };
}
