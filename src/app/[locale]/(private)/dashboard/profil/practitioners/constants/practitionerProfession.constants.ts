import {
  MdPsychology,
  MdAccessibilityNew,
  MdHearing,
  MdMedicalServices,
  MdRestaurant,
} from 'react-icons/md';

export const PRACTITIONER_PROFESSION_CONFIG = {
  Neurologue: {
    label: 'Neurologue',
    color: '#6554C0',
    background: '#F0EDFF',
    icon: MdPsychology,
  },
  Kinésithérapeute: {
    label: 'Kinésithérapeute',
    color: '#16836F',
    background: '#E4F4EF',
    icon: MdAccessibilityNew,
  },
  Orthophoniste: {
    label: 'Orthophoniste',
    color: '#2563A6',
    background: '#E8F1FC',
    icon: MdHearing,
  },
  Ergothérapeute: {
    label: 'Ergothérapeute',
    color: '#C16B36',
    background: '#FFF0E5',
    icon: MdMedicalServices,
  },
  Psychologue: {
    label: 'Psychologue',
    color: '#A04D83',
    background: '#F9EAF3',
    icon: MdPsychology,
  },
  'Diététicienne-nutritionniste': {
    label: 'Diététicienne',
    color: '#47834C',
    background: '#EAF4E7',
    icon: MdRestaurant,
  },
} as const;

export type PractitionerProfession =
  keyof typeof PRACTITIONER_PROFESSION_CONFIG;
