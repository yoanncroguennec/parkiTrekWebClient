import france from '@svg-maps/france.regions';
import germany from '@svg-maps/germany';
import italy from '@svg-maps/italy';
import spain from '@svg-maps/spain';

export type Region = {
  id: string;
  name: string;
  path: string;
};

export type TrekRoute = {
  route: string;
  routePoints: {
    cx: number;
    cy: number;
    r: number;
  }[];
};

export type CountryMap = {
  id: string;
  name: string;
  backgroundCountryFlagMapGlow: string;
  viewBox: string;
  locations: Region[];
  trekRoutes?: TrekRoute[];
};

export const countries: CountryMap[] = [
  {
    id: 'france',
    name: 'FRANCE',
    backgroundCountryFlagMapGlow:
      'linear-gradient(to right, #0055A4 0%, #0055A4 33.33%, #FFFFFF 33.33%, #FFFFFF 66.66%, #EF4135 66.66%, #EF4135 100%)',
    viewBox: france.viewBox,
    locations: france.locations as Region[],
    trekRoutes: [
      {
        route: `
  M295 450
  C280 410 268 374 282 338
  C295 304 307 280 295 245
  C282 211 298 185 324 157
  C340 140 345 116 337 91
  C331 72 340 54 352 37
`,
        routePoints: [
          { cx: 295, cy: 450, r: 7 },
          { cx: 282, cy: 338, r: 7 },
          { cx: 295, cy: 245, r: 7 },
          { cx: 324, cy: 157, r: 7 },
          { cx: 352, cy: 37, r: 8 },
        ],
      },
    ],
  },
  {
    id: 'germany',
    name: 'ALLEMAGNE',
    backgroundCountryFlagMapGlow:
      'linear-gradient(to bottom, #000000 0%, #000000 33.33%, #DD0000 33.33%, #DD0000 66.66%, #FFCE00 66.66%, #FFCE00 100%)',
    viewBox: germany.viewBox,
    locations: germany.locations as Region[],
  },
  {
    id: 'italy',
    name: 'ITALIE',
    backgroundCountryFlagMapGlow:
      'linear-gradient(to right, #009246 0%, #009246 33.33%, #FFFFFF 33.33%, #FFFFFF 66.66%, #CE2B37 66.66%, #CE2B37 100%)',
    viewBox: italy.viewBox,
    locations: italy.locations as Region[],
  },
  {
    id: 'spain',
    name: 'ESPAGNE',
    backgroundCountryFlagMapGlow:
      'linear-gradient(to bottom, #AA151B 0%, #AA151B 25%, #F1BF00 25%, #F1BF00 75%, #AA151B 75%, #AA151B 100%)',
    viewBox: spain.viewBox,
    locations: spain.locations as Region[],
  },
];

/* =======================================================
   COLORS
======================================================= */

export const DEFAULT_REGION_COLORS = [
  '#D5C9EC',
  '#BFE3D0',
  '#C9DFEA',
  '#EAC5D0',
  '#CECFEA',
  '#D5E5B8',
];
