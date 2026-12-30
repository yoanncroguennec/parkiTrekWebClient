'use client';

import { useRef } from 'react';

import { Map, MapGlow, MapContainer } from './TrekMap.Styles';

import { type CountryMap } from './data/TrekMap.data';

import { CountrySvg, RegionTooltip, RouteLabels } from './components';

import {
  useRouteLabelPositions,
  useRegionAnimation,
  useRegionHover,
} from './hooks';

type TrekMapProps = {
  currentCountry: CountryMap;
};

export default function TrekMap({ currentCountry }: TrekMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const regions = currentCountry.locations;

  // Hooks
  const routeLabels = useRouteLabelPositions({
    currentCountry,
    containerRef,
    svgRef,
  });

  useRegionAnimation({
    countryId: currentCountry.id,
    containerRef,
    svgRef,
  });

  const { activeRegion, handleEnter, handleLeave } = useRegionHover({
    countryId: currentCountry.id,
    svgRef,
  });

  // Active region
  const activeRegionName =
    activeRegion?.countryId === currentCountry.id
      ? regions.find((region) => region.id === activeRegion.regionId)?.name
      : undefined;

  // Render
  return (
    <Map>
      <MapGlow
        backgroundCountryFlagMapGlow={
          currentCountry.backgroundCountryFlagMapGlow
        }
      />

      <MapContainer ref={containerRef}>
        <RegionTooltip activeRegionName={activeRegionName} />

        <CountrySvg
          currentCountry={currentCountry}
          regions={regions}
          svgRef={svgRef}
          handleEnter={handleEnter}
          handleLeave={handleLeave}
          onSelectRegion={(regionName) => alert(regionName)}
        />

        <RouteLabels routeLabels={routeLabels} />
      </MapContainer>
    </Map>
  );
}
