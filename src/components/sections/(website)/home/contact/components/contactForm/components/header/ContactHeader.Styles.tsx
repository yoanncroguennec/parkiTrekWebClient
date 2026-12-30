import type { TypographyProps } from '@mui/material';
import { styled, Box, Stack, Typography } from '@mui/material';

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

export const ContactEyebrow = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '24px',
});

export const ContactEyebrowText = styled(Typography)({
  color: COLORS.text,
  fontSize: '11px',
  fontWeight: 900,
  letterSpacing: '0.18em',
  lineHeight: 1.4,
  textTransform: 'uppercase',
});

export const ContactEyebrowLine = styled(Box)({
  display: 'block',
  width: '35px',
  height: '3px',
  flexShrink: 0,
  backgroundColor: COLORS.green,
  transform: 'rotate(-4deg)',
});

export const ContactFormTitle = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    marginBottom: theme.spacing(4),
    color: COLORS.text,
    fontSize: 'clamp(38px, 4.3vw, 64px)',
    fontWeight: 750,
    lineHeight: 0.98,
    letterSpacing: '-0.07em',

    [theme.breakpoints.down('sm')]: {
      fontSize: 'clamp(34px, 9vw, 48px)',
    },
  }),
);

export const ContactFormTitleAccent = styled('span')({
  color: COLORS.greenDark,
  fontStyle: 'italic',
});
