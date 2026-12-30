'use server';

import { createClient } from '@/src/libs/supabase/server';
import { prisma } from '@/src/libs/prisma/prisma';

export async function saveAvatar(filePath: string) {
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
        message: 'Vous devez être connecté.',
      };
    }

    // 2. Vérifier que le chemin appartient à l'utilisateur
    const expectedPrefix = `${user.id}/`;

    const fileName = filePath.startsWith(expectedPrefix)
      ? filePath.slice(expectedPrefix.length)
      : '';

    const validFileName = /^avatar-[a-f0-9-]+\.(jpg|jpeg|png|webp)$/i.test(
      fileName,
    );

    if (!validFileName || filePath.includes('..') || filePath.includes('\\')) {
      return {
        success: false,
        message: "Chemin d'avatar invalide.",
      };
    }

    // 3. Récupérer l'ancien avatar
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

    const oldAvatar = profile.avatarUrl;

    console.log('Ancien avatar :', oldAvatar);
    console.log('Nouvel avatar :', filePath);

    // 4. Vérifier que le nouvel avatar existe
    const { data: file, error: downloadError } = await supabase.storage
      .from('avatars')
      .download(filePath);

    if (downloadError || !file) {
      console.error('Erreur vérification avatar :', downloadError);

      return {
        success: false,
        message: 'Le nouveau fichier est introuvable dans Storage.',
      };
    }

    // 5. Enregistrer le nouvel avatar dans Prisma
    await prisma.user.update({
      where: { id: user.id },
      data: { avatarUrl: filePath },
    });

    console.log('Nouvel avatar enregistré dans Prisma.');

    // 6. Supprimer l'ancien avatar
    if (
      oldAvatar &&
      oldAvatar !== filePath &&
      oldAvatar.startsWith(expectedPrefix) &&
      !oldAvatar.includes('..') &&
      !oldAvatar.includes('\\')
    ) {
      const { data, error: deleteError } = await supabase.storage
        .from('avatars')
        .remove([oldAvatar]);

      // Vérifier si l'ancien fichier existe encore après la suppression.
      const { data: oldFile, error: checkError } = await supabase.storage
        .from('avatars')
        .download(oldAvatar);

      if (oldFile) {
        console.error("ÉCHEC : l'ancien avatar existe toujours dans Storage.");
      } else {
        console.log('VÉRIFICATION : ancien avatar introuvable.');
      }

      if (checkError) {
        console.log('Résultat de la vérification :', checkError.message);
      }

      if (deleteError) {
        console.error('ÉCHEC suppression ancien avatar :', deleteError);

        return {
          success: true,
          message:
            "Avatar mis à jour, mais impossible de supprimer l'ancien fichier.",
          warning: true,
        };
      }

      console.log('Résultat suppression :', data);
      console.log('Ancien avatar supprimé :', oldAvatar);
    } else {
      console.log('Aucun ancien avatar à supprimer.');
    }

    return {
      success: true,
      message: 'Votre avatar a été mis à jour.',
    };
  } catch (error) {
    console.error('Erreur saveAvatar :', error);

    return {
      success: false,
      message: 'Impossible de mettre à jour votre avatar.',
    };
  }
}
