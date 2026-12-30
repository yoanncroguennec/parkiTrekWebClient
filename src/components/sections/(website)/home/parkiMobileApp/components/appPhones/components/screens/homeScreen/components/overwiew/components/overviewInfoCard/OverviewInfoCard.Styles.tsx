import { styled, Stack, Typography, Button, Box } from '@mui/material';
import type { StackProps, TypographyProps, ButtonProps } from '@mui/material';

export const AppCard = styled(Box)({
  padding: '10.8px',
  borderRadius: '12px',
  background: '#fff',
  border: '1px solid #edf0ed',
  boxShadow: '0 8px 20px rgba(0,0,0,.045)',
});

export const OverviewCardContent = styled(Stack)<StackProps>({
  flexDirection: 'row',
  alignItems: 'center',
  gap: '9.6px',
});

interface IconCircleStyleProps {
  color: string;
}

export const IconCircle = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'color',
})<IconCircleStyleProps>(({ color }) => ({
  width: 40,
  height: 40,
  minWidth: 40,
  borderRadius: '50%',
  display: 'grid',
  placeItems: 'center',
  background: `${color}18`,
  color,
  fontSize: 21,
  flexShrink: 0,
}));

export const Label = styled(Typography)<TypographyProps>({
  margin: 0,
  fontSize: '9px',
  color: '#888',
});

export const Value = styled(Typography)<TypographyProps>({
  margin: 0,
  fontWeight: 900,
  fontSize: '16px',
});

export const AppointmentDescription = styled(Typography)<TypographyProps>({
  margin: 0,
  fontSize: '8px',
  color: '#888',
});

export const MedicationButton = styled(Button)<ButtonProps>({
  marginTop: '9.6px',
  minHeight: 28,
  borderRadius: 999,
  background: '#72C889',
  color: '#fff',
  fontSize: '8px',
  textTransform: 'none',
  fontWeight: 800,
  '&:hover': {
    background: '#5dbb76',
  },
});
