import { styled, Box, Typography } from '@mui/material';
import type { TypographyProps } from '@mui/material';
// ICONS
import { TbBattery3 } from 'react-icons/tb';

// PHONE FRAME
export const PhoneFrameRoot = styled(Box)(({ theme }) => ({
  width: '315px',
  height: '650px',
  boxSizing: 'border-box',
  borderRadius: '46px',
  background: '#111',
  padding: '9px',

  boxShadow: `
    0 45px 80px rgba(0,0,0,.23),
    0 15px 35px rgba(0,0,0,.15),
    inset 0 0 0 1px rgba(255,255,255,.25)
  `,

  [theme.breakpoints.down('md')]: {
    width: '290px',
    height: '600px',
  },

  [theme.breakpoints.down('sm')]: {
    width: '275px',
    height: '570px',
  },
}));

// PHONE SCREEN
export const PhoneScreen = styled(Box)({
  width: '100%',
  height: '100%',
  position: 'relative',
  overflow: 'hidden',
  borderRadius: '38px',
  background: '#f7faf7',
});

// STATUS BAR
export const PhoneStatusBar = styled(Box)({
  position: 'absolute',
  top: 0,
  left: 0,
  zIndex: 100,

  width: '100%',
  height: '44px',
  boxSizing: 'border-box',
  padding: '0 17px',

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',

  color: '#111',
  fontSize: '12px',
});

// NETWORK ICONS + BATTERY
export const PhoneStatusNetwork = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: '4px',

  '& > svg': {
    fontSize: '16px',
    flexShrink: 0,
  },
});

// 5G LABEL
export const PhoneNetworkLabel = styled(Typography)<TypographyProps>({
  fontSize: '10px',
  fontWeight: 800,
  lineHeight: 1,
});

// BATTERY
export const PhoneBattery = styled(TbBattery3)({
  color: '#00FF1A',
  fontSize: '20px',
  flexShrink: 0,
});

// DYNAMIC ISLAND
export const DynamicIsland = styled(Box)({
  position: 'absolute',
  top: '10px',
  left: '50%',
  transform: 'translateX(-50%)',

  width: '88px',
  height: '25px',
  borderRadius: '999px',

  background: '#050505',
});
