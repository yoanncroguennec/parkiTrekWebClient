import { createClient } from '@/src/libs/supabase/server';
import { prisma } from '@/src/libs/prisma/prisma';
import { redirect } from '@/i18n/navigation';

import type { Role } from '@/prisma/app/generated/prisma/client';

// Options de la fonction
interface RequireUserProfileOptions {
  locale: string;
  allowedRoles?: Role[];
  redirectTo?: string;
}

export async function requireUserProfile({
  locale,
  allowedRoles,
  redirectTo = '/auth',
}: RequireUserProfileOptions) {
  // 1. Vérification de la session Supabase
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  // Aucun utilisateur connecté
  if (error || !user) {
    redirect({
      href: redirectTo,
      locale,
    });
    return null;
  }

  // 2. Récupération du profil Prisma
  const profile = await prisma.user.findUnique({
    where: {
      id: user.id,
    },
  });

  // Profil inexistant
  if (!profile) {
    redirect({
      href: redirectTo,
      locale,
    });
    return null;
  }

  // 3. Vérification des rôles autorisés
  if (allowedRoles && !allowedRoles.includes(profile.role)) {
    redirect({
      href: '/dashboard',
      locale,
    });
    return null;
  }

  // 4. Retour des informations utilisateur
  return {
    user,
    profile,
  };
}
