import { styled, Box, Typography, Button } from '@mui/material';
import type { TypographyProps, BoxProps } from '@mui/material';

export const FAQSectionContainer = styled(Box)<BoxProps>(({ theme }) => ({
  position: 'relative',
  overflow: 'hidden',
  minHeight: '100vh',
  background: '#f4f3ee',
  color: '#111',
  paddingTop: theme.spacing(5),
  paddingBottom: theme.spacing(5),
}));

// ============================================================
// TEXTE FAQ EN ARRIÈRE-PLAN
// ============================================================

export const FAQBackgroundText = styled(Typography)(({ theme }) => ({
  position: 'absolute',
  top: 100,
  left: -25,
  fontSize: '32vw',
  fontWeight: 900,
  lineHeight: 0.7,
  letterSpacing: '-0.1em',
  color: 'rgba(0,0,0,0.025)',
  pointerEvents: 'none',
  userSelect: 'none',

  [theme.breakpoints.up('md')]: {
    top: 150,
    left: -100,
    fontSize: '24vw',
  },
}));

// ============================================================
// INTRODUCTION
// ============================================================

export const FAQIntro = styled(Box)(({ theme }) => ({
  position: 'relative',
  marginBottom: theme.spacing(5),
}));

export const FAQEyebrow = styled(Typography)(() => ({
  marginBottom: 16,
  fontSize: '0.7rem',
  fontWeight: 700,
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  opacity: 0.4,
}));

export const FAQTitleWrapper = styled(Box)(() => ({
  overflow: 'hidden',
}));

export const FAQTitle = styled(Typography)<TypographyProps>(({ theme }) => ({
  maxWidth: 1050,
  fontSize: '3.4rem',
  fontWeight: 700,
  lineHeight: 0.88,
  letterSpacing: '-0.075em',
  margin: 0,

  [theme.breakpoints.up('sm')]: {
    fontSize: '5rem',
  },

  [theme.breakpoints.up('md')]: {
    fontSize: '7.5rem',
  },
}));

// ============================================================
// NAVIGATION DES CATÉGORIES
// ============================================================

export const FAQNavigation = styled(Box)(({ theme }) => ({
  position: 'sticky',
  top: 20,
  zIndex: 20,
  display: 'flex',
  gap: theme.spacing(1),
  overflowX: 'auto',
  marginBottom: theme.spacing(3),
  paddingBottom: theme.spacing(1),
  scrollbarWidth: 'none',

  '&::-webkit-scrollbar': {
    display: 'none',
  },
}));

export const FAQCategoryButton = styled(Button)(() => ({
  flexShrink: 0,
  padding: '9.2px 17.6px',
  border: '1px solid rgba(0,0,0,0.18)',
  borderRadius: '100px',
  background: 'rgba(244,243,238,0.8)',
  backdropFilter: 'blur(15px)',
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: '0.68rem',
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: '#111',
  transition: 'all 0.3s ease',

  '&:hover': {
    background: '#111',
    color: '#fff',
    borderColor: '#111',
  },
}));

// ============================================================
// CATÉGORIES FAQ
// ============================================================

export const FAQCategories = styled(Box)(() => ({}));

export const FAQCategorySection = styled(Box)(() => ({
  scrollMarginTop: 100,
}));

// ============================================================
// BOUTON VOIR PLUS / VOIR MOINS
// ============================================================

export const FAQShowMoreButton = styled('button')(({ theme }) => ({
  display: 'block',
  margin: `${theme.spacing(5)} auto 0`,
  padding: '14px 28px',
  border: '1px solid rgba(0,0,0,0.25)',
  borderRadius: '100px',
  background: 'transparent',
  color: '#111',
  fontFamily: 'inherit',
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  cursor: 'pointer',
  transition: 'background 0.3s ease, color 0.3s ease, border-color 0.3s ease',

  '&:hover': {
    background: '#111',
    color: '#fff',
    borderColor: '#111',
  },

  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 4,
  },
}));
