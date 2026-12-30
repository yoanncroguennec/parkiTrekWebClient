import type { EventCategory } from '@/src/components/common/(private)/dashboard/profil/components/events/constants/eventCategories.constants';

export type EventOrganizerType =
  'ASSOCIATION' | 'ORGANIZATION' | 'SPORTS_CLUB' | 'HEALTHCARE';

export type EventStatus = 'DRAFT' | 'PUBLISHED' | 'CANCELLED' | 'COMPLETED';

export type EventDisease = 'PARKINSON' | 'ALZHEIMER' | 'MULTIPLE_SCLEROSIS';

export interface Event {
  id: string;
  slug: string;
  title: string;
  description: string;

  category: EventCategory;
  subcategory: string;

  disease: EventDisease[];

  organizer: {
    name: string;
    type: EventOrganizerType;
  };

  location: {
    name: string;
    city: string;
    postalCode: string;
    department: string;
    country: string;
    latitude: number;
    longitude: number;
  };

  date: {
    start: string;
    end: string;
  };

  registration: {
    required: boolean;
    price: number;
    currency: string;
    url: string | null;
  };

  capacity: number | null;
  participants: number;

  accessibility: {
    wheelchairAccessible: boolean;
    adaptedActivities: boolean;
    description: string;
  };

  media: {
    cover: string;
    gallery: string[];
  };

  tags: string[];

  status: EventStatus;
  featured: boolean;
}

export interface EventsData {
  events: Event[];
}
