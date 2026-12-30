import {
  styled,
  Box,
  Stack,
  Typography,
  TypographyProps,
  StackProps,
} from '@mui/material';

export const HeroContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  isolation: 'isolate',
  width: '100%',
  height: '100svh',
  minHeight: '480px',
  overflow: 'hidden',
  backgroundColor: '#111',
  transformOrigin: 'center bottom',
  willChange: 'transform, border-radius',

  [theme.breakpoints.up('md')]: {
    minHeight: '560px',
  },
}));

export const Background = styled(Box)({
  position: 'absolute',
  inset: 0,
  zIndex: 0,
  overflow: 'hidden',
  backgroundColor: '#111',
});

export const BackgroundImage = styled(Box)({
  position: 'absolute',
  inset: 0,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  opacity: 0,
  willChange: 'opacity',
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background:
      'linear-gradient(180deg, rgba(0,0,0,.12) 0%, rgba(0,0,0,.25) 35%, rgba(0,0,0,.82) 100%)',
  },
});

export const Content = styled(Stack)<StackProps>(({ theme }) => ({
  position: 'absolute',
  zIndex: 2,
  left: '22px',
  right: '22px',
  bottom: '80px',
  alignItems: 'flex-start',
  maxWidth: '100%',
  color: '#fff',

  [theme.breakpoints.up('md')]: {
    left: '80px',
    right: '80px',
    bottom: '110px',
    maxWidth: '1000px',
  },
}));

export const Eyebrow = styled(Typography)<TypographyProps>(({ theme }) => ({
  marginBottom: theme.spacing(2),
  color: '#72C889',
  fontSize: '20px',
  fontWeight: 900,
  letterSpacing: '2.5px',
  textTransform: 'uppercase',

  [theme.breakpoints.up('md')]: {
    marginBottom: theme.spacing(3),
    fontSize: '22px',
    letterSpacing: '3.6px',
  },
}));

export const HeroTitle = styled(Typography)<TypographyProps>(({ theme }) => ({
  margin: 0,
  fontSize: '56px',
  lineHeight: '0.92em',
  fontWeight: 900,
  letterSpacing: '-4.16px',

  [theme.breakpoints.up('md')]: {
    fontSize: '144px',
    lineHeight: '0.88em',
    letterSpacing: '1.2px',
  },
}));

export const HeroTitleAccent = styled('span')({
  color: '#72C889',
});

export const Description = styled(Typography)<TypographyProps>(({ theme }) => ({
  maxWidth: '360px',
  marginTop: theme.spacing(2.5),
  fontSize: '14px',
  lineHeight: '23.1px',
  color: 'rgba(255,255,255,.78)',

  [theme.breakpoints.up('md')]: {
    maxWidth: '500px',
    marginTop: theme.spacing(4),
    fontSize: '16px',
    lineHeight: '27.2px',
  },
  '& .description-line': {
    display: 'block',
    overflow: 'hidden',
    paddingBottom: '3px',
  },
}));

export const ScrollIndicator = styled(Stack)(({ theme }) => ({
  position: 'absolute',
  zIndex: 3,
  right: '22px',
  bottom: '24px',
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  color: 'rgba(255,255,255,.75)',
  fontSize: '11px',
  fontWeight: 800,
  letterSpacing: '2px',

  [theme.breakpoints.up('md')]: {
    right: '150px',
    bottom: '100px',
    fontSize: '12px',
    gap: theme.spacing(2),
  },
}));

export const ScrollLine = styled(Box)(({ theme }) => ({
  width: '38px',
  height: '1px',
  flexShrink: 0,
  background: 'rgba(255,255,255,.45)',

  [theme.breakpoints.up('md')]: {
    width: '70px',
  },
}));
