import { Box, styled, Typography } from '@mui/material';

export const HeaderContainer = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  alignItems: 'end',
  gap: 28,
  width: '100%',
  maxWidth: 1500,
  margin: '0 auto',

  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: '1.4fr 0.6fr',
    gap: 64,
  },
}));

export const Eyebrow = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: 14,
  fontSize: '12px',
  fontWeight: 800,
  letterSpacing: '2px',
  lineHeight: 1.4,
  textTransform: 'uppercase',
  color: '#000',

  [theme.breakpoints.up('md')]: {
    marginBottom: 20,
    fontSize: '13px',
    letterSpacing: '2.4px',
  },
}));

export const Title = styled(Typography)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  margin: 0,

  fontSize: 'clamp(40px, 11vw, 58px)',
  fontWeight: 800,
  letterSpacing: '-2px',
  lineHeight: 0.94,

  background: 'linear-gradient(90deg, #22c55e, #84cc16, #facc15)',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',

  '& span': {
    display: 'block',
  },

  [theme.breakpoints.up('md')]: {
    fontSize: 'clamp(64px, 7.5vw, 120px)',
    letterSpacing: '-5px',
    lineHeight: 0.88,
  },
}));

export const IntroText = styled(Typography)(({ theme }) => ({
  maxWidth: '100%',
  margin: 0,
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: 1.55,
  color: 'rgba(0,0,0,.58)',

  [theme.breakpoints.up('md')]: {
    maxWidth: 430,
    fontSize: '17px',
    lineHeight: 1.65,
  },
}));
