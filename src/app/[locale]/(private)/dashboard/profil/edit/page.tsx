import { createClient } from '@/src/libs/supabase/server';
import { prisma } from '@/src/libs/prisma/prisma';
import { redirect } from '@/i18n/navigation';
import EditProfile from './EditProfile';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function EditProfilePage({ params }: PageProps) {
  // 1. Récupérer la langue de la route
  const { locale } = await params;

  // 2. Vérifier l'authentification
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect({ href: '/auth', locale });
    return null;
  }

  // 3. Récupérer le profil depuis Prisma
  const profile = await prisma.user.findUnique({
    where: { id: user.id },
  });

  if (!profile) {
    return <p>Profil utilisateur introuvable.</p>;
  }

  // 4. Récupérer les départements depuis Prisma
  const departments = await prisma.department.findMany({
    orderBy: {
      name: 'asc',
    },
    select: {
      id: true,
      name: true,
    },
  });

  // 4. Construire l'URL publique de l'avatar
  const avatarUrl = profile.avatarUrl
    ? supabase.storage.from('avatars').getPublicUrl(profile.avatarUrl).data
        .publicUrl
    : null;

  // 5. Transmettre les données au composant d'affichage
  return (
    <EditProfile
      profile={{
        firstName: profile.firstName,
        lastName: profile.lastName,
        email: profile.email,
        birthDate: profile.birthDate
          ? profile.birthDate.toISOString().split('T')[0]
          : null,
        phone: profile.phone,
        bio: profile.bio,
        city: profile.city,
        postalCode: profile.postalCode,
        nameDepartmentId: profile.nameDepartmentId,
        avatarUrl,
      }}
      departments={departments}
    />
  );
}
