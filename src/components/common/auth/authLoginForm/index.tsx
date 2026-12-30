'use client';

import { useState } from 'react';

import {
  Alert,
  Box,
  Button,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
} from '@mui/material';

import { Controller, useFormContext } from 'react-hook-form';

import { MdLockOutline, MdMailOutline } from 'react-icons/md';

import type { LoginFormData } from '@/src/schemas/auth/login-schema';

import { IoEyeOutline } from 'react-icons/io5';
import { FiEyeOff } from 'react-icons/fi';
import { createClient } from '@/src/libs/supabase/client';
import { useRouter } from '@/i18n/navigation';
import { syncUser } from '@/src/actions/user/sync-user';

export default function AuthLoginForm() {
  const [success, setSuccess] = useState<boolean>(false);

  const [errorMessage, setErrorMessage] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const router = useRouter();
  // Récupération des fonctions du formulaire parent
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useFormContext<LoginFormData>();

  // Initialisation du client Supabase
  const supabase = createClient();

  // Fonction appelée uniquement si le formulaire est valide

  // Fonction appelée uniquement si le formulaire est valide
  async function onSubmit(data: LoginFormData) {
    setErrorMessage('');
    setSuccess(false);

    try {
      // Connexion avec Supabase Auth
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      // Gestion des erreurs Supabase
      // Gestion des erreurs Supabase
      if (error) {
        switch (error.code) {
          case 'invalid_credentials':
            throw new Error('Adresse e-mail ou mot de passe incorrect.');

          case 'email_not_confirmed':
            throw new Error(
              'Veuillez confirmer votre adresse e-mail avant de vous connecter.',
            );

          default:
            throw new Error('Une erreur est survenue lors de la connexion.');
        }
      }

      // Vérification de la connexion du compte
      if (!authData.user) {
        throw new Error('Impossible de vous connecter.');
      }

      const syncResult = await syncUser();

      if (!syncResult.success) {
        throw new Error(syncResult.message);
      }

      // Confirmation de la connexion
      setSuccess(true);

      console.log('Connexion réussie :', authData.user);

      // Redirection vers l'accueil
      router.replace('/dashboard/profil');
      router.refresh();
    } catch (error) {
      console.error('Erreur de connexion :', error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Une erreur est survenue lors de la connexion.',
      );
    }
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      sx={{ width: '100%', maxWidth: 500, mx: 'auto' }}
    >
      <Stack spacing={3}>
        {success && (
          <Alert severity="success">
            Connexion réussie ! Vous allez être redirigé.
          </Alert>
        )}

        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

        {/* Email */}
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type="email"
              label="Adresse email"
              autoComplete="email"
              fullWidth
              error={!!errors.email}
              helperText={errors.email?.message}
              placeholder="exemple@email.com"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <MdMailOutline />
                    </InputAdornment>
                  ),
                },
              }}
            />
          )}
        />

        {/* Mot de passe */}
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type={showPassword ? 'text' : 'password'}
              label="Mot de passe"
              autoComplete="current-password"
              fullWidth
              error={!!errors.password}
              helperText={errors.password?.message}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <MdLockOutline />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        aria-label="Afficher le mot de passe"
                      >
                        {showPassword ? <IoEyeOutline /> : <FiEyeOff />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
          )}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Connexion...' : 'Se connecter'}
        </Button>
      </Stack>
    </Box>
  );
}
