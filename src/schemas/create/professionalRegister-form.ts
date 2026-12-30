
import { z } from 'zod';

// =====================================================
// SCHÉMA DE VALIDATION DU FORMULAIRE PROFESSIONNEL
// =====================================================

export const professionalRegisterSchema = z.object({

  // ---------------------------------------------------
  // 1. NOM DE L'ENTREPRISE
  // ---------------------------------------------------
  // z.string() : la valeur doit être une chaîne de caractères.
  // trim() : supprime les espaces au début et à la fin.
  // min() : impose un nombre minimum de caractères.
  // max() : impose un nombre maximum de caractères.

  companyName: z
    .string()
    .trim()
    .min(2, 'Le nom de votre entreprise doit contenir au moins 2 caractères.')
    .max(100, 'Le nom de votre entreprise ne peut pas dépasser 100 caractères.'),

  // ---------------------------------------------------
  // 2. ADRESSE EMAIL
  // ---------------------------------------------------
  // email() : vérifie que l'adresse email possède un format valide.
  // max() : limite la longueur de l'adresse.

  email: z
    .string()
    .trim()
    .min(1, 'Veuillez renseigner votre adresse email.')
    .email('Veuillez renseigner une adresse email valide.')
    .max(255, 'Votre adresse email est trop longue.'),

  // ---------------------------------------------------
  // 3. NUMÉRO DE TÉLÉPHONE
  // ---------------------------------------------------
  // regex() : vérifie le format du numéro.
  // Ici, on accepte les numéros français :
  // 06 12 34 56 78
  // 0612345678
  // +33 6 12 34 56 78
  //
  // On retire les espaces, points et tirets avant validation.

  phone: z
    .string()
    .trim()
    .min(1, 'Veuillez renseigner votre numéro de téléphone.')
    .transform((value) => value.replace(/[\s.-]/g, ''))
    .refine(
      (value) => /^(?:(?:\+33|0033|0)[1-9]\d{8})$/.test(value),
      'Veuillez renseigner un numéro de téléphone français valide.',
    ),

  // ---------------------------------------------------
  // 4. SITE INTERNET
  // ---------------------------------------------------
  // Le site internet est facultatif.
  // Si une adresse est renseignée, elle doit être valide.
  // On accepte les adresses avec ou sans https://.

  website: z
    .string()
    .trim()
    .max(255, 'L’adresse du site internet est trop longue.')
    .refine(
      (value) => {
        if (!value) return true;

        try {
          const url = new URL(
            /^https?:\/\//i.test(value)
              ? value
              : `https://${value}`,
          );

          return (
            ['http:', 'https:'].includes(url.protocol) &&
            url.hostname.includes('.')
          );
        } catch {
          return false;
        }
      },
      'Veuillez renseigner une adresse de site internet valide.',
    ),

  // ---------------------------------------------------
  // 5. ADRESSE POSTALE
  // ---------------------------------------------------
  // On impose une adresse avec au moins 5 caractères.

  adress: z
    .string()
    .trim()
    .min(5, 'Veuillez renseigner une adresse postale valide.')
    .max(150, 'Votre adresse postale est trop longue.'),

  // ---------------------------------------------------
  // 6. VILLE
  // ---------------------------------------------------

  city: z
    .string()
    .trim()
    .min(2, 'Veuillez renseigner votre ville.')
    .max(100, 'Le nom de la ville est trop long.'),

  // ---------------------------------------------------
  // 7. CODE POSTAL
  // ---------------------------------------------------
  // Validation d'un code postal français à 5 chiffres.

  postCode: z
    .string()
    .trim()
    .regex(
      /^\d{5}$/,
      'Le code postal doit contenir exactement 5 chiffres.',
    ),

  // ---------------------------------------------------
  // 8. PRÉSENTATION DE L'ENTREPRISE
  // ---------------------------------------------------
  // Champ facultatif.
  // Maximum 500 caractères.

  bio: z
    .string()
    .trim()
    .max(
      500,
      'La présentation ne peut pas dépasser 500 caractères.',
    ),

});

// =====================================================
// TYPE TYPESCRIPT AUTOMATIQUE
// =====================================================
// z.infer récupère automatiquement les types définis
// dans le schéma Zod.
// Inutile de recréer une interface manuellement.

export type ProfessionalRegisterFormData = z.infer<
  typeof professionalRegisterSchema
>;
