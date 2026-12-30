import BackButton from '@/src/components/common/navigations/backButton';
import { Avatar, Stack, Typography } from '@mui/material';
import React from 'react';

export default function Header() {
  return (
    <Stack
      sx={{
        alignItems: 'center',
        flexDirection: 'row',
        gap: 1.5,
        justifyContent: 'space-between',
      }}
    >
      <Avatar sx={{ background: 'rgb(37, 111, 69)', width: 40, height: 40 }} />
      <Stack>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          Informations personnelles
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Modifiez vos informations personnelles et votre photo de profil
        </Typography>
      </Stack>
      {/* Navigation retour */}
      <BackButton href="/dashboard" textBackButton="Retour à mon profil" />
    </Stack>
  );
}
