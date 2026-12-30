'use client';

import { Stack, StackProps, styled, Typography } from '@mui/material';
import type { TypographyProps } from '@mui/material';

export const GalleryHeroContainer = styled(Stack)<StackProps>({
  alignItems: 'center',
  background:
    'radial-gradient(circle at 70% 20%, #000 0%, #000 35%, #000 70%, #000 100%)',
  justifyContent: 'center',
  height: '100vh',
  width: '100%',
});

export const Title = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: '#fff',
  fontSize: '7rem',
  fontWeight: 300,
  lineHeight: 1.1,
  maxWidth: '700px',
  [theme.breakpoints.down('lg')]: {
    fontSize: '5.5rem',
  },

  [theme.breakpoints.down('md')]: {
    fontSize: '4rem',
    maxWidth: '100%',
  },

  [theme.breakpoints.down('sm')]: {
    fontSize: '3rem',
  },
}));

export const Description = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: 'rgba(255,255,255,.7)',
  fontSize: '1.2rem',
  lineHeight: 1.8,
  maxWidth: '650px',
  [theme.breakpoints.down('md')]: {
    maxWidth: '100%',
    margin: '0 auto',
    fontSize: '1.05rem',
  },

  [theme.breakpoints.down('sm')]: {
    fontSize: '1rem',
    lineHeight: 1.7,
  },
}));
