import type { RefObject } from 'react';

import { RegionSvg, Region, RegionRoute, MapDot } from './CountrySvg.Styles';

import {
  type CountryMap,
  type Region as RegionData,
  DEFAULT_REGION_COLORS,
} from '../../data/TrekMap.data';

type CountrySvgProps = {
  currentCountry: CountryMap;
  regions: RegionData[];
  svgRef: RefObject<SVGSVGElement | null>;
  handleEnter: (regionId: string) => void;
  handleLeave: () => void;
  onSelectRegion: (regionName: string) => void;
};

export default function CountrySvg({
  currentCountry,
  regions,
  svgRef,
  handleEnter,
  handleLeave,
  onSelectRegion,
}: CountrySvgProps) {
  return (
    <RegionSvg
      ref={svgRef}
      viewBox={currentCountry.viewBox}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Carte de ${currentCountry.name}`}
    >
      {regions.map((region, index) => {
        const regionColor =
          DEFAULT_REGION_COLORS[index % DEFAULT_REGION_COLORS.length];

        return (
          <Region
            key={region.id}
            d={region.path}
            data-region={region.id}
            className="country-region"
            fill={regionColor}
            stroke="#111111"
            onClick={() => onSelectRegion(region.name)}
            onMouseEnter={() => handleEnter(region.id)}
            onMouseLeave={handleLeave}
          />
        );
      })}

      {currentCountry.trekRoutes?.map((trekRoute, index) => (
        <g key={`${currentCountry.id}-route-${index}`}>
          <RegionRoute className="country-route" d={trekRoute.route} />

          {trekRoute.routePoints.map((point) => (
            <MapDot
              className="map-dot"
              key={`${point.cx}-${point.cy}`}
              cx={point.cx}
              cy={point.cy}
              r={point.r}
            />
          ))}
        </g>
      ))}
    </RegionSvg>
  );
}
