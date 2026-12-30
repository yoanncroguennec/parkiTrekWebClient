import { styled } from '@mui/material/styles';
import { Box, Stack, Typography } from '@mui/material';

/* =====================================================
   COLORS
===================================================== */

const COLORS = {
  background: '#F3F0E8',
  paper: '#FAF9F4',
  white: '#FFFFFF',
  green: '#72C889',
  greenDark: '#285C40',
  greenDeep: '#173D2B',
  text: '#202822',
  textSecondary: '#656C65',
  border: 'rgba(40, 70, 48, 0.12)',
  shadow: 'rgba(35, 55, 42, 0.13)',
};

export const ContactFeatureItem = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'flex-start',
  gap: theme.spacing(1.2),
  minWidth: 0,
}));

export const ContactFeatureIcon = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  width: '34px',
  height: '34px',
  borderRadius: '50%',
  backgroundColor: 'rgba(114, 200, 137, 0.15)',
  color: COLORS.greenDark,
});

export const ContactFeatureTitle = styled(Typography)({
  color: COLORS.text,
  fontSize: '12px',
  fontWeight: 750,
  lineHeight: 1.5,
});

export const ContactFeatureAccent = styled(Box)({
  width: '25px',
  height: '2px',
  marginTop: '7px',
  backgroundColor: COLORS.green,
});
