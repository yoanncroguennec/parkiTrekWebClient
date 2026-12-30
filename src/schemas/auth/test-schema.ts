import { z } from 'zod';
const MAX_AVATAR_SIZE = 2 * 1024 * 1024;

const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp'];

// Définition des règles du formulaire d'inscription
export const registerSchema = z
  .object({
    firstName: z
      .string()
      .trim() // trim() => Supprime les espaces au début et à la fin.
      .min(2, 'Le prénom doit contenir au moins 2 caractères')
      .max(50, 'Le prénom est trop long'),

    lastName: z
      .string()
      .trim()
      .min(2, 'Le nom doit contenir au moins 2 caractères')
      .max(50, 'Le nom est trop long'),

    email: z
      .email('Adresse email invalide')
      .max(254, 'Adresse email trop longue'),

    // Département
    nameDepartmentId: z
      .string()
      .min(1, 'Veuillez sélectionner votre département'),

    password: z
      .string()
      .min(12, 'Le mot de passe doit contenir au moins 12 caractères')
      .max(128, 'Le mot de passe est trop long'),

    confirmPassword: z.string().min(1, 'Veuillez confirmer votre mot de passe'),
    avatar: z
      .file()
      .max(MAX_AVATAR_SIZE, 'Image limitée à 2 Mo')
      .mime(allowedImageTypes, 'Formats acceptés : JPG, PNG et WEBP')
      .optional(),
  })
  // .refine() : créer une règle personnalisée. Ici, nous comparons les deux mots de passe :
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Les mots de passe ne correspondent pas',
    path: ['confirmPassword'],
  });

// Type TypeScript déduit automatiquement du schéma Zod
// z.infer
// Permet de récupérer automatiquement le type TypeScript à partir du schéma Zod.
// Cela évite de devoir écrire manuellement une interface avec les mêmes propriétés.
export type RegisterFormData = z.infer<typeof registerSchema>;
