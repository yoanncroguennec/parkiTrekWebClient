import { styled, Box, Typography } from '@mui/material';

export const FAQCategoryImageContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  alignSelf: 'start',
  width: '100%',
  height: '300px',
  overflow: 'hidden',
  borderRadius: 16,
  background: '#ddd',
  cursor: 'pointer',
  order: -1,
  [theme.breakpoints.up('md')]: {
    position: 'sticky',
    top: 110,
    height: '100%',
    borderRadius: 18,
    order: 1,
  },
}));

export const FAQCategoryImage = styled('img')(() => ({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
  transform: 'scale(1)',
  willChange: 'transform',
}));

export const FAQCategoryImageOverlay = styled(Box)(() => ({
  position: 'absolute',
  inset: 0,
  background:
    'linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.02) 45%, rgba(0,0,0,0.28) 100%)',
  pointerEvents: 'none',
}));

export const FAQCategoryImageLabel = styled(Typography)(() => ({
  position: 'absolute',
  top: 18,
  left: 20,
  fontSize: '0.62rem',
  fontWeight: 800,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: '#fff',
  textShadow: '0 1px 8px rgba(0,0,0,0.25)',
}));

export const FAQCategoryImageArrow = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 18,
  right: 18,
  width: 52,
  height: 52,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  background: 'rgba(244,243,238,0.92)',
  backdropFilter: 'blur(12px)',
  border: '1px solid rgba(255,255,255,0.5)',
  color: '#111',
  willChange: 'transform',
  zIndex: 2,
  '& svg': {
    fontSize: 22,
  },
  [theme.breakpoints.up('md')]: {
    width: 58,
    height: 58,
    '& svg': {
      fontSize: 25,
    },
  },
}));

export const FAQCategoryImageFooter = styled(Box)(() => ({
  position: 'absolute',
  bottom: 18,
  left: 20,
  right: 20,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  zIndex: 2,
}));

export const FAQCategoryImageFooterLabel = styled(Typography)(() => ({
  fontSize: '0.65rem',
  fontWeight: 700,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: '#fff',
  opacity: 0.85,
}));

export const FAQCategoryImageFooterNumber = styled(Typography)(() => ({
  fontSize: '0.65rem',
  fontWeight: 700,
  letterSpacing: '0.12em',
  color: '#fff',
  opacity: 0.75,
}));
