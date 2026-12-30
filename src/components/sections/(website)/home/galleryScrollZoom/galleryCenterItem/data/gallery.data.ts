export type GallerySlide = {
  src: string;
  alt: string;
  category: string;
  number: string;
};

export const slides: GallerySlide[] = [
  {
    src: 'https://images.pexels.com/photos/18334181/pexels-photo-18334181.jpeg',
    alt: "Vue aérienne d'une baie turquoise et de ses rochers",
    category: 'PAYSAGES',
    number: '01',
  },
  {
    src: 'https://images.pexels.com/photos/15211345/pexels-photo-15211345.jpeg',
    alt: 'Sentier de randonnée au milieu des montagnes',
    category: 'TREKS',
    number: '02',
  },
  {
    src: 'https://images.pexels.com/photos/14185887/pexels-photo-14185887.jpeg',
    alt: "Paysage naturel au cours d'une aventure",
    category: 'AVENTURE',
    number: '03',
  },
  {
    src: 'https://images.pexels.com/photos/33953000/pexels-photo-33953000.jpeg',
    alt: 'Lumière dorée sur un paysage de randonnée',
    category: 'RENCONTRES',
    number: '04',
  },
];
