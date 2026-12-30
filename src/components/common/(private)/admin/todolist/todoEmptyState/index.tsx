import type { TodoEmptyStateProps } from '@/src/app/[locale]/(private)/dashboard/todolist/types';
import { Button, Paper, Typography } from '@mui/material';
import { FiSearch } from 'react-icons/fi';

export default function TodoEmptyState({ onReset }: TodoEmptyStateProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        py: 7,
        textAlign: 'center',
        borderRadius: 4,
        border: '1px solid #E8ECE5',
      }}
    >
      <FiSearch size={28} color="#91A194" />

      <Typography fontWeight={700} mt={2}>
        Aucun résultat
      </Typography>

      <Typography color="text.secondary" fontSize={12} mt={0.5}>
        Essaie une autre recherche ou modifie les filtres.
      </Typography>

      <Button onClick={onReset} sx={{ mt: 2, textTransform: 'none' }}>
        Réinitialiser les filtres
      </Button>
    </Paper>
  );
}
