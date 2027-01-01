import React from 'react';
import { Chip, Stack } from '@mui/material';
import { FiFilter } from 'react-icons/fi';

import type { Filter } from '@/src/app/[locale]/(private)/dashboard/todolist/types';

type FiltersProps = {
  filter: Filter;
  setFilter: React.Dispatch<React.SetStateAction<Filter>>;
};

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Toutes' },
  { value: 'todo', label: 'À faire' },
  { value: 'progress', label: 'En cours' },
  { value: 'completed', label: 'Terminées' },
];

export default function Filters({ filter, setFilter }: FiltersProps) {
  return (
    <Stack sx={{
      flexDirection: "row", alignItems: "center", gap: 1, flexWrap: "wrap", marginBottom: 3,
    }}>
      {filters.map((item) => {
        const isActive = filter === item.value;

        return (
          <Chip
            key={item.value}
            label={item.label}
            onClick={() => setFilter(item.value)}
            sx={{
              borderRadius: 2,
              fontSize: 11,
              fontWeight: 700,
              bgcolor: isActive ? '#193A30' : '#FFFFFF',
              color: isActive ? '#FFFFFF' : '#64746A',
              border: `1px solid ${isActive ? '#193A30' : '#E6EAE3'}`,
              transition: 'all .2s ease',
              '&:hover': {
                bgcolor: isActive ? '#25483B' : '#EEF2EA',
              },
            }}
          />
        );
      })}
    </Stack>
  );
}
