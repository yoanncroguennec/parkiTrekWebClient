import { styled } from '@mui/material';

/* =========================================================
   CONTAINER
========================================================= */

export const CircleCTAContainer = styled('svg')(({ theme }) => ({
  width: '100%',
  height: '100%',

  [theme.breakpoints.up('md')]: {},
}));

/* =========================================================
   ACTION
========================================================= */

export const CircleCTAAction = styled('g')(() => ({
  cursor: 'pointer',

  '&:hover .support-hover-border': {
    opacity: 1,
  },
}));

/* =========================================================
   BACKGROUND
========================================================= */

export const CircleCTABackground = styled('circle')(() => ({
  transition: 'transform .35s ease, filter .35s ease',
  transformOrigin: 'center',
}));

/* =========================================================
   OUTLINE
========================================================= */

export const CircleCTAOutline = styled('circle')(() => ({
  transition: 'transform .35s ease',
  transformOrigin: 'center',
}));

/* =========================================================
   HOVER OUTLINE
========================================================= */

export const CircleCTAHoverOutline = styled('use')(() => ({
  fill: 'none',
  stroke: '#ffffff',
  strokeWidth: 5,

  opacity: 0,

  transition: 'opacity .35s ease',

  pointerEvents: 'none',
}));

/* =========================================================
   TEXT
========================================================= */

export const CircleCTAText = styled('text')(() => ({
  fill: '#FFF',
  textAnchor: 'middle',
  pointerEvents: 'none',
  userSelect: 'none',
}));

/* =========================================================
   TITLE
========================================================= */

export const CircleCTATitle = styled(CircleCTAText)(({ theme }) => ({
  fontSize: 20,
  fontWeight: 700,
  textShadow: '0 2px 8px rgba(255, 0, 0, 1)',

  [theme.breakpoints.up('md')]: {
    fontSize: 28,
  },
}));

/* =========================================================
   SUBTITLE
========================================================= */

export const CircleCTASubtitle = styled(CircleCTAText)(({ theme }) => ({
  fontSize: 14,
  fontWeight: 700,
  textShadow: '0 2px 8px rgba(255, 0, 0, 1)',

  [theme.breakpoints.up('md')]: {
    fontSize: 18,
  },
}));

/* =========================================================
   LABEL
========================================================= */

export const CircleCTALabel = styled(CircleCTAText)(({ theme }) => ({
  fontSize: 11,
  fontWeight: 700,

  [theme.breakpoints.up('md')]: {
    fontSize: 14,
  },
}));
