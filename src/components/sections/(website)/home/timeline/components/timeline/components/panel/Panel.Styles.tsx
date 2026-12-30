import { Box, BoxProps } from '@mui/material';

import { styled } from '@mui/material/styles';

interface JourneyPanelImageProps {
  image: string;
  imageMask: string;
}

/* =======================================================
   PANEL
======================================================= */

export const JourneyPanelContainer = styled(Box)(({ theme }) => ({
  position: 'relative',

  width: '600px',

  height: '100%',

  flexShrink: 0,

  display: 'flex',

  alignItems: 'center',

  justifyContent: 'center',

  [theme.breakpoints.up('md')]: {
    width: '600px',
  },

  [theme.breakpoints.up('lg')]: {
    width: '720px',
  },
}));

export const JourneyPanelVisual = styled(Box)({
  position: 'relative',

  width: '800px',
  height: '600px',

  display: 'flex',

  alignItems: 'flex-start',
  justifyContent: 'flex-start',
});

/* =======================================================
   NUMBER
======================================================= */

export const JourneyPanelNumber = styled(Box)<BoxProps>(({ theme }) => ({
  position: 'absolute',

  zIndex: 5,

  top: 0,
  left: 0,

  fontSize: '220px',

  lineHeight: 1,

  fontWeight: 900,

  letterSpacing: '-12px',

  color: 'rgba(5, 3, 3, 0.08)',

  userSelect: 'none',

  pointerEvents: 'none',

  [theme.breakpoints.up('md')]: {
    fontSize: '220px',
  },
}));

/* =======================================================
   IMAGE CONTAINER
======================================================= */

export const JourneyPanelImage = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'image' && prop !== 'imageMask',
})<JourneyPanelImageProps>(({ image, imageMask }) => ({
  position: 'absolute',

  top: '80px',
  left: '70px',

  width: '700px',
  height: '500px',

  backgroundImage: `url(${image})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',

  WebkitMaskImage: `url(${imageMask})`,
  maskImage: `url(${imageMask})`,

  WebkitMaskSize: 'cover',
  maskSize: 'cover',

  WebkitMaskPosition: 'center',
  maskPosition: 'center',

  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',

  filter: 'saturate(.9)',

  boxShadow: '0 30px 70px rgba(17,17,17,.12)',
}));

/* =======================================================
   IMAGE
======================================================= */

export const JourneyPanelImageElement = styled(Box)({
  width: '100%',

  height: '100%',

  objectFit: 'cover',

  display: 'block',

  willChange: 'transform',

  filter: 'saturate(.82)',
});

/* =======================================================
   IMAGE OVERLAY
======================================================= */

export const JourneyPanelImageOverlay = styled(Box)({
  position: 'absolute',

  inset: 0,

  background: 'linear-gradient(180deg, transparent 45%, rgba(0,0,0,.25))',
});

/* =======================================================
   DOT
======================================================= */

export const JourneyPanelDot = styled(Box)({
  position: 'absolute',

  zIndex: 10,

  left: '50%',

  top: '50%',

  width: '15px',

  height: '15px',

  borderRadius: '50%',

  background: '#72C889',

  border: '4px solid #F4F2EC',

  transform: 'translate(-50%, -50%)',

  boxShadow: '0 0 0 4px rgba(114,200,137,.12)',
});
