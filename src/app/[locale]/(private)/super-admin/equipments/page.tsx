'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';

import {
  Page,
  EquipmentPageContainer,
  Section,
  EquipmentGrid,
  TabPanel,
} from './EquipmentPage.Styles';

import { EquipmentTabs, Header, ProductItem, Reason } from './components';

import { EVOLUTION_EQUIPMENT, STARTER_EQUIPMENT } from './data/equipments';

import type { EquipmentTabValue } from './types/equipment.types';

const STORAGE_EVENT = 'parki-trek-equipment-update';
const STORAGE_PREFIX = 'parki-trek-equipment-';

const subscribe = (callback: () => void) => {
  window.addEventListener(STORAGE_EVENT, callback);
  window.addEventListener('storage', callback);

  return () => {
    window.removeEventListener(STORAGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
};

export default function EquipmentPage() {
  const [activeTab, setActiveTab] = useState<EquipmentTabValue>('starter');

  const equipmentData = useMemo(
    () => ({
      starter: STARTER_EQUIPMENT,
      evolution: EVOLUTION_EQUIPMENT,
    }),
    [],
  );

  const currentItems = equipmentData[activeTab];

  // Récupération des équipements achetés
  const getSnapshot = () =>
    currentItems
      .filter(
        (item) =>
          localStorage.getItem(`${STORAGE_PREFIX}${item.id}`) === 'true',
      )
      .map((item) => item.id)
      .join(',');

  const purchasedSnapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => '',
  );

  const purchasedIds = useMemo(
    () => new Set(purchasedSnapshot ? purchasedSnapshot.split(',') : []),
    [purchasedSnapshot],
  );

  // Calcul du budget
  const total = currentItems.reduce((sum, item) => sum + item.price, 0);

  const purchasedTotal = currentItems.reduce(
    (sum, item) => (purchasedIds.has(item.id) ? sum + item.price : sum),
    0,
  );

  const remaining = total - purchasedTotal;

  return (
    <Page>
      <EquipmentPageContainer>
        <EquipmentTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <TabPanel key={activeTab}>
          <Section>
            <Header
              activeTab={activeTab}
              total={total}
              remaining={remaining}
              purchasedTotal={purchasedTotal}
              purchasedCount={purchasedIds.size}
              equipmentCount={currentItems.length}
            />

            <EquipmentGrid>
              {currentItems.map((item, index) => (
                <ProductItem
                  key={item.id}
                  item={item}
                  index={index}
                  isPurchased={purchasedIds.has(item.id)}
                />
              ))}
            </EquipmentGrid>
          </Section>

          <Reason activeTab={activeTab} />
        </TabPanel>
      </EquipmentPageContainer>
    </Page>
  );
}
