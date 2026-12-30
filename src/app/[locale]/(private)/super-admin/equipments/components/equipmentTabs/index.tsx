'use client';

import { Box, Stack } from '@mui/material';
import type { SyntheticEvent } from 'react';

import {
  EquipmentTab,
  EquipmentTabsContainer,
  EquipmentTabsStyles,
  Eyebrow,
} from './EquipmentTabs.Styles';
import type { EquipmentTabValue } from '../../types/equipment.types';

interface EquipmentTabsProps {
  activeTab: EquipmentTabValue;
  onTabChange: (value: EquipmentTabValue) => void;
}

export default function EquipmentTabs({
  activeTab,
  onTabChange,
}: EquipmentTabsProps) {
  const handleTabChange = (_: SyntheticEvent, newValue: EquipmentTabValue) => {
    onTabChange(newValue);
  };

  return (
    <Stack>
      <Eyebrow>
        Equipment /
        <br />
        Stratégie d&apos;investissement
      </Eyebrow>

      <EquipmentTabsContainer>
        <EquipmentTabsStyles
          value={activeTab}
          onChange={handleTabChange}
          aria-label="Niveaux d'équipement Parki Trek"
        >
          <EquipmentTab
            value="starter"
            label={
              <Box>
                <span className="tab-index">01</span>
                <span className="tab-title">Kit de départ</span>
                <span className="tab-description">
                  Commencer l&apos;aventure
                </span>
              </Box>
            }
          />

          <EquipmentTab
            value="evolution"
            label={
              <Box>
                <span className="tab-index">02</span>
                <span className="tab-title">Équipement évolutif</span>
                <span className="tab-description">
                  Développer la production
                </span>
              </Box>
            }
          />
        </EquipmentTabsStyles>
      </EquipmentTabsContainer>
    </Stack>
  );
}
