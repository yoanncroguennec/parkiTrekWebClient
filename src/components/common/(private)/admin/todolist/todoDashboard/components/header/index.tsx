import { Chip, Stack, Typography } from '@mui/material';
import React from 'react';

export default function Header() {
  return (
    <Stack>
      <Stack
        sx={{
          alignItems: 'center',
          flexDirection: 'row',
          gap: 1.5,
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: 31, md: 43 },
            fontWeight: 750,
            letterSpacing: '-2px',
            lineHeight: 1.1,
          }}
        >
          Ma Todo-list
        </Typography>
        <Chip
          label="PERSONAL PROJECT"
          size="small"
          sx={{
            bgcolor: '#E3EBDF',
            color: '#537657',
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: 0.6,
          }}
        />
      </Stack>

      <Typography color="text.secondary" sx={{ fontSize: 14, }}>
        Organise, avance et construis Parki Trek étape par étape.
      </Typography>
    </Stack>
  );
}
