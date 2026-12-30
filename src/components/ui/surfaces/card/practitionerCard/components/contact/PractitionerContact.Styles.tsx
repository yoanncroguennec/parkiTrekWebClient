'use client';

import { Stack, styled, Typography } from '@mui/material';

// LISTE DES CONTACTS
export const ContactList = styled(Stack)(({ theme }) => ({
  width: '100%',
  gap: theme.spacing(1.25),

  [theme.breakpoints.up('md')]: {
    gap: theme.spacing(1.5),
  },
}));

// LIGNE DE CONTACT
export const ContactItem = styled(Stack)(({ theme }) => ({
  width: '100%',
  minWidth: 0,

  flexDirection: 'row',
  alignItems: 'flex-start',

  gap: theme.spacing(1),

  [theme.breakpoints.up('md')]: {
    alignItems: 'center',
    gap: theme.spacing(1.25),
  },
}));

// STYLE COMMUN DES ICÔNES
const ContactIconBase = styled('span')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  flexShrink: 0,

  color: '#16836F',
  fontSize: 17,

  [theme.breakpoints.up('md')]: {
    fontSize: 19,
  },
}));

export const LocationIcon = styled(ContactIconBase)({});

export const PhoneIcon = styled(ContactIconBase)({});

export const EmailIcon = styled(ContactIconBase)({});

// TEXTE CONTACT
export const ContactText = styled(Typography)(({ theme }) => ({
  minWidth: 0,
  flex: 1,

  fontSize: '12px',
  lineHeight: 1.5,

  overflowWrap: 'anywhere',

  [theme.breakpoints.up('md')]: {
    fontSize: '13px',
    lineHeight: 1.6,
  },
}));
