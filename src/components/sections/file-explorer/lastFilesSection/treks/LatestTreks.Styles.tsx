'use client';

import Image from 'next/image';

import { Box, Button, Stack, Typography, styled } from '@mui/material';

export const TrekSection = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  minWidth: 0,
  marginBottom: theme.spacing(5),
  overflow: 'hidden',
  isolation: 'isolate',

  '&::before': {
    content: '""',
    position: 'absolute',
    zIndex: -1,
    top: '5%',
    left: '-10%',
    width: '50%',
    height: '90%',
    background:
      'radial-gradient(ellipse, rgba(81, 172, 49, 0.13), transparent 70%)',
    filter: 'blur(50px)',
    pointerEvents: 'none',
  },

  '&::after': {
    content: '""',
    position: 'absolute',
    zIndex: -1,
    right: '-10%',
    bottom: 0,
    width: '45%',
    height: '70%',
    background:
      'radial-gradient(ellipse, rgba(166, 217, 74, 0.08), transparent 70%)',
    filter: 'blur(60px)',
    pointerEvents: 'none',
  },
}));

/* =========================================================
   HEADER
========================================================= */

export const TrekHeader = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '20px',
  marginBottom: '24px',

  [theme.breakpoints.down('sm')]: {
    alignItems: 'flex-start',
    flexDirection: 'column',
    gap: '15px',
  },
}));

export const TrekHeaderLeft = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: '15px',
  minWidth: 0,
});

export const TrekHeaderIcon = styled(Box)({
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  width: '58px',
  height: '58px',
  color: '#a6d94a',
  borderRadius: '16px',
  background:
    'linear-gradient(145deg, rgba(166,217,74,0.17), rgba(30,70,37,0.35))',
  border: '1px solid rgba(166,217,74,0.25)',
  boxShadow: '0 0 25px rgba(166,217,74,0.08)',

  '& svg': {
    fontSize: '29px',
  },
});

export const TrekHeading = styled(Typography)(({ theme }) => ({
  color: '#f4f8f4',
  fontSize: '24px',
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

export const TrekSubtitle = styled(Typography)({
  marginTop: '5px',
  color: 'rgba(225, 237, 227, 0.72)',
  fontSize: '13px',
  lineHeight: 1.5,
});

export const ViewAllButton = styled(Button)({
  minHeight: '42px',
  padding: '0 17px',
  flexShrink: 0,
  gap: '10px',
  color: '#e9f3e8',
  border: '1px solid rgba(166,217,74,0.55)',
  borderRadius: '30px',
  background: 'rgba(12, 35, 23, 0.45)',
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
   TREK LAYOUT
========================================================= */

export const TrekGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1.2fr 1fr',
  gap: '26px',
  width: '100%',
  minWidth: 0,

  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: '1fr',
    gap: '18px',
  },
}));

/* =========================================================
   FEATURED TREK
========================================================= */

export const FeaturedTrek = styled(Box)({
  position: 'relative',
  display: 'block',
  minWidth: 0,
  minHeight: '340px',
  overflow: 'hidden',
  isolation: 'isolate',
  borderRadius: '25px',
  textDecoration: 'none',
  color: '#fff',
  border: '1px solid rgba(166,217,74,0.6)',
  background: '#12251c',
  boxShadow: `
    0 0 30px rgba(75, 180, 47, 0.14),
    0 18px 45px rgba(0,0,0,0.28)
  `,
  transition: 'transform 0.35s ease, box-shadow 0.35s ease',

  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: `
      0 0 38px rgba(166,217,74,0.23),
      0 22px 50px rgba(0,0,0,0.35)
    `,
  },

  '&:hover .featured-image': {
    transform: 'scale(1.07)',
  },

  '&:hover .featured-arrow': {
    color: '#07140d',
    background: '#a6d94a',
    transform: 'translateX(4px)',
  },
});

export const FeaturedImage = styled(Image)({
  position: 'absolute',
  zIndex: -2,
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center',
  transition: 'transform 0.8s cubic-bezier(0.2,0.7,0.2,1)',
});

export const FeaturedOverlay = styled(Box)({
  position: 'absolute',
  zIndex: -1,
  inset: 0,
  background: `
    linear-gradient(
      180deg,
      rgba(2, 13, 10, 0.02) 15%,
      rgba(2, 13, 10, 0.12) 40%,
      rgba(2, 13, 10, 0.90) 100%
    )
  `,
});

export const FeaturedContent = styled(Stack)({
  position: 'absolute',
  inset: 0,
  justifyContent: 'flex-end',
  padding: '25px',
  gap: '15px',
});

export const FeaturedBadge = styled(Stack)({
  position: 'absolute',
  top: '20px',
  left: '20px',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '7px',
  width: 'fit-content',
  padding: '8px 12px',
  borderRadius: '30px',
  color: '#10200c',
  background: '#a6d94a',
  fontSize: '11px',
  fontWeight: 850,
  letterSpacing: '0.3px',
  boxShadow: '0 5px 20px rgba(0,0,0,0.2)',

  '& svg': {
    fontSize: '15px',
  },
});

