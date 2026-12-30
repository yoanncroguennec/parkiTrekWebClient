import { styled, Box, Typography, Stack } from '@mui/material';
import type { StackProps, TypographyProps } from '@mui/material';

export const SectionHeader = styled(Stack)<StackProps>({
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
});

export const SectionTitle = styled(Typography)<TypographyProps>({
  fontSize: '12px',
  fontWeight: 900,
});

export const SectionAction = styled(Typography)<TypographyProps>({
  fontSize: '8px',
  color: '#72C889',
  fontWeight: 800,
});

export const QuickGrid = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '6.4px',
});

export const QuickItemWrapper = styled(Box)({
  minHeight: '57px',

  padding: '6.4px',

  borderRadius: '9.2px',

  background: '#fff',

  border: '1px solid #edf0ed',

  display: 'flex',
  flexDirection: 'column',

  alignItems: 'center',
  justifyContent: 'center',

  gap: '2.4px',
});

/* =======================================================
   ICON
======================================================= */

export const QuickItemIcon = styled(Box)({
  display: 'flex',

  color: '#72C889',

  fontSize: '19px',
});

/* =======================================================
   LABEL
======================================================= */

export const QuickItemLabel = styled(Typography)({
  fontSize: '7.5px',

  fontWeight: 800,

  textAlign: 'center',
});
