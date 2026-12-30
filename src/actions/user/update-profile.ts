'use server';

import { createClient } from '@/src/libs/supabase/server';
import { prisma } from '@/src/libs/prisma/prisma';

import { profileSchema } from '@/src/schemas/auth/profile-schema';

export async function updateProfile(formData: unknown) {
  try {
    // 1. Vérifier l'utilisateur connecté
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return {
        success: false,
        message: 'Vous devez être connecté pour modifier votre profil.',
      };
    }

    // 2. Valider les données avec Zod
    const validation = profileSchema.safeParse(formData);

    if (!validation.success) {
      return {
        success: false,
        message: 'Les informations fournies sont invalides.',
        errors: validation.error.flatten().fieldErrors,
      };
    }

    // Les données sont maintenant validées et transformées par Zod
    const data = validation.data;

    // Vérifier que le département existe
    const department = await prisma.department.findUnique({
      where: {
        id: data.nameDepartmentId,
      },
      select: {
        id: true,
      },
    });

    if (!department) {
      return {
        success: false,
        message: 'Le département sélectionné est invalide.',
      };
    }

    // 3. Convertir la date en objet Date pour Prisma
    const birthDate = data.birthDate
      ? new Date(`${data.birthDate}T00:00:00.000Z`)
      : null;

    // 4. Mettre à jour le profil dans Prisma
    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        birthDate,
        phone: data.phone,
        bio: data.bio,
        city: data.city,
        postalCode: data.postalCode,
        nameDepartmentId: data.nameDepartmentId,
      },
    });

    // 5. Retourner le résultat
    return {
      success: true,
      message: 'Votre profil a été mis à jour.',
    };
  } catch (error) {
    console.error('Erreur updateProfile :', error);

    return {
      success: false,
      message: 'Une erreur est survenue lors de la mise à jour du profil.',
    };
  }
}
