'use client';

import { styled, Stack, Button } from '@mui/material';

// ACTIONS
export const Actions = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'stretch',
  gap: theme.spacing(1),

  width: '100%',
}));

// BOUTON CONTACT
export const ContactButton = styled(Button)(({ theme }) => ({
  minHeight: 40,

  backgroundColor: '#16836F',
  borderRadius: 10,

  textTransform: 'none',
  fontWeight: 700,
  fontSize: '13px',

  boxShadow: 'none',

  '&:hover': {
    backgroundColor: '#106A59',
    boxShadow: 'none',
  },

  [theme.breakpoints.up('md')]: {
    minHeight: 44,
    borderRadius: 12,
    fontSize: '14px',
  },
}));

export const WebsiteButton = styled(Button)({
  minWidth: 42,
  width: 42,
  minHeight: 40,

  borderRadius: 10,
  borderColor: '#DCE6E0',
  color: '#16836F',

  '& svg': {
    fontSize: 18,
  },

  '@media (min-width: 900px)': {
    minWidth: 48,
    width: 48,
    minHeight: 44,

    '& svg': {
      fontSize: 20,
    },
  },
});
