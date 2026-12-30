'use server';

import { createClient } from '@/src/libs/supabase/server';
import { prisma } from '@/src/libs/prisma/prisma';

export async function syncUser() {
  // Accessible dans le try et le catch
  let userId: string | null = null;

  try {
    // 1. Récupération de l'utilisateur authentifié
    const supabase = await createClient();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user || !user.email) {
      return {
        success: false,
        message: 'Utilisateur non authentifié.',
      };
    }

    userId = user.id;

    // 2. Vérification du profil Prisma
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ id: user.id }, { email: user.email }],
      },
      select: {
        id: true,
      },
    });

    if (existingUser) {
      if (existingUser.id !== user.id) {
        return {
          success: false,
          message: 'Cette adresse email est déjà associée à un autre compte.',
        };
      }

      return {
        success: true,
        message: 'Profil déjà synchronisé.',
      };
    }

    // 3. Récupération des métadonnées
    const metadata = user.user_metadata;

    const firstName = metadata.firstName;
    const lastName = metadata.lastName;
    const nameDepartmentId = metadata.nameDepartmentId;

    if (
      typeof firstName !== 'string' ||
      typeof lastName !== 'string' ||
      typeof nameDepartmentId !== 'string'
    ) {
      return {
        success: false,
        message: 'Informations du profil incomplètes.',
      };
    }

    // 4. Vérification du département
    const department = await prisma.department.findUnique({
      where: {
        id: nameDepartmentId,
      },
      select: {
        id: true,
      },
    });

    if (!department) {
      return {
        success: false,
        message: 'Département introuvable.',
      };
    }

    // 5. Création du profil Prisma
    await prisma.user.create({
      data: {
        id: user.id,
        email: user.email,
        firstName,
        lastName,
        nameDepartmentId: department.id,
      },
    });

    return {
      success: true,
      message: 'Profil synchronisé avec succès.',
    };
  } catch (error) {
    console.error('Erreur synchronisation utilisateur :', error);

    // 6. Gestion des conflits de contraintes uniques
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2002'
    ) {
      if (userId) {
        const existingUser = await prisma.user.findUnique({
          where: {
            id: userId,
          },
          select: {
            id: true,
          },
        });

        if (existingUser) {
          return {
            success: true,
            message: 'Profil déjà synchronisé.',
          };
        }
      }

      return {
        success: false,
        message: 'Cette adresse email est déjà associée à un autre compte.',
      };
    }

    return {
      success: false,
      message: 'Impossible de synchroniser votre profil.',
    };
  }
}
