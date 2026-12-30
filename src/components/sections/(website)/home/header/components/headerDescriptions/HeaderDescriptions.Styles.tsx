import { styled, Box, Stack, Typography } from '@mui/material';

export const IntroDescriptionLayout = styled(Stack)(({ theme }) => ({
  alignItems: 'stretch',
  flexDirection: 'row',
  margin: '25px 0',
  width: '100%',

  [theme.breakpoints.down('md')]: {
    margin: '20px 0',
  },
}));

export const AccentLine = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: 4,
  margin: '0 15px',
  alignSelf: 'stretch',
  flexShrink: 0,
  background: '#72C889',
  borderRadius: '999px',

  boxShadow: `
    0 0 5px #72C889,
    0 0 12px rgba(114, 200, 137, 0.9),
    0 0 25px rgba(114, 200, 137, 0.65),
    0 0 50px rgba(114, 200, 137, 0.35)
  `,

  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: '#72C889',
    borderRadius: 'inherit',
    filter: 'blur(8px)',
    opacity: 0.7,
    zIndex: -1,
  },
  [theme.breakpoints.up('md')]: {
    margin: '0 25px',
  },
}));

export const DescriptionGroup = styled(Stack)(() => ({
  gap: 12,
  minWidth: 0,
}));

export const Description = styled(Typography)(({ theme }) => ({
  color: 'rgba(255,255,255,.95)',

  fontSize: '12px',
  fontWeight: 500,
  lineHeight: 1.35,

  maxWidth: 590,
  margin: 0,
  textAlign: 'left',

  textShadow: '0 2px 8px rgba(0,0,0,.3)',
  willChange: 'transform, opacity',

  [theme.breakpoints.up('md')]: {
    fontSize: '16px',
    lineHeight: 1.35,
    maxWidth: 570,
  },
}));
