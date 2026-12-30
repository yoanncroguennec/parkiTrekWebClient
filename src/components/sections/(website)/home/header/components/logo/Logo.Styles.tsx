import { Box, styled, Typography } from '@mui/material';

/* =========================================================
   SPLASH CONFIGURATION
========================================================= */

const splashes = [
  {
    id: 1,
    size: [13, 13],
    position: { top: '4%', left: '4%' },
    color: '#72C889',
    radius: '60% 40% 55% 45%',
  },
  {
    id: 2,
    size: [6, 16],
    position: { top: '25%', left: '-2%' },
    color: '#FFF',
    radius: '70% 30% 65% 35%',
  },
  {
    id: 3,
    size: [8, 8],
    position: { top: '-5%', left: '38%' },
    color: '#72C889',
    radius: '50%',
  },
  {
    id: 4,
    size: [17, 6],
    position: { top: '32%', left: '48%' },
    color: '#FFF',
    radius: '70% 30% 30% 70%',
  },
  {
    id: 5,
    size: [5, 5],
    position: { top: '10%', right: '8%' },
    color: '#72C889',
    radius: '50%',
  },
  {
    id: 6,
    size: [9, 14],
    position: { top: '47%', left: '17%' },
    color: '#FFF',
    radius: '40% 60% 70% 30%',
  },
  {
    id: 7,
    size: [18, 7],
    position: { top: '53%', left: '2%' },
    color: '#FFF',
    radius: '80% 20% 25% 75%',
  },
  {
    id: 8,
    size: [7, 7],
    position: { top: '67%', left: '20%' },
    color: '#72C889',
    radius: '50% 35% 65% 40%',
  },
  {
    id: 9,
    size: [12, 5],
    position: { top: '73%', left: '45%' },
    color: '#FFF',
    radius: '80% 20% 60% 40%',
  },
  {
    id: 10,
    size: [8, 18],
    position: { top: '59%', right: '2%' },
    color: '#72C889',
    radius: '30% 70% 40% 60%',
  },
  {
    id: 11,
    size: [15, 9],
    position: { top: '82%', right: '14%' },
    color: '#FFF',
    radius: '65% 35% 45% 55%',
  },
  {
    id: 12,
    size: [5, 5],
    position: { top: '61%', right: '25%' },
    color: '#72C889',
    radius: '50%',
  },
];

/* =========================================================
   LOGO CONTAINER
========================================================= */

export const LogoContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  display: 'inline-flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  lineHeight: 0.8,
  transform: 'rotate(-3deg) scale(.75)',
  transformOrigin: 'center',
  marginBottom: 10,
  overflow: 'visible',

  [theme.breakpoints.up('md')]: {
    transform: 'rotate(-3deg) scale(1)',
    transformOrigin: 'left center',
    marginBottom: 18,
  },

  /* TEXT */

  '& .paint-text': {
    position: 'relative',
    zIndex: 5,
    opacity: 0,
    willChange: 'transform, opacity, filter',
  },

  '& .paint-parki': {
    marginBottom: 22,

    [theme.breakpoints.up('md')]: {
      marginBottom: 30,
    },
  },

  '& .paint-trek': {
    marginTop: 4,

    [theme.breakpoints.up('md')]: {
      marginTop: 8,
    },
  },

  /* SPLASHES */

  '& .paint-splash': {
    position: 'absolute',
    zIndex: 3,
    opacity: 0,
    pointerEvents: 'none',
    transformOrigin: 'center',
    willChange: 'transform, opacity',
    boxShadow: '0 0 10px rgba(0,0,0,.08)',
  },

  ...Object.fromEntries(
    splashes.map(({ id, size, position, color, radius }) => [
      `& .splash-${id}`,
      {
        width: size[0],
        height: size[1],
        ...position,
        background: color,
        borderRadius: radius,
      },
    ]),
  ),

  /* ACCESSIBILITY */

  '@media (prefers-reduced-motion: reduce)': {
    '& .paint-text, & .paint-splash': {
      willChange: 'auto',
    },
  },
}));

/* =========================================================
   TYPOGRAPHY
========================================================= */

const LogoTypography = styled(Typography)({
  fontFamily: "'Permanent Marker', cursive",
  fontWeight: 400,
  lineHeight: 0.68,
  margin: 0,
});

export const Parki = styled(LogoTypography)(({ theme }) => ({
  fontSize: '4rem',
  color: '#72C889',
  letterSpacing: '-0.035em',
  WebkitTextStroke: '1px #72C889',
  textShadow: `
    2px 2px 0 #72C889,
    -1px 1px 0 #72C889,
    1px -1px 0 #72C889
  `,

  [theme.breakpoints.up('md')]: {
    fontSize: '7.5rem',
    lineHeight: 0.66,
  },
}));

export const Trek = styled(LogoTypography)(({ theme }) => ({
  fontSize: '3.5rem',
  color: '#fff',
  letterSpacing: '-0.07em',
  marginLeft: '15px',
  WebkitTextStroke: '1px #fff',
  textShadow: '2px 2px 0 rgba(0,0,0,.2)',

  [theme.breakpoints.up('md')]: {
    fontSize: '7rem',
    lineHeight: 0.66,
    marginLeft: '115px',
  },
}));
