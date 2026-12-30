import {
  Box,
  BoxProps,
  IconButton,
  Typography,
  alpha,
  styled,
} from '@mui/material';

export const GREEN = '#43D6A0';

export const GalleryThumbnailsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'nowrap',
  gap: 6,
  maxWidth: '100%',
  marginTop: 28,
  overflowX: 'auto',
  padding: '8px 2px 12px',
  scrollbarWidth: 'none',

  '&::-webkit-scrollbar': {
    display: 'none',
  },

  [theme.breakpoints.up('md')]: {
    gap: 12,
    overflowX: 'visible',
    padding: 0,
  },
}));

export const GalleryArrow = styled(IconButton)(({ theme }) => ({
  width: 32,
  height: 32,
  flexShrink: 0,
  color: '#fff',
  border: `1px solid ${alpha('#fff', 0.35)}`,

  '&:hover': {
    color: GREEN,
    borderColor: GREEN,
    backgroundColor: alpha(GREEN, 0.1),
  },

  [theme.breakpoints.up('md')]: {
    width: 38,
    height: 38,
  },
}));

export const GalleryPreviousArrow = styled(GalleryArrow)(() => ({
  '&:hover': {
    backgroundColor: alpha(GREEN, 0.2),
  },
}));

type GalleryThumbnailProps = {
  active: boolean;
};

export const GalleryThumbnail = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'active',
})<GalleryThumbnailProps & BoxProps>(({ active, theme }) => ({
  position: 'relative',
  width: active ? 88 : 55,
  height: 58,
  padding: 0,
  flexShrink: 0,
  overflow: 'hidden',
  border: active ? `2px solid ${GREEN}` : `1px solid ${alpha('#fff', 0.3)}`,
  borderRadius: active ? 14 : 10,
  boxShadow: active ? `0 0 22px ${alpha(GREEN, 0.25)}` : 'none',
  backgroundColor: '#092e32',
  cursor: 'pointer',
  opacity: active ? 1 : 0.65,
  transform: active ? 'translateY(-5px)' : 'none',
  transition: 'all .4s cubic-bezier(.2,.8,.2,1)',

  '&:hover': {
    opacity: 1,
    transform: 'translateY(-5px)',
  },

  '&:focus-visible': {
    outline: `2px solid ${GREEN}`,
    outlineOffset: 4,
  },

  [theme.breakpoints.up('md')]: {
    width: active ? 150 : 84,
    height: 76,
  },
}));

export const GallerySlideCounter = styled(Typography)(({ theme }) => ({
  fontSize: 22,
  letterSpacing: '0.3em',
  whiteSpace: 'nowrap',
  color: alpha('#fff', 0.8),
}));
