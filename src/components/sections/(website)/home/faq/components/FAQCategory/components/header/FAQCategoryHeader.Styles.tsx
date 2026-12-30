import { styled, Box, Typography } from '@mui/material';

export const FAQCategoryLabelRow = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(2.5),
  [theme.breakpoints.up('md')]: {
    marginBottom: theme.spacing(3),
  },
}));

export const FAQCategoryLabel = styled(Typography)(() => ({
  fontSize: '1rem',
  fontWeight: 800,
  letterSpacing: '0.17em',
  textTransform: 'uppercase',
  color: 'rgba(0,0,0,0.42)',
}));

export const FAQCategoryLabelLine = styled(Box)(() => ({
  width: 28,
  height: 1,
  flexShrink: 0,
  background: 'rgba(0,0,0,0.18)',
}));

export const FAQCategoryNumber = styled(Typography)(() => ({
  fontSize: '1rem',
  fontWeight: 800,
  letterSpacing: '0.12em',
  color: 'rgba(0,0,0,0.3)',
}));
