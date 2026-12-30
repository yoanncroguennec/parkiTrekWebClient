import { Box, Typography, TypographyProps, styled } from '@mui/material';
import Image from 'next/image';

export const CardRoot = styled(Box)({
  position: 'relative',
  flex: 1,
  minWidth: 0,
  aspectRatio: '5 / 7',
  transformStyle: 'preserve-3d',
  transformOrigin: 'center center',
  borderRadius: 20,

  '@media (max-width: 999px)': {
    width: '100%',
    maxWidth: 400,
    marginInline: 'auto',
    aspectRatio: '5 / 7',
  },
});

// FRONT
export const CardFace = styled(Box)({
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  borderRadius: 'inherit',
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
});

export const CardImage = styled(Image)({
  width: '100%',
  height: '100%',
  display: 'block',
  objectFit: 'cover',
});

export const CardOverlay = styled(Box)({
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(180deg, transparent 50%, rgba(0,0,0,.75) 100%)',
});

// BACK
export const CardBack = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'cardIndex',
})<{ cardIndex: number }>(({ cardIndex }) => ({
  boxShadow:
    'rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px',
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 16,
  padding: 32,
  overflow: 'hidden',
  borderRadius: 'inherit',
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
  transform: 'rotateY(180deg)',

  ...(cardIndex === 0 && {
    background:
      'linear-gradient(135deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.85) 100%), url("/assets/imgs/home/support/bg_card01.png") center / cover no-repeat',
    color: '#fff',
  }),

  ...(cardIndex === 1 && {
    background:
      'linear-gradient(135deg, rgba(26, 17, 17, 0.65) 0%, rgba(139, 0, 0, 0.5) 100%), url("/assets/imgs/home/support/bg_card02.png") center / cover no-repeat',
    color: '#fff',
  }),

  ...(cardIndex === 2 && {
    background:
      'linear-gradient(135deg, rgba(26, 17, 105, 0.65), rgba(139, 0, 0, 0.45)), url("/assets/imgs/home/support/bg_card03.png") center / cover no-repeat',
    color: '#fff',
  }),
}));

export const CardTitle = styled(Typography)<TypographyProps>(({ theme }) => ({
  maxWidth: 280,
  fontFamily: '"Instrument Serif", serif',
  fontSize: '32px',
  fontWeight: 500,
  lineHeight: 1,
  letterSpacing: '-0.8px',
  textTransform: 'uppercase',

  [theme.breakpoints.up('md')]: {
    fontSize: '40px',
    letterSpacing: '-1px',
  },
}));

export const CardDescription = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    maxWidth: 280,
    fontFamily: '"Instrument Sans", sans-serif',
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: 1.6,
    letterSpacing: '0px',
    textTransform: 'none',
    opacity: 0.85,

    [theme.breakpoints.up('md')]: {
      fontSize: '16px',
    },
  }),
);

export const CardCtaGroup = styled(Box)({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  alignSelf: 'flex-start',
  gap: '12px',
  width: 'fit-content',
  maxWidth: '100%',
  cursor: 'pointer',

  '&::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    bottom: '-8px',
    width: '100%',
    height: '1px',
    backgroundColor: 'currentColor',
    transform: 'scaleX(0)',
    transformOrigin: 'right center',
    transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
  },

  '&:hover::after, &:focus-within::after': {
    transform: 'scaleX(1)',
    transformOrigin: 'left center',
  },
});

export const CardCta = styled(Typography)<TypographyProps>(({ theme }) => ({
  margin: 0,
  fontFamily: '"Instrument Sans", sans-serif',
  fontSize: '19px',
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '0.5px',
  textTransform: 'uppercase',

  [theme.breakpoints.up('md')]: {
    fontSize: '20px',
  },
}));

export const CardCtaArrow = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  border: '2px solid #FFF',
  borderRadius: '50%',
  justifyContent: 'center',
  flexShrink: 0,
  padding: '10px',
  transition: 'transform 300ms ease',

  [`${CardCtaGroup}:hover &`]: {
    transform: 'translate(3px, -2px)',
  },
});
