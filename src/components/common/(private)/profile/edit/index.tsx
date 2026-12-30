'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Alert, Paper, Snackbar, Stack, TextField } from '@mui/material';
import { useRouter } from '@/i18n/navigation';
import { profileSchema } from '@/src/schemas/auth/profile-schema';
import { updateProfile } from '@/src/actions/user/update-profile';
import { saveAvatar } from '@/src/actions/user/save-avatar';
import { uploadAvatar } from '@/src/libs/supabase/storage/upload-avatar';
import { createClient } from '@/src/libs/supabase/client';
import { AvatarEdit, FooterActions, FormEdit, Header } from './components';
import type { UserProfile } from '@/src/types/auth/user/profile.types';

interface ProfileFormProps {
  profile: {
    firstName: string;
    lastName: string;
    email: string;
    birthDate: string | null;
    phone: string | null;
    bio: string | null;
    city: string | null;
    postalCode: string | null;
    nameDepartmentId: string;
    avatarUrl: string | null;
  };

  departments: {
    id: string;
    name: string;
  }[];
}

interface ProfileFormProps {
  profile: UserProfile;
}

type SnackbarSeverity = 'success' | 'error' | 'warning';

// --------------------------------------------------
// 2. Composant ProfileForm
// --------------------------------------------------

export default function ProfileForm({
  profile,
  departments,
}: ProfileFormProps) {
  const router = useRouter();

  // --------------------------------------------------
  // 3. États locaux
  // --------------------------------------------------
  // Fichier sélectionné
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  // Chargement de l'upload
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  // Chargement de la suppression
  const [isDeletingAvatar, setIsDeletingAvatar] = useState(false);

  // Snackbar
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] =
    useState<SnackbarSeverity>('success');

  // --------------------------------------------------
  // 4. React Hook Form
  // --------------------------------------------------

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<
    z.input<typeof profileSchema>,
    undefined,
    z.output<typeof profileSchema>
  >({
    resolver: zodResolver(profileSchema),

    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      birthDate: profile.birthDate ?? '',
      phone: profile.phone ?? '',
      bio: profile.bio ?? '',
      city: profile.city ?? '',
      postalCode: profile.postalCode ?? '',
      nameDepartmentId: profile.nameDepartmentId,
    },
  });

  // --------------------------------------------------
  // 5. Notifications
  // --------------------------------------------------

  function showSnackbar(message: string, severity: SnackbarSeverity) {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  }

  // --------------------------------------------------
  // 7. Soumission du formulaire
  // --------------------------------------------------

  async function onSubmit(data: z.output<typeof profileSchema>) {
    try {
      // Étape 1 : mettre à jour les informations personnelles
      const profileResult = await updateProfile(data);

      if (!profileResult.success) {
        showSnackbar(profileResult.message, 'error');
        return;
      }

      // Étape 2 : envoyer le nouvel avatar si nécessaire
      if (avatarFile) {
        const supabase = createClient();

        // Récupérer l'utilisateur connecté
        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();

        if (error || !user) {
          throw new Error('Utilisateur non connecté.');
        }

        let filePath: string | null = null;

        setIsUploadingAvatar(true);

        try {
          // Envoyer l'image dans Supabase Storage
          filePath = await uploadAvatar(user.id, avatarFile);

          // Enregistrer le chemin dans Prisma
          const avatarResult = await saveAvatar(filePath);

          if (!avatarResult.success) {
            throw new Error(avatarResult.message);
          }

          if (avatarResult.warning) {
            showSnackbar(avatarResult.message, 'warning');
          }
        } catch (error) {
          // Supprimer le nouvel avatar si son enregistrement échoue
          if (filePath) {
            const { error: deleteError } = await supabase.storage
              .from('avatars')
              .remove([filePath]);

            if (deleteError) {
              console.error(
                'Impossible de supprimer le nouvel avatar :',
                deleteError,
              );
            }
          }

          throw error;
        } finally {
          setIsUploadingAvatar(false);
        }
      }

      // Étape 3 : afficher la confirmation
      showSnackbar('Votre profil a été mis à jour.', 'success');

      // Étape 4 : actualiser les données serveur
      router.refresh();
    } catch (error) {
      console.error('Erreur lors de la mise à jour :', error);

      showSnackbar(
        error instanceof Error ? error.message : 'Une erreur est survenue.',
        'error',
      );
    }
  }

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 4 },
        maxWidth: 750,
        width: '100%',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* Notifications */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarSeverity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

      <Stack component="form" spacing={3} onSubmit={handleSubmit(onSubmit)}>
        <Header />

        <AvatarEdit
          profile={profile}
          avatarFile={avatarFile}
          setAvatarFile={setAvatarFile}
          isSubmitting={isSubmitting}
          isUploadingAvatar={isUploadingAvatar}
          isDeletingAvatar={isDeletingAvatar}
          setIsDeletingAvatar={setIsDeletingAvatar}
          showSnackbar={showSnackbar}
        />

        {/* Biographie */}
        <TextField
          label="Biographie"
          multiline
          rows={4}
          fullWidth
          placeholder="Présentez-vous en quelques mots..."
          {...register('bio')}
          error={!!errors.bio}
          helperText={errors.bio?.message}
        />

        <FormEdit
          profile={profile}
          departments={departments}
          register={register}
          control={control}
          errors={errors}
        />

        <FooterActions
          isSubmitting={isSubmitting}
          isDeletingAvatar={isDeletingAvatar}
          isUploadingAvatar={isUploadingAvatar}
        />
      </Stack>
    </Paper>
  );
}
