import { Box, Stack, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import type { BoxProps } from '@mui/material';

// CENTER CELL
export const CenterCell = styled(Box)({
  position: 'relative',
  width: '100%',
  aspectRatio: '4 / 3',
  minWidth: 0,
  overflow: 'visible',
  zIndex: 2,
});

// INTRO WRAPPER
export const GalleryCenterZoomTarget = styled(Box)({
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  borderRadius: 10,
  transformOrigin: 'center',
  willChange: 'transform',
});

// MAIN SECTION
export const GalleryCenterSection = styled(Box)<BoxProps>({
  position: 'relative',
  isolation: 'isolate',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  backgroundColor: '#082c33',

  '& img': {
    maxWidth: '100%',
  },
});

// BACKGROUND
export const GalleryBackground = styled(Box)({
  position: 'absolute',
  inset: 0,
  zIndex: 0,
  overflow: 'hidden',

  '& img': {
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
  },
});

// OVERLAY
export const GalleryOverlay = styled(Box)({
  position: 'absolute',
  inset: 0,
  zIndex: 1,
  pointerEvents: 'none',

  background:
    'linear-gradient(90deg, rgba(3,34,40,.94) 0%, rgba(3,34,40,.65) 40%, rgba(3,34,40,.08) 100%)',
});

// CONTENT
export const GalleryContent = styled(Box)(({ theme }) => ({
  position: 'relative',
  zIndex: 2,
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  boxSizing: 'border-box',
  padding: 'clamp(24px, 5vw, 80px)',
  color: '#fff',
}));

// FOOTER
export const GalleryCenterFooter = styled(Stack)(({ theme }) => ({
  position: 'absolute',
  zIndex: 3,
  right: 16,
  bottom: 16,
  maxWidth: '90%',
  alignItems: 'center',
  gap: 8,
  textAlign: 'center',

  [theme.breakpoints.up('md')]: {
    right: 24,
    bottom: 24,
    gap: 12,
  },

  [theme.breakpoints.up('lg')]: {
    right: '7%',
    bottom: 36,
  },
}));

// CAPTION
export const GalleryCenterCaption = styled(Typography)(({ theme }) => ({
  fontSize: 9,
  lineHeight: 1.6,
  letterSpacing: '0.16em',
  color: alpha('#fff', 0.75),

  [theme.breakpoints.up('md')]: {
    fontSize: 12,
    letterSpacing: '0.25em',
  },
}));

// DIVIDER
export const GalleryCenterDivider = styled(Box)({
  width: '70%',
  height: 1,
  background:
    'linear-gradient(90deg, transparent, rgba(255,255,255,.6), transparent)',
});
