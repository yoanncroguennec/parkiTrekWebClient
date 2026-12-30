import { Stack, styled } from '@mui/material';

export const FilesGridContainer = styled(Stack)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  width: '100%',
  minWidth: 0,
  alignItems: 'stretch',
  // DESKTOP : colonnes automatiques avec retour à la ligne
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
  },
}));
