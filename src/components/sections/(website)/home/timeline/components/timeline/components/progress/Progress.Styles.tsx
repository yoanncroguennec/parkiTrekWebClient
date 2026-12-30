import { Box, Stack } from '@mui/material';

import { styled } from '@mui/material/styles';

/* =======================================================
   PROGRESS CONTAINER
======================================================= */

export const ProgressBar = styled(Box)({
  position: 'absolute',

  zIndex: 50,

  left: 50,
  right: 50,

  top: 42,

  height: '3px',

  // background: 'rgba(17,17,17,.12)',
});

/* =======================================================
   PROGRESS
======================================================= */

export const ProgressFill = styled(Box)({
  width: '100%',

  height: '100%',

  background: 'linear-gradient(90deg, #72C889 0%, #FFD43B 50%, #EF5350 100%)',
  transform: 'scaleX(0)',

  transformOrigin: 'left center',

  boxShadow: '0 0 14px rgba(114,200,137,.65)',
});
/* =======================================================
   SCROLL INDICATOR
======================================================= */

export const ScrollIndicator = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  flexDirection: 'row',
  position: 'absolute',

  zIndex: 50,

  right: 25,

  bottom: 25,

  fontSize: '13px',

  fontWeight: 900,

  letterSpacing: '1.5px',

  color: 'rgba(0, 0, 0, .9)',

  [theme.breakpoints.up('md')]: {
    right: 55,

    bottom: 50,

    fontSize: '14px',

    letterSpacing: '2.5px',
  },
}));

/* =======================================================
   SCROLL LINE
======================================================= */

export const ScrollLine = styled(Box)({
  width: '55px',

  height: '1px',

  background: 'rgba(17,17,17,.25)',
});
