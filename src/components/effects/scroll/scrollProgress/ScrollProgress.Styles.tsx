import { Box, styled } from '@mui/material';

export const ScrollProgressTrack = styled(Box)(({ theme }) => ({
  position: 'fixed',
  top: '50%',
  right: 40,

  transform: 'translateY(-50%)',

  width: 3,
  height: 300,

  background: 'rgba(255,255,255,.15)',

  zIndex: 100,

  [theme.breakpoints.down('md')]: {
    right: 20,
    height: 220,
  },
}));

export const ScrollProgressFill = styled(Box)({
  height: '0%', // démarre vide
  background: '#e91111',
  transformOrigin: 'top', // grandit depuis le haut
  width: '100%',
});
