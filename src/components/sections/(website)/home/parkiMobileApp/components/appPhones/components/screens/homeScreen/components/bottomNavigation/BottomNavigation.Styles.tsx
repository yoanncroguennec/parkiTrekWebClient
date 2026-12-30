import { Box, Stack, styled, Typography } from '@mui/material';
import type { StackProps } from '@mui/material';

export const BottomNavigationContainer = styled(Stack)<StackProps>({
  alignItems: 'center',
  flexDirection: 'row',
  justifyContent: 'space-around',
  paddingTop: '9.6px',
  borderTop: '1px solid #e8ebe8',
  gap: '1px',
});

export const NavItemWrapper = styled(Stack, {
  shouldForwardProp: (prop) => prop !== 'active',
})<{
  active: boolean;
}>(({ theme, active }) => ({
  spacing: 0.2,

  alignItems: 'center',

  color: active ? '#72C889' : '#999',

  cursor: 'pointer',

  transition: 'color .25s ease, transform .25s ease',

  '&:hover': {
    transform: 'translateY(-2px)',

    color: '#72C889',
  },

  [theme.breakpoints.up('md')]: {
    '&:hover': {
      transform: 'translateY(-3px)',
    },
  },
}));

export const NavItemIcon = styled(Box)(({ theme }) => ({
  display: 'flex',

  fontSize: 17,

  lineHeight: 1,

  transition: 'transform .25s ease',

  [theme.breakpoints.up('md')]: {
    fontSize: 19,
  },
}));

export const NavItemLabel = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'active',
})<{
  active: boolean;
}>(({ theme, active }) => ({
  fontSize: 7,

  fontWeight: active ? 900 : 500,

  lineHeight: 1.2,

  transition: 'font-weight .25s ease',

  [theme.breakpoints.up('md')]: {
    fontSize: 8,
  },
}));
