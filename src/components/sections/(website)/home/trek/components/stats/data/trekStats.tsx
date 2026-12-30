import { IconType } from 'react-icons';

import {
  MdDirectionsWalk,
  MdRoute,
  MdGroups,
  MdFavoriteBorder,
} from 'react-icons/md';

export type TrekStat = {
  icon: IconType;
  value: number | string;
  suffix?: string;
  label: string;
};

export const trekStats: TrekStat[] = [
  {
    icon: MdDirectionsWalk,
    value: 500,
    suffix: '+',
    label: 'KILOMÈTRES',
  },
  {
    icon: MdRoute,
    value: 20,
    suffix: '+',
    label: 'ÉTAPES',
  },
  {
    icon: MdGroups,
    value: '∞',
    label: 'RENCONTRES',
  },
  {
    icon: MdFavoriteBorder,
    value: 1,
    label: 'COMBAT',
  },
];
