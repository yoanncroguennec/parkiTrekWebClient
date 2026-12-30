export const CONTACT_COLORS = {
  background: '#F3F0E8',
  text: '#151A17',
  textSecondary: '#4F5751',
  green: '#4E7B5C',
  greenLight: '#72C889',
  greenDark: '#294D38',
  fieldBorder: 'rgba(40,50,43,.12)',
  fieldBackground: 'rgba(255,255,255,.7)',
} as const;

export const CONTACT_SUBJECTS = [
  'Question sur Parki Trek',
  'Partenariat',
  'Sponsoring',
  'Presse / média',
  'Témoignage',
  'Soutien au projet',
  'Autre demande',
] as const;

export type ContactForm = {
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
};
