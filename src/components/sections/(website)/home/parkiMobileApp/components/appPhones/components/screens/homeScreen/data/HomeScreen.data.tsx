import type { IconType } from 'react-icons';

import {
  MdCalendarMonth,
  MdDirectionsWalk,
  MdInfoOutline,
  MdLocalHospital,
  MdMedication,
  MdPeople,
  MdRecordVoiceOver,
  MdTrendingUp,
} from 'react-icons/md';

export interface CardItemData {
  icon: IconType;
  label: string;
  active?: boolean;
}

export const quickItems: CardItemData[] = [
  { icon: MdDirectionsWalk, label: 'Activités' },
  { icon: MdRecordVoiceOver, label: 'Diction' },
  { icon: MdLocalHospital, label: 'Praticiens' },
  { icon: MdMedication, label: 'Médicaments' },
  { icon: MdCalendarMonth, label: 'Rendez-vous' },
  { icon: MdInfoOutline, label: 'Infos' },
];

export const navItems: CardItemData[] = [
  { icon: MdTrendingUp, label: 'Accueil', active: true },
  { icon: MdDirectionsWalk, label: 'Activités' },
  { icon: MdMedication, label: 'Suivi' },
  { icon: MdInfoOutline, label: 'Conseils' },
  { icon: MdPeople, label: 'Profil' },
];
