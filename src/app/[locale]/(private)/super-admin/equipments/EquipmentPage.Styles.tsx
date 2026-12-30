'use client';

import { styled } from '@mui/material/styles';
import { Box, Container } from '@mui/material';

export const Page = styled(Box)({
  fontFamily: 'inherit',
});

export const EquipmentPageContainer = styled(Container)(({ theme }) => ({
  margin: '30px auto',
  [theme.breakpoints.up('md')]: {
    margin: '60px auto',
  },
}));

export const Section = styled(Box)(({ theme }) => ({
  padding: '25px 0',

  [theme.breakpoints.up('md')]: {},
}));

export const EquipmentGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: 18,

  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: 22,
  },
}));

export const TabPanel = styled(Box)({
  animation: 'equipmentTabEnter .55s ease both',

  '@keyframes equipmentTabEnter': {
    from: {
      opacity: 0,
      transform: 'translateY(15px)',
    },
    to: {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
});
