import { styled, Stack, Box, Typography, StackProps } from '@mui/material';

export const HeaderWrapper = styled(Stack)<StackProps>({
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
});

export const Logo = styled(Typography)({
  fontSize: '13px',
  fontWeight: 900,
  letterSpacing: '0.2em',
});

export const ProfileCircle = styled(Box)({
  width: '32px',
  height: '32px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #dff3e4, #72C889)',
});
