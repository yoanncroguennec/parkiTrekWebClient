import { Box, Divider, styled } from '@mui/material';

export const NavigationContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
}));

/* -------------------------------------------------------------------------- */
/*                                  DIVIDER                                   */
/* -------------------------------------------------------------------------- */

export const NavigationDivider = styled(Divider)(() => ({
  height: '1px',

  margin: '12px 4px',

  backgroundColor: 'rgba(255, 255, 255, 0.08)',
}));
