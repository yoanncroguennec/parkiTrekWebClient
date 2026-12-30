export const EVENT_CATEGORY_CONFIG = {
  SPORT: {
    label: 'Sport',
    color: '#16836F',
    background: '#E4F4EF',
  },

  AWARENESS: {
    label: 'Sensibilisation',
    color: '#2563A6',
    background: '#E8F1FC',
  },

  CONFERENCE: {
    label: 'Conférence',
    color: '#8055A5',
    background: '#F1EAF8',
  },

  SOLIDARITY: {
    label: 'Solidarité',
    color: '#C16B36',
    background: '#FFF0E5',
  },

  WELLNESS: {
    label: 'Bien-être',
    color: '#47834C',
    background: '#EAF4E7',
  },

  TRAINING: {
    label: 'Formation',
    color: '#5475A5',
    background: '#EAF0FA',
  },
} as const;

export type EventCategory = keyof typeof EVENT_CATEGORY_CONFIG;
