'use client';

import { useEffect, useState } from 'react';

import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';

import { MdDeleteOutline, MdEdit, MdPhotoCamera } from 'react-icons/md';

import { useRouter } from '@/i18n/navigation';
import { deleteAvatar } from '@/src/actions/user/delete-avatar';
import Image from 'next/image';

type SnackbarSeverity = 'success' | 'error' | 'warning';

const bgEditProfile =
  '/assets/illustrations/mountains/bgIllustrationMountain_2.png';

interface AvatarEditProps {
  profile: {
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
  };

  avatarFile: File | null;
  setAvatarFile: (file: File | null) => void;

  isSubmitting: boolean;
  isUploadingAvatar: boolean;
  isDeletingAvatar: boolean;
  setIsDeletingAvatar: (value: boolean) => void;

  showSnackbar: (message: string, severity: SnackbarSeverity) => void;
}

export default function AvatarEdit({
  profile,
  setAvatarFile,
  isSubmitting,
  isUploadingAvatar,
  isDeletingAvatar,
  setIsDeletingAvatar,
  showSnackbar,
}: AvatarEditProps) {
  const router = useRouter();

  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    profile.avatarUrl,
  );

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  // Sélection de l'avatar
  function handleAvatarChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (!allowedTypes.includes(file.type)) {
      showSnackbar('Format accepté : JPG, PNG ou WEBP.', 'error');
      event.target.value = '';
      return;
    }

    if (file.size === 0 || file.size > 2 * 1024 * 1024) {
      showSnackbar("L'image doit peser entre 1 octet et 2 Mo.", 'error');
      event.target.value = '';
      return;
    }

    setAvatarFile(file);

    const previewUrl = URL.createObjectURL(file);
    setAvatarPreview(previewUrl);
  }

  // Libération des URL temporaires
  useEffect(() => {
    return () => {
      if (avatarPreview?.startsWith('blob:')) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  // Suppression de l'avatar
  async function handleDeleteAvatar() {
    try {
      setIsDeletingAvatar(true);

      const result = await deleteAvatar();

      if (!result.success) {
        showSnackbar(result.message, 'error');
        return;
      }

      setAvatarPreview(null);
      setAvatarFile(null);
      setOpenDeleteDialog(false);

      showSnackbar(result.message, result.warning ? 'warning' : 'success');

      router.refresh();
    } catch (error) {
      console.error('Erreur suppression avatar :', error);

      showSnackbar('Une erreur est survenue lors de la suppression.', 'error');
    } finally {
      setIsDeletingAvatar(false);
    }
  }

  const isBusy = isSubmitting || isUploadingAvatar || isDeletingAvatar;

  return (
    <>
      <Stack
        spacing={3}
        sx={{
          flexDirection: { xs: 'column', sm: 'row' },
        alignItems: "center",
        justifyContent: "space-evenly",
          position: 'relative',
        }}
      >
        <Box sx={{ position: 'relative', width: 120, height: 120 }}>
          <Avatar
            src={avatarPreview ?? undefined}
            sx={{
              width: 120,
              height: 120,
              fontSize: 36,
              border: '4px solid #F00',
            }}
          >
            {!avatarPreview && (
              <>
                {profile.firstName.charAt(0)}
                {profile.lastName.charAt(0)}
              </>
            )}
          </Avatar>

          <IconButton
            component="label"
            size="small"
            sx={{
              position: 'absolute',
              bottom: 2,
              right: 2,
              width: 34,
              height: 34,
              bgcolor: '#16836F',
              color: '#FFF',
              border: '3px solid #FFF',
              '&:hover': {
                bgcolor: '#106A59',
              },
            }}
          >
            <MdEdit size={17} />

            <input
              hidden
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleAvatarChange}
            />
          </IconButton>
        </Box>

        <Stack spacing={2} sx={{ alignItems: { xs: 'center', sm: 'flex-start' }, }}>
          <Button
            color="error"
            variant="outlined"
            startIcon={<MdDeleteOutline />}
            onClick={() => setOpenDeleteDialog(true)}
            disabled={isBusy || !profile.avatarUrl}
          >
            Supprimer ma photo
          </Button>

          <Button
            component="label"
            variant="outlined"
            startIcon={<MdPhotoCamera />}
            disabled={isBusy}
          >
            Modifier mon avatar
            <input
              hidden
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleAvatarChange}
            />
          </Button>

          <Typography variant="caption" color="text.secondary">
            JPG, PNG ou WEBP — 2 Mo maximum
          </Typography>
        </Stack>

        <Image
          alt=""
          height={400}
          src={bgEditProfile}
          style={{
            bottom: '-10px',
            height: '100%',
            right: 0,
            opacity: 0.5,
            position: 'absolute',
            width: '300px',
          }}
          width={400}
        />
      </Stack>

      <Dialog
        open={openDeleteDialog}
        onClose={() => {
          if (!isDeletingAvatar) {
            setOpenDeleteDialog(false);
          }
        }}
        aria-labelledby="delete-avatar-title"
      >
        <DialogTitle id="delete-avatar-title">
          Supprimer votre photo de profil ?
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            Êtes-vous sûr de vouloir supprimer votre photo de profil ? Cette
            action est définitive.
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setOpenDeleteDialog(false)}
            color="inherit"
            disabled={isDeletingAvatar}
          >
            Annuler
          </Button>

          <Button
            onClick={handleDeleteAvatar}
            color="error"
            variant="contained"
            disabled={isDeletingAvatar}
          >
            {isDeletingAvatar ? 'Suppression...' : 'Confirmer la suppression'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
