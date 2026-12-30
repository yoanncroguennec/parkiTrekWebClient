'use client';

import { styled, Box, Button, Stack } from '@mui/material';

const bgAventureCard =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80';

/* -------------------------------------------------------------------------- */
/*                              BOTTOM AREA                                   */
/* -------------------------------------------------------------------------- */

export const BottomContainer = styled(Stack)(() => ({
  marginTop: 'auto',
  flexDirection: 'column',
  gap: '14px',
}));

/* -------------------------------------------------------------------------- */
/*                              ADVENTURE CARD                                */
/* -------------------------------------------------------------------------- */

export const AdventureCard = styled(Stack)(() => ({
  minHeight: '245px',
  padding: '25px',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  borderRadius: '18px',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  backgroundImage: `
    linear-gradient(
      180deg,
      rgba(4, 12, 16, 0.15),
      rgba(4, 12, 16, 0.85)
    ),
    url("${bgAventureCard}")
  `,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
}));

export const AdventureTitle = styled(Box)(() => ({
  color: '#b9e85d',
  fontSize: '26px',
  fontStyle: 'italic',
}));

export const AdventureDescription = styled(Box)(() => ({
  color: '#FFF',
  marginTop: '5px',
  fontSize: '18px',
  lineHeight: 1.5,
}));

export const AdventureButton = styled(Button)(() => ({
  width: 'fit-content',
  marginTop: '18px',
  color: '#fff',
  background: 'rgba(166, 217, 74, 0.25)',
  border: '1px solid rgba(166, 217, 74, 0.4)',
  '&:hover': {
    background: 'rgba(166, 217, 74, 0.35)',
  },
}));

/* -------------------------------------------------------------------------- */
/*                              STORAGE CARD                                  */
/* -------------------------------------------------------------------------- */

export const StorageCard = styled(Box)(() => ({
  padding: '16px',
  borderRadius: '16px',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  background: 'rgba(255, 255, 255, 0.02)',
}));

export const StorageHeader = styled(Stack)(() => ({
  alignItems: 'center',
  gap: '8px',
  color: '#cfd6d9',
}));

export const StorageTitle = styled(Box)(() => ({
  fontSize: '12px',
  fontWeight: 700,
}));

export const StorageInfo = styled(Stack)(() => ({
  alignItems: 'center',
  justifyContent: 'space-between',

  margin: '8px 0 10px',
}));

export const StorageValue = styled(Box)(() => ({
  fontSize: '14px',
}));

export const StoragePercentage = styled(Box)(() => ({
  fontSize: '14px',
  color: '#a6d94a',
}));
