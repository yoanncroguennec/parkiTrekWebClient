'use client';

export const EQUIPMENT_STORAGE_EVENT = 'parki-trek-equipment-update';

const STORAGE_PREFIX = 'parki-trek-equipment-';

export const getEquipmentStorageKey = (id: string) => `${STORAGE_PREFIX}${id}`;

export const getPurchasedStatus = (id: string): boolean => {
  if (typeof window === 'undefined') return false;

  return localStorage.getItem(getEquipmentStorageKey(id)) === 'true';
};

export const setPurchasedStatus = (id: string, purchased: boolean) => {
  if (typeof window === 'undefined') return;

  localStorage.setItem(getEquipmentStorageKey(id), String(purchased));

  window.dispatchEvent(new Event(EQUIPMENT_STORAGE_EVENT));
};

export const subscribeToEquipmentStorage = (callback: () => void) => {
  window.addEventListener(EQUIPMENT_STORAGE_EVENT, callback);
  window.addEventListener('storage', callback);

  return () => {
    window.removeEventListener(EQUIPMENT_STORAGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
};
