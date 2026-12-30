'use client';

import Image from 'next/image';
import { Box, Typography, styled } from '@mui/material';

export const LensContainer = styled(Box)({
  position: 'relative',
  width: '100%',
  aspectRatio: '16 / 9',
  minHeight: '250px',
  overflow: 'hidden',
  isolation: 'isolate',
  borderRadius: '24px',
  background: '#020807',
  border: '1px solid rgba(166,217,74,0.75)',
  boxShadow: `
    0 0 25px rgba(166,217,74,0.12),
    0 15px 45px rgba(0,0,0,0.4)
  `,

  '@media (max-width: 600px)': {
    aspectRatio: '4 / 3',
    minHeight: '230px',
    borderRadius: '17px',
  },

  '&:hover .lens-photo': {
    transform: 'scale(1.045)',
  },

  '&:hover .lens-focus': {
    borderColor: '#a6d94a',
    boxShadow: '0 0 20px rgba(166,217,74,0.3)',
  },
});

/* =========================================================
   BACKGROUND PHOTO
========================================================= */

export const LensPhoto = styled(Image)({
  position: 'absolute',
  zIndex: -5,
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center',
  transition: 'transform 1.2s cubic-bezier(0.2,0.7,0.2,1)',
});

export const PhotoOverlay = styled(Box)({
  position: 'absolute',
  zIndex: -4,
  inset: 0,
  background: `
    linear-gradient(
      180deg,
      rgba(1,8,7,0.20) 0%,
      transparent 25%,
      transparent 55%,
      rgba(1,8,7,0.78) 100%
    ),
    linear-gradient(
      90deg,
      rgba(1,8,7,0.18),
      transparent 25%,
      transparent 75%,
      rgba(1,8,7,0.18)
    )
  `,
});

/* =========================================================
   LENS FRAME
========================================================= */

export const LensFrame = styled(Box)({
  position: 'absolute',
  zIndex: -2,
  inset: 0,
  pointerEvents: 'none',
  borderRadius: 'inherit',

  background: `
    radial-gradient(
      ellipse at center,
      transparent 45%,
      rgba(0,0,0,0.08) 58%,
      rgba(0,0,0,0.65) 100%
    )
  `,

  '&::before': {
    content: '""',
    position: 'absolute',
    inset: '3%',
    border: '1px solid rgba(255,255,255,0.16)',
    borderRadius: '18px',
    boxShadow: 'inset 0 0 30px rgba(0,0,0,0.4)',
  },

  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    boxShadow: `
      inset 0 0 65px rgba(0,0,0,0.65),
      inset 0 0 12px rgba(166,217,74,0.12)
    `,
  },
});

/* =========================================================
   LENS RING
========================================================= */

export const LensRing = styled(Box)({
  position: 'absolute',
  zIndex: -1,
  inset: '-12%',
  border: '2px solid rgba(0,0,0,0.45)',
  borderRadius: '50%',
  boxShadow: `
    inset 0 0 0 5px rgba(255,255,255,0.025),
    inset 0 0 0 12px rgba(0,0,0,0.5),
    inset 0 0 0 14px rgba(255,255,255,0.04),
    0 0 0 8px rgba(0,0,0,0.4)
  `,
  pointerEvents: 'none',

  '&::before': {
    content: '""',
    position: 'absolute',
    inset: '2%',
    border: '2px solid rgba(255,255,255,0.08)',
    borderRadius: '50%',
  },

  '&::after': {
    content: '""',
    position: 'absolute',
    inset: '4%',
    border: '1px solid rgba(166,217,74,0.15)',
    borderRadius: '50%',
  },

  '@media (max-width: 600px)': {
    inset: '-18%',
  },
});

/* =========================================================
   LENS REFLECTION
========================================================= */

export const LensReflection = styled(Box)({
  position: 'absolute',
  zIndex: -1,
  inset: 0,
  pointerEvents: 'none',

  background: `
    radial-gradient(
      ellipse at 8% 30%,
      rgba(166,217,74,0.14),
      transparent 18%
    ),
    radial-gradient(
      ellipse at 92% 75%,
      rgba(166,217,74,0.18),
      transparent 15%
    )
  `,
});

/* =========================================================
   GRID / RULE OF THIRDS
========================================================= */

export const CompositionGrid = styled(Box)({
  position: 'absolute',
  zIndex: 0,
  inset: '0 12%',
  pointerEvents: 'none',
  opacity: 0.23,

  backgroundImage: `
    linear-gradient(to right,
      transparent calc(33.333% - 0.5px),
      rgba(255,255,255,0.65) 33.333%,
      transparent calc(33.333% + 0.5px)
    ),
    linear-gradient(to right,
      transparent calc(66.666% - 0.5px),
      rgba(255,255,255,0.65) 66.666%,
      transparent calc(66.666% + 0.5px)
    ),
    linear-gradient(to bottom,
      transparent calc(33.333% - 0.5px),
      rgba(255,255,255,0.65) 33.333%,
      transparent calc(33.333% + 0.5px)
    ),
    linear-gradient(to bottom,
      transparent calc(66.666% - 0.5px),
      rgba(255,255,255,0.65) 66.666%,
      transparent calc(66.666% + 0.5px)
    )
  `,
});

