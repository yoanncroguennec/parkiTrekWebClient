import { styled, Stack, Typography } from '@mui/material';

/* =========================================================
   HEADER
========================================================= */

export const Header = styled(Stack)(({ theme }) => ({
  position: 'relative',

  width: '100%',

  height: '100vh',

  minHeight: 560,

  display: 'flex',

  flexDirection: 'column',

  alignItems: 'center',

  justifyContent: 'center',

  backgroundImage: 'url("/assets/imgs/home/header/header.png")',

  backgroundRepeat: 'no-repeat',

  backgroundSize: 'cover',

  backgroundPosition: '50% 50%',

  overflow: 'hidden',

  willChange: 'background-position',

  '&::before': {
    content: '""',

    position: 'absolute',

    inset: 0,

    background: `
      linear-gradient(
        90deg,
        rgba(0,0,0,.58) 0%,
        rgba(0,0,0,.30) 38%,
        rgba(0,0,0,.08) 68%,
        rgba(0,0,0,.18) 100%
      )
    `,

    pointerEvents: 'none',
  },

  '&::after': {
    content: '""',

    position: 'absolute',

    inset: 0,

    background: `
      linear-gradient(
        180deg,
        rgba(0,0,0,.08),
        transparent 40%,
        rgba(0,0,0,.28)
      )
    `,

    pointerEvents: 'none',
  },

  '& > *': {
    position: 'relative',

    zIndex: 1,
  },

  [theme.breakpoints.up('md')]: {
    height: '100vh',

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    padding: '0 3.5vw',
  },
}));

/* =========================================================
   CONTENT
========================================================= */

export const Content = styled(Stack)(({ theme }) => ({
  width: '100%',

  maxWidth: 620,

  alignItems: 'center',

  textAlign: 'center',

  gap: 10,

  willChange: 'transform, opacity',

  [theme.breakpoints.down('md')]: {
    paddingTop: 40,
  },

  [theme.breakpoints.up('md')]: {
    width: '42%',

    maxWidth: 610,

    alignItems: 'flex-start',

    textAlign: 'left',

    gap: 8,

    transform: 'translateY(-5px)',
  },
}));

/* =========================================================
   TAGLINE
========================================================= */

export const Tagline = styled(Typography)(({ theme }) => ({
  color: '#fff',

  fontSize: '1.25rem',

  fontWeight: 900,

  lineHeight: 0.95,

  textTransform: 'uppercase',

  letterSpacing: '.015em',

  margin: '25px 0',

  textShadow: '0 2px 8px rgba(0,0,0,.25)',

  transform: 'rotate(-3deg)',

  transformOrigin: 'left center',

  willChange: 'transform, opacity',

  [theme.breakpoints.up('md')]: {
    fontSize: '1.95rem',

    lineHeight: 0.92,

    letterSpacing: '-0.02em',

    transform: 'rotate(-4deg)',
  },
}));
