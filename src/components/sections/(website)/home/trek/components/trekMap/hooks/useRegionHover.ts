'use client';

import { useCallback, useState } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';

type UseRegionHoverProps = {
  countryId: string;
  svgRef: RefObject<SVGSVGElement | null>;
};

type ActiveRegion = {
  countryId: string;
  regionId: string;
} | null;

export default function useRegionHover({
  countryId,
  svgRef,
}: UseRegionHoverProps) {
  const [activeRegion, setActiveRegion] = useState<ActiveRegion>(null);

  const handleEnter = useCallback(
    (regionId: string) => {
      setActiveRegion({ countryId, regionId });

      const svg = svgRef.current;
      if (!svg) return;

      const paths = svg.querySelectorAll<SVGPathElement>('.country-region');

      paths.forEach((path) => {
        const isActive = path.dataset.region === regionId;

        gsap.to(path, {
          opacity: isActive ? 1 : 0.35,
          scale: isActive ? 1.025 : 1,
          duration: 0.35,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      });
    },
    [countryId, svgRef],
  );

  const handleLeave = useCallback(() => {
    setActiveRegion(null);

    const svg = svgRef.current;
    if (!svg) return;

    const paths = svg.querySelectorAll<SVGPathElement>('.country-region');

    gsap.to(paths, {
      opacity: 1,
      scale: 1,
      duration: 0.35,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }, [svgRef]);

  return {
    activeRegion,
    handleEnter,
    handleLeave,
  };
}
