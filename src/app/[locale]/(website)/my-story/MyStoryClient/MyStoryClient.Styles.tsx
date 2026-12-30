import Image from 'next/image';
import { Box, Typography, styled } from '@mui/material';

/* =========================================================
   CONTENEUR PRINCIPAL
========================================================= */

export const StoryRoot = styled(Box)({
  width: '100%',
  position: 'relative',

  '&.lenis.lenis-smooth': {
    scrollBehavior: 'auto !important',
  },

  '&.lenis.lenis-stopped': {
    overflow: 'hidden',
  },

  '&.lenis.lenis-smooth iframe': {
    pointerEvents: 'none',
  },
});

/* =========================================================
   HERO
========================================================= */

export const StoryHero = styled(Box)({
  position: 'relative',
  width: '100%',
  height: '100vh',
  overflow: 'hidden',
  backgroundColor: '#161616',
});

/* =========================================================
   PANNEAUX
========================================================= */

const panelStyles = {
  position: 'absolute',
  left: 0,
  width: '100%',
  height: '50%',
  backgroundColor: '#161616',
  zIndex: 10,
  willChange: 'transform',
  pointerEvents: 'none',
} as const;

// Panneau supérieur
export const TopPanel = styled(Box)({
  ...panelStyles,
  top: 0,
});

// Panneau inférieur
export const BottomPanel = styled(Box)({
  ...panelStyles,
  bottom: 0,
});

/* =========================================================
   CONTENEUR DE LA MAIN
========================================================= */

export const HandContainer = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',

  width: 'min(800px, 100vw)',
  height: 'min(800px, 100vw)',

  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',

  transform: 'translate(-50%, -50%)',
  transformOrigin: 'center center',
  transformStyle: 'preserve-3d',

  willChange: 'transform',
  zIndex: 2,

  [theme.breakpoints.up('md')]: {
    width: '800px',
    height: '800px',
  },
}));

/* =========================================================
   MAIN
========================================================= */

export const Hand = styled(Box)({
  position: 'absolute',
  width: '5.5%',
  height: '52.75%',

  backgroundColor: 'rgb(238, 238, 238)',

  borderRadius: '1000px',
  overflow: 'hidden',

  willChange: 'transform',
  opacity: 1,
});

/* =========================================================
   IMAGE DE LA MAIN
========================================================= */

export const HandImage = styled(Image)({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  opacity: 0,
});

/* =========================================================
   INTRO
========================================================= */

export const IntroContainer = styled(Box)(({ theme }) => ({
  position: 'absolute',

  top: 'calc(50% - 10px)',
  left: '2em',
  width: '35%',

  zIndex: 3,

  [theme.breakpoints.up('md')]: {
    top: 'calc(50% - 20px)',
    left: '25%',
    width: '22.5%',
  },
}));

/* =========================================================
   TITRE INTRO
========================================================= */

export const IntroTitle = styled(Typography)(({ theme }) => ({
  margin: 0,

  fontSize: '18px',
  fontWeight: 500,
  letterSpacing: '-0.01em',

  color: '#ffffff',
  opacity: 1,

  '& span': {
    color: '#6e6e6e',
    opacity: 1,
  },

  [theme.breakpoints.up('md')]: {
    fontSize: '30px',
  },
}));

/* =========================================================
   CONTENEUR DES PARAGRAPHES
========================================================= */

export const IntroCopy = styled(Box)({
  position: 'relative',
});

/* =========================================================
   PARAGRAPHES
========================================================= */

export const IntroParagraph = styled(Typography)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,

  width: '100%',
  margin: '0.75em 0 0',

  fontSize: '13px',
  fontWeight: 500,

  color: '#555555',
  textAlign: 'justify',
  lineHeight: 1.3,

  transform: 'translateX(20px)',
  opacity: 0,

  pointerEvents: 'none',

  [theme.breakpoints.up('md')]: {
    fontSize: '16px',
  },
}));
