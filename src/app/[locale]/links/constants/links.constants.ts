import { FaBullhorn } from 'react-icons/fa';
import { FaDumbbell } from 'react-icons/fa6';
import { LiaMountainSolid } from 'react-icons/lia';
import { LuHeartPulse } from 'react-icons/lu';

export const pillars = [
  {
    title: 'SANTÉ',
    description: 'Mieux vivre avec Parkinson',
    icon: LuHeartPulse,
  },
  {
    title: 'SPORT',
    description: 'Rester actif, se dépasser',
    icon: FaDumbbell,
  },
  {
    title: 'SENSIBILISATION',
    description: 'Informer et changer les regards',
    icon: FaBullhorn,
  },
  {
    title: 'AVENTURE',
    description: "Des treks en France et à l'international",
    icon: LiaMountainSolid,
  },
];

export const dataCards = [
  {
    imgBG: '/assets/imgs/links/bg_1.jpg',
    title: 'LES TREKS',
    description: "Suivre l'aventure\nétape par étape.",
    url: '/treks',
  },
  {
    imgBG: '/assets/imgs/links/bg_2.jpg',
    title: 'MON HISTOIRE',
    description: "Un parcours de vie,\nun combat et de l'espoir.",
    url: '/mon-histoire',
  },
  {
    imgBG: '/assets/imgs/links/bg_3.jpg',
    title: 'PARKINSON',
    description: 'Comprendre la maladie,\ninformer et sensibiliser.',
    url: '/parkinson',
  },
];

export const socialLinks = [
  { name: 'TikTok', icon: '', url: '#' },
  { name: 'Instagram', icon: '', url: '#' },
  { name: 'YouTube', icon: '', url: '#' },
  { name: 'Twitch', icon: '', url: '#' },
  { name: 'Facebook', icon: '', url: '#' },
  { name: 'LinkedIn', icon: '', url: '#' },
];