/* =========================================================
   HEADER
========================================================= */
export const LensHeader = styled(Box)({
  position: 'absolute',
  top: '7%',
  left: '7%',
  right: '7%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '15px',
});

export const LensTitle = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '11px',
  minWidth: 0,
  color: '#fff',
  fontSize: 'clamp(12px, 1.5vw, 22px)',
  fontWeight: 850,
  textShadow: '0 2px 10px rgba(0,0,0,0.6)',

  '& svg': {
    flexShrink: 0,
    fontSize: 'clamp(17px, 2vw, 26px)',
  },
});

export const LensStatus = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  color: '#fff',
  fontSize: '12px',
  fontWeight: 700,

  '& svg': {
    color: '#a6d94a',
    fontSize: '24px',
  },

  '@media (max-width: 600px)': {
    gap: '5px',

    '& svg': {
      fontSize: '18px',
    },
  },
});

export const RawBadge = styled(Box)({
  padding: '5px 10px',
  border: '2px solid rgba(255,255,255,0.8)',
  borderRadius: '5px',
  letterSpacing: '1px',
});

/* =========================================================
   FOCUS
========================================================= */
export const FocusArea = styled(Box)({
  position: 'absolute',
  top: '50%',
  left: '50%',
  width: '110px',
  height: '110px',
  transform: 'translate(-50%, -50%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const FocusFrame = styled(Box)({
  position: 'absolute',
  inset: 0,
  border: '2px solid transparent',
  borderRadius: '8px',
  transition: 'all 0.4s ease',

  '&::before, &::after': {
    content: '""',
    position: 'absolute',
    width: '25px',
    height: '25px',
    borderColor: '#fff',
    borderStyle: 'solid',
  },

  '&::before': {
    top: 0,
    left: 0,
    borderWidth: '3px 0 0 3px',
  },

  '&::after': {
    right: 0,
    bottom: 0,
    borderWidth: '0 3px 3px 0',
  },
});

export const FocusPlus = styled(Box)({
  color: '#fff',
  filter: 'drop-shadow(0 0 5px rgba(0,0,0,0.7))',

  '& svg': {
    fontSize: '28px',
    strokeWidth: 1.3,
  },
});

/* =========================================================
   CORNER MARKERS
========================================================= */
export const CornerMarker = styled(Box)({
  position: 'absolute',
  width: '27px',
  height: '27px',
  borderColor: '#fff',
  borderStyle: 'solid',
  opacity: 0.95,
  filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.7))',

  '&.top-left': {
    top: '4%',
    left: '4%',
    borderWidth: '3px 0 0 3px',
  },

  '&.top-right': {
    top: '4%',
    right: '4%',
    borderWidth: '3px 3px 0 0',
  },

  '&.bottom-left': {
    bottom: '4%',
    left: '4%',
    borderWidth: '0 0 3px 3px',
  },

  '&.bottom-right': {
    bottom: '4%',
    right: '4%',
    borderWidth: '0 3px 3px 0',
  },
});

/* =========================================================
   LENS LABELS
========================================================= */
export const LensSideLabel = styled(Typography)({
  position: 'absolute',
  top: '50%',
  color: 'rgba(255,255,255,0.65)',
  fontSize: 'clamp(10px, 1.1vw, 15px)',
  fontWeight: 600,
  letterSpacing: '2px',
  writingMode: 'vertical-rl',
  textTransform: 'uppercase',
  textShadow: '0 2px 6px rgba(0,0,0,0.8)',
  transform: 'translateY(-50%)',

  '&.left': {
    left: '2.5%',
    rotate: '180deg',
  },

  '&.right': {
    right: '2.5%',
  },

  '@media (max-width: 600px)': {
    display: 'none',
  },
});

/* =========================================================
   FOOTER
========================================================= */
export const LensFooter = styled(Box)({
  position: 'absolute',
  bottom: '6%',
  left: '7%',
  right: '7%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '15px',
});

export const FeaturedBadge = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '9px',
  padding: '10px 15px',
  color: '#fff',
  border: '1px solid rgba(166,217,74,0.65)',
  borderRadius: '30px',
  background: 'rgba(1,12,9,0.78)',
  backdropFilter: 'blur(12px)',
  fontSize: '13px',
  fontWeight: 750,
  whiteSpace: 'nowrap',

  '& svg': {
    color: '#a6d94a',
    fontSize: '18px',
  },

  '@media (max-width: 600px)': {
    padding: '7px 10px',
    fontSize: '10px',
  },
});

export const CameraSettings = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  flexWrap: 'wrap',
  gap: 'clamp(10px, 2vw, 30px)',
  color: '#fff',
  fontSize: 'clamp(10px, 1.35vw, 17px)',
  fontWeight: 650,
  textShadow: '0 2px 8px rgba(0,0,0,0.7)',

  '& span': {
    display: 'flex',
    alignItems: 'center',
    gap: 'clamp(8px, 2vw, 24px)',
  },

  '& i': {
    display: 'block',
    width: '2px',
    height: '19px',
    background: '#a6d94a',
  },

  '@media (max-width: 600px)': {
    gap: '8px',

    '& span': {
      gap: '8px',
    },

    '& i': {
      height: '12px',
    },
  },
});
