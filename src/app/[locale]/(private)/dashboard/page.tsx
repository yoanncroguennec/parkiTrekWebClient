import { createClient } from '@/src/libs/supabase/server';
import { redirect } from '@/i18n/navigation';
import { prisma } from '@/src/libs/prisma/prisma';
import { Typography } from '@mui/material';
import Profil from '@/src/components/common/(private)/dashboard/profil';

export default async function DashboardPage() {
  const supabase = await createClient();

  // 1. Récupérer l'utilisateur connecté avec Supabase Auth
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  // 2. Vérifier son authentification
  if (error || !user) {
    redirect({
      href: '/auth',
      locale: 'fr',
    });

    return null;
  }

  // 3. Récupérer son profil dans PostgreSQL avec Prisma
  const profile = await prisma.user.findUnique({
    where: {
      id: user.id,
    },
    include: {
      department: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  // 4. Vérifier que le profil existe
  if (!profile) {
    return <Typography>Profil utilisateur introuvable.</Typography>;
  }

  console.log(profile);

  // 5. Générer l'URL publique de l'avatar
  const avatarPublicUrl = profile.avatarUrl
    ? supabase.storage.from('avatars').getPublicUrl(profile.avatarUrl).data
        .publicUrl
    : null;

  // 6. Transmettre les données au composant client
  return (
    <Profil
      profile={{
        ...profile,
        avatarUrl: avatarPublicUrl,
      }}
    />
  );
}
