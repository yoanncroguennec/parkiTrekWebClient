import { Box, styled } from '@mui/material';

export const GalleryBackground = styled(Box)(() => ({
  position: 'absolute',
  inset: 0,
  zIndex: -3,
  backgroundColor: '#032b32',
}));

export const backgroundImageStyle = {
  objectFit: 'cover' as const,
  objectPosition: 'center' as const,
};

export const GalleryOverlay = styled(Box)(() => ({
  position: 'absolute',
  inset: 0,
  zIndex: -2,
  pointerEvents: 'none',
  background: `
    linear-gradient(90deg,
      rgba(2, 28, 38, .94) 0%,
      rgba(2, 35, 43, .78) 29%,
      rgba(3, 38, 43, .25) 57%,
      rgba(2, 23, 30, .08) 100%),
    linear-gradient(0deg,
      rgba(1, 20, 25, .72) 0%,
      transparent 32%,
      rgba(0, 20, 30, .12) 100%)
  `,
}));
