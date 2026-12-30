'use client';

import { useState } from 'react';
import { Stack, Typography } from '@mui/material';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  registerSchema,
  type RegisterFormData,
} from '@/src/schemas/auth/register-schema';

import {
  loginSchema,
  type LoginFormData,
} from '@/src/schemas/auth/login-schema';

import {
  AuthFormDivider,
  AuthFormFooter,
  AuthFormFooterClick,
  AuthFormPaper,
} from './AuthPage.Styles';

import { AuthLoginForm, AuthRegisterForm } from '@/src/components/common/auth';

const bgAuth = '/assets/imgs/auth/bgAuth.jpg';

interface AuthPageClientProps {
  departments: {
    id: string;
    name: string;
  }[];
}

export default function AuthPageClient({ departments }: AuthPageClientProps) {
  const [auth, setAuth] = useState<boolean>(false);

  function handleAuthToggle() {
    setAuth((prev) => !prev);
  }

  // Initialisation du formulaire de connexion
  const loginMethods = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: '',
      password: '',
    },
  });

  // Initialisation du formulaire d'inscription
  const registerMethods = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),

    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      nameDepartmentId: '',
      password: '',
      confirmPassword: '',
    },
  });

  return (
    <Stack
      sx={{
        alignItems: 'center',
        backgroundImage: `url("${bgAuth}")`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        minHeight: '100vh',
        justifyContent: 'center',
      }}
    >
      <AuthFormPaper>
        <Typography variant="h6">
          Chaque grande aventure
          <br />
          commence par un premier pas.
        </Typography>

        {auth ? (
          <Typography variant="h6">Créer un compte</Typography>
        ) : (
          <Typography variant="h6">Se connecter</Typography>
        )}

        {auth ? (
          <FormProvider {...registerMethods}>
            <AuthRegisterForm departments={departments} />
          </FormProvider>
        ) : (
          <FormProvider {...loginMethods}>
            <AuthLoginForm />
          </FormProvider>
        )}

        <AuthFormDivider />

        <AuthFormFooter component="div">
          {auth ? (
            <>
              Vous avez déjà un compte ?{' '}
              <AuthFormFooterClick component="span" onClick={handleAuthToggle}>
                Connectez-vous
              </AuthFormFooterClick>
            </>
          ) : (
            <>
              Vous n&apos;avez pas de compte ?{' '}
              <AuthFormFooterClick component="span" onClick={handleAuthToggle}>
                Rejoignez-nous
              </AuthFormFooterClick>
            </>
          )}
        </AuthFormFooter>
      </AuthFormPaper>
    </Stack>
  );
}
