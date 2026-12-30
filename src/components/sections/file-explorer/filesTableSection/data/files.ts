import { IconType } from 'react-icons';
import { MdFolder, MdImage, MdLocationOn, MdVideocam } from 'react-icons/md';
/* -------------------------------------------------------------------------- */
/*                                   TYPES                                    */
/* -------------------------------------------------------------------------- */

export type FileType = 'Image' | 'Vidéo' | 'Document' | 'Trace GPX';

export type FileRow = {
  id: number;
  name: string;
  type: FileType;
  modifiedAt: string;
  size: string;
  thumbnail?: string;
};

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

export const rows: FileRow[] = [
  {
    id: 1,
    name: 'Le lac Mont Cenis',
    type: 'Image',
    modifiedAt: '01/09/2025 • 14:32',
    size: '2,4 Mo',
    thumbnail:
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 2,
    name: 'Trek des Alpes',
    type: 'Vidéo',
    modifiedAt: '31/08/2025 • 18:15',
    size: '120 Mo',
    thumbnail:
      'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 3,
    name: 'Guide Treks Alpes',
    type: 'Document',
    modifiedAt: '30/08/2025 • 09:10',
    size: '3,4 Mo',
  },
  {
    id: 4,
    name: 'Trek du GR 20',
    type: 'Image',
    modifiedAt: '29/08/2025 • 16:40',
    size: '1,6 Mo',
    thumbnail:
      'https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 5,
    name: 'Trek du Mont-Blanc',
    type: 'Trace GPX',
    modifiedAt: '28/08/2025 • 11:22',
    size: '850 Ko',
  },
];

/* -------------------------------------------------------------------------- */
/*                              FILE TYPE CONFIG                              */
/* -------------------------------------------------------------------------- */

export const fileTypeConfig: Record<
  FileType,
  {
    icon: IconType;
    color: string;
  }
> = {
  Image: {
    icon: MdImage,
    color: '#8bc34a',
  },

  Vidéo: {
    icon: MdVideocam,
    color: '#a855f7',
  },

  Document: {
    icon: MdFolder,
    color: '#ff4141',
  },

  'Trace GPX': {
    icon: MdLocationOn,
    color: '#25c7dc',
  },
};
