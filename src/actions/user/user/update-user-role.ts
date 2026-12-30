'use server';

import { Role } from '@/prisma/app/generated/prisma/enums';
import { prisma } from '@/src/libs/prisma/prisma';
import { createClient } from '@/src/libs/supabase/server';
import { revalidatePath } from 'next/cache';

const ALLOWED_ROLES: Role[] = [
  Role.USER,
  Role.MODERATOR,
  Role.ADMIN,
  Role.SUPER_ADMIN,
];

export async function updateUserRole(userId: string, role: Role) {
  try {
    // 1. Vérifier les paramètres
    if (!userId || !ALLOWED_ROLES.includes(role)) {
      return {
        success: false,
        message: 'Paramètres invalides.',
      };
    }

    // 2. Vérifier l'authentification Supabase
    const supabase = await createClient();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return {
        success: false,
        message: 'Utilisateur non authentifié.',
      };
    }

    // 3. Vérifier les permissions SUPER_ADMIN
    const currentUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: { role: true },
    });

    if (currentUser?.role !== Role.SUPER_ADMIN) {
      return {
        success: false,
        message: 'Accès interdit.',
      };
    }

    // 4. Vérifier l'existence de l'utilisateur cible
    const targetUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, role: true },
    });

    if (!targetUser) {
      return {
        success: false,
        message: 'Utilisateur introuvable.',
      };
    }

    // 5. Éviter les mises à jour inutiles
    if (targetUser.role === role) {
      return {
        success: true,
        message: 'Le rôle est déjà attribué.',
      };
    }

    // 6. Modifier le rôle
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { role },
      select: {
        id: true,
        email: true,
        role: true,
      },
    });

    // 7. Actualiser les données
    revalidatePath('/dashboard');

    return {
      success: true,
      message: 'Rôle mis à jour avec succès.',
      user: updatedUser,
    };
  } catch (error) {
    console.error('[UPDATE_USER_ROLE]', error);

    return {
      success: false,
      message: 'Une erreur est survenue lors de la modification du rôle.',
    };
  }
}
