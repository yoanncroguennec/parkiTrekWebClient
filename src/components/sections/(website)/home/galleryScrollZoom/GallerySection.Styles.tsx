import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

// SECTION + GRID
export const ScrollZoomContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  height: '100vh',
  minHeight: '100vh',
  overflow: 'hidden',

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  backgroundColor: '#ede9e9',

  // GRID
  '& .gallery-grid': {
    position: 'relative',
    width: '90vw',

    [theme.breakpoints.up('md')]: {
      width: '850px',
    },

    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gridTemplateRows: 'repeat(3, minmax(0, 1fr))',
    gap: '8px',

    alignItems: 'stretch',
    justifyItems: 'stretch',
  },
}));

// PHOTO CELL
export const PhotoCell = styled(Box)({
  position: 'relative',
  width: '100%',
  aspectRatio: '4 / 3',
  overflow: 'hidden',
  borderRadius: '10px',
  boxShadow: '0 8px 15px rgba(0, 0, 0, 0.18)',

  '& img': {
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
});
