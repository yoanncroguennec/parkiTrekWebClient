import { Box, styled } from '@mui/material';

interface ScrollProgressFillProps {
  scrollProgressBgColor: string;
}

export const ScrollProgressTrack = styled(Box)(({ theme }) => ({
  background: 'rgba(255,255,255,.15)',
  height: 300,
  position: 'fixed',
  right: 40,
  top: '50%',
  transform: 'translateY(-50%)',
  width: 3,
  zIndex: 100,

  [theme.breakpoints.down('md')]: {
    height: 220,
    right: 20,
  },
}));

export const ScrollProgressFill = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'scrollProgressBgColor',
})<ScrollProgressFillProps>(({ scrollProgressBgColor }) => ({
  background: scrollProgressBgColor,
  height: '0%',
  transformOrigin: 'top',
  width: '100%',
}));
