import { styled, Box, Stack, Typography } from '@mui/material';

export const ObjectivesList = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  width: '100%',
  maxWidth: 1500,
  margin: '0 auto',
  gap: 24,

  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 18,
  },
}));

export const ObjectiveCard = styled(Box)(({ theme }) => ({
  position: 'relative',
  height: 560,
  overflow: 'hidden',
  borderRadius: 4,
  cursor: 'pointer',
  background: '#151515',

  boxShadow: '0 0 0 rgba(0, 0, 0, 0)',

  transition: `
    transform .6s cubic-bezier(.16,1,.3,1),
    box-shadow .6s cubic-bezier(.16,1,.3,1)
  `,

  '&:hover': {
    boxShadow: `
      0 54px 55px rgba(0, 0, 0, 0.25),
      0 -12px 30px rgba(0, 0, 0, 0.12),
      0 4px 6px rgba(0, 0, 0, 0.12),
      0 12px 13px rgba(0, 0, 0, 0.17),
      0 -3px 5px rgba(0, 0, 0, 0.09)
    `,
    transform: 'translateY(-12px)',
  },

  '&:hover .objective-image': {
    transform: 'scale(1.08)',
  },

  '&:hover .objective-arrow': {
    transform: 'rotate(45deg)',
  },

  '&:hover .objective-icon': {
    transform: 'rotate(0deg) scale(1.05)',
  },

  [theme.breakpoints.up('md')]: {
    height: 650,
  },
}));

export const ImageWrapper = styled(Box)({
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
});

export const ObjectiveImage = styled('img')({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
  transition: 'transform 1.2s cubic-bezier(.16,1,.3,1)',
});

export const ImageOverlay = styled(Box)({
  position: 'absolute',
  inset: 0,
  background: `
    linear-gradient(
      180deg,
      rgba(0,0,0,.05) 0%,
      rgba(0,0,0,.08) 35%,
      rgba(0,0,0,.78) 100%
    )
  `,
});

export const Number = styled(Typography)(({ theme }) => ({
  position: 'absolute',
  top: 25,
  left: 28,
  zIndex: 2,
  color: '#fff',
  fontSize: '64px',
  fontWeight: 800,
  lineHeight: 0.8,
  letterSpacing: '-5.12px',
  opacity: 0.9,

  [theme.breakpoints.up('md')]: {
    fontSize: 'clamp(80px, 9vw, 144px)',
    letterSpacing: '-11.52px',
  },
}));

export const IconWrapper = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 24,
  right: 24,
  zIndex: 3,
  width: 48,
  height: 48,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid rgba(255,255,255,.7)',
  borderRadius: '50%',
  color: '#fff',
  backdropFilter: 'blur(10px)',
  background: 'rgba(255,255,255,.08)',
  transform: 'rotate(-12deg)',
  transition: 'transform .5s cubic-bezier(.16,1,.3,1)',

  '& svg': {
    fontSize: 22,
  },

  [theme.breakpoints.up('md')]: {
    top: 32,
    right: 32,
    width: 54,
    height: 54,

    '& svg': {
      fontSize: 25,
    },
  },
}));

export const Content = styled(Stack)(({ theme }) => ({
  position: 'absolute',
  left: 24,
  right: 24,
  bottom: 24,
  zIndex: 3,
  color: '#fff',
  gap: 14,

  [theme.breakpoints.up('md')]: {
    left: 32,
    right: 32,
    bottom: 32,
    gap: 18,
  },
}));

export const CardFooter = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
});

export const CardTitle = styled(Typography)(({ theme }) => ({
  margin: 0,
  fontSize: '28px',
  fontWeight: 800,
  letterSpacing: '-2.8px',
  lineHeight: 0.9,

  [theme.breakpoints.up('md')]: {
    fontSize: '34px',
    letterSpacing: '1.5px',
    lineHeight: 0.85,
  },
}));

export const CardDescription = styled(Typography)(({ theme }) => ({
  maxWidth: 430,
  margin: 0,
  color: 'rgba(255,255,255,.78)',
  fontSize: '15px',
  lineHeight: 1.55,

  [theme.breakpoints.up('md')]: {
    fontSize: '16px',
  },
}));

export const CardArrow = styled(Box)(({ theme }) => ({
  width: 42,
  height: 42,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid rgba(255,255,255,.7)',
  borderRadius: '50%',
  transition: 'transform .5s cubic-bezier(.16,1,.3,1)',

  '& svg': {
    fontSize: 20,
  },

  [theme.breakpoints.up('md')]: {
    width: 48,
    height: 48,

    '& svg': {
      fontSize: 22,
    },
  },
}));

export const Eyebrow = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: 12,
  fontSize: '12px',
  fontWeight: 800,
  letterSpacing: '2px',
  lineHeight: 1.4,
  textTransform: 'uppercase',
  color: '#fff',

  [theme.breakpoints.up('md')]: {
    marginBottom: 18,
    fontSize: '13px',
    letterSpacing: '2.4px',
  },
}));
