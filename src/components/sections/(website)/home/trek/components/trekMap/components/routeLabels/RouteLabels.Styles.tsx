import { Box, styled } from '@mui/material';

interface MapLabelProps {
  start?: boolean;
  end?: boolean;
}

export const MapLabel = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'start' && prop !== 'end',
})<MapLabelProps>(({ start, end, theme }) => ({
  position: 'absolute',
  zIndex: 4,
  display: 'flex',
  alignItems: 'center',
  gap: '5px',
  padding: '7px 12px',
  borderRadius: '100px',
  background: 'rgba(255, 255, 255, 0.9)',
  color: '#111111',
  fontSize: '9px',
  fontWeight: 900,
  letterSpacing: '0.08em',
  whiteSpace: 'nowrap',
  pointerEvents: 'none',

  transform: start || end ? 'translate(-50%, -50%)' : undefined,

  [theme.breakpoints.up('md')]: {
    fontSize: '10px',
  },
}));
