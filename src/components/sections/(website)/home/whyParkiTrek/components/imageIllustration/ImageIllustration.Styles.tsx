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

  filter: 'drop-shadow(20px 25px 30px rgba(0,0,0,.22))',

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
   IMAGE MASK
======================================================= */

export const ImageMask = styled(Box)(({ theme }) => ({
  position: 'relative',

  width: '100%',
  height: '370px',

  overflow: 'hidden',

  clipPath:
    'polygon(' +
    '0 3%, ' +
    '8% 0, ' +
    '17% 3%, ' +
    '26% 0, ' +
    '38% 2%, ' +
    '48% 0, ' +
    '61% 3%, ' +
    '73% 0, ' +
    '84% 3%, ' +
    '100% 0, ' +
    '98% 100%, ' +
    '88% 97%, ' +
    '77% 100%, ' +
    '65% 97%, ' +
    '53% 100%, ' +
    '41% 97%, ' +
    '29% 100%, ' +
    '18% 97%, ' +
    '7% 100%, ' +
    '0 97%' +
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
  willChange: 'transform, opacity',
});

/* =======================================================
   IMAGE GRADIENT
======================================================= */

export const ImageGradient = styled(Box)({
  position: 'absolute',
  inset: 0,

  background:
    'linear-gradient(90deg, rgba(0, 0, 0, 0.35), transparent 55%), ' +
    'linear-gradient(0deg, rgba(0, 0, 0, 0.25), transparent 40%)',
});

/* =======================================================
   IMAGE LABEL
======================================================= */

export const ImageLabel = styled(Box)(({ theme }) => ({
  position: 'absolute',

  left: '18px',
  bottom: '45px',

  zIndex: 2,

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

  letterSpacing: '0.10em',
  lineHeight: 1,

  [theme.breakpoints.up('md')]: {
    fontSize: '14px',
    letterSpacing: '0.12em',
  },
}));
