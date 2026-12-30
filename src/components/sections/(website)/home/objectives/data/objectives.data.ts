import { MdDirectionsWalk, MdFavoriteBorder, MdGroups } from 'react-icons/md';

import type { IconType } from 'react-icons';

export type Objective = {
  number: string;
  title: string;
  description: string;
  image: string;
  icon: IconType;
};

export const objectives = [
  {
    number: '01',
    title: 'Santé',
    description:
      'Mettre le mouvement au cœur du quotidien et montrer que l’activité physique peut devenir un véritable moteur pour avancer avec Parkinson.',
    image: '/assets/imgs/home/objectives/health.png',
    icon: MdFavoriteBorder,
  },
  {
    number: '02',
    title: 'Sport',
    description:
      'Repousser ses limites à travers le trek, l’effort et le dépassement de soi, en transformant chaque kilomètre en une nouvelle étape.',
    image: '/assets/imgs/home/objectives/sport.png',
    icon: MdDirectionsWalk,
  },
  {
    number: '03',
    title: 'Sensibilisation',
    description:
      'Changer le regard sur Parkinson en racontant la maladie autrement, à travers une aventure humaine, sportive et engagée.',
    image: '/assets/imgs/home/objectives/awarenessRaising.png',
    icon: MdGroups,
  },
] as const satisfies readonly Objective[];
