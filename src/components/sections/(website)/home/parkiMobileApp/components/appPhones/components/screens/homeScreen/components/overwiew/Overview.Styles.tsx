import { styled, Box, Stack, Typography } from '@mui/material';
import type { BoxProps, StackProps, TypographyProps } from '@mui/material';

// SECTION
export const OverviewRoot = styled(Box)<BoxProps>({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
});

// GREETING
export const Greeting = styled(Typography)<TypographyProps>({
  margin: 0,
  fontFamily: "Georgia, 'Times New Roman', serif",
  fontSize: '25px',
  lineHeight: 0.95,
  fontWeight: 800,
});

export const GreetingAccent = styled(Box)<BoxProps>({
  display: 'inline',
  color: '#72C889',
});

// DAYS
export const DaysRow = styled(Stack)<StackProps>({
  flexDirection: 'row',
  gap: '5.6px',
});

export const DayItem = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'active',
})<BoxProps & { active?: boolean }>(({ active }) => ({
  flex: 1,
  padding: '7.2px 0',
  textAlign: 'center',
  borderRadius: '8px',

  background: active ? '#72C889' : '#fff',
  color: active ? '#fff' : '#777',

  fontSize: '8px',
  fontWeight: 800,
}));
