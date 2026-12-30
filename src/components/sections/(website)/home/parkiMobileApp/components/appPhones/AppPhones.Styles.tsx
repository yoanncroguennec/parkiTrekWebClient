import { styled, Box } from '@mui/material';

export const PhonesContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  minHeight: '650px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',

  [theme.breakpoints.up('md')]: {
    minHeight: '720px',
  },
}));

export const SecondaryPhone = styled(Box)(({ theme }) => ({
  position: 'absolute',
  zIndex: 1,
  left: '0%',
  top: '17%',
  transform: 'rotate(-9deg)',
  display: 'none',

  [theme.breakpoints.up('sm')]: {
    display: 'block',
  },

  [theme.breakpoints.up('md')]: {
    left: '-2%',
    top: '14%',
  },
}));

export const MainPhone = styled(Box)({
  position: 'relative',
  zIndex: 5,
  transform: 'rotate(3deg)',
});

export const NotificationsLayer = styled(Box)({
  position: 'absolute',
  zIndex: 20,
  top: 0,
  left: '50%',
  width: '100%',
  height: 1,
  transform: 'translateX(-50%)',
  pointerEvents: 'none',
});
