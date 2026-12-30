import {
  MdCalendarMonth,
  MdInfoOutline,
  MdLocalHospital,
  MdMedication,
  MdRecordVoiceOver,
  MdSportsGymnastics,
} from 'react-icons/md';

import type { ReactNode } from 'react';

export type ParkiFeature = {
  title: string;
  description: string;
  items: string[];
  icon: ReactNode;
  color: string;
};

export const parkiTrekFeatures: ParkiFeature[] = [
  {
    title: 'Médicaments',
    description: 'Gérez vos traitements au quotidien',
    items: ['Rappel de prises', 'Liste des médicaments', 'Suivi et historique'],
    icon: <MdMedication />,
    color: '#ef476f',
  },

  {
    title: 'Rendez-vous',
    description: 'Ne manquez plus vos rendez-vous',
    items: [
      'Rappels et notifications',
      'Suivi des rendez-vous',
      'Calendrier personnalisé',
    ],
    icon: <MdCalendarMonth />,
    color: '#3b82f6',
  },

  {
    title: 'Praticiens médicaux',
    description: 'Retrouvez les professionnels adaptés',
    items: [
      'Neurologues, kinés, orthophonistes...',
      'Recherche autour de vous',
      'Informations et contact',
    ],
    icon: <MdLocalHospital />,
    color: '#f59e0b',
  },

  {
    title: 'Activités & exercices',
    description: 'Bougez selon vos capacités',
    items: [
      'Sports APA et autres activités',
      'Exercices adaptés',
      'Programmes personnalisés',
    ],
    icon: <MdSportsGymnastics />,
    color: '#22a447',
  },

  {
    title: 'Exercices de diction',
    description: 'Travaillez votre voix et votre articulation',
    items: ['Entraînement vocal', 'Exercices de lecture', 'Suivi des progrès'],
    icon: <MdRecordVoiceOver />,
    color: '#8b5cf6',
  },

  {
    title: 'Informations',
    description: 'Mieux comprendre Parkinson',
    items: [
      'Comprendre la maladie',
      'Astuces du quotidien',
      'Actualités et événements',
    ],
    icon: <MdInfoOutline />,
    color: '#0891b2',
  },
];
