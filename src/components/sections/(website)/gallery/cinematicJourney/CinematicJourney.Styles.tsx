import {
  Box,
  BoxProps,
  styled,
  Typography,
  TypographyProps,
} from '@mui/material';

interface JourneySectionProps {
  steps: number;
}

export const JourneySection = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'steps',
})<BoxProps & JourneySectionProps>(({ steps }) => ({
  position: 'relative',
  background: '#000',
  height: `${steps * 100}vh`,
}));

export const JourneyViewport = styled(Box)({
  position: 'sticky',
  top: 0,
  height: '100vh',
  overflow: 'hidden',
});

export const JourneyMediaLayer = styled(Box)({
  position: 'absolute',
  inset: 0,

  width: '100%',
  height: '100%',

  zIndex: 0,
});

export const JourneyOverlay = styled(Box)({
  position: 'absolute',
  inset: 0,

  background: 'linear-gradient(to top, rgba(0,0,0,.75), rgba(0,0,0,.15))',

  zIndex: 1,
});

export const JourneyContent = styled(Box)(({ theme }) => ({
  position: 'absolute',

  left: 100,
  bottom: 100,

  maxWidth: 800,

  color: '#fff',

  zIndex: 2,

  [theme.breakpoints.down('lg')]: {
    left: 70,
    maxWidth: 650,
  },

  [theme.breakpoints.down('md')]: {
    left: 40,
    right: 40,
    bottom: 60,
    maxWidth: 'unset',
  },

  [theme.breakpoints.down('sm')]: {
    left: 24,
    right: 24,
    bottom: 32,
  },
}));

export const JourneyHeading = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    fontWeight: 700,

    textTransform: 'uppercase',

    letterSpacing: '-0.04em',

    lineHeight: 0.85,

    fontSize: '7rem',

    [theme.breakpoints.down('xl')]: {
      fontSize: '6rem',
    },

    [theme.breakpoints.down('lg')]: {
      fontSize: '5rem',
    },

    [theme.breakpoints.down('md')]: {
      fontSize: '4rem',
    },

    [theme.breakpoints.down('sm')]: {
      fontSize: '2.8rem',
    },
  }),
);

export const JourneyDescription = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    fontWeight: 700,

    opacity: 0.9,

    lineHeight: 1.8,

    fontSize: '1.2rem',

    whiteSpace: 'pre-line',

    [theme.breakpoints.down('lg')]: {
      fontSize: '1.1rem',
    },

    [theme.breakpoints.down('md')]: {
      fontSize: '1rem',
    },

    [theme.breakpoints.down('sm')]: {
      fontSize: '.95rem',
      lineHeight: 1.7,
    },
  }),
);

export const JourneyScrollStep = styled(Box)({
  background: 'transparent',
  height: '100vh',
});
