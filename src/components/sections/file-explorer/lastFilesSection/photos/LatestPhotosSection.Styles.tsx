'use client';

import Image from 'next/image';
import { Box, Stack, Typography, Button, styled } from '@mui/material';
import type { BoxProps, ButtonProps } from '@mui/material';
import { Link } from '@/i18n/navigation';

export const PhotosSection = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  minWidth: 0,
  marginBottom: theme.spacing(5),
  isolation: 'isolate',

  '&::before': {
    content: '""',
    position: 'absolute',
    zIndex: -1,
    top: '5%',
    left: '-10%',
    width: '65%',
    height: '100%',
    background:
      'radial-gradient(ellipse, rgba(30, 150, 68, 0.13), transparent 70%)',
    filter: 'blur(55px)',
    pointerEvents: 'none',
  },

  '&::after': {
    content: '""',
    position: 'absolute',
    zIndex: -1,
    right: '-10%',
    bottom: 0,
    width: '45%',
    height: '80%',
    background:
      'radial-gradient(ellipse, rgba(166, 217, 74, 0.08), transparent 70%)',
    filter: 'blur(60px)',
    pointerEvents: 'none',
  },
}));

/* =========================================================
   HEADER
========================================================= */

export const PhotosHeader = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '20px',
  marginBottom: '22px',

  [theme.breakpoints.down('sm')]: {
    alignItems: 'flex-start',
    flexDirection: 'column',
    gap: '15px',
  },
}));

export const PhotosHeaderLeft = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: '16px',
  minWidth: 0,
});

export const PhotosHeaderIcon = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: '64px',
  height: '64px',
  color: '#a6d94a',
  borderRadius: '17px',
  background:
    'linear-gradient(145deg, rgba(166,217,74,0.20), rgba(23,67,36,0.40))',
  border: '1px solid rgba(166,217,74,0.23)',
  boxShadow: '0 0 24px rgba(166,217,74,0.08)',

  '& svg': {
    fontSize: '34px',
    strokeWidth: 2.5,
  },
});

export const PhotosHeading = styled(Typography)(({ theme }) => ({
  color: '#f4f8f4',
  fontSize: '25px',
  fontWeight: 850,
  letterSpacing: '-0.7px',
  lineHeight: 1.2,

  '& span': {
    color: '#a6d94a',
  },

  [theme.breakpoints.down('sm')]: {
    fontSize: '21px',
  },
}));

export const PhotosDescription = styled(Typography)({
  marginTop: '5px',
  color: 'rgba(225,237,227,0.78)',
  fontSize: '13px',
  lineHeight: 1.5,
});

export const GalleryButton = styled(Button)<ButtonProps>({
  minHeight: '43px',
  padding: '0 18px',
  gap: '10px',
  flexShrink: 0,
  color: '#f4f8f4',
  border: '1px solid rgba(166,217,74,0.65)',
  borderRadius: '30px',
  background: 'rgba(8,28,19,0.55)',
  textTransform: 'none',
  fontSize: '12px',
  fontWeight: 700,
  transition: 'all 0.25s ease',

  '& svg': {
    color: '#a6d94a',
    fontSize: '18px',
    transition: 'transform 0.25s ease',
  },

  '&:hover': {
    color: '#07140d',
    background: '#a6d94a',
    borderColor: '#a6d94a',

    '& svg': {
      color: '#07140d',
      transform: 'translateX(4px)',
    },
  },
});

/* =========================================================
   GALLERY GRID
========================================================= */

export const GalleryGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 2.1fr) minmax(0, 2fr) minmax(130px, 0.55fr)',
  gap: '17px',
  width: '100%',
  minWidth: 0,
  alignItems: 'stretch',

  [theme.breakpoints.down('lg')]: {
    gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)',
  },

  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
    gap: '13px',
  },
}));

/* =========================================================
   FEATURED PHOTO
========================================================= */

export const FeaturedPhoto = styled(Box)({
  position: 'relative',
  display: 'block',
  minWidth: 0,
  minHeight: '310px',
  overflow: 'hidden',
  isolation: 'isolate',
  borderRadius: '25px',
  background: '#14251d',
  border: '1px solid rgba(166,217,74,0.75)',
  boxShadow: `
    0 0 22px rgba(166,217,74,0.17),
    0 15px 35px rgba(0,0,0,0.28)
  `,
  textDecoration: 'none',
  transition: 'border-color 0.3s ease, box-shadow 0.3s ease',

  '&:hover': {
    borderColor: '#b9ed5b',
    boxShadow: `
      0 0 35px rgba(166,217,74,0.32),
      0 18px 40px rgba(0,0,0,0.35)
    `,
  },

  '&:hover .featured-photo-image': {
    transform: 'scale(1.06)',
  },

  '&:hover .featured-corner': {
    opacity: 1,
    transform: 'scale(1.12)',
  },

  '@media (max-width: 599px)': {
    minHeight: '270px',
  },
});

export const FeaturedPhotoImage = styled(Image)({
  position: 'absolute',
  zIndex: -2,
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center',
  transition: 'transform 0.9s cubic-bezier(0.2,0.7,0.2,1)',
});

export const FeaturedPhotoOverlay = styled(Box)({
  position: 'absolute',
  zIndex: -1,
  inset: 0,
  background: `
    linear-gradient(
      180deg,
      rgba(3,13,10,0.02) 40%,
      rgba(3,13,10,0.22) 70%,
      rgba(3,13,10,0.75) 100%
    )
  `,
});

