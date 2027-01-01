'use client';

import { Box, Container } from '@mui/material';

import ProfileForm from '@/src/components/common/(private)/profile/edit';
import type { UserProfile } from '@/src/types/auth/user/profile.types';
import type { Department } from '@/prisma/app/generated/prisma/browser';

const bgEditProfile =
  '/assets/imgs/(private)/dashboard/profil/edit/bgEditProfile.png';

interface EditProfileProps {
  profile: UserProfile;
  departments: Department[];
}

export default function EditProfile({
  profile,
  departments,
}: EditProfileProps) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        backgroundImage: `url("${bgEditProfile}")`,
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundAttachment: 'fixed',
        display: 'flex',
        alignItems: 'center',
        py: { xs: 3, md: 5 },
        position: 'relative',

        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(7, 37, 34, 0.18)',
          pointerEvents: 'none',
        },
      }}
    >
      <Container
        maxWidth="md"
        sx={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <ProfileForm profile={profile} departments={departments} />
      </Container>
    </Box>
  );
}
