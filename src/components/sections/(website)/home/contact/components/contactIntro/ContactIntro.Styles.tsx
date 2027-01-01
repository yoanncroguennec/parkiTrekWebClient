import { styled, Box, Typography } from '@mui/material';
import type { TypographyProps } from '@mui/material';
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

export const ContactTitleContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  marginBottom: theme.spacing(4),
}));

export const ContactTitleLineWrapper = styled(Box)({
  display: 'block',
  overflow: 'hidden',
  perspective: '700px',
  lineHeight: 0.88,
});

export const ContactTitleLine = styled(Typography, {
  shouldForwardProp: (prop) => prop !== '$accent',
})<{ $accent?: boolean } & TypographyProps>(({ $accent }) => ({
  display: 'block',
  width: 'fit-content',
  maxWidth: '100%',
  color: $accent ? COLORS.greenDark : COLORS.text,
  // fontSize: "112px",
  fontSize: '50px',
  fontWeight: 850,
  lineHeight: 0.88,
  letterSpacing: '-0.075em',
  overflowWrap: 'normal',
  willChange: 'transform',
  fontStyle: $accent ? 'italic' : 'normal',

  ['.contact-title-line-wrapper:hover &']: {
    color: $accent ? COLORS.greenDeep : COLORS.text,
  },

  '@media (max-width: 600px)': {
    fontSize: 'clamp(48px, 13vw, 76px)',
  },
}));

export const ContactDescription = styled(Typography)(({ theme }) => ({
  maxWidth: '500px',
  marginTop: theme.spacing(4),
  color: COLORS.textSecondary,
  fontSize: 'clamp(16px, 1.3vw, 19px)',
  fontWeight: 400,
  lineHeight: 1.8,

  '& br': {
    display: 'block',
    content: '""',
    marginBottom: theme.spacing(1),
  },

  [theme.breakpoints.down('sm')]: {
    fontSize: '15px',
    lineHeight: 1.7,
  },
}));

/* =====================================================
   HANDWRITTEN NOTE
===================================================== */

export const ContactHandwrittenNote = styled(Box)({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  width: 'fit-content',
  maxWidth: '100%',
  marginTop: '30px',
  transform: 'rotate(-4deg)',
});

export const ContactHandwrittenText = styled(Typography)({
  color: COLORS.greenDark,
  fontSize: 'clamp(17px, 1.6vw, 23px)',
  fontWeight: 500,
  fontStyle: 'italic',
  lineHeight: 1.5,
  letterSpacing: '-0.035em',
});

export const ContactHandwrittenCurve = styled(Box)({
  position: 'absolute',
  right: '-75px',
  bottom: '-15px',
  width: '65px',
  height: '45px',
  borderRight: `2px solid ${COLORS.greenDark}`,
  borderBottom: `2px solid ${COLORS.greenDark}`,
  borderRadius: '0 0 80% 0',
  transform: 'rotate(-20deg)',

  '&::after': {
    position: 'absolute',
    right: '-5px',
    bottom: '-2px',
    width: '12px',
    height: '12px',
    borderTop: `2px solid ${COLORS.greenDark}`,
    borderRight: `2px solid ${COLORS.greenDark}`,
    content: '""',
    transform: 'rotate(45deg)',
  },

  '@media (max-width: 900px)': {
    display: 'none',
  },
});
