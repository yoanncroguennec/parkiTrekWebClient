'use client';

import { Box, Container } from '@mui/material';

import ProfileForm from '@/src/components/common/(private)/profile/edit';

const bgEditProfile =
  '/assets/imgs/(private)/dashboard/profil/edit/bgEditProfile.png';

interface EditProfileProps {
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
