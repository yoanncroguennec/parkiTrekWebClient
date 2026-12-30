import { Box, styled } from '@mui/material';

export const MobileGallery = styled(Box)(({ theme }) => ({
  width: '90vw',
  maxWidth: 520,
  aspectRatio: '1 / 1',
  position: 'relative',

  [theme.breakpoints.up('sm')]: {
    width: '80vw',
  },
}));

export const GallerySvg = styled('svg')({
  width: '100%',
  height: '100%',
});

export const InteractiveArea = styled('g')({
  cursor: 'pointer',
});

export const GalleryVideo = styled('video')({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  pointerEvents: 'none',
});

export const SectionTitle = styled('text')({
  fill: '#fff',
  fontSize: 70,
  fontWeight: 700,
  letterSpacing: 4,
  textShadow: '1px 1px 4px red',
  textTransform: 'uppercase',
});

export const SectionSubtitle = styled('text')({
  fill: '#fff',
  fontSize: 40,
  opacity: 0.9,
  textShadow: '1px 1px 4px red',
});
