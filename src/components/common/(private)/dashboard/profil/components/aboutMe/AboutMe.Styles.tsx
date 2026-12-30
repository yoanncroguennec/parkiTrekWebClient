'use client';

import { Box, Divider, Paper, Stack, Typography, styled } from '@mui/material';

// DESCRIPTION
export const AboutDescription = styled(Typography)(({ theme }) => ({
  fontSize: '14px',
  lineHeight: 1.6,
  margin: theme.spacing(1.5),

  [theme.breakpoints.up('md')]: {
    fontSize: '16px',
    margin: theme.spacing(1.5),
  },
}));

// CONTENEUR DES INFORMATIONS
export const InfoPaper = styled(Paper)(({ theme }) => ({
  borderRadius: '18px',

  display: 'flex',
  flexDirection: 'column',

  gap: theme.spacing(1),

  padding: theme.spacing(1.5),
  margin: theme.spacing(1.5),

  border: '1px solid #E8EBE4',

  backgroundColor: '#FFFFFF',

  [theme.breakpoints.up('md')]: {
    borderRadius: '24px',
    padding: theme.spacing(2),
    margin: theme.spacing(2.5),
  },
}));

// LISTE DES INFORMATIONS
export const InfoList = styled(Stack)(({ theme }) => ({
  width: '100%',
  gap: theme.spacing(1),
}));

// SÉPARATEUR
export const InfoDivider = styled(Divider)({
  borderColor: '#EDF0E9',
});

// CONTENEUR SÉCURITÉ
export const SecurityPaper = styled(Paper)(({ theme }) => ({
  borderRadius: '18px',

  display: 'flex',
  flexDirection: 'column',

  gap: theme.spacing(1.5),

  padding: theme.spacing(1.5),
  margin: theme.spacing(1.5),

  border: '1px solid #E8EBE4',

  backgroundColor: '#FFFFFF',

  [theme.breakpoints.up('md')]: {
    borderRadius: '24px',
    padding: theme.spacing(2),
    margin: theme.spacing(2.5),
    gap: theme.spacing(2),
  },
}));

// EN-TÊTE SÉCURITÉ
export const SecurityHeader = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  flexDirection: 'row',
  gap: theme.spacing(1),
}));

// TITRE SÉCURITÉ
export const SecurityTitle = styled(Typography)({
  fontSize: '16px',
  fontWeight: 'bold',

  '@media (min-width: 900px)': {
    fontSize: '18px',
  },
});

// GRILLE SÉCURITÉ
export const SecurityGrid = styled(Box)(({ theme }) => ({
  display: 'grid',

  gridTemplateColumns: '1fr',

  gap: theme.spacing(2),

  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: theme.spacing(3),
  },
}));

// ÉLÉMENTS SÉCURITÉ
export const SecurityItem = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  flexDirection: 'row',
  flexWrap: 'wrap',

  gap: theme.spacing(1),

  minWidth: 0,
}));
