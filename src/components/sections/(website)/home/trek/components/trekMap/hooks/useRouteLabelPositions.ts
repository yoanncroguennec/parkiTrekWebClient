'use client';

import { useLayoutEffect, useState } from 'react';

import type { RefObject } from 'react';

import type { CountryMap } from '../data/TrekMap.data';

export type Position = {
  x: number;
  y: number;
};

export type RouteLabelsPosition = {
  start: Position | null;
  end: Position | null;
};

type UseRouteLabelPositionsProps = {
  currentCountry: CountryMap;
  containerRef: RefObject<HTMLDivElement | null>;
  svgRef: RefObject<SVGSVGElement | null>;
};

export default function useRouteLabelPositions({
  currentCountry,
  containerRef,
  svgRef,
}: UseRouteLabelPositionsProps): RouteLabelsPosition {
  const [routeLabels, setRouteLabels] = useState<RouteLabelsPosition>({
    start: null,
    end: null,
  });

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const container = containerRef.current;

    if (!svg || !container) {
      setRouteLabels({ start: null, end: null });
      return;
    }

    const updateRouteLabels = () => {
      const points = currentCountry.trekRoutes?.[0]?.routePoints;
      const matrix = svg.getScreenCTM();

      if (!points?.length || !matrix) {
        setRouteLabels({ start: null, end: null });
        return;
      }

      const containerRect = container.getBoundingClientRect();

      const toPosition = (point: (typeof points)[number]): Position => {
        const screenPoint = new DOMPoint(point.cx, point.cy).matrixTransform(
          matrix,
        );

        return {
          x: screenPoint.x - containerRect.left,
          y: screenPoint.y - containerRect.top,
        };
      };

      setRouteLabels({
        start: toPosition(points[0]),
        end: toPosition(points[points.length - 1]),
      });
    };

    updateRouteLabels();

    const observer = new ResizeObserver(updateRouteLabels);
    observer.observe(container);

    window.addEventListener('resize', updateRouteLabels);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateRouteLabels);
    };
  }, [currentCountry.id, currentCountry.trekRoutes, containerRef, svgRef]);

  return routeLabels;
}
