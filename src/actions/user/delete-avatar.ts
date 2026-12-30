'use server';

import { createClient } from '@/src/libs/supabase/server';
import { prisma } from '@/src/libs/prisma/prisma';

type DeleteAvatarResult = {
  success: boolean;
  message: string;
  warning?: boolean;
};

export async function deleteAvatar(): Promise<DeleteAvatarResult> {
  try {
    // 1. Vérifier que l'utilisateur est connecté.
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return {
        success: false,
        message: 'Vous devez être connecté.',
      };
    }

    // 2. Récupérer l'avatar actuel depuis Prisma.
    const profile = await prisma.user.findUnique({
      where: { id: user.id },
      select: { avatarUrl: true },
    });

    if (!profile) {
      return {
        success: false,
        message: 'Profil utilisateur introuvable.',
      };
    }

    // 3. Vérifier qu'un avatar existe.
    if (!profile.avatarUrl) {
      return {
        success: false,
        message: 'Aucun avatar à supprimer.',
      };
    }

    // 4. Vérifier que le fichier appartient à l'utilisateur.
    const expectedPrefix = `${user.id}/`;
    const isValidPath =
      profile.avatarUrl.startsWith(expectedPrefix) &&
      !profile.avatarUrl.includes('..') &&
      !profile.avatarUrl.includes('\\');

    if (!isValidPath) {
      return {
        success: false,
        message: "Chemin de l'avatar invalide.",
      };
    }

    // 5. Supprimer le fichier dans Supabase Storage.
    const { error: deleteError } = await supabase.storage
      .from('avatars')
      .remove([profile.avatarUrl]);

    if (deleteError) {
      console.error('Erreur suppression avatar :', deleteError);

      return {
        success: false,
        message: 'Impossible de supprimer la photo dans Storage.',
      };
    }

    // 6. Retirer la référence dans Prisma.
    await prisma.user.update({
      where: { id: user.id },
      data: { avatarUrl: null },
    });

    return {
      success: true,
      message: 'Votre photo de profil a été supprimée.',
    };
  } catch (error) {
    console.error('Erreur deleteAvatar :', error);

    return {
      success: false,
      message: 'Impossible de supprimer votre avatar.',
    };
  }
}
