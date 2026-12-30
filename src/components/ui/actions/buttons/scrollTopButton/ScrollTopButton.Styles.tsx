import { styled } from '@mui/material/styles';
import { IconButton } from '@mui/material';

interface ScrollTopButtonProps {
  visible: boolean;
}

export const ScrollTopIconButton = styled(IconButton, {
  shouldForwardProp: (prop) => prop !== 'visible',
})<ScrollTopButtonProps>(({ theme, visible }) => ({
  position: 'fixed',
  right: 16,
  bottom: 16,
  zIndex: 9999,

  width: 48,
  height: 48,

  color: '#fff',
  backgroundColor: '#72C889',
  boxShadow: '0 4px 20px rgba(0,0,0,0.18)',

  opacity: visible ? 1 : 0,
  visibility: visible ? 'visible' : 'hidden',

  transform: visible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',

  transition:
    'opacity 350ms ease, transform 350ms cubic-bezier(0.22, 1, 0.36, 1), visibility 350ms',

  pointerEvents: visible ? 'auto' : 'none',

  '&:hover': {
    backgroundColor: '#55B96F',
    transform: visible
      ? 'translateY(-4px) scale(1.04)'
      : 'translateY(20px) scale(0.9)',
  },

  [theme.breakpoints.up('md')]: {
    right: 24,
    bottom: 24,
    width: 56,
    height: 56,
  },
}));
