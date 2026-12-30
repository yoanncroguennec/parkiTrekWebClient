'use client';

import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';

export const SectionHeader = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: 32,
  alignItems: 'stretch',
  marginBottom: 55,

  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: '1fr 1.05fr',
    gap: 48,
    marginBottom: 75,
  },
}));

export const Eyebrow = styled(Typography)(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  fontSize: 13,
  fontWeight: 800,
  letterSpacing: 3,
  textTransform: 'uppercase',
  color: '#A8C88A',
  marginBottom: 32,

  '&::before': {
    content: '""',
    width: 30,
    height: 1,
    backgroundColor: '#A8C88A',
  },
}));

export const SectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: 'clamp(48px, 7vw, 82px)',
  lineHeight: 0.94,
  fontWeight: 950,
  letterSpacing: '-5px',
  textTransform: 'uppercase',
  color: '#F4F2EA',

  '& span': {
    color: '#A8C88A',
  },

  [theme.breakpoints.down('sm')]: {
    letterSpacing: '-2px',
  },
}));

export const SectionDescription = styled(Typography)(() => ({
  maxWidth: 450,
  marginTop: 24,
  fontSize: 14,
  lineHeight: 1.9,
}));

// BUDGET DASHBOARD

export const BudgetSection = styled(Box)(() => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  overflow: 'hidden',

  padding: '30px',
  borderRadius: '28px',

  backgroundColor: '#A8C88A',
  color: '#172019',

  minWidth: 0,

  '&::after': {
    content: '""',
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: '50%',
    border: '1px solid rgba(23,32,25,.10)',
    right: -80,
    top: -90,
    pointerEvents: 'none',
  },
}));

export const BudgetLabel = styled(Typography)(() => ({
  fontSize: 10,
  fontWeight: 900,
  letterSpacing: 2.5,
  textTransform: 'uppercase',
  color: '#344A31',
}));

export const BudgetValue = styled(Typography)(() => ({
  fontSize: 'clamp(46px, 6vw, 76px)',
  fontWeight: 950,
  letterSpacing: '-5px',
  lineHeight: 1,
  color: '#172019',
  fontVariantNumeric: 'tabular-nums',
}));

export const BudgetDescription = styled(Typography)(() => ({
  fontSize: 12,
  lineHeight: 1.8,
  color: 'rgba(23,32,25,.7)',
  maxWidth: 460,
}));

export const BudgetStats = styled(Box)(() => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 10,
  marginTop: 24,
}));

export const BudgetStat = styled(Box)(() => ({
  padding: '16px',
  borderRadius: 14,
  backgroundColor: 'rgba(23,32,25,.08)',
  minWidth: 0,
}));

export const BudgetStatLabel = styled(Typography)(() => ({
  fontSize: 9,
  fontWeight: 850,
  letterSpacing: 1.5,
  textTransform: 'uppercase',
  color: '#344A31',
  marginBottom: 8,
}));

export const BudgetStatValue = styled(Typography)(() => ({
  fontSize: 'clamp(18px, 2vw, 25px)',
  fontWeight: 900,
  letterSpacing: '-1px',
  color: '#172019',
  fontVariantNumeric: 'tabular-nums',
}));

export const BudgetProgressTrack = styled(Box)(() => ({
  height: 7,
  width: '100%',
  borderRadius: 20,
  overflow: 'hidden',
  backgroundColor: 'rgba(23,32,25,.16)',
}));

export const BudgetProgressFill = styled(Box)(() => ({
  height: '100%',
  borderRadius: 20,
  backgroundColor: '#263328',
  transition: 'width .5s ease',
}));

export const BudgetProgressHeader = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  marginBottom: 10,
}));

export const BudgetProgressLabel = styled(Typography)(() => ({
  fontSize: 9,
  fontWeight: 900,
  letterSpacing: 1.5,
  textTransform: 'uppercase',
  color: '#344A31',
}));

export const BudgetProgressValue = styled(Typography)(() => ({
  fontSize: 11,
  fontWeight: 900,
  color: '#172019',
  fontVariantNumeric: 'tabular-nums',
}));
