import { Box, Typography, styled } from '@mui/material';

interface MapTooltipProps {
  visible: boolean;
}

export const MapTooltip = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'visible',
})<MapTooltipProps>(({ visible }) => ({
  position: 'absolute',
  top: '80px',
  left: '20px',
  zIndex: 10,
  pointerEvents: 'none',
  opacity: visible ? 1 : 0,
  transform: visible ? 'translateY(0)' : 'translateY(10px)',
  transition: 'opacity 300ms ease, transform 300ms ease',
  padding: '8px 16px',
  border: '1px solid rgba(0,0,0,0.12)',
  borderRadius: '999px',
  background: 'rgba(255,255,255,0.88)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
}));

export const MapTooltipText = styled(Typography)({
  fontSize: '12px',
  fontWeight: 700,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: '#111111',
});
