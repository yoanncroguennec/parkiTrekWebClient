import type { ElementType } from 'react';

export type EquipmentCategory =
  'smartphone' | 'camera' | 'accessory' | 'lighting' | 'storage';

export type EquipmentTabValue = 'starter' | 'evolution';

export interface Equipment {
  id: string;
  name: string;
  brand: string;
  category: EquipmentCategory;
  price: number;
  priceLabel: string;
  image: string;
  description: string;
  purpose: string;
  reason: string;
  usage: string[];
  url: string;
  priority: 'essential' | 'recommended' | 'optional';
  phase: EquipmentTabValue;
  icon: ElementType;
}
