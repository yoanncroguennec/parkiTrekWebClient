'use client';

import { styled, Paper, Stack, Typography, Divider } from '@mui/material';

// CARD PRINCIPALE
export const StyledCard = styled(Paper)(({ theme }) => ({
  width: '100%',
  height: '100%',
  minWidth: 0,

  borderRadius: '18px',
  border: '1px solid #E8ECE9',
  overflow: 'hidden',

  transition: 'transform .3s ease, box-shadow .3s ease, border-color .3s ease',

  [theme.breakpoints.up('md')]: {
    borderRadius: '24px',

    '&:hover': {
      transform: 'translateY(-6px)',
      boxShadow: '0 18px 45px rgba(20,50,40,.09)',
      borderColor: '#B9DCCF',
    },
  },
}));

// CONTENU PRINCIPAL
export const CardContent = styled(Stack)(({ theme }) => ({
  width: '100%',
  boxSizing: 'border-box',
  padding: theme.spacing(2),
  gap: theme.spacing(2),

  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(3),
    gap: theme.spacing(2.5),
  },
}));

// DESCRIPTION
export const Description = styled(Typography)(({ theme }) => ({
  fontSize: '13px',
  lineHeight: 1.6,

  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',

  minHeight: 62,

  [theme.breakpoints.up('md')]: {
    fontSize: '14px',
    lineHeight: 1.7,
    minHeight: 70,
  },
}));

// SÉPARATEUR
export const CardDivider = styled(Divider)({
  borderColor: '#EDF0E9',
});

// HORAIRES
export const OpeningHours = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.spacing(1),

  color: '#16836F',

  '& svg': {
    flexShrink: 0,
    fontSize: 17,
  },

  [theme.breakpoints.up('md')]: {
    '& svg': {
      fontSize: 19,
    },
  },
}));

// TEXTE HORAIRES
export const OpeningHoursText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontWeight: 700,
  fontSize: '12px',
  lineHeight: 1.5,

  [theme.breakpoints.up('md')]: {
    fontSize: '14px',
  },
}));

// RENDEZ-VOUS
export const Appointment = styled(Typography)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.75),

  fontSize: '11px',
  lineHeight: 1.5,

  '& svg': {
    flexShrink: 0,
    fontSize: 15,
  },

  [theme.breakpoints.up('md')]: {
    fontSize: '12px',

    '& svg': {
      fontSize: 16,
    },
  },
}));
