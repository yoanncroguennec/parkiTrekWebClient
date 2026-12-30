'use client';

import { styled } from '@mui/material/styles';
import { Box, Button, Typography } from '@mui/material';

export const ReasonSection = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: 40,
  padding: 35,
  background: '#202922',
  border: '1px solid rgba(255,255,255,.08)',

  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: '1fr 1fr',
    padding: 65,
    gap: 70,
  },
}));

export const Eyebrow = styled(Typography)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  fontSize: '14px',
  fontWeight: 'bold',
  letterSpacing: 3,
  color: '#A8C88A',
  textTransform: 'uppercase',
  marginBottom: 28,

  '&::before': {
    content: '""',
    width: 30,
    height: 1,
    background: '#A8C88A',
  },
  [theme.breakpoints.up('md')]: {
    fontSize: '18px',
    fontWeight: 800,
  },
}));

export const ReasonTitle = styled(Typography)({
  fontSize: 'clamp(32px, 4vw, 55px)',
  lineHeight: 1,
  fontWeight: 850,
  letterSpacing: '-.06em',
  textTransform: 'uppercase',
});

export const ReasonText = styled(Typography)({
  fontSize: 14,
  lineHeight: 1.9,
  color: 'rgba(255,255,255,.65)',
});

export const ProductButton = styled(Button)({
  minWidth: 0,
  borderRadius: 2,
  padding: '10px 15px',
  fontSize: 10,
  fontWeight: 800,
  letterSpacing: 1,
  color: '#101512',
  background: '#A8C88A',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',

  '&:hover': {
    background: '#C2DCA9',
  },
});
