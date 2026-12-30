export interface OpeningHour {
  day: string;
  isOpen: boolean;
  open: string | null;
  close: string | null;
}

export interface Practitioner {
  id: string;
  firstName: string;
  lastName: string;
  profession: string;
  specialty: string;
  phone: string;
  email: string;
  address: string;
  postalCode: string;
  city: string;
  country: string;
  longitude: number;
  latitude: number;
  description: string;
  website: string;
  openingHours: OpeningHour[];
  appointmentRequired: boolean;
  isDemo: boolean;
}

export interface PractitionersData {
  metadata: {
    title: string;
    description: string;
    isDemo: boolean;
    language: string;
    lastUpdated: string;
  };
  practitioners: Practitioner[];
}
