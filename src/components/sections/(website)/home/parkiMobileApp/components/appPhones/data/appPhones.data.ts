import type { IconType } from 'react-icons';

import { MdDirectionsWalk, MdNotificationsActive } from 'react-icons/md';

export interface PushNotificationsData {
  icon: IconType;
  title: string;
  text?: string;
  color: string;
}

export const pushNotifications: PushNotificationsData[] = [
  {
    icon: MdNotificationsActive,
    title: 'Prochain médicament',
    text: '08:00 · Rappel activé',
    color: '#72C889',
  },
  {
    icon: MdDirectionsWalk,
    title: 'Randonnée',
    text: '10,5 km · 2h18',
    color: '#72C889',
  },
];
