import { Box, Stack, Typography, alpha, styled } from '@mui/material';
import type { TypographyProps } from '@mui/material';

export const GREEN = '#43D6A0';

export const GalleryContent = styled(Box)(({ theme }) => ({
  position: 'relative',
  zIndex: 2,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  minHeight: '100%',
  boxSizing: 'border-box',
  padding: '100px 24px 150px',

  [theme.breakpoints.up('md')]: {
    minHeight: '100%',
    padding: '64px 56px 100px',
  },

  [theme.breakpoints.up('lg')]: {
    paddingLeft: 88,
    paddingRight: 88,
  },
}));

export const GalleryContentInner = styled(Box)(() => ({
  // background: "red",
  position: 'relative',
  zIndex: 2,
  width: '100%',
  maxWidth: '650px',
}));

export const GalleryBrand = styled(Stack)(() => ({
  alignItems: 'center',
  flexDirection: 'row',
  flexShrink: 0,
}));

export const BrandName = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: 25,
  letterSpacing: '0.25em',
  fontWeight: 700,

  [theme.breakpoints.up('md')]: {
    fontSize: 35,
    letterSpacing: '0.38em',
  },
}));

export const BrandSubtitle = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    marginTop: 4,
    fontSize: 10,
    letterSpacing: '0.16em',
    color: alpha('#fff', 0.62),

    [theme.breakpoints.up('md')]: {
      fontSize: 14,
      letterSpacing: '0.27em',
    },
  }),
);

/* =========================================================
   EYEBROW
========================================================= */

export const GalleryEyebrow = styled(Stack)(() => ({
  alignItems: 'center',
  flexDirection: 'row',
  gap: 15,
  marginBottom: 20,
}));

export const GalleryEyebrowLabel = styled(Typography)(({ theme }) => ({
  color: GREEN,
  fontSize: 11,
  letterSpacing: '0.3em',
  fontWeight: 600,

  [theme.breakpoints.up('md')]: {
    fontSize: 16,
    letterSpacing: '0.55em',
  },
}));

export const GalleryEyebrowLine = styled(Box)(() => ({
  width: 48,
  height: 1,
  flexShrink: 0,
  backgroundColor: GREEN,
}));

/* =========================================================
   TYPOGRAPHY
========================================================= */

export const GalleryHeading = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    fontSize: 'clamp(3.5rem, 14vw, 5rem)',
    fontWeight: 400,
    lineHeight: 0.84,
    letterSpacing: '-0.075em',
    fontFamily: 'Georgia, "Times New Roman", serif',

    '& em': {
      color: GREEN,
      fontWeight: 400,
    },

    [theme.breakpoints.up('md')]: {
      fontSize: 'clamp(5.5rem, 8.2vw, 8.5rem)',
    },
  }),
);

export const GalleryDescription = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    maxWidth: 460,
    marginTop: 24,
    fontSize: 14,
    lineHeight: 1.9,
    color: alpha('#fff', 0.82),

    [theme.breakpoints.up('md')]: {
      marginTop: 28,
      fontSize: 16,
    },
  }),
);
