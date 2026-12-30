import {
  MdDashboard,
  MdPersonOutline,
  MdTerrain,
  MdDirectionsWalk,
  MdVideocam,
  MdEvent,
  MdFlag,
  MdMedicalServices,
  MdHome,
  MdPhotoLibrary,
  MdContactMail,
} from 'react-icons/md';

export const navigation = [
  {
    title: 'DÉCOUVRIR PARKI TREK',
    items: [
      {
        label: 'Accueil',
        href: '/home',
        icon: MdHome,
      },
      {
        label: 'Mon histoire',
        href: '/mon-histoire',
        icon: MdPersonOutline,
      },
      {
        label: 'Galerie',
        href: '/galerie',
        icon: MdPhotoLibrary,
      },
      {
        label: 'La maladie de Parkinson',
        href: '/maladie-parkinson',
        icon: MdMedicalServices,
      },
      {
        label: 'Contact',
        href: '/contact',
        icon: MdContactMail,
      },
    ],
  },
  {
    title: 'ESPACE PERSONNEL',
    items: [
      { label: "Vue d'ensemble", icon: MdDashboard, href: '/dashboard' },
      { label: 'Mon profil', icon: MdPersonOutline, href: '/dashboard/profil' },
    ],
  },
  {
    title: 'MON AVENTURE',
    items: [
      { label: 'Mes treks', icon: MdTerrain, href: '/dashboard/treks' },
      {
        label: 'Activités sportives',
        icon: MdDirectionsWalk,
        href: '/dashboard/activities',
      },
      { label: 'Mes vidéos', icon: MdVideocam, href: '/dashboard/videos' },
      { label: 'Mes événements', icon: MdEvent, href: '/dashboard/events' },
    ],
  },
  {
    title: 'MON ENGAGEMENT',
    items: [
      { label: 'Mes objectifs', icon: MdFlag, href: '/dashboard/objectives' },
      {
        label: 'Professionnels de santé',
        icon: MdMedicalServices,
        href: '/dashboard/practitioners',
      },
    ],
  },
];
