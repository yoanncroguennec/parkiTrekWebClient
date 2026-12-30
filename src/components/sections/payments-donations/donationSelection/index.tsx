import { useMediaQuery, useTheme } from '@mui/material';
// LAYOUTS
import { SplitLayout } from '@/src/components/common/layouts';
// COMPONENTS
import { DonationPresentation, DonationOptions } from './components';
// STYLES
import {
  DonationSelectionContainer,
  PanelLeftContainer,
} from './DonationSelection.Styles';
import ImpactSection from './components/donationOptions/components/impactSection';
import FloatingStoryCTA from './components/donationOptions/components/floatingStoryCTA';

export default function DonationSelection() {
  // RESPONSIVE
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  return (
    <DonationSelectionContainer>
      <SplitLayout
        left={
          <PanelLeftContainer>
            <DonationPresentation />

            {isDesktop && <ImpactSection />}

            {isMobile && <FloatingStoryCTA />}
          </PanelLeftContainer>
        }
        right={
          <>
            <DonationOptions />

            {isMobile && <ImpactSection />}

            {isDesktop && <FloatingStoryCTA />}
          </>
        }
        mobilePosition="below"
      />
    </DonationSelectionContainer>
  );
}
