'use server';

import { prisma } from '@/src/libs/prisma/prisma';
import { createClient } from '@/src/libs/supabase/server';
import { Role } from '@/prisma/app/generated/prisma/enums';

export async function getUsers() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error('Utilisateur non authentifié.');
  }

  const currentUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { role: true },
  });

  if (currentUser?.role !== Role.SUPER_ADMIN) {
    throw new Error('Accès interdit.');
  }

  return prisma.user.findMany({
    where: {
      deletedAt: null,
    },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
    },
    orderBy: {
      lastName: 'asc',
    },
  });
}
