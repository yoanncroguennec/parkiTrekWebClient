import { z } from 'zod';

export const profileSchema = z.object({
  // Prénom obligatoire
  firstName: z
    .string()
    .trim()
    .min(2, 'Le prénom doit contenir au moins 2 caractères')
    .max(50, 'Le prénom est trop long'),

  // Nom obligatoire
  lastName: z
    .string()
    .trim()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(50, 'Le nom est trop long'),

  // Date de naissance facultative
  birthDate: z
    .string()
    .nullable()
    .transform((value) => (value === '' ? null : value))
    .refine((value) => {
      if (value === null) return true;

      // Vérifier le format YYYY-MM-DD
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

      // Vérifier que la date existe réellement
      const date = new Date(`${value}T00:00:00.000Z`);

      return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
      );
    }, 'Veuillez saisir une date valide'),

  // Téléphone facultatif
  phone: z
    .string()
    .trim()
    .max(20, 'Le numéro de téléphone est trop long')
    .nullable()
    .transform((value) => (value === '' ? null : value)),

  // Biographie facultative
  bio: z
    .string()
    .trim()
    .max(500, 'La biographie ne doit pas dépasser 500 caractères')
    .nullable()
    .transform((value) => (value === '' ? null : value)),

  // Ville facultative
  city: z
    .string()
    .trim()
    .max(100, 'Le nom de la ville est trop long')
    .nullable()
    .transform((value) => (value === '' ? null : value)),

  // Code postal facultatif
  postalCode: z
    .string()
    .trim()
    .max(10, 'Le code postal est trop long')
    .nullable()
    .transform((value) => (value === '' ? null : value)),

  // Département obligatoire
  nameDepartmentId: z
    .string()
    .trim()
    .min(1, 'Veuillez sélectionner un département'),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
