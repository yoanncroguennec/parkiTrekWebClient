import { HiOutlinePhotograph, HiOutlineVideoCamera } from 'react-icons/hi';
import { LuMountain } from 'react-icons/lu';
import type { FolderCategory } from '../types/file-explorer.types';

export const FOLDER_CATEGORIES: FolderCategory[] = [
  {
    title: 'PHOTOS',
    count: '128 fichiers',
    size: '2,45 Go',
    icon: HiOutlinePhotograph,
    accent: ['#a6df42', '#83c72e'],
    image:
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85',
    value: 'photos',
  },
  {
    title: 'VIDÉOS',
    count: '45 fichiers',
    size: '3,12 Go',
    icon: HiOutlineVideoCamera,
    accent: ['#f6a623', '#dfa549'],
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
    value: 'videos',
  },
  {
    title: 'TREKS',
    count: '24 fichiers',
    size: '1,08 Go',
    icon: LuMountain,
    accent: ['#7dd3fc', '#074bf8'],
    image:
      'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=85',
    value: 'treks',
  },
];
