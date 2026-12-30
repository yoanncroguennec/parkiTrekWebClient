import {
  Button,
  Stack,
  styled,
  Typography,
  TypographyProps,
} from '@mui/material';

export const TrekHeader = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  position: 'relative',
  [theme.breakpoints.up('md')]: {},
}));

export const JourneyTitle = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    margin: 0,

    fontWeight: 900,

    fontSize: '42px',
    lineHeight: 0.88,
    letterSpacing: '-0.055em',

    color: '#111111',

    textTransform: 'uppercase',

    [theme.breakpoints.up('md')]: {
      fontSize: '72px',
      lineHeight: 0.86,
      letterSpacing: '-0.065em',
    },
  }),
);

export const JourneyDescription = styled(Typography)(({ theme }) => ({
  marginTop: '24px',

  maxWidth: '560px',

  fontWeight: 500,

  fontSize: '14px',
  lineHeight: 1.7,

  letterSpacing: '0.005em',

  color: '#555555',
  textAlign: 'justify',
  [theme.breakpoints.up('md')]: {
    marginTop: '30px',

    fontSize: '17px',
    lineHeight: 1.75,
  },
}));

export const TrekNavigation = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  marginTop: '28px',

  width: '100%',

  [theme.breakpoints.up('md')]: {
    marginTop: '32px',
  },
}));

export const TrekNavButton = styled(Button)(({ theme }) => ({
  width: '44px',
  height: '44px',
  minWidth: '44px',

  padding: 0,

  borderRadius: '50%',

  display: 'grid',
  placeItems: 'center',

  color: '#111111',
  background: '#FFFFFF',

  border: '1px solid rgba(17,17,17,0.10)',

  boxShadow: '0 8px 25px rgba(17,17,17,0.08)',

  transition:
    'transform 300ms ease, ' +
    'background 300ms ease, ' +
    'color 300ms ease, ' +
    'box-shadow 300ms ease',

  '& svg': {
    display: 'block',
    fontSize: '17px',
  },

  '&:hover': {
    color: '#FFFFFF',
    background: '#111111',
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 30px rgba(17,17,17,0.14)',
  },

  [theme.breakpoints.up('md')]: {
    width: '48px',
    height: '48px',
    minWidth: '48px',

    '& svg': {
      fontSize: '19px',
    },
  },
}));
