'use client';

import { useState } from 'react';
import { Button, IconButton, useMediaQuery, useTheme } from '@mui/material';
import { MdLogout } from 'react-icons/md';

import { createClient } from '@/src/libs/supabase/client';
import { useRouter } from '@/i18n/navigation';

export default function LogoutButton() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const supabase = createClient();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);

  async function handleLogout() {
    setIsLoading(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('Erreur de déconnexion :', error);
      setIsLoading(false);
      return;
    }

    // Redirection vers la page de connexion
    router.replace('/auth');
    router.refresh();
  }

  return (
    <>
      {isDesktop ? (
        <Button
          variant="outlined"
          color="error"
          startIcon={<MdLogout />}
          onClick={handleLogout}
          disabled={isLoading}
        >
          {isLoading ? 'Déconnexion...' : 'Déconnexion'}
        </Button>
      ) : (
        <IconButton
          onClick={handleLogout}
          sx={{
            width: 40,
            height: 40,
            bgcolor: '#102A35',
            color: '#FFF',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            '&:hover': {
              bgcolor: '#16836F',
            },
          }}
        >
          <MdLogout size={20} />
        </IconButton>
      )}
    </>
  );
}
