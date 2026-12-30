import { FaRegHeart, HiOutlineUserGroup } from '@/src/constants/icons';

// ======================================================
// DONATION STATS
// ======================================================

export const DONATION_STATS = [
  {
    id: 1,
    icon: HiOutlineUserGroup,
    value: '+12 K',
    label: '€ Collectés',
  },
  {
    id: 2,
    icon: FaRegHeart,
    value: '87',
    label: 'Donateurs',
  },
];

// ======================================================
// SECTION TEXT
// ======================================================

export const IMPACT_SECTION_TEXT = {
  heading: 'Ensemble, laissons une empreinte',
  cardTitle: 'Notre impact ensemble',

  quote: {
    firstLine: 'La solidarité est le plus beau',
    secondLine: 'des sommets à gravir ensemble.',
  },
};

// ======================================================
// QUOTE CONFIGURATION
// ======================================================

export interface QuoteLine {
  text: string;
  color: string;
}

export interface QuoteData {
  bgImg: string | null;
  lines: QuoteLine[];
}

export const IMPACT_QUOTE: QuoteData = {
  bgImg: '/assets/imgs/trek-dashboard/explorerScreen/bgMountain.png',
  lines: [
    {
      text: IMPACT_SECTION_TEXT.quote.firstLine,
      color: '#FFF',
    },
    {
      text: IMPACT_SECTION_TEXT.quote.secondLine,
      color: '#F29305',
    },
  ],
};

// ======================================================
// SECTION STYLES
// ======================================================

export const IMPACT_SECTION_STYLES = {
  glassBackground:
    'linear-gradient(135deg, rgba(255,255,255,.55), rgba(255,255,255,.18))',

  glassShadow: `
    0 30px 60px rgba(15,23,42,.15),
    inset 0 1px 1px rgba(255,255,255,.75),
    inset 0 -1px 1px rgba(255,255,255,.1)
  `,

  colors: {
    primary: '#F29305',
    white: '#FFF',
    quote: '#BDBDBD',
  },
};
