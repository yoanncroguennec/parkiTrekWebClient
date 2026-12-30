import { IconButton, Menu, MenuItem, styled } from '@mui/material';

/* =========================================================
   MENU BUTTON
========================================================= */

export const PrimaryDropdownButton = styled(IconButton)(() => ({
  flexShrink: 0,

  background: 'rgba(5, 15, 17, 0.45)',

  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',

  transition: 'background 0.2s ease, color 0.2s ease',

  '&:hover': {
    background: 'rgba(166, 217, 74, 0.16)',
  },

  position: 'absolute',

  top: '12px',
  right: '12px',
}));

/* =========================================================
   MENU CONTAINER
========================================================= */

export const PrimaryDropdownMenuContainer = styled(Menu)(() => ({
  '& .MuiPaper-root': {
    minWidth: '175px',

    padding: '6px',

    color: '#f4f8f4',

    background: 'rgba(9, 24, 21, 0.97)',

    border: '1px solid rgba(166, 217, 74, 0.22)',
    borderRadius: '12px',

    backdropFilter: 'blur(18px)',
    WebkitBackdropFilter: 'blur(18px)',

    boxShadow: '0 12px 35px rgba(0, 0, 0, 0.45)',
  },

  '& .MuiList-root': {
    padding: 0,
  },
}));

/* =========================================================
   MENU ITEM
========================================================= */

export const PrimaryDropdownMenuItem = styled(MenuItem)(({ theme }) => ({
  display: 'flex',

  alignItems: 'center',

  gap: '11px',

  minHeight: '42px',

  padding: '9px 12px',

  color: '#e6eee8',

  fontSize: '12px',
  fontWeight: 600,

  borderRadius: '8px',

  transition: 'background 0.2s ease, color 0.2s ease',

  '& .menu-icon': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    flexShrink: 0,

    '& svg': {
      fontSize: '17px',
      color: '#a6d94a',
    },
  },

  '&:hover': {
    color: '#a6d94a',
    background: 'rgba(166, 217, 74, 0.12)',
  },

  '&.danger-item': {
    color: '#ff7777',

    '& .menu-icon svg': {
      color: '#ff7777',
    },

    '&:hover': {
      color: '#ff9292',
      background: 'rgba(255, 75, 75, 0.12)',
    },
  },

  '&.Mui-disabled': {
    opacity: 0.4,
  },

  '&.MuiDivider-root': {
    borderColor: 'rgba(174, 216, 190, 0.15)',
  },

  [theme.breakpoints.up('md')]: {
    minHeight: '44px',
    fontSize: '13px',
  },
}));
