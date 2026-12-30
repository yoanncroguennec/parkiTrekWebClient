'use client';

import { useState } from 'react';

import {
  Alert,
  Box,
  Button,
  IconButton,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material';

import { Controller, useFormContext } from 'react-hook-form';

import { MdLockOutline, MdMailOutline } from 'react-icons/md';

import type { RegisterFormData } from '@/src/schemas/auth/register-schema';
import { IoEyeOutline, IoPinOutline } from 'react-icons/io5';
import { FiEyeOff } from 'react-icons/fi';
import { TiUserOutline } from 'react-icons/ti';
import { registerUser } from '@/src/actions/user/register-user';

interface AuthRegisterFormProps {
  departments: {
    id: string;
    name: string;
  }[];
}

export default function AuthRegisterForm({
  departments,
}: AuthRegisterFormProps) {
  const [success, setSuccess] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Récupération des fonctions du formulaire parent
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useFormContext<RegisterFormData>();

  // Fonction appelée uniquement si le formulaire est valide
  async function onSubmit(data: RegisterFormData) {
    setSuccess(false);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      const result = await registerUser(data);

      if (!result.success) {
        setErrorMessage(result.message);
        return;
      }

      setSuccess(true);
      setSuccessMessage(result.message);
    } catch (error) {
      console.error('Erreur inscription :', error);

      setErrorMessage("Une erreur est survenue lors de l'inscription.");
    }
  }

  function clearMessages() {
    setErrorMessage('');
    setSuccess(false);
    setSuccessMessage('');
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      sx={{ width: '100%', maxWidth: 500, mx: 'auto' }}
    >
      <Stack spacing={3}>
        {success && <Alert severity="success">{successMessage}</Alert>}

        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

        {/* Prénom */}
        <Controller
          name="firstName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Prénom"
              fullWidth
              error={!!errors.firstName}
              helperText={errors.firstName?.message}
              placeholder="Bertrand"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <TiUserOutline />
                    </InputAdornment>
                  ),
                },
              }}
            />
          )}
        />

        {/* Nom */}
        <Controller
          name="lastName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Nom de famille"
              fullWidth
              error={!!errors.lastName}
              helperText={errors.lastName?.message}
              placeholder="Dupont"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <TiUserOutline />
                    </InputAdornment>
                  ),
                },
              }}
            />
          )}
        />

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
              onChange={(event) => {
                field.onChange(event);
                clearMessages();
              }}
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

        {/* Département */}
        <Controller
          name="nameDepartmentId"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Votre département"
              fullWidth
              error={!!errors.nameDepartmentId}
              helperText={errors.nameDepartmentId?.message}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <IoPinOutline />
                    </InputAdornment>
                  ),
                },
                select: {
                  MenuProps: {
                    slotProps: {
                      paper: {
                        sx: {
                          maxHeight: 300,
                        },
                      },
                    },
                  },
                },
              }}
            >
              <MenuItem value="" disabled>
                Choisir votre département
              </MenuItem>

              {departments.map((department) => (
                <MenuItem key={department.id} value={department.id}>
                  {department.id} - {department.name}
                </MenuItem>
              ))}
            </TextField>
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
              autoComplete="new-password"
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

        {/* Confirmation du mot de passe */}
        <Controller
          name="confirmPassword"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type="password"
              label="Confirmer le mot de passe"
              autoComplete="new-password"
              fullWidth
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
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
          {isSubmitting ? 'Création du compte...' : 'Créer mon compte'}
        </Button>
      </Stack>
    </Box>
  );
}
