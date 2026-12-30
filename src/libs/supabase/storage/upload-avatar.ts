import { createClient } from '@/src/libs/supabase/client';

/**
 * Envoie un avatar dans le bucket public "avatars".
 *
 * @param userId - Identifiant Supabase de l'utilisateur connecté.
 * @param file - Image sélectionnée par l'utilisateur.
 * @returns Le chemin du fichier enregistré dans Storage.
 */
export async function uploadAvatar(
  userId: string,
  file: File,
): Promise<string> {
  // 1. Vérifier les formats autorisés
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Format accepté : JPG, PNG ou WEBP.');
  }

  // 2. Vérifier la taille : 2 Mo maximum
  const maxSize = 2 * 1024 * 1024;

  if (file.size === 0 || file.size > maxSize) {
    throw new Error("L'image doit peser entre 1 octet et 2 Mo.");
  }

  // 3. Initialiser Supabase
  const supabase = createClient();

  // 4. Déterminer l'extension
  const extension = file.type.split('/')[1];

  // 5. Générer un nom de fichier unique
  const fileName = `avatar-${crypto.randomUUID()}.${extension}`;

  // 6. Définir le chemin de stockage
  const filePath = `${userId}/${fileName}`;

  // 7. Envoyer l'image dans Supabase Storage
  const { data, error } = await supabase.storage
    .from('avatars')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    });

  // 8. Vérifier les erreurs
  if (error) {
    throw new Error(error.message);
  }

  // 9. Retourner le chemin du fichier
  return data.path;
}
