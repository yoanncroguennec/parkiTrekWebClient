import {
  FiSmartphone,
  FiCamera,
  FiVideo,
  FiHardDrive,
  FiBriefcase,
} from 'react-icons/fi';
import type { Equipment } from '../../types/equipment.types';

export const STARTER_EQUIPMENT: Equipment[] = [
  {
    id: 'pixel-10a',
    name: 'Google Pixel 10a',
    brand: 'Google',
    category: 'smartphone',
    price: 429,
    priceLabel: 'Budget indicatif',
    image:
      'https://issa-mobiles.com/assets/produits/google-pixel-10a-128-go-256-go-tensorgoogle-pixel-10a-128-go.webp',
    description:
      'Un smartphone polyvalent pour démarrer la production photo et vidéo.',
    purpose: 'La caméra mobile principale du projet.',
    reason:
      'Un appareil plus léger et plus pratique à utiliser que ton Blackview Projector 2.',
    usage: [
      'Photographies de paysages',
      'Portraits et plans américains',
      'Vidéos quotidiennes',
      'Réseaux sociaux',
      'Montage et publication',
    ],
    url: 'https://store.google.com/fr/category/phones',
    priority: 'essential',
    phase: 'starter',
    icon: FiSmartphone,
  },
  {
    id: 'action-5-pro',
    name: 'Osmo Action 5 Pro',
    brand: 'DJI',
    category: 'camera',
    price: 320,
    priceLabel: 'Budget indicatif',
    image: '/images/equipment/osmo-action-5.webp',
    description:
      'Une caméra sportive compacte conçue pour les activités en extérieur.',
    purpose: 'La caméra embarquée des treks.',
    reason: 'Résistante, compacte et adaptée aux prises de vue en mouvement.',
    usage: [
      'Vues subjectives (POV)',
      'Randonnées',
      'Plans embarqués',
      'Plans de marche',
      'Paysages en mouvement',
    ],
    url: 'https://www.dji.com/fr',
    priority: 'essential',
    phase: 'starter',
    icon: FiCamera,
  },
  {
    id: 'tripod',
    name: 'Trépied compact réglable',
    brand: 'Accessoire',
    category: 'accessory',
    price: 35,
    priceLabel: 'Budget indicatif',
    image: '/images/equipment/tripod.webp',
    description:
      'Un support stable pour positionner ton smartphone ou ta caméra.',
    purpose: 'Les plans fixes et les prises de vue à distance.',
    reason:
      'Indispensable pour filmer les tremblements au repos et pendant les gestes.',
    usage: [
      'Gros plans sur les mains',
      'Plans portraits',
      'Plans américains',
      'Plans fixes comparatifs',
    ],
    url: 'https://www.manfrotto.com/fr-fr/',
    priority: 'essential',
    phase: 'starter',
    icon: FiVideo,
  },
  {
    id: 'microsd',
    name: 'Carte microSD 256 Go',
    brand: 'Stockage',
    category: 'storage',
    price: 30,
    priceLabel: 'Budget indicatif',
    image: '/images/equipment/microsd.webp',
    description:
      "Une carte mémoire adaptée à l'enregistrement vidéo haute résolution.",
    purpose: 'Stocker les séquences de tes treks.',
    reason:
      "La vidéo 4K consomme rapidement de l'espace. Vérifie la compatibilité et le débit requis par la caméra.",
    usage: ['Vidéos 4K', 'Séquences longues', 'Sauvegarde temporaire'],
    url: 'https://www.dji.com/fr',
    priority: 'essential',
    phase: 'starter',
    icon: FiHardDrive,
  },
  {
    id: 'chest-mount',
    name: 'Support poitrine / fixation',
    brand: 'DJI / GoPro',
    category: 'accessory',
    price: 25,
    priceLabel: 'Budget indicatif',
    image: '/images/equipment/chest-mount.webp',
    description:
      'Un support pour fixer la caméra sur le corps ou le sac à dos.',
    purpose: 'Filmer sans tenir la caméra.',
    reason:
      'Permet de garder les mains libres et de produire des vues subjectives.',
    usage: ['Vue subjective', 'Marche', 'Plans embarqués'],
    url: 'https://gopro.com/fr/fr/',
    priority: 'recommended',
    phase: 'starter',
    icon: FiBriefcase,
  },
];
