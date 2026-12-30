import { Category } from '../types';
import {
  FiActivity,
  FiDollarSign,
  FiGlobe,
  FiHeart,
  FiSmartphone,
  FiUsers,
  FiVideo,
} from 'react-icons/fi';
import { FaMountain } from 'react-icons/fa';
import { GiMegaphone } from 'react-icons/gi';

export const initialCategories: Category[] = [
  {
    id: 'branding',
    name: 'Identité & Branding',
    description: "Construire l'identité de Parki Trek",
    color: '#739B72',
    icon: FaMountain,
    subcategories: [
      {
        id: 'branding-visual',
        name: 'Identité visuelle',
        tasks: [
          {
            id: 'b1',
            title: 'Créer le logo Parki Trek',
            description: 'Créer une identité reconnaissable.',
            priority: 'high',
            dueDate: '2027-01-05',
            completed: false,
            subtasks: [
              {
                id: 'b1-1',
                title: 'Rechercher des inspirations',
                completed: true,
              },
              {
                id: 'b1-2',
                title: 'Créer plusieurs propositions',
                completed: false,
              },
              {
                id: 'b1-3',
                title: 'Valider le logo définitif',
                completed: false,
              },
            ],
          },
          {
            id: 'b2',
            title: 'Créer la charte graphique',
            description: 'Définir les règles graphiques.',
            priority: 'high',
            dueDate: '2027-01-15',
            completed: false,
            subtasks: [
              { id: 'b2-1', title: 'Définir les couleurs', completed: true },
              {
                id: 'b2-2',
                title: 'Choisir les typographies',
                completed: false,
              },
              {
                id: 'b2-3',
                title: 'Définir les composants graphiques',
                completed: false,
              },
            ],
          },
        ],
      },
      {
        id: 'branding-support',
        name: 'Supports de communication',
        tasks: [
          {
            id: 'b3',
            title: 'Créer les supports visuels',
            description: "Décliner l'identité sur les différents supports.",
            priority: 'medium',
            dueDate: '2027-02-01',
            completed: false,
            subtasks: [
              {
                id: 'b3-1',
                title: 'Créer les visuels réseaux sociaux',
                completed: false,
              },
              {
                id: 'b3-2',
                title: 'Créer les modèles de présentation',
                completed: false,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'website',
    name: 'Site Web',
    description: 'Développement de la plateforme digitale',
    color: '#668CA8',
    icon: FiGlobe,
    subcategories: [
      {
        id: 'web-pages',
        name: 'Pages & Interface',
        tasks: [
          {
            id: 'w1',
            title: "Développer la page d'accueil",
            description: 'Créer une expérience immersive.',
            priority: 'high',
            dueDate: '2027-01-10',
            completed: true,
            subtasks: [
              { id: 'w1-1', title: 'Créer la section Hero', completed: true },
              {
                id: 'w1-2',
                title: 'Créer les sections de présentation',
                completed: true,
              },
              {
                id: 'w1-3',
                title: 'Optimiser la version mobile',
                completed: true,
              },
            ],
          },
          {
            id: 'w2',
            title: 'Créer la page Parki Trek',
            description: 'Présenter le projet et les aventures.',
            priority: 'high',
            dueDate: '2027-01-20',
            completed: false,
            subtasks: [
              { id: 'w2-1', title: 'Présenter le concept', completed: true },
              {
                id: 'w2-2',
                title: 'Présenter les objectifs',
                completed: false,
              },
              {
                id: 'w2-3',
                title: 'Ajouter les prochaines étapes',
                completed: false,
              },
            ],
          },
          {
            id: 'w3',
            title: 'Créer la page Parkinson',
            description: 'Informer et sensibiliser.',
            priority: 'medium',
            dueDate: '2027-02-01',
            completed: false,
            subtasks: [],
          },
        ],
      },
      {
        id: 'web-tech',
        name: 'Technique & SEO',
        tasks: [
          {
            id: 'w4',
            title: 'Optimiser le référencement SEO',
            description: 'Améliorer la visibilité du site.',
            priority: 'medium',
            dueDate: '2027-02-15',
            completed: false,
            subtasks: [
              {
                id: 'w4-1',
                title: 'Configurer les métadonnées',
                completed: false,
              },
              { id: 'w4-2', title: 'Créer le sitemap', completed: false },
              {
                id: 'w4-3',
                title: 'Optimiser les performances',
                completed: false,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mobile',
    name: 'Application mobile',
    description: 'Développer les fonctionnalités mobiles',
    color: '#987DB7',
    icon: FiSmartphone,
    subcategories: [
      {
        id: 'mobile-ui',
        name: 'Expérience utilisateur',
        tasks: [
          {
            id: 'm1',
            title: 'Concevoir les interfaces',
            description: "Créer les écrans de l'application.",
            priority: 'high',
            dueDate: '2027-03-01',
            completed: false,
            subtasks: [
              { id: 'm1-1', title: 'Créer les maquettes', completed: false },
              { id: 'm1-2', title: 'Définir la navigation', completed: false },
            ],
          },
        ],
      },
      {
        id: 'mobile-features',
        name: 'Fonctionnalités',
        tasks: [
          {
            id: 'm2',
            title: 'Développer les notifications',
            description: 'Créer les notifications personnalisées.',
            priority: 'medium',
            dueDate: '2027-03-15',
            completed: false,
            subtasks: [
              { id: 'm2-1', title: 'Définir les événements', completed: false },
              {
                id: 'm2-2',
                title: 'Configurer les notifications',
                completed: false,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'health',
    name: 'Parkinson & Sensibilisation',
    description: 'Informer, sensibiliser et accompagner',
    color: '#D18B70',
    icon: FiHeart,
    subcategories: [
      {
        id: 'health-content',
        name: 'Informations & ressources',
        tasks: [
          {
            id: 'h1',
            title: 'Créer les fiches informatives',
            description: 'Présenter la maladie et ses ressources.',
            priority: 'high',
            dueDate: '2027-02-10',
            completed: false,
            subtasks: [
              { id: 'h1-1', title: 'Présenter la maladie', completed: true },
              {
                id: 'h1-2',
                title: 'Présenter les symptômes',
                completed: false,
              },
              {
                id: 'h1-3',
                title: 'Ajouter des sources fiables',
                completed: false,
              },
            ],
          },
          {
            id: 'h2',
            title: 'Créer des contenus de sensibilisation',
            description: 'Faire connaître les réalités de la maladie.',
            priority: 'medium',
            dueDate: '2027-03-01',
            completed: false,
            subtasks: [],
          },
        ],
      },
    ],
  },
  {
    id: 'directory',
    name: 'Annuaire santé',
    description: 'Référencer les professionnels et structures',
    color: '#6A9E9B',
    icon: FiActivity,
    subcategories: [
      {
        id: 'directory-professionals',
        name: 'Professionnels de santé',
        tasks: [
          {
            id: 'd1',
            title: 'Référencer les neurologues',
            description: 'Constituer un annuaire de spécialistes.',
            priority: 'high',
            dueDate: '2027-03-10',
            completed: false,
            subtasks: [
              {
                id: 'd1-1',
                title: 'Définir les champs de référencement',
                completed: false,
              },
              { id: 'd1-2', title: 'Identifier les sources', completed: false },
              { id: 'd1-3', title: 'Créer le formulaire', completed: false },
            ],
          },
          {
            id: 'd2',
            title: 'Référencer les kinésithérapeutes',
            description: 'Identifier les professionnels spécialisés.',
            priority: 'medium',
            dueDate: '2027-03-20',
            completed: false,
            subtasks: [],
          },
          {
            id: 'd3',
            title: 'Référencer les ergothérapeutes',
            description: "Compléter l'annuaire des praticiens.",
            priority: 'medium',
            dueDate: '2027-03-25',
            completed: false,
            subtasks: [],
          },
        ],
      },
      {
        id: 'directory-structures',
        name: 'Associations & structures',
        tasks: [
          {
            id: 'd4',
            title: 'Référencer les associations',
            description: 'Identifier les structures partout en France.',
            priority: 'high',
            dueDate: '2027-04-01',
            completed: false,
            subtasks: [],
          },
        ],
      },
    ],
  },
  {
    id: 'sport',
    name: 'Trek & Sport',
    description: 'Préparer les parcours et événements sportifs',
    color: '#9B9A5E',
    icon: FaMountain,
    subcategories: [
      {
        id: 'sport-trek',
        name: 'Organisation des treks',
        tasks: [
          {
            id: 's1',
            title: 'Identifier les parcours en France',
            description: 'Sélectionner des itinéraires adaptés.',
            priority: 'high',
            dueDate: '2027-04-10',
            completed: false,
            subtasks: [
              { id: 's1-1', title: 'Identifier les circuits', completed: true },
              {
                id: 's1-2',
                title: "Étudier l'accessibilité",
                completed: false,
              },
              {
                id: 's1-3',
                title: 'Évaluer les difficultés',
                completed: false,
              },
            ],
          },
        ],
      },
      {
        id: 'sport-events',
        name: 'Événements sportifs',
        tasks: [
          {
            id: 's2',
            title: 'Préparer un événement solidaire',
            description: 'Imaginer un événement autour de Parkinson.',
            priority: 'high',
            dueDate: '2027-05-01',
            completed: false,
            subtasks: [
              { id: 's2-1', title: 'Définir le concept', completed: false },
              {
                id: 's2-2',
                title: 'Identifier les partenaires',
                completed: false,
              },
              {
                id: 's2-3',
                title: "Préparer l'organisation",
                completed: false,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'media',
    name: 'Audiovisuel',
    description: 'Produire les contenus vidéo et photographiques',
    color: '#B07F9B',
    icon: FiVideo,
    subcategories: [
      {
        id: 'media-equipment',
        name: 'Matériel & équipement',
        tasks: [
          {
            id: 'v1',
            title: 'Constituer le matériel audiovisuel',
            description: 'Préparer un équipement de tournage mobile.',
            priority: 'medium',
            dueDate: '2027-02-20',
            completed: false,
            subtasks: [
              { id: 'v1-1', title: 'Comparer les caméras', completed: false },
              {
                id: 'v1-2',
                title: 'Comparer les stabilisateurs',
                completed: false,
              },
              { id: 'v1-3', title: 'Établir le budget', completed: false },
            ],
          },
        ],
      },
      {
        id: 'media-production',
        name: 'Production & montage',
        tasks: [
          {
            id: 'v2',
            title: 'Préparer les tournages',
            description: 'Organiser les productions vidéo.',
            priority: 'medium',
            dueDate: '2027-03-15',
            completed: false,
            subtasks: [],
          },
        ],
      },
    ],
  },
  {
    id: 'partners',
    name: 'Partenariats',
    description: 'Développer le réseau national Parki Trek',
    color: '#C19B58',
    icon: FiUsers,
    subcategories: [
      {
        id: 'partners-health',
        name: 'Associations & soignants',
        tasks: [
          {
            id: 'p1',
            title: 'Contacter les associations Parkinson',
            description: 'Présenter le projet et les collaborations possibles.',
            priority: 'high',
            dueDate: '2027-02-05',
            completed: false,
            subtasks: [
              {
                id: 'p1-1',
                title: 'Identifier les associations',
                completed: true,
              },
              {
                id: 'p1-2',
                title: 'Préparer une présentation',
                completed: true,
              },
              {
                id: 'p1-3',
                title: 'Organiser les prises de contact',
                completed: false,
              },
            ],
          },
          {
            id: 'p2',
            title: 'Contacter les professionnels de santé',
            description: 'Développer un réseau de praticiens.',
            priority: 'medium',
            dueDate: '2027-03-01',
            completed: false,
            subtasks: [],
          },
        ],
      },
      {
        id: 'partners-sponsors',
        name: 'Sponsors & entreprises',
        tasks: [
          {
            id: 'p3',
            title: 'Préparer un dossier de sponsoring',
            description: 'Présenter les besoins et la visibilité proposée.',
            priority: 'high',
            dueDate: '2027-03-10',
            completed: false,
            subtasks: [],
          },
        ],
      },
    ],
  },
  {
    id: 'communication',
    name: 'Communication',
    description: 'Développer la visibilité et la communauté',
    color: '#C77E70',
    icon: GiMegaphone,
    subcategories: [
      {
        id: 'communication-social',
        name: 'Réseaux sociaux',
        tasks: [
          {
            id: 'c1',
            title: 'Créer le calendrier éditorial',
            description: 'Planifier les publications.',
            priority: 'medium',
            dueDate: '2027-01-30',
            completed: false,
            subtasks: [
              {
                id: 'c1-1',
                title: 'Définir les thématiques',
                completed: false,
              },
              {
                id: 'c1-2',
                title: 'Planifier les publications',
                completed: false,
              },
            ],
          },
          {
            id: 'c2',
            title: 'Créer les comptes sociaux',
            description: 'Développer la présence en ligne.',
            priority: 'high',
            dueDate: '2027-02-01',
            completed: false,
            subtasks: [],
          },
        ],
      },
    ],
  },
  {
    id: 'finance',
    name: 'Gestion & Financement',
    description: 'Structurer et financer le projet',
    color: '#73958A',
    icon: FiDollarSign,
    subcategories: [
      {
        id: 'finance-budget',
        name: 'Budget & administratif',
        tasks: [
          {
            id: 'f1',
            title: 'Établir le budget prévisionnel',
            description: 'Estimer les dépenses du projet.',
            priority: 'high',
            dueDate: '2027-01-20',
            completed: false,
            subtasks: [
              { id: 'f1-1', title: 'Lister les dépenses', completed: false },
              { id: 'f1-2', title: 'Estimer les coûts', completed: false },
              {
                id: 'f1-3',
                title: 'Préparer le tableau budgétaire',
                completed: false,
              },
            ],
          },
        ],
      },
      {
        id: 'finance-grants',
        name: 'Subventions & financements',
        tasks: [
          {
            id: 'f2',
            title: 'Identifier les aides disponibles',
            description: 'Étudier les dispositifs de financement.',
            priority: 'high',
            dueDate: '2027-02-15',
            completed: false,
            subtasks: [
              { id: 'f2-1', title: 'Lister les dispositifs', completed: false },
              { id: 'f2-2', title: 'Vérifier les critères', completed: false },
              { id: 'f2-3', title: 'Préparer les dossiers', completed: false },
            ],
          },
        ],
      },
    ],
  },
];
