import { Box, styled } from '@mui/material';

// CONTENEUR PRINCIPAL
export const ProfilContainer = styled(Box)({
  width: '100%',
  minWidth: 0,
});

// GRILLE PRINCIPALE
export const ProfilGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  width: '100%',
  minWidth: 0,

  gridTemplateColumns: '1fr',

  gap: theme.spacing(3),
  padding: theme.spacing(2.5),

  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  },
}));

// ÉLÉMENTS DE LA GRILLE
export const ProfilGridItem = styled(Box)({
  minWidth: 0,
  width: '100%',
});
