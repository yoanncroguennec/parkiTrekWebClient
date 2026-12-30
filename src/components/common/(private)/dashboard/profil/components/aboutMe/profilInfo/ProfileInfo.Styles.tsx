'use client';

import { Box, Stack, Typography, styled } from '@mui/material';

// CONTENEUR PRINCIPAL
export const ProfileInfoContainer = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  flexDirection: 'row',
  gap: theme.spacing(1.5),

  width: '100%',
  minWidth: 0,
}));

// CONTENEUR ICÔNE
export const ProfileInfoIcon = styled(Box)(({ theme }) => ({
  width: 38,
  height: 38,

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  flexShrink: 0,

  borderRadius: '12px',

  backgroundColor: '#F0F3EB',
  color: '#426B4A',

  fontSize: 19,

  [theme.breakpoints.up('md')]: {
    width: 44,
    height: 44,
    borderRadius: '14px',
    fontSize: 21,
  },
}));

// CONTENU
export const ProfileInfoContent = styled(Box)({
  minWidth: 0,
  flex: 1,
});

// LABEL
export const ProfileInfoLabel = styled(Typography)(({ theme }) => ({
  display: 'block',

  fontSize: '14px',
  fontWeight: 600,

  color: theme.palette.text.secondary,

  [theme.breakpoints.up('md')]: {
    fontSize: '16px',
  },
}));

// VALEUR
export const ProfileInfoValue = styled(Typography)(({ theme }) => ({
  fontSize: '14px',
  fontWeight: 'bold',

  overflowWrap: 'anywhere',
  wordBreak: 'normal',

  [theme.breakpoints.up('md')]: {
    fontSize: ' 16px',
  },
}));
