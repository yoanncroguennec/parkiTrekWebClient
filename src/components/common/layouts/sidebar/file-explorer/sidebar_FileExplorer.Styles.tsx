'use client';

import { styled, Box, Button } from '@mui/material';

/* -------------------------------------------------------------------------- */
/*                                  SIDEBAR                                   */
/* -------------------------------------------------------------------------- */

export const SidebarContainer = styled(Box)(() => ({
  width: '320px',
  minHeight: '100vh',

  position: 'relative',
  zIndex: 2,

  display: 'flex',
  flexDirection: 'column',

  padding: '34px 22px',

  borderRight: '1px solid rgba(255, 255, 255, 0.07)',

  background:
    'linear-gradient(180deg, rgba(8, 20, 26, 0.98), rgba(3, 13, 18, 0.98))',
}));

/* -------------------------------------------------------------------------- */
/*                              NEW BUTTON                                    */
/* -------------------------------------------------------------------------- */

export const NewButton = styled(Button)(() => ({
  height: '60px',

  justifyContent: 'space-between',

  padding: '0 18px',
  marginBottom: '26px',

  color: '#fff',

  fontWeight: 800,
  letterSpacing: '1px',

  border: '1px solid rgba(190, 255, 88, 0.65)',

  background: 'linear-gradient(135deg, #496f17, #1e3316)',

  boxShadow: '0 0 25px rgba(166, 217, 74, 0.2)',
}));
