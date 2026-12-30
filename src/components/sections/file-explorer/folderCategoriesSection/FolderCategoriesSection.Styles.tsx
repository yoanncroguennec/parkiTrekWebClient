'use client';

import { Box, Stack, styled } from '@mui/material';
import type { BoxProps } from '@mui/material';

export const FoldersListContainer = styled(Box)<BoxProps>(({ theme }) => ({
  margin: '25px',
  [theme.breakpoints.up('md')]: {
    margin: '50px',
  },
}));

export const Header = styled(Stack)({
  alignItems: 'center',
  flexDirection: 'row',
  gap: 10,
  marginBottom: 20,
  color: '#dfe5e7',
  fontSize: 15,
  fontWeight: 800,
});

export const Icon = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'center',
  width: 38,
  height: 38,
  color: '#a6d94a',
  borderRadius: '11px',
  background: 'rgba(166, 217, 74, 0.08)',
  border: '1px solid rgba(166, 217, 74, 0.12)',
});

export const FoldersCardsContainer = styled(Box)<BoxProps>(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  [theme.breakpoints.up('md')]: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '25px',
  },
}));
