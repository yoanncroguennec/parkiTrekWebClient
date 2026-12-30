import { styled, Box, Stack, Typography } from '@mui/material';
import type { TypographyProps } from '@mui/material';

export const NotificationContainer = styled(Box)({
  position: 'absolute',
  top: '-70px',
  left: 0,
  width: '40%',
  boxSizing: 'border-box',
  padding: '8.8px 12px',
  minWidth: '205px',
  borderRadius: '12px',
  background: 'rgba(255,255,255,.9)',
  backdropFilter: 'blur(18px)',
  border: '1px solid rgba(255,255,255,.9)',
  boxShadow: '0 20px 45px rgba(0,0,0,.12)',
  marginLeft: '60px',
  zIndex: 10,
});

export const Content = styled(Stack)({
  flexDirection: 'row',
  gap: '8px',
  alignItems: 'center',
});

export const IconWrapper = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'notificationColor',
})<{
  notificationColor: string;
}>(({ notificationColor }) => ({
  width: '34px',
  height: '34px',
  minWidth: '34px',
  borderRadius: '50%',
  display: 'grid',
  placeItems: 'center',
  background: `${notificationColor}18`,
  color: notificationColor,
  fontSize: '19px',
}));

export const Text = styled(Box)({
  minWidth: 0,
});

export const Title = styled(Typography)<TypographyProps>({
  fontSize: '10px',
  fontWeight: 900,
});

export const Description = styled(Typography)<TypographyProps>({
  marginTop: '2px',
  fontSize: '8px',
  color: '#888',
});
