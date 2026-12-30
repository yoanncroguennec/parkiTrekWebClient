import type { TrekItem } from '../';

export const latestTreks: TrekItem[] = [
  {
    id: 'tour-mont-blanc',
    title: 'Tour du Mont-Blanc',
    location: 'Alpes, France',
    duration: '5 jours',
    distance: '170 km',
    elevation: '+ 10 000 m',
    image: '/assets/imgs/file-explorer/lastFilesSections/treks/montBlanc.jpg',
    href: '/treks/tour-du-mont-blanc',
    featured: true,
  },
  {
    id: 'lacs-ecrins',
    title: 'Lacs des Écrins',
    location: 'Écrins, France',
    duration: '3 jours',
    distance: '42 km',
    elevation: '+ 2 800 m',
    image: '/assets/imgs/file-explorer/lastFilesSections/treks/lake.jpg',
    href: '/treks/lacs-des-ecrins',
  },
  {
    id: 'cretes-vercors',
    title: 'Crêtes du Vercors',
    location: 'Vercors, France',
    duration: '2 jours',
    distance: '28 km',
    elevation: '+ 1 400 m',
    image: '/assets/imgs/file-explorer/lastFilesSections/treks/cretes.jpg',
    href: '/treks/cretes-du-vercors',
  },
];
