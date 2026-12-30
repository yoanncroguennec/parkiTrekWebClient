import { Box } from '@mui/material';
import type { ReactNode } from 'react';

import {
  OverviewCardContent,
  Label,
  Value,
  AppointmentDescription,
  MedicationButton,
  IconCircle,
  AppCard,
} from './OverviewInfoCard.Styles';

interface OverviewInfoCardProps {
  icon: ReactNode;
  color: string;
  label: string;
  value: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function OverviewInfoCard({
  icon,
  color,
  label,
  value,
  description,
  actionLabel,
  onAction,
}: OverviewInfoCardProps) {
  return (
    <AppCard>
      <OverviewCardContent>
        <IconCircle color={color}>{icon}</IconCircle>;
        <Box>
          <Label component="p">{label}</Label>

          <Value component="p">{value}</Value>

          {description && (
            <AppointmentDescription component="p">
              {description}
            </AppointmentDescription>
          )}
        </Box>
      </OverviewCardContent>

      {actionLabel && (
        <MedicationButton
          type="button"
          size="small"
          fullWidth
          onClick={onAction}
        >
          {actionLabel}
        </MedicationButton>
      )}
    </AppCard>
  );
}
