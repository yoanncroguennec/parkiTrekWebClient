import { IconType } from 'react-icons';
import { FaRegHandshake } from 'react-icons/fa6';
import { IoMdMegaphone } from 'react-icons/io';
import { PiHandHeartBold } from 'react-icons/pi';

export interface CardData {
  number: string;
  title: string;
  desc: string;
  ctaLabel: string;
  image: string;
  icon: IconType;
}

export const cards: CardData[] = [
  {
    number: '01',
    title: 'Soutenir le projet',
    desc: 'Contribuez à une aventure humaine unique pour sensibiliser, informer et changer le regard sur Parkinson.',
    ctaLabel: 'En savoir plus',
    image: '/assets/imgs/home/support/card_cover_1.jpg',
    icon: PiHandHeartBold,
  },
  {
    number: '02',
    title: 'Devenir partenaire',
    desc: "Entreprises, institutions, associations : associez votre image à une cause forte et donnez plus d'impact à chaque pas.",
    ctaLabel: 'Découvrir les opportunités',
    image: '/assets/imgs/home/support/card_cover_2.jpg',
    icon: FaRegHandshake,
  },
  {
    number: '03',
    title: 'Devenir sponsor',
    desc: "Soutenez concrétement la sensibilisation et bénéficiez d'une visibilité durable sur tous mes treks et événements.",
    ctaLabel: 'Voir les formules',
    image: '/assets/imgs/home/support/card_cover_3.jpg',
    icon: IoMdMegaphone,
  },
];
