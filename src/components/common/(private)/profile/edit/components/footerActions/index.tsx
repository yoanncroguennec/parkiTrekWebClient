import { Button, Stack } from '@mui/material';
import { IoReloadCircle } from 'react-icons/io5';
import { MdSave } from 'react-icons/md';

interface FooterActionsProps {
  isSubmitting: boolean;
  isUploadingAvatar: boolean;
  isDeletingAvatar: boolean;
}

export default function FooterActions({
  isSubmitting,
  isUploadingAvatar,
  isDeletingAvatar,
}: FooterActionsProps) {
  return (
    <Stack sx={{ flexDirection: 'row' }}>
      <Button
        type="submit"
        variant="contained"
        size="large"
        startIcon={<MdSave />}
        disabled={isSubmitting || isDeletingAvatar}
      >
        {isUploadingAvatar
          ? 'Envoi de la photo...'
          : isSubmitting
            ? 'Enregistrement...'
            : 'Enregistrer les modifications'}
      </Button>

      <Button
        type="submit"
        variant="contained"
        size="large"
        startIcon={<IoReloadCircle />}
      >
        Réinitialiser
      </Button>
    </Stack>
  );
}
