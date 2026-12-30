import { Box, Stack, Typography, styled } from '@mui/material';

const bg_1 = '/assets/imgs/gallery/bg_1.png';

export const Section = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  width: '100%',
  height: '100vh',

  padding: '120px 0',
  backgroundImage: `url("${bg_1}")`,
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'cover',
  backgroundPosition: 'center',

  [theme.breakpoints.up('md')]: {
    padding: '150px 0',
  },
}));

export const Eyebrow = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  fontWeight: 900,
  letterSpacing: 2,

  fontSize: '0.9rem',

  [theme.breakpoints.up('sm')]: {
    fontSize: '1rem',
  },

  [theme.breakpoints.up('md')]: {
    fontSize: '1.1rem',
  },

  [theme.breakpoints.up('lg')]: {
    fontSize: '1.2rem',
  },
}));

export const Heading = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  fontWeight: 900,
  letterSpacing: 4,

  fontSize: '2.3rem',

  [theme.breakpoints.up('sm')]: {
    fontSize: '3rem',
  },

  [theme.breakpoints.up('md')]: {
    fontSize: '4rem',
  },

  [theme.breakpoints.up('lg')]: {
    fontSize: '5rem',
  },
}));

export const Description = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  fontWeight: 900,
  lineHeight: 1.6,
  letterSpacing: 1,

  maxWidth: 900,
  paddingInline: theme.spacing(2),

  fontSize: '0.95rem',

  [theme.breakpoints.up('sm')]: {
    fontSize: '1rem',
  },

  [theme.breakpoints.up('md')]: {
    fontSize: '1.15rem',
  },

  [theme.breakpoints.up('lg')]: {
    fontSize: '1.3rem',
  },
}));

export const HeadingDivider = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'row',
  margin: '24px 0',
});

export const DividerLine = styled(Box)(({ theme }) => ({
  height: 1,
  width: 120,
  backgroundColor: '#000',

  [theme.breakpoints.up('sm')]: {
    width: 180,
  },

  [theme.breakpoints.up('md')]: {
    width: 250,
  },

  [theme.breakpoints.up('lg')]: {
    width: 300,
  },
}));
