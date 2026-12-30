import { z } from 'zod';

// Définition des règles du formulaire d'inscription
export const loginSchema = z.object({
  email: z
    .email('Adresse email invalide')
    .max(254, 'Adresse email trop longue'),

  password: z
    .string()
    .min(1, 'Veuillez saisir votre mot de passe')
    .max(128, 'Le mot de passe est trop long'),
});

// Type TypeScript déduit automatiquement du schéma Zod
// z.infer
// Permet de récupérer automatiquement le type TypeScript à partir du schéma Zod.
// Cela évite de devoir écrire manuellement une interface avec les mêmes propriétés.
export type LoginFormData = z.infer<typeof loginSchema>;
