'use client';

import { Box, Stack, styled } from '@mui/material';

export const LogoContainer = styled(Stack)(() => ({
  alignItems: 'flex-start',
  gap: '14px',
  color: '#FFF',
  marginBottom: '36px',
}));

export const LogoIcon = styled(Stack)(() => ({
  width: '58px',
  height: '58px',

  alignItems: 'center',
  justifyContent: 'center',

  color: '#d8ff75',
  fontSize: '28px',

  border: '2px solid #9bcf45',
  borderRadius: '18px 18px 18px 5px',

  boxShadow: '0 0 25px rgba(166, 217, 74, 0.25)',
}));

export const LogoTitle = styled(Box)(() => ({
  fontSize: '25px',
  fontWeight: 800,
  letterSpacing: '0.4px',
}));

export const LogoSubtitle = styled(Box)(() => ({
  marginTop: '4px',

  color: '#9daab0',
  fontSize: '13px',
  lineHeight: 1.7,
}));
