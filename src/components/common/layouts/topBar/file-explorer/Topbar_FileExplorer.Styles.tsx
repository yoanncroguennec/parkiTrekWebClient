'use client';

import {
  styled,
  Avatar,
  Box,
  IconButton,
  Paper,
  Typography,
} from '@mui/material';

/* -------------------------------------------------------------------------- */
/*                                  TOPBAR                                    */
/* -------------------------------------------------------------------------- */

export const TopbarContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',

  gap: '20px',

  width: '100%',
  marginBottom: '28px',

  [theme.breakpoints.up('md')]: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    gap: '30px',
    marginBottom: '48px',
  },
}));

/* -------------------------------------------------------------------------- */
/*                                 GREETING                                   */
/* -------------------------------------------------------------------------- */

export const GreetingContainer = styled(Box)(() => ({
  color: '#EDF2F4',

  display: 'flex',
  flexDirection: 'column',

  minWidth: 0,
}));

export const GreetingTitle = styled(Typography)(({ theme }) => ({
  fontSize: '24px',
  fontWeight: 800,
  lineHeight: 1.2,

  '& span': {
    color: '#a6d94a',
  },

  [theme.breakpoints.up('md')]: {
    fontSize: '31px',
    whiteSpace: 'nowrap',
  },
}));

/* -------------------------------------------------------------------------- */
/*                               TOPBAR ACTIONS                               */
/* -------------------------------------------------------------------------- */

export const TopbarActions = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',

  gap: '12px',
  width: '100%',

  [theme.breakpoints.up('md')]: {
    width: 'auto',
    justifyContent: 'flex-end',
    gap: '12px',
  },
}));

/* -------------------------------------------------------------------------- */
/*                                  SEARCH                                    */
/* -------------------------------------------------------------------------- */

export const SearchContainer = styled(Paper)(({ theme }) => ({
  order: -1,

  width: '100%',
  height: '50px',

  display: 'flex',
  alignItems: 'center',

  gap: '13px',
  padding: '0 16px',

  borderRadius: '30px',

  color: '#b9c3c8',

  border: '1px solid rgba(255, 255, 255, 0.1)',
  background: 'rgba(255, 255, 255, 0.03)',

  boxShadow: 'none',

  '& svg': {
    fontSize: '20px',
    flexShrink: 0,
  },

  '& .MuiInputBase-root': {
    color: '#fff',
    minWidth: 0,
    fontSize: '13px',
  },

  '& .MuiInputBase-input': {
    minWidth: 0,
  },

  '& .MuiInputBase-input::placeholder': {
    color: '#8d999e',
    opacity: 1,
  },

  [theme.breakpoints.up('md')]: {
    order: 0,

    width: '390px',
    height: '58px',

    padding: '0 20px',

    '& svg': {
      fontSize: '21px',
    },

    '& .MuiInputBase-root': {
      fontSize: '14px',
    },
  },
}));

/* -------------------------------------------------------------------------- */
/*                                THEME BUTTON                                */
/* -------------------------------------------------------------------------- */

export const ThemeButton = styled(IconButton)(({ theme }) => ({
  width: '44px',
  height: '44px',

  flexShrink: 0,

  color: '#dbe2e5',

  border: '1px solid rgba(255, 255, 255, 0.1)',

  '&:hover': {
    background: 'rgba(255, 255, 255, 0.07)',
  },

  '& svg': {
    fontSize: '19px',
  },

  [theme.breakpoints.up('md')]: {
    width: '55px',
    height: '55px',

    '& svg': {
      fontSize: '21px',
    },
  },
}));

/* -------------------------------------------------------------------------- */
/*                             NOTIFICATIONS                                  */
/* -------------------------------------------------------------------------- */

export const NotificationContainer = styled(Box)(() => ({
  position: 'relative',
  flexShrink: 0,
}));

export const NotificationButton = styled(IconButton)(({ theme }) => ({
  width: '44px',
  height: '44px',

  color: '#dbe2e5',

  border: '1px solid rgba(255, 255, 255, 0.1)',

  '&:hover': {
    background: 'rgba(255, 255, 255, 0.07)',
  },

  '& svg': {
    fontSize: '19px',
  },

  [theme.breakpoints.up('md')]: {
    width: '55px',
    height: '55px',

    '& svg': {
      fontSize: '21px',
    },
  },
}));

export const NotificationBadge = styled(Box)(() => ({
  width: '10px',
  height: '10px',

  position: 'absolute',

  top: '4px',
  right: '8px',

  borderRadius: '50%',

  background: '#a6d94a',

  border: '2px solid #0a151b',
}));

/* -------------------------------------------------------------------------- */
/*                                USER AVATAR                                 */
/* -------------------------------------------------------------------------- */

export const UserAvatar = styled(Avatar)(({ theme }) => ({
  width: '44px',
  height: '44px',

  fontSize: '10px',
  fontWeight: 700,

  background: 'linear-gradient(135deg, #8b6b4c, #183746)',

  flexShrink: 0,

  [theme.breakpoints.up('md')]: {
    width: '55px',
    height: '55px',

    fontSize: '11px',
  },
}));

/* -------------------------------------------------------------------------- */
/*                                USER MENU                                   */
/* -------------------------------------------------------------------------- */

export const UserMenuContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',

  gap: '5px',
  color: '#dbe2e5',

  cursor: 'pointer',

  '& > svg': {
    fontSize: '16px',
  },

  [theme.breakpoints.up('md')]: {
    gap: '8px',

    '& > svg': {
      fontSize: '18px',
    },
  },
}));
