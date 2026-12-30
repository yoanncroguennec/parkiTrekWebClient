import { Box, BoxProps, styled } from '@mui/material';
// CONSTANTS
import { PAPER_CLIP_PATH } from './constants/parkinsonPost.constants';

export const PostRoot = styled(Box)<BoxProps>(({ theme }) => ({
  position: 'relative',
  width: '100%',
  minHeight: '620px',
  padding: '32px 4px',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  perspective: '1400px',

  [theme.breakpoints.up('md')]: {
    minHeight: '700px',
    padding: '48px 24px',
  },
}));

export const BackgroundGrid = styled(Box)(({ theme }) => ({
  position: 'absolute',
  inset: 0,
  opacity: 0.08,
  pointerEvents: 'none',
  background: `
    linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)
  `,
  backgroundSize: '65px 65px',
  maskImage: 'radial-gradient(circle, black, transparent 70%)',

  [theme.breakpoints.up('md')]: {
    backgroundSize: '100px 100px',
  },
}));

export const GreenGlow = styled(Box)(({ theme }) => ({
  position: 'absolute',
  width: '280px',
  height: '280px',
  borderRadius: '50%',
  pointerEvents: 'none',
  background: `
    radial-gradient(
      circle,
      rgba(114,200,137,.26),
      rgba(114,200,137,.06) 40%,
      transparent 70%
    )
  `,
  filter: 'blur(25px)',

  [theme.breakpoints.up('md')]: {
    width: '700px',
    height: '700px',
    filter: 'blur(35px)',
  },
}));

export const PostPaper = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: 'min(100%, 760px)',
  maxWidth: '900px',
  transformStyle: 'preserve-3d',
  willChange: 'transform, clip-path, opacity',
  filter: 'drop-shadow(0 45px 80px rgba(0,0,0,.65))',
  cursor: 'default',
  paddingLeft: '9%',
  paddingRight: '9%',
  paddingTop: '16%',
  paddingBottom: '9%',

  [theme.breakpoints.up('md')]: {
    paddingLeft: '7%',
    paddingRight: '7%',
    paddingTop: '12%',
    paddingBottom: '7%',
    cursor: 'crosshair',
  },
}));

export const PaperMaterial = styled(Box)({
  position: 'absolute',
  inset: 0,
  zIndex: 0,
  background: `
    linear-gradient(
      135deg,
      #F3F1E7 0%,
      #E9E6D9 45%,
      #DAD7C8 100%
    )
  `,
  clipPath: PAPER_CLIP_PATH,
  overflow: 'hidden',

  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    opacity: 0.12,
    background: `
      radial-gradient(
        rgba(0,0,0,.3) .5px,
        transparent .5px
      )
    `,
    backgroundSize: '4px 4px',
  },
});

export const GreenSlice = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '-4%',
  right: '12%',
  width: '3px',
  height: '108%',
  background: '#72C889',
  transform: 'rotate(7deg)',
  boxShadow: '0 0 30px rgba(114,200,137,.35)',
  zIndex: 2,

  [theme.breakpoints.up('md')]: {
    right: '11%',
    width: '4px',
  },
}));
