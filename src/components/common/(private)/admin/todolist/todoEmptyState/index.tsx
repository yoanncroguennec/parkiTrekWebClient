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

      <Typography sx={{ fontWeight: 700, marginTop: 2, }}>
        Aucun résultat
      </Typography>

      <Typography sx={{ color: "text.secondary", fontSize: 12, }}>
        Essaie une autre recherche ou modifie les filtres.
      </Typography>

      <Button onClick={onReset} sx={{ mt: 2, textTransform: 'none' }}>
        Réinitialiser les filtres
      </Button>
    </Paper>
  );
}
