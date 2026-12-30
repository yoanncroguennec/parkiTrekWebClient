import { Box, Stack, Typography, styled } from '@mui/material';
// CONSTANTS
import { GALLERY_BG_PHOTO } from '../../constants/GallerySelection.constants';

export const GalleryStage = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  maxWidth: 1100,
  aspectRatio: '1000 / 520',

  margin: '64px auto 0',

  // HOVER DES CARTES
  '&:hover .gallery-photo-card': {
    transform: 'translateX(-25px) scale(.98)',
    filter: 'blur(0px)',
  },

  '&:hover .gallery-video-card': {
    transform: 'translateX(25px) scale(.98)',
  },

  // HOVER PHOTO
  '& .gallery-photo-card:hover': {
    transform: 'translateX(-40px) scale(1.03)',
    filter: 'blur(0)',
    zIndex: 10,
  },

  // HOVER VIDÉO
  '& .gallery-video-card:hover': {
    transform: 'translateX(40px) scale(1.03)',
    zIndex: 10,
  },

  // RESPONSIVE
  [theme.breakpoints.down('lg')]: {
    maxWidth: 900,
  },
}));

/* =========================================================
   PHOTO CARD
========================================================= */

export const PhotoCard = styled(Box)(({ theme }) => ({
  position: 'absolute',
  inset: '0 auto 0 0',
  width: '60%',
  height: '100%',

  clipPath: 'polygon(0 0,100% 0,75% 100%,0 100%)',

  // IMAGE DE FOND
  backgroundImage: `url("${GALLERY_BG_PHOTO}")`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',

  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  alignItems: 'center',

  paddingBottom: theme.spacing(6),

  transform: 'scale(.95)',
  filter: 'blur(4px)',

  border: '2px solid transparent',

  transition:
    'transform .9s cubic-bezier(.77,0,.175,1), filter .9s cubic-bezier(.77,0,.175,1), box-shadow .4s ease, border-color .4s ease',

  boxShadow: '0 40px 80px rgba(0,0,0,.35)',

  '&:hover': {
    borderColor: 'rgba(255,255,255,.9)',
    boxShadow: `
      0 0 0 1px rgba(255,255,255,.4),
      0 0 40px rgba(255,255,255,.12),
      0 35px 90px rgba(0,0,0,.55)
    `,
  },
}));

/* =========================================================
   VIDEO CARD
========================================================= */

export const VideoCard = styled(Box)(() => ({
  position: 'absolute',
  inset: '0 0 0 auto',

  width: '60%',
  height: '100%',

  clipPath: 'polygon(25% 0,100% 0,100% 100%,0 100%)',

  overflow: 'hidden',
  border: '2px solid transparent',

  transition:
    'transform .9s cubic-bezier(.77,0,.175,1), box-shadow .4s ease, border-color .4s ease',

  boxShadow: '0 40px 80px rgba(0,0,0,.35)',

  '&:hover': {
    borderColor: '#FB2E2E',
    boxShadow: '0 0 0 2px rgba(251,46,46,.25), 0 35px 90px rgba(251,46,46,.45)',
  },
}));

/* =========================================================
   VIDEO BACKGROUND
========================================================= */

export const VideoBackground = styled('video')({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

/* =========================================================
   VIDEO OVERLAY
========================================================= */

export const VideoOverlay = styled(Box)({
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(to top, rgba(0,0,0,.55), rgba(0,0,0,.15))',
});

/* =========================================================
   CARD CONTENT
========================================================= */

export const CardContent = styled(Stack)(({ theme }) => ({
  position: 'absolute',
  inset: 0,
  justifyContent: 'flex-end',
  alignItems: 'center',
  paddingBottom: theme.spacing(6),
}));

/* =========================================================
   CARD TITLE
========================================================= */

export const CardTitle = styled(Typography)(({ theme }) => ({
  color: '#FFFFFF',
  fontWeight: 700,
  letterSpacing: 10,
  fontSize: '2rem',

  [theme.breakpoints.up('md')]: {
    fontSize: '3rem',
  },
}));

/* =========================================================
   CARD DIVIDER
========================================================= */

export const CardDivider = styled(Box)(({ theme }) => ({
  width: 120,
  height: 2,
  backgroundColor: '#FFFFFF',
  margin: theme.spacing(3, 0),
}));

/* =========================================================
   PLAY ACTION
========================================================= */

export const PlayAction = styled(Box)(({ theme }) => ({
  width: 64,
  height: 64,

  borderRadius: '50%',
  border: '2px solid #FFFFFF',

  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',

  transition: '.35s ease',

  '&:hover': {
    transform: 'scale(1.08)',
    background: 'rgba(255,255,255,.08)',
  },

  [theme.breakpoints.up('md')]: {
    width: 80,
    height: 80,
  },
}));