export const FeaturedPhotoBadge = styled(Stack)({
  position: 'absolute',
  left: '18px',
  bottom: '18px',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '8px',
  padding: '9px 13px',
  color: '#fff',
  borderRadius: '30px',
  background: 'rgba(4,17,12,0.82)',
  border: '1px solid rgba(166,217,74,0.45)',
  backdropFilter: 'blur(10px)',
  fontSize: '12px',
  fontWeight: 750,

  '& svg': {
    color: '#a6d94a',
    fontSize: '16px',
  },
});

export const FeaturedPhotoTitle = styled(Typography)({
  position: 'absolute',
  left: '20px',
  top: '20px',
  maxWidth: '75%',
  color: '#fff',
  fontSize: '17px',
  fontWeight: 800,
  textShadow: '0 2px 12px rgba(0,0,0,0.5)',
});

export const FeaturedCorner = styled(Box)({
  position: 'absolute',
  width: '27px',
  height: '27px',
  borderColor: '#fff',
  borderStyle: 'solid',
  opacity: 0.85,
  transition: 'all 0.3s ease',

  '&.top-left': {
    top: '19px',
    left: '19px',
    borderWidth: '3px 0 0 3px',
    borderTopLeftRadius: '3px',
  },

  '&.top-right': {
    top: '19px',
    right: '19px',
    borderWidth: '3px 3px 0 0',
    borderTopRightRadius: '3px',
  },

  '&.bottom-left': {
    bottom: '19px',
    left: '19px',
    borderWidth: '0 0 3px 3px',
    borderBottomLeftRadius: '3px',
  },

  '&.bottom-right': {
    bottom: '19px',
    right: '19px',
    borderWidth: '0 3px 3px 0',
    borderBottomRightRadius: '3px',
  },
});

/* =========================================================
   PHOTO MOSAIC
========================================================= */

export const PhotoMosaic = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
  gap: '15px',
  minWidth: 0,
  minHeight: '310px',

  [theme.breakpoints.down('sm')]: {
    minHeight: 'auto',
    gridTemplateRows: 'repeat(2, 125px)',
    gap: '10px',
  },
}));

export const PhotoTile = styled(Link)({
  position: 'relative',
  display: 'block',
  minWidth: 0,
  minHeight: 0,
  overflow: 'hidden',
  borderRadius: '19px',
  border: '1px solid rgba(177,215,185,0.18)',
  background: '#14251d',
  textDecoration: 'none',
  transition: 'border-color 0.3s ease, box-shadow 0.3s ease',

  '&:hover': {
    borderColor: 'rgba(166,217,74,0.75)',
    boxShadow: '0 0 22px rgba(166,217,74,0.17)',
  },

  '&:hover .mosaic-image': {
    transform: 'scale(1.09)',
  },

  '&:after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, transparent 65%, rgba(0,0,0,0.35))',
    pointerEvents: 'none',
  },
});

export const MosaicImage = styled(Image)({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'transform 0.7s ease',
});

/* =========================================================
   MORE PHOTOS CARD
========================================================= */

export const MorePhotosCard = styled(Link)(({ theme }) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '12px',
  minWidth: 0,
  minHeight: '310px',
  overflow: 'hidden',
  padding: '15px',
  color: '#f4f8f4',
  textAlign: 'center',
  textDecoration: 'none',
  border: '1px solid rgba(166,217,74,0.65)',
  borderRadius: '23px',
  background: `
    radial-gradient(circle at 50% 20%, rgba(166,217,74,0.15), transparent 60%),
    linear-gradient(150deg, #193b22, #071b13)
  `,
  boxShadow: 'inset 0 0 35px rgba(166,217,74,0.06)',
  transition: 'all 0.3s ease',

  '&:hover': {
    borderColor: '#b9ed5b',
    boxShadow: '0 0 28px rgba(166,217,74,0.22)',
    transform: 'translateY(-4px)',
  },

  '&:hover .more-photos-arrow': {
    color: '#07140d',
    background: '#a6d94a',
    transform: 'translateX(4px)',
  },

  [theme.breakpoints.down('lg')]: {
    gridColumn: '1 / -1',
    minHeight: '125px',
    flexDirection: 'row',
    justifyContent: 'center',
  },

  [theme.breakpoints.down('sm')]: {
    minHeight: '115px',
  },
}));

export const MorePhotosIcon = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '53px',
  height: '53px',
  color: '#a6d94a',
  borderRadius: '15px',
  background: 'rgba(166,217,74,0.10)',
  border: '1px solid rgba(166,217,74,0.18)',

  '& svg': {
    fontSize: '29px',
  },
});

export const MorePhotosNumber = styled(Typography)({
  color: '#fff',
  fontSize: '37px',
  fontWeight: 900,
  letterSpacing: '-1.5px',
  lineHeight: 1,
});

export const MorePhotosLabel = styled(Typography)({
  color: 'rgba(238,245,237,0.85)',
  fontSize: '13px',
  fontWeight: 500,
});

export const MorePhotosArrow = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '47px',
  height: '47px',
  marginTop: '5px',
  color: '#a6d94a',
  border: '1px solid rgba(166,217,74,0.65)',
  borderRadius: '50%',
  transition: 'all 0.25s ease',

  '& svg': {
    fontSize: '24px',
  },
});
