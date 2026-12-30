import type { IconType } from 'react-icons';

import {
  MdDirectionsWalk,
  MdExplore,
  MdGroups,
  MdFavoriteBorder,
  MdFlag,
} from 'react-icons/md';

export interface TimelineItem {
  number: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageMask: string;
  icon: IconType;
}

export const timelineData: TimelineItem[] = [
  {
    number: '01',
    category: 'LE DÉPART',
    title: "Commencer l'aventure",
    description:
      'Chaque grande aventure commence par un premier pas. Parki Trek part du terrain pour faire bouger les lignes.',
    image:
      'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=1800&auto=format&fit=crop',
    imageMask: '/assets/imgs/home/timeline/mask/pain.png',
    icon: MdDirectionsWalk,
  },
  {
    number: '02',
    category: 'EXPLORATION',
    title: 'Traverser les territoires',
    description:
      "Marcher, découvrir, rencontrer. Chaque territoire devient une nouvelle étape de l'aventure.",
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1800&auto=format&fit=crop',
    imageMask: '/assets/imgs/home/timeline/mask/splash.png',
    icon: MdExplore,
  },
  {
    number: '03',
    category: 'COMMUNAUTÉ',
    title: 'Créer du lien',
    description:
      "Patients, proches, sportifs, associations et partenaires avancent ensemble autour d'une même énergie.",
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1800&auto=format&fit=crop',
    imageMask: '/assets/imgs/home/timeline/mask/splash01.png',
    icon: MdGroups,
  },
  {
    number: '04',
    category: 'SENSIBILISATION',
    title: 'Changer les regards',
    description:
      'Le trek devient un moyen de parler de Parkinson autrement, de sensibiliser et de transmettre.',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1800&auto=format&fit=crop',
    imageMask: '/assets/imgs/home/timeline/mask/splash.png',
    icon: MdFavoriteBorder,
  },
  {
    number: '05',
    category: "L'OBJECTIF",
    title: 'Aller toujours plus loin',
    description:
      "La destination n'est qu'un symbole. L'objectif est de faire grandir l'aventure, étape après étape.",
    image:
      'https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=1800&auto=format&fit=crop',
    imageMask: '/assets/imgs/home/timeline/mask/splash04.png',
    icon: MdFlag,
  },
];
