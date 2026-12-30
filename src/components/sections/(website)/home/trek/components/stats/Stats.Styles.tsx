import { Box, Stack, styled, Typography, TypographyProps } from '@mui/material';

export const TrekStats = styled(Stack)(({ theme }) => ({
  gap: '28px',

  [theme.breakpoints.up('md')]: {
    width: '1000px',
    margin: '0 auto',
    gap: '36px',
  },
}));

export const StatsGrid = styled(Box)(({ theme }) => ({
  display: 'grid',

  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',

  gap: '14px',

  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',

    gap: '24px',
  },
}));

export const TrekStatCard = styled(Stack)(({ theme }) => ({
  position: 'relative',

  width: '100%',
  maxWidth: '360px',

  flexDirection: 'row',
  alignItems: 'center',

  gap: '14px',

  padding: '0px',

  borderRadius: '22px',

  background: `
    linear-gradient(
      145deg,
      rgba(255,255,255,0.82),
      rgba(244,242,236,0.62)
    )
  `,

  border: '1px solid rgba(17,17,17,0.07)',

  boxShadow: `
    0 12px 35px rgba(17,17,17,0.08),
    0 2px 8px rgba(17,17,17,0.04)
  `,

  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',

  overflow: 'hidden',

  transition:
    'transform 400ms cubic-bezier(.22,1,.36,1), ' +
    'box-shadow 400ms cubic-bezier(.22,1,.36,1), ' +
    'border-color 400ms ease',

  '&::before': {
    content: '""',

    position: 'absolute',

    top: '-30px',
    left: '-30px',

    width: '90px',
    height: '90px',

    borderRadius: '50%',

    background:
      'radial-gradient(circle, rgba(114,200,137,0.22), transparent 70%)',

    pointerEvents: 'none',
  },

  '&::after': {
    content: '""',

    position: 'absolute',

    left: 0,
    bottom: 0,

    width: 'fit-content',
    height: '2px',

    background: 'linear-gradient(90deg, transparent, #72C889, transparent)',

    opacity: 0.45,

    transition: 'opacity 300ms ease',
  },

  '&:hover': {
    transform: 'translateY(-6px)',

    borderColor: 'rgba(114,200,137,0.35)',

    boxShadow: `
      0 20px 45px rgba(17,17,17,0.12),
      0 0 30px rgba(114,200,137,0.10)
    `,

    '&::after': {
      opacity: 1,
    },
  },

  [theme.breakpoints.up('md')]: {
    maxWidth: '250px',
    gap: '4px',
    padding: '18px 20px',
    borderRadius: '24px',
  },
}));

/* =======================================================
   STAT ICON
======================================================= */
export const TrekStatIcon = styled(Box)({
  position: 'relative',

  width: '52px',
  height: '52px',
  minWidth: '52px',

  display: 'grid',
  placeItems: 'center',

  borderRadius: '16px',

  color: '#72C889',

  background:
    'linear-gradient(145deg, rgba(114,200,137,0.16), rgba(114,200,137,0.05))',

  border: '1px solid rgba(114,200,137,0.18)',

  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.7)',

  fontSize: '25px',

  transition:
    'transform 400ms cubic-bezier(.22,1,.36,1), background 300ms ease',

  '&:hover': {
    transform: 'rotate(-4deg) scale(1.05)',

    background:
      'linear-gradient(145deg, rgba(114,200,137,0.22), rgba(114,200,137,0.08))',
  },
});

/* =======================================================
   CONTENT
======================================================= */

export const TrekStatContent = styled(Stack)({
  minWidth: 0,
  gap: '2px',
});

/* =======================================================
   VALUE
======================================================= */

interface NumericProps {
  isNumeric?: boolean;
}

export const TrekStatValue = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'isNumeric',
})<NumericProps & TypographyProps>(({ theme, isNumeric = true }) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'baseline',

  fontWeight: 900,
  lineHeight: 0.95,

  letterSpacing: '-0.06em',

  color: '#111',

  fontSize: isNumeric ? 18 : 40,

  [theme.breakpoints.up('md')]: {
    fontSize: isNumeric ? 28 : 50,
  },
}));

/* =======================================================
   SUFFIX
======================================================= */

export const TrekStatSuffix = styled('span')({
  marginLeft: '4px',

  fontWeight: 800,

  fontSize: '13px',
  lineHeight: 1,

  letterSpacing: '-0.01em',

  color: '#72C889',
});

/* =======================================================
   LABEL
======================================================= */

export const TrekStatLabel = styled(Typography)({
  fontWeight: 800,

  fontSize: '9px',
  lineHeight: 1.2,

  letterSpacing: '0.12em',

  textTransform: 'uppercase',

  color: '#777',
});
