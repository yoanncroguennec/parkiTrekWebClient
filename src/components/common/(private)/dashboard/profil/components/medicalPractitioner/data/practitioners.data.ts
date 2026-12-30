import type { Practitioner } from '@/src/types/practitioners/practitioner.types';

export const practitioners: Practitioner[] = [
  {
    id: 'practitioner-002',
    firstName: 'Alexandre',
    lastName: 'Bernard',
    profession: 'Kinésithérapeute',
    specialty: 'Rééducation motrice et équilibre',
    phone: '+33 0 00 00 00 02',
    email: 'alexandre.bernard@example.com',
    address: '8 avenue des Sports',
    postalCode: '22360',
    city: 'Langueux',
    country: 'France',
    longitude: -2.718,
    latitude: 48.495,
    description:
      'Fiche fictive présentant un kinésithérapeute proposant des séances axées sur la mobilité, la marche, l’équilibre, la posture et la prévention des chutes.',
    website: 'https://example.com/kinesitherapie-langueux',
    openingHours: [
      { day: 'Lundi', isOpen: true, open: '08:30', close: '18:30' },
      { day: 'Mardi', isOpen: true, open: '08:30', close: '18:30' },
      { day: 'Mercredi', isOpen: true, open: '08:30', close: '12:30' },
      { day: 'Jeudi', isOpen: true, open: '08:30', close: '18:30' },
      { day: 'Vendredi', isOpen: true, open: '08:30', close: '17:00' },
      { day: 'Samedi', isOpen: false, open: null, close: null },
      { day: 'Dimanche', isOpen: false, open: null, close: null },
    ],
    appointmentRequired: true,
    isDemo: true,
  },
];
