import { Box, styled } from '@mui/material';

export const QuickStatsWrapper = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(1, 1fr)',
  justifyContent: 'center',
  width: '50vw',

  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 16,
  },
}));
