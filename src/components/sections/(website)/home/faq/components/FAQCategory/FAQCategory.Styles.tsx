import { styled, Box } from '@mui/material';
import type { BoxProps } from '@mui/material';

export const FAQCategoryContainer = styled(Box)<BoxProps>(({ theme }) => ({
  position: 'relative',
  paddingTop: theme.spacing(5),
  paddingBottom: theme.spacing(5),
  borderTop: '1px solid rgba(0,0,0,0.16)',
  '&:last-child': {
    borderBottom: '1px solid rgba(0,0,0,0.16)',
  },
}));

export const FAQCategoryGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: theme.spacing(6),
  alignItems: 'stretch',
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'minmax(0, 1fr) minmax(300px, 42%)',
    gap: theme.spacing(7),
  },

  [theme.breakpoints.up('lg')]: {
    gap: theme.spacing(9),
  },
}));

export const FAQCategoryContent = styled(Box)(() => ({
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
}));

export const FAQCategoryQuestions = styled(Box)(() => ({
  width: '100%',
}));
