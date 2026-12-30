import { styled, Box, Button, Stack, Typography } from '@mui/material';
import type { BoxProps, TypographyProps } from '@mui/material';

/* =======================================================
   CONTAINER
======================================================= */

export const IntroContainer = styled(Box)({
  width: '100%',
});

/* =======================================================
   CONTENT
======================================================= */

export const IntroContent = styled(Stack)(({ theme }) => ({
  gap: 24,

  [theme.breakpoints.up('md')]: {
    gap: 26,
  },

  [theme.breakpoints.up('lg')]: {
    gap: 24,
  },
}));

/* =======================================================
   TITLE
======================================================= */

export const IntroTitle = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontFamily: "Georgia, 'Times New Roman', serif",

  fontWeight: 700,

  fontSize: '54.4px',

  lineHeight: 0.88,

  letterSpacing: '-3.536px',
  [theme.breakpoints.up('md')]: {
    fontSize: '75.2px',

    letterSpacing: '-4.888px',
  },
}));

/* =======================================================
   TITLE ACCENT
======================================================= */

export const IntroTitleAccent = styled(Box)<BoxProps>({
  color: '#72C889',

  fontStyle: 'italic',
});

/* =======================================================
   DESCRIPTION
======================================================= */

export const IntroDescription = styled(Typography)(({ theme }) => ({
  maxWidth: 480,

  color: '#626262',

  fontSize: 15,

  lineHeight: 1.7,

  [theme.breakpoints.up('md')]: {
    fontSize: 17,
  },
}));

/* =======================================================
   MINI FEATURES
======================================================= */

export const IntroFeatures = styled(Stack)(({ theme }) => ({
  display: 'flex',

  flexDirection: 'row',

  flexWrap: 'wrap',

  gap: 8,

  [theme.breakpoints.up('md')]: {
    gap: 9,
  },
}));

/* =======================================================
   CTA
======================================================= */

export const IntroButton = styled(Button)(({ theme }) => ({
  alignSelf: 'flex-start',

  paddingLeft: '25.6px',
  paddingRight: '25.6px',

  paddingTop: '12.8px',
  paddingBottom: '12.8px',

  borderRadius: 999,

  background: '#101010',

  textTransform: 'none',

  fontSize: 14,

  fontWeight: 800,

  boxShadow: 'none',

  transition: 'background .35s ease, color .35s ease, transform .35s ease',

  '&:hover': {
    background: '#72C889',

    color: '#0b1b0e',

    boxShadow: 'none',

    transform: 'translateY(-2px)',
  },

  [theme.breakpoints.up('md')]: {
    paddingLeft: '28px',
    paddingRight: '28px',

    paddingTop: '14px',
    paddingBottom: '14px',

    fontSize: 15,
  },

  [theme.breakpoints.up('lg')]: {
    paddingLeft: '25.6px',
    paddingRight: '25.6px',

    paddingTop: '12.8px',
    paddingBottom: '12.8px',

    fontSize: 14,
  },
}));

/* =======================================================
   FOOTER LABEL
======================================================= */

export const IntroFooter = styled(Typography)(({ theme }) => ({
  fontSize: 9,

  letterSpacing: '2.52px',

  color: '#9b9b9b',

  fontWeight: 800,

  lineHeight: 1.5,

  [theme.breakpoints.up('md')]: {
    fontSize: 10,

    letterSpacing: '2.8px',
  },
}));
