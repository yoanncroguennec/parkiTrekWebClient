import {
  Eyebrow,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  BudgetSection,
  BudgetLabel,
  BudgetValue,
  BudgetDescription,
  BudgetStats,
  BudgetStat,
  BudgetStatLabel,
  BudgetStatValue,
  BudgetProgressTrack,
  BudgetProgressFill,
  BudgetProgressHeader,
  BudgetProgressLabel,
  BudgetProgressValue,
} from './Header.Styles';

import { EQUIPMENT_CONFIG } from '../../data/equipments';

import type { EquipmentTabValue } from '../../types/equipment.types';

interface HeaderProps {
  activeTab: EquipmentTabValue;
  total: number;
  remaining: number;
  purchasedTotal: number;
  purchasedCount: number;
  equipmentCount: number;
}

export default function Header({
  activeTab,
  total,
  remaining,
  purchasedTotal,
  purchasedCount,
  equipmentCount,
}: HeaderProps) {
  const currentConfig = EQUIPMENT_CONFIG[activeTab];

  const formatPrice = (value: number) => `${value.toLocaleString('fr-FR')} €`;

  const progress =
    total > 0 ? Math.min(100, (purchasedTotal / total) * 100) : 0;

  return (
    <SectionHeader>
      {/* PRESENTATION */}
      <div>
        <Eyebrow>{currentConfig.phase}</Eyebrow>

        <SectionTitle>
          {currentConfig.title}
          <br />
          <span>{currentConfig.titleAccent}</span>
        </SectionTitle>

        <SectionDescription>{currentConfig.description}</SectionDescription>
      </div>

      {/* BUDGET DASHBOARD */}
      <BudgetSection>
        <BudgetLabel>{currentConfig.budgetLabel}</BudgetLabel>

        <BudgetValue>{formatPrice(total)}</BudgetValue>

        {/* STATS */}
        {purchasedTotal > 0 && (
          <BudgetStats>
            <BudgetStat>
              <BudgetStatLabel>Déjà acheté</BudgetStatLabel>

              <BudgetStatValue>{formatPrice(purchasedTotal)}</BudgetStatValue>
            </BudgetStat>

            <BudgetStat>
              <BudgetStatLabel>Budget restant</BudgetStatLabel>

              <BudgetStatValue>{formatPrice(remaining)}</BudgetStatValue>
            </BudgetStat>
          </BudgetStats>
        )}

        {/* PROGRESS */}
        <div style={{ marginTop: 25 }}>
          <BudgetProgressHeader>
            <BudgetProgressLabel>Progression des achats</BudgetProgressLabel>

            <BudgetProgressValue>{progress.toFixed(0)} %</BudgetProgressValue>
          </BudgetProgressHeader>

          <BudgetProgressTrack>
            <BudgetProgressFill
              sx={{
                width: `${progress}%`,
              }}
            />
          </BudgetProgressTrack>

          <BudgetProgressHeader sx={{ mt: 1.5, mb: 0 }}>
            <BudgetProgressLabel>
              {purchasedCount} acheté(s)
            </BudgetProgressLabel>

            <BudgetProgressLabel>
              {equipmentCount} équipement(s)
            </BudgetProgressLabel>
          </BudgetProgressHeader>
        </div>

        <BudgetDescription sx={{ mt: 3 }}>
          {currentConfig.budgetDescription}
        </BudgetDescription>
      </BudgetSection>
    </SectionHeader>
  );
}
