import { Button, Stack, Typography, Box, alpha, styled } from '@mui/material';

import type { ButtonProps, TypographyProps } from '@mui/material';

// ========================================
// CONSTANTES
// ========================================

export const GREEN = '#43D6A0';

// ========================================
// CONTENEUR DES ACTIONS
// ========================================

export const GalleryActions = styled(Stack)(() => ({
  alignItems: 'center',
  flexDirection: 'row',
  justifyContent: 'flex-end',
  flexWrap: 'wrap',
  gap: 15,
  maxWidth: '80%',
}));

// ========================================
// BOUTON GALERIE
// ========================================

export const GalleryCTA = styled(Button)<ButtonProps>(({ theme }) => ({
  position: 'relative',
  overflow: 'hidden',

  minHeight: 58,
  paddingLeft: 20,
  paddingRight: 16,
  gap: 12,

  borderRadius: 100,
  border: `1px solid ${alpha(GREEN, 0.75)}`,

  color: '#fff',
  backgroundColor: alpha('#062f35', 0.5),
  backdropFilter: 'blur(14px)',

  fontSize: 10,
  letterSpacing: '0.2em',
  fontWeight: 700,

  transition: 'background-color .35s ease, box-shadow .35s ease',

  // Icône flèche
  '& .MuiButton-endIcon': {
    display: 'grid',
    placeItems: 'center',

    width: 36,
    height: 36,
    marginLeft: 8,

    borderRadius: '50%',

    color: '#062f35',
    backgroundColor: GREEN,

    transition: 'transform .4s ease',
  },

  // Effet lumineux
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,

    background: `linear-gradient(
        110deg,
        transparent,
        ${alpha(GREEN, 0.2)},
        transparent
      )`,

    transform: 'translateX(-120%)',
    transition: 'transform .7s ease',

    pointerEvents: 'none',
  },

  // Survol
  '&:hover': {
    backgroundColor: alpha(GREEN, 0.12),
    boxShadow: `0 0 38px ${alpha(GREEN, 0.2)}`,

    '&::before': {
      transform: 'translateX(120%)',
    },

    '& .MuiButton-endIcon': {
      transform: 'rotate(-45deg)',
    },
  },

  // Responsive desktop
  [theme.breakpoints.up('md')]: {
    minHeight: 66,
    paddingLeft: 28,
    paddingRight: 20,
    gap: 16,
    fontSize: 11,

    '& .MuiButton-endIcon': {
      width: 42,
      height: 42,
    },
  },
}));

// ========================================
// LIBELLÉ VOIR PLUS
// ========================================

export const GalleryLabel = styled(Box)(() => ({
  display: 'block',
  textAlign: 'left',
}));

// ========================================
// CONTENEUR ICÔNE + COMPTEUR
// ========================================

export const GalleryPhotoInfo = styled(Stack)(() => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
  marginLeft: 16,
}));

// ========================================
// NOMBRE DE PHOTOS
// ========================================

export const GalleryPhotoCount = styled(Typography)<TypographyProps>(() => ({
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: '0.16em',
}));
