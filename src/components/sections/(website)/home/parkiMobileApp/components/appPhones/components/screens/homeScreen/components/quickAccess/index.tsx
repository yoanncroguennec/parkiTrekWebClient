import { Box } from '@mui/material';

import type { CardItemData } from '../../data/HomeScreen.data';

import {
  QuickGrid,
  QuickItemIcon,
  QuickItemLabel,
  QuickItemWrapper,
  SectionAction,
  SectionHeader,
  SectionTitle,
} from './QuickAccess.Styles';

interface QuickAccessProps {
  quickItems: CardItemData[];
}

export default function QuickAccess({ quickItems }: QuickAccessProps) {
  return (
    <Box component="section">
      <SectionHeader component="header">
        <SectionTitle component="h2">Accès rapides</SectionTitle>
        <SectionAction component="span">Voir tous →</SectionAction>
      </SectionHeader>

      <QuickGrid>
        {quickItems.map((item) => {
          const Icon = item.icon;

          return (
            <QuickItemWrapper key={item.label}>
              <QuickItemIcon>
                <Icon color="#72C889" />
              </QuickItemIcon>

              <QuickItemLabel>{item.label}</QuickItemLabel>
            </QuickItemWrapper>
          );
        })}
      </QuickGrid>
    </Box>
  );
}
