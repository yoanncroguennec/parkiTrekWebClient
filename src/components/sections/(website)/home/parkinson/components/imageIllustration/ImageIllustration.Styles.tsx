import Image from 'next/image';

import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

import { MdDirectionsWalk } from 'react-icons/md';

/* =======================================================
   HERO IMAGE
======================================================= */

export const HeroImage = styled(Box)(({ theme }) => ({
  position: 'relative',

  width: '100%',
  height: '400px',

  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',

  transform: 'rotate(-1.5deg)',

  overflow: 'visible',

  [theme.breakpoints.up('sm')]: {
    height: '480px',
  },

  [theme.breakpoints.up('md')]: {
    height: '590px',
  },

  [theme.breakpoints.up('lg')]: {
    height: '620px',
  },
}));

/* =======================================================
   IMAGE FRAME
======================================================= */

export const ImageFrame = styled(Box)(({ theme }) => ({
  position: 'relative',

  width: '100%',
  height: '370px',

  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',

  overflow: 'visible',

  animation: 'luminousShadow 3.5s ease-in-out infinite',

  '@keyframes luminousShadow': {
    '0%': {
      filter:
        'drop-shadow(20px 25px 30px rgba(0,0,0,0.22)) ' +
        'drop-shadow(0 0 3px rgba(255,255,255,0.55)) ' +
        'drop-shadow(0 0 8px rgba(255,255,255,0.30)) ' +
        'drop-shadow(0 0 18px rgba(255,255,255,0.15))',
    },

    '50%': {
      filter:
        'drop-shadow(20px 25px 30px rgba(0,0,0,0.22)) ' +
        'drop-shadow(0 0 6px rgba(255,255,255,1)) ' +
        'drop-shadow(0 0 16px rgba(255,255,255,0.85)) ' +
        'drop-shadow(0 0 32px rgba(255,255,255,0.55)) ' +
        'drop-shadow(0 0 55px rgba(255,255,255,0.25))',
    },

    '100%': {
      filter:
        'drop-shadow(20px 25px 30px rgba(0,0,0,0.22)) ' +
        'drop-shadow(0 0 3px rgba(255,255,255,0.55)) ' +
        'drop-shadow(0 0 8px rgba(255,255,255,0.30)) ' +
        'drop-shadow(0 0 18px rgba(255,255,255,0.15))',
    },
  },

  [theme.breakpoints.up('sm')]: {
    height: '450px',
  },

  [theme.breakpoints.up('md')]: {
    maxWidth: '700px',
    height: '550px',
  },

  [theme.breakpoints.up('lg')]: {
    maxWidth: '760px',
    height: '580px',
  },
}));

/* =======================================================
   WHITE HALO / BORDER
======================================================= */

export const ImageHalo = styled(Box)({
  position: 'absolute',

  inset: '-4px',

  zIndex: 0,

  background: '#FFFFFF',

  clipPath:
    'polygon(' +
    '0 10%, ' +
    '10% 4%, ' +
    '20% 7%, ' +
    '31% 0, ' +
    '43% 6%, ' +
    '55% 2%, ' +
    '67% 7%, ' +
    '79% 1%, ' +
    '90% 6%, ' +
    '100% 0, ' +
    '97% 15%, ' +
    '100% 32%, ' +
    '96% 48%, ' +
    '100% 65%, ' +
    '96% 82%, ' +
    '100% 100%, ' +
    '88% 95%, ' +
    '76% 100%, ' +
    '63% 96%, ' +
    '50% 100%, ' +
    '37% 95%, ' +
    '25% 100%, ' +
    '13% 96%, ' +
    '0 100%, ' +
    '4% 84%, ' +
    '0 67%, ' +
    '4% 50%, ' +
    '0 32%, ' +
    '4% 19%' +
    ')',
});
/* =======================================================
   IMAGE MASK
======================================================= */

export const ImageMask = styled(Box)(({ theme }) => ({
  position: 'relative',

  zIndex: 1,

  width: '100%',
  height: '370px',

  overflow: 'hidden',

  clipPath:
    'polygon(' +
    '0 10%, ' +
    '10% 4%, ' +
    '20% 7%, ' +
    '31% 0, ' +
    '43% 6%, ' +
    '55% 2%, ' +
    '67% 7%, ' +
    '79% 1%, ' +
    '90% 6%, ' +
    '100% 0, ' +
    '97% 15%, ' +
    '100% 32%, ' +
    '96% 48%, ' +
    '100% 65%, ' +
    '96% 82%, ' +
    '100% 100%, ' +
    '88% 95%, ' +
    '76% 100%, ' +
    '63% 96%, ' +
    '50% 100%, ' +
    '37% 95%, ' +
    '25% 100%, ' +
    '13% 96%, ' +
    '0 100%, ' +
    '4% 84%, ' +
    '0 67%, ' +
    '4% 50%, ' +
    '0 32%, ' +
    '4% 19%' +
    ')',

  [theme.breakpoints.up('sm')]: {
    height: '450px',
  },

  [theme.breakpoints.up('md')]: {
    maxWidth: '700px',
    height: '550px',
  },

  [theme.breakpoints.up('lg')]: {
    maxWidth: '760px',
    height: '580px',
  },
}));

/* =======================================================
   IMAGE
======================================================= */

export const HeroImageElement = styled(Image)({
  objectFit: 'cover',
  objectPosition: 'center',
});

/* =======================================================
   IMAGE LABEL
======================================================= */

export const ImageLabel = styled(Box)(({ theme }) => ({
  position: 'absolute',

  left: '18px',
  bottom: '45px',

  zIndex: 5,

  display: 'flex',
  alignItems: 'center',

  gap: '8px',

  [theme.breakpoints.up('sm')]: {
    left: '22px',
    bottom: '60px',
  },

  [theme.breakpoints.up('md')]: {
    left: '25px',
    bottom: '80px',
  },
}));

/* =======================================================
   IMAGE LABEL ICON
======================================================= */

export const ImageLabelIcon = styled(MdDirectionsWalk)(({ theme }) => ({
  width: '20px',
  height: '20px',

  color: '#FFFFFF',

  flexShrink: 0,

  [theme.breakpoints.up('md')]: {
    width: '25px',
    height: '25px',
  },
}));

/* =======================================================
   IMAGE LABEL TEXT
======================================================= */

export const ImageLabelText = styled(Typography)(({ theme }) => ({
  color: '#FFFFFF',

  fontWeight: 900,

  fontSize: '11px',
  lineHeight: 1,

  letterSpacing: '0.10em',

  [theme.breakpoints.up('md')]: {
    fontSize: '14px',
    letterSpacing: '0.12em',
  },
}));
