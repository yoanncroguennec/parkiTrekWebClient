import {
  HiOutlineHome,
  HiOutlineMap,
  HiOutlineHeart,
  HiOutlineUser,
  HiOutlinePhoto,
  HiOutlineBookOpen,
  HiOutlineHandRaised,
  HiOutlineEnvelope,
} from 'react-icons/hi2';

import type { IconType } from 'react-icons';

export interface NavItemData {
  label: string;
  icon: IconType;
  href: string;
}

export const navItems: NavItemData[] = [
  { label: 'Accueil', icon: HiOutlineHome, href: '/' },
  { label: 'Les Treks', icon: HiOutlineMap, href: '/treks/listTreks' },
  {
    label: 'Explorateur de fichiers',
    icon: HiOutlineMap,
    href: '/file-explorer',
  },
  {
    label: 'La maladie de Parkinson',
    icon: HiOutlineHeart,
    href: '/parkinson',
  },
  { label: 'Mon histoire', icon: HiOutlineUser, href: '/my-story' },
  { label: 'Galerie', icon: HiOutlinePhoto, href: '/gallery' },
  {
    label: 'Journal de bord',
    icon: HiOutlineBookOpen,
    href: '/trek-dashboard',
  },
  {
    label: 'Soutenir',
    icon: HiOutlineHandRaised,
    href: '/payments-donations',
  },
  { label: 'Contact', icon: HiOutlineEnvelope, href: '/contact' },
];
