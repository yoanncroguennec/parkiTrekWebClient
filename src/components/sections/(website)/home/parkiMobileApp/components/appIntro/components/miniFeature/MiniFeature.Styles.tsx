import { Box, Stack, Typography } from '@mui/material';

import { styled } from '@mui/material/styles';

/* =======================================================
   CONTAINER
======================================================= */

export const MiniFeatureContainer = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',

  alignItems: 'center',

  gap: '5.6px',

  paddingLeft: '8.8px',
  paddingRight: '8.8px',

  paddingTop: '5.2px',
  paddingBottom: '5.2px',

  borderRadius: 999,

  background: '#fff',

  border: '1px solid #e7ebe7',

  boxShadow: '0 4px 12px rgba(0,0,0,.025)',

  [theme.breakpoints.up('md')]: {
    gap: '7px',

    paddingLeft: '11px',
    paddingRight: '11px',

    paddingTop: '6.5px',
    paddingBottom: '6.5px',
  },
}));

/* =======================================================
   ICON
======================================================= */

export const MiniFeatureIcon = styled(Box)(({ theme }) => ({
  display: 'flex',

  color: '#72C889',

  fontSize: '16px',

  flexShrink: 0,

  [theme.breakpoints.up('md')]: {
    fontSize: '18px',
  },
}));

/* =======================================================
   LABEL
======================================================= */

export const MiniFeatureLabel = styled(Typography)(({ theme }) => ({
  fontSize: '9.5px',

  fontWeight: 800,

  color: '#444',

  lineHeight: 1.2,

  whiteSpace: 'nowrap',

  [theme.breakpoints.up('md')]: {
    fontSize: '11px',
  },
}));
