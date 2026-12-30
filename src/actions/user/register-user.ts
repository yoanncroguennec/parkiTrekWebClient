'use server';

import { registerSchema } from '@/src/schemas/auth/register-schema';
import { prisma } from '@/src/libs/prisma/prisma';
import { createClient } from '@/src/libs/supabase/server';

export async function registerUser(formData: unknown) {
  try {
    // 1. Validation des données avec Zod
    // - safeParse() vérifie les données sans provoquer d'exception.
    const validation = registerSchema.safeParse(formData);

    if (!validation.success) {
      return {
        success: false,
        message: 'Les informations du formulaire sont invalides.',
        errors: validation.error.flatten().fieldErrors,
      };
    }

    // - validation.data contient les données validées et nettoyées par Zod, notamment les espaces supprimés avec .trim().
    const data = validation.data;

    // 2. Vérification du département avec Prisma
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

    // 3. Création du compte avec Supabase Auth
    const supabase = await createClient();

    const { data: authData, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/api/auth/callback`,
        data: {
          firstName: data.firstName,
          lastName: data.lastName,
          nameDepartmentId: department.id,
        },
      },
    });

    if (error) {
      console.error('Erreur inscription Supabase :', error);

      return {
        success: false,
        message: "Impossible de procéder à l'inscription.",
      };
    }

    if (!authData.user) {
      return {
        success: false,
        message: 'Impossible de créer votre compte.',
      };
    }

    // 4. Vérification d'un éventuel compte existant
    if (authData.user.identities && authData.user.identities.length === 0) {
      return {
        success: false,
        message:
          'Cette adresse ne permet pas de créer un nouveau compte. Essayez de vous connecter ou de réinitialiser votre mot de passe.',
      };
    }
    // 5. Retour du résultat
    return {
      success: true,
      message:
        'Votre inscription a bien été prise en compte. Consultez votre boîte mail.',
    };
  } catch (error) {
    console.error('Erreur inscription :', error);

    return {
      success: false,
      message: "Une erreur est survenue lors de l'inscription.",
    };
  }
}
