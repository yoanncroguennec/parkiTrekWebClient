import React, { Dispatch, SetStateAction } from 'react';
import {
  Button,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
} from '@mui/material';

import { FiLayers, FiSearch, FiX } from 'react-icons/fi';
import { MdAdd } from 'react-icons/md';

import type { Category } from '@/src/app/[locale]/(private)/dashboard/todolist/types';

type ToolbarProps = {
  categories: Category[];
  expandedCategories: string[];
  expandedSubcategories: string[];
  setExpandedCategories: Dispatch<SetStateAction<string[]>>;
  setExpandedSubcategories: Dispatch<SetStateAction<string[]>>;
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  onAddTask: () => void;
};

export default function Toolbar({
  categories,
  expandedCategories,
  expandedSubcategories,
  setExpandedCategories,
  setExpandedSubcategories,
  search,
  setSearch,
  onAddTask,
}: ToolbarProps) {
  // Vérifier si toutes les catégories et sous-catégories sont ouvertes
  const allExpanded =
    categories.length > 0 &&
    categories.every((category) => expandedCategories.includes(category.id)) &&
    categories.every((category) =>
      category.subcategories.every((subcategory) =>
        expandedSubcategories.includes(subcategory.id),
      ),
    );

  // Tout déplier / Tout replier
  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedCategories([]);
      setExpandedSubcategories([]);
    } else {
      setExpandedCategories(categories.map((category) => category.id));

      setExpandedSubcategories(
        categories.flatMap((category) =>
          category.subcategories.map((subcategory) => subcategory.id),
        ),
      );
    }
  };

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      justifyContent="space-between"
      alignItems={{ xs: 'stretch', md: 'center' }}
      gap={2}
      mb={3}
    >
      {/* EXPAND / COLLAPSE */}
      <Button
        onClick={toggleExpandAll}
        startIcon={<FiLayers />}
        sx={{
          color: '#476354',
          textTransform: 'none',
          fontSize: 12,
          fontWeight: 700,
        }}
      >
        {allExpanded ? 'Tout replier' : 'Tout déplier'}
      </Button>

      {/* SEARCH */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <TextField
          size="small"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher une tâche..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FiSearch size={16} color="#82958A" />
              </InputAdornment>
            ),
            endAdornment: search ? (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={() => setSearch('')}
                  aria-label="Effacer la recherche"
                >
                  <FiX size={14} />
                </IconButton>
              </InputAdornment>
            ) : null,
          }}
          sx={{
            minWidth: { sm: 240 },
            '& .MuiOutlinedInput-root': {
              bgcolor: '#FFFFFF',
              borderRadius: 3,
              fontSize: 12,
              '& fieldset': {
                borderColor: '#E5EAE1',
              },
            },
          }}
        />
      </Stack>

      {/* ADD TASK */}
      <Button
        onClick={onAddTask}
        startIcon={<MdAdd />}
        variant="contained"
        sx={{
          bgcolor: '#193A30',
          color: '#FFFFFF',
          textTransform: 'none',
          fontSize: 12,
          fontWeight: 700,
          borderRadius: 2,
          px: 2,
          '&:hover': {
            bgcolor: '#25483B',
          },
        }}
      >
        Nouvelle tâche
      </Button>
    </Stack>
  );
}
