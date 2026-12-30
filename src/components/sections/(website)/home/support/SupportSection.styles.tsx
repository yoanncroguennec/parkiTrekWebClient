'use client';

import {
  styled,
  Box,
  Stack,
  Typography,
  type BoxProps,
  type TypographyProps,
} from '@mui/material';

export const SupportSectionRoot = styled(Box)<BoxProps>(({ theme }) => ({
  position: 'relative',
  width: '100%',
  minHeight: 'auto',
  paddingInline: theme.spacing(2),
  paddingBlock: theme.spacing(8),

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column',

  [theme.breakpoints.up('md')]: {
    minHeight: '100svh',
    paddingInline: theme.spacing(4),
    paddingBlock: 0,
    flexDirection: 'row',
  },
}));

export const Header = styled(Stack)(({ theme }) => ({
  position: 'relative',
  top: 'auto',
  left: 'auto',
  width: '100%',
  transform: 'none',
  marginBottom: theme.spacing(8),
  pointerEvents: 'auto',

  [theme.breakpoints.up('md')]: {
    position: 'absolute',
    top: '10%',
    left: '50%',
    transform: 'translateX(-50%)',
    marginBottom: 0,
    pointerEvents: 'none',
  },
}));

export const Title = styled(Typography)<TypographyProps>(({ theme }) => ({
  textAlign: 'center',
  fontFamily: '"Instrument Serif", serif',
  fontSize: '40px',
  fontWeight: 500,
  lineHeight: 1,
  letterSpacing: '-1.5px',
  opacity: 0,
  willChange: 'transform, opacity',

  [theme.breakpoints.up('sm')]: {
    fontSize: '56px',
  },
}));

export const Subtitle = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: '#000',
  textAlign: 'center',
  fontFamily: '"Instrument Sans", sans-serif',
  fontSize: '16px',
  lineHeight: 1.6,
  maxWidth: '700px',
  marginInline: 'auto',
  marginTop: theme.spacing(2),
  opacity: 0,
  willChange: 'transform, opacity',

  [theme.breakpoints.up('md')]: {
    fontSize: '19.2px',
  },
}));

export const CardsContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
  perspective: '1200px',

  [theme.breakpoints.up('md')]: {
    width: '75%',
    flexDirection: 'row',
    gap: 0,
  },
}));

export const SolidarityText = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    position: 'absolute',
    top: '-35px',
    right: 0,
    zIndex: 0,
    margin: 0,
    fontSize: '36px',
    fontWeight: 900,
    letterSpacing: 2.5,
    lineHeight: 1,
    transform: 'rotate(-10deg)',
    transformOrigin: 'right center',
    background: 'linear-gradient(90deg, #22c55e, #84cc16, #facc15)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    pointerEvents: 'none',
    opacity: 0,
    visibility: 'hidden',
    whiteSpace: 'nowrap',
    [theme.breakpoints.up('md')]: {
      fontSize: '55px',
      top: '-55px',
    },
  }),
);
