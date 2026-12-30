import { styled, Box, Stack, Typography } from '@mui/material';
import { BoxProps } from '@mui/material';

/* =======================================================
   CONTAINER
======================================================= */

export const FeaturesContainer = styled(Box)(({ theme }) => ({
  position: 'relative',

  width: '100%',

  maxWidth: 420,

  marginLeft: 0,

  [theme.breakpoints.up('md')]: {
    maxWidth: 450,
  },

  [theme.breakpoints.up('lg')]: {
    maxWidth: 480,

    marginLeft: 'auto',
  },
}));

/* =======================================================
   SIGNATURE
======================================================= */

export const FeaturesSignature = styled(Box)(({ theme }) => ({
  display: 'none',

  position: 'absolute',

  right: 0,

  top: -110,

  transform: 'rotate(-5deg)',

  [theme.breakpoints.up('lg')]: {
    display: 'block',
  },
}));

/* =======================================================
   SIGNATURE TEXT
======================================================= */

export const FeaturesSignatureText = styled(Typography)(({ theme }) => ({
  fontFamily: 'cursive',

  fontSize: 27,

  lineHeight: 0.9,

  [theme.breakpoints.up('md')]: {
    fontSize: 29,
  },
}));

/* =======================================================
   SIGNATURE ACCENT
======================================================= */

export const FeaturesSignatureAccent = styled(Box)<BoxProps>({
  color: '#72C889',
});

/* =======================================================
   FEATURES LIST
======================================================= */

export const FeaturesList = styled(Stack)(({ theme }) => ({
  gap: '10.8px',

  [theme.breakpoints.up('md')]: {
    gap: '12px',
  },

  [theme.breakpoints.up('lg')]: {
    gap: '10.8px',
  },
}));

/* =======================================================
   MORE CARD
======================================================= */

export const MoreFeatureCard = styled(Box)(({ theme }) => ({
  marginTop: '12px',

  display: 'flex',

  alignItems: 'center',

  justifyContent: 'space-between',

  padding: '12.8px',

  borderRadius: '12px',

  background: 'linear-gradient(90deg, #111, #222)',

  color: '#fff',

  [theme.breakpoints.up('md')]: {
    marginTop: '14px',

    padding: '14px',

    borderRadius: '14px',
  },

  [theme.breakpoints.up('lg')]: {
    marginTop: '12px',

    padding: '12.8px',

    borderRadius: '12px',
  },
}));

/* =======================================================
   MORE CONTENT
======================================================= */

export const MoreFeatureContent = styled(Box)({
  display: 'flex',

  flexDirection: 'column',
});

/* =======================================================
   MORE NUMBER
======================================================= */

export const MoreFeatureNumber = styled(Typography)(({ theme }) => ({
  fontSize: 20,

  fontWeight: 900,

  lineHeight: 1,

  [theme.breakpoints.up('md')]: {
    fontSize: 22,
  },

  [theme.breakpoints.up('lg')]: {
    fontSize: 20,
  },
}));

/* =======================================================
   MORE LABEL
======================================================= */

export const MoreFeatureLabel = styled(Typography)(({ theme }) => ({
  fontSize: 10,

  color: '#bdbdbd',

  marginTop: '3.2px',

  [theme.breakpoints.up('md')]: {
    fontSize: 11,

    marginTop: '4px',
  },

  [theme.breakpoints.up('lg')]: {
    fontSize: 10,

    marginTop: '3.2px',
  },
}));

/* =======================================================
   MORE BUTTON
======================================================= */

export const MoreFeatureButton = styled(Box)(({ theme }) => ({
  width: 40,

  height: 40,

  borderRadius: '50%',

  display: 'grid',

  placeItems: 'center',

  background: '#72C889',

  color: '#101010',

  fontSize: 20,

  flexShrink: 0,

  [theme.breakpoints.up('md')]: {
    width: 44,

    height: 44,

    fontSize: 22,
  },

  [theme.breakpoints.up('lg')]: {
    width: 40,

    height: 40,

    fontSize: 20,
  },
}));