export const FeaturedPlay = styled(Box)({
  position: 'absolute',
  top: '20px',
  right: '20px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '46px',
  height: '46px',
  color: '#fff',
  border: '1px solid rgba(255,255,255,0.3)',
  borderRadius: '50%',
  background: 'rgba(3,15,11,0.55)',
  backdropFilter: 'blur(10px)',
  transition: 'all 0.25s ease',

  '& svg': {
    fontSize: '19px',
  },
});

export const FeaturedTitle = styled(Typography)({
  color: '#fff',
  fontSize: 'clamp(24px, 2.2vw, 32px)',
  fontWeight: 850,
  letterSpacing: '-0.7px',
  lineHeight: 1.15,
  textShadow: '0 3px 15px rgba(0,0,0,0.45)',
});

export const FeaturedMeta = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '17px',
});

export const MetaItem = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: '7px',
  color: '#f2f6ef',
  fontSize: '12px',
  fontWeight: 600,

  '& svg': {
    flexShrink: 0,
    color: '#a6d94a',
    fontSize: '17px',
  },
});

export const FeaturedArrow = styled(Box)({
  position: 'absolute',
  right: '22px',
  bottom: '22px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '48px',
  height: '48px',
  color: '#a6d94a',
  border: '1px solid rgba(166,217,74,0.7)',
  borderRadius: '50%',
  background: 'rgba(3,15,11,0.65)',
  transition: 'all 0.25s ease',

  '& svg': {
    fontSize: '23px',
  },
});

/* =========================================================
   SECONDARY TREKS
========================================================= */

export const SecondaryTreks = styled(Stack)({
  gap: '18px',
  minWidth: 0,
});

export const SecondaryTrek = styled(Box)({
  display: 'grid',
  gridTemplateColumns: '43% minmax(0, 1fr)',
  alignItems: 'stretch',
  minWidth: 0,
  minHeight: '150px',
  overflow: 'hidden',
  color: '#fff',
  textDecoration: 'none',
  border: '1px solid rgba(170,210,180,0.18)',
  borderRadius: '22px',
  background: `
    radial-gradient(ellipse at 100% 0%, rgba(166,217,74,0.08), transparent 55%),
    linear-gradient(120deg, rgba(24,48,39,0.94), rgba(7,23,19,0.98))
  `,
  transition: 'all 0.3s ease',

  '&:hover': {
    transform: 'translateX(5px)',
    borderColor: 'rgba(166,217,74,0.55)',
    boxShadow: '0 8px 30px rgba(0,0,0,0.25)',
  },

  '&:hover .secondary-image': {
    transform: 'scale(1.08)',
  },

  '&:hover .secondary-arrow': {
    color: '#07140d',
    background: '#a6d94a',
  },

  '@media (max-width: 599px)': {
    gridTemplateColumns: '1fr',
  },
});

export const SecondaryImageWrapper = styled(Box)({
  position: 'relative',
  minWidth: 0,
  minHeight: '150px',
  overflow: 'hidden',

  '@media (max-width: 599px)': {
    minHeight: '180px',
  },
});

export const SecondaryImage = styled(Image)({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'transform 0.6s ease',
});

export const SecondaryContent = styled(Stack)({
  position: 'relative',
  justifyContent: 'center',
  minWidth: 0,
  gap: '11px',
  padding: '18px',
});

export const SecondaryTitleRow = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: '9px',
  minWidth: 0,

  '& svg': {
    flexShrink: 0,
    color: '#a6d94a',
    fontSize: '23px',
  },
});

export const SecondaryTitle = styled(Typography)({
  minWidth: 0,
  overflow: 'hidden',
  color: '#f4f8f4',
  fontSize: '17px',
  fontWeight: 800,
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const SecondaryLocation = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: '8px',
  color: 'rgba(230,240,232,0.75)',

  '& svg': {
    flexShrink: 0,
    color: '#a6d94a',
    fontSize: '16px',
  },

  '& .MuiTypography-root': {
    overflow: 'hidden',
    fontSize: '12px',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
});

export const SecondaryStats = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '15px',
});

export const SecondaryStat = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: '6px',
  color: '#eaf1e8',

  '& svg': {
    color: '#a6d94a',
    fontSize: '16px',
  },

  '& .MuiTypography-root': {
    fontSize: '11px',
    fontWeight: 600,
  },
});

export const SecondaryArrow = styled(Box)({
  position: 'absolute',
  top: '50%',
  right: '15px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '42px',
  height: '42px',
  color: '#a6d94a',
  border: '1px solid rgba(166,217,74,0.55)',
  borderRadius: '50%',
  background: 'rgba(4,19,13,0.65)',
  transform: 'translateY(-50%)',
  transition: 'all 0.25s ease',

  '& svg': {
    fontSize: '21px',
  },

  '@media (max-width: 599px)': {
    top: 'auto',
    bottom: '15px',
    transform: 'none',
  },
});
