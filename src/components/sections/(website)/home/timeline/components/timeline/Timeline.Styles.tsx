import {
  Box,
  BoxProps,
  Stack,
  Typography,
  TypographyProps,
} from '@mui/material';

import { styled } from '@mui/material/styles';

/* =======================================================
   CONTAINER
======================================================= */

export const TimelineContainer = styled(Box)({
  position: 'relative',

  width: '100%',
  height: '100vh',

  overflow: 'hidden',

  background: `
    radial-gradient(
      circle at 75% 45%,
      rgba(114,200,137,.08),
      transparent 25%
    ),
    #F4F2EC
  `,
});

/* =======================================================
   INTRO
======================================================= */

export const TimelineIntro = styled(Stack)(({ theme }) => ({
  position: 'absolute',

  zIndex: 50,

  top: 55,
  left: 50,

  [theme.breakpoints.up('md')]: {
    top: 70,
    left: 80,
  },
}));

/* =======================================================
   LABEL
======================================================= */

export const TimelineLabel = styled(Typography)({
  fontSize: '11px',

  lineHeight: 1,

  fontWeight: 900,

  letterSpacing: '2.75px',

  color: '#72C889',

  marginBottom: '16px',

  textTransform: 'uppercase',
});

/* =======================================================
   TITLE
======================================================= */

export const TimelineTitle = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    fontSize: '64px',

    lineHeight: 0.88,

    fontWeight: 900,

    letterSpacing: '-4.5px',

    color: '#111',

    [theme.breakpoints.up('md')]: {
      fontSize: '88px',

      letterSpacing: '-6px',
    },
  }),
);

/* =======================================================
   TITLE ACCENT
======================================================= */

export const TimelineTitleAccent = styled(Box)<BoxProps>({
  display: 'inline-block',

  color: '#72C889',
});

/* =======================================================
   TRACK
======================================================= */

export const TimelineTrack = styled(Box)(({ theme }) => ({
  position: 'absolute',

  top: 0,
  left: 0,

  height: '100%',

  width: 'max-content',

  display: 'flex',

  alignItems: 'center',

  gap: '80px',

  paddingLeft: '28vw',
  paddingRight: '28vw',

  [theme.breakpoints.up('md')]: {
    gap: '120px',

    paddingLeft: '30vw',
    paddingRight: '30vw',
  },
}));
