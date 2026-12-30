import type { IconType } from 'react-icons';

import { MdDirectionsWalk, MdSportsGymnastics } from 'react-icons/md';

export interface Activity {
  title: string;
  subtitle: string;
  icon: IconType;
  tag: string;
}

export const activities: Activity[] = [
  {
    title: 'Stretching / Mobilité',
    subtitle: '2 à 4 h / semaine',
    icon: MdSportsGymnastics,
    tag: 'Mobilité',
  },
  {
    title: 'Boxe adaptée',
    subtitle: '1 à 2 h / semaine',
    icon: MdSportsGymnastics,
    tag: 'Coordination',
  },
  {
    title: 'Marche nordique',
    subtitle: 'Selon votre rythme',
    icon: MdDirectionsWalk,
    tag: 'Endurance',
  },
  {
    title: 'Tai Chi',
    subtitle: '30 à 45 min',
    icon: MdSportsGymnastics,
    tag: 'Équilibre',
  },
  {
    title: 'Exercices de mobilité',
    subtitle: '20 min',
    icon: MdSportsGymnastics,
    tag: 'Souplesse',
  },
];
