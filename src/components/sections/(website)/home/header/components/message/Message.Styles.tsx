import { styled, Box, Stack, Typography } from '@mui/material';

export const MessageWrapper = styled(Stack)(({ theme }) => ({
  display: 'none',

  willChange: 'transform, opacity',

  [theme.breakpoints.up('md')]: {
    display: 'flex',
    width: '25%',
    maxWidth: 360,

    justifyContent: 'center',
    alignItems: 'center',

    transform: 'translateY(-5px)',
  },
}));

export const Message = styled(Typography)(({ theme }) => ({
  position: 'relative',

  color: '#fff',

  fontSize: '1.1rem',
  fontWeight: 800,

  textTransform: 'uppercase',
  letterSpacing: '0.02em',
  lineHeight: 1.15,
  textAlign: 'center',

  maxWidth: 320,

  textShadow: '0 4px 18px rgba(0, 0, 0, 0.4)',

  transform: 'rotate(-6deg)',
  transformOrigin: 'center',

  willChange: 'transform, opacity',

  [theme.breakpoints.up('md')]: {
    fontSize: '2rem',
    lineHeight: 1.12,
    letterSpacing: '-0.025em',
    maxWidth: 340,

    transform: 'rotate(-7deg)',
  },
}));

export const BrushTitle = styled(Box)(() => ({
  position: 'relative',
  display: 'inline-block',

  fontSize: 'clamp(2rem, 5vw, 4rem)',
  fontWeight: 900,

  color: '#fff',

  zIndex: 1,

  '&::before': {
    content: '""',

    position: 'absolute',

    left: '-10%',
    bottom: '8%',

    width: '120%',
    height: '30%',

    background: '#72C889',

    zIndex: -1,

    transform: 'rotate(-6deg)',

    clipPath: `
      polygon(
        0% 42%,
        8% 25%,
        18% 30%,
        31% 15%,
        45% 20%,
        58% 8%,
        72% 16%,
        85% 5%,
        100% 18%,

        97% 65%,
        88% 80%,
        76% 70%,
        63% 90%,
        48% 76%,
        34% 94%,
        21% 78%,
        8% 88%,
        2% 68%
      )
    `,
  },
}));

export const BrushWrap = styled(Box)(() => ({
  position: 'relative',

  display: 'inline-block',

  padding: '50px',

  zIndex: 1,

  '&::before': {
    content: '""',

    position: 'absolute',
    inset: 0,

    background: '#72C889',

    zIndex: -1,

    clipPath: 'url(#clip)',
  },
}));
