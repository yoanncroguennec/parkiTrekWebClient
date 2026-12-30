'use client';

import { Box, styled } from '@mui/material';
import type { BoxProps } from '@mui/material';

// CONTENEUR PRINCIPAL
export const ProtectedContainer = styled(Box)({
  position: 'relative',
  minHeight: '100vh',
  width: '100%',
  display: 'flex',
});

// CONTENU PRINCIPAL
export const MainContent = styled(Box)<BoxProps>(({ theme }) => ({
  width: '100%',
  minWidth: 0,
  flex: 1,

  [theme.breakpoints.up('md')]: {
    width: 'auto',
  },
}));
