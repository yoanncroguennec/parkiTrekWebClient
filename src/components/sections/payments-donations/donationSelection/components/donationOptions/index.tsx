'use client';

import { Typography, useMediaQuery, useTheme } from '@mui/material';
import { useState } from 'react';
import AwardInput from '../../awardInput';
import {
  Btn_DonationCard,
  DonationCard,
  DonationSelector,
  Header,
  Root_DonationCards,
  DonationTabsWrapper,
  DonationSelectionContainer,
  DonationTabs,
  Typo_DonationTabs,
  SecurePayment,
} from './DonationSelection.Styles';
// ICONS
import {
  BsArrowRight,
  FaHeart,
  FaSearch,
  TbLockCheck,
} from '@/src/constants/icons';
// DATA
import { donationPlans } from './data/donationPlans.data';

export default function DonationSelection() {
  const [selectedDonationType, setSelectedDonationType] = useState<number>(1);

  // RESPONSIVE
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  return (
    <DonationSelectionContainer>
      {isDesktop && (
        <Header>
          <Typography sx={{ textAlign: 'center' }} variant="body2">
            CHAQUE GESTE
            <br />
            TRACE NOTRE CHEMIN
          </Typography>
          <FaHeart color="#F00" size={isDesktop ? 24 : 20} />
        </Header>
      )}

      <DonationSelector>
        {/* DONATION TABS */}
        <DonationTabsWrapper>
          {donationPlans.map(({ id, label }) => (
            <DonationTabs
              key={id}
              donationId={id}
              onClick={() => setSelectedDonationType(id)}
              selectedDonationType={selectedDonationType}
            >
              <Typo_DonationTabs
                donationId={id}
                selectedDonationType={selectedDonationType}
              >
                {label}
              </Typo_DonationTabs>
            </DonationTabs>
          ))}
        </DonationTabsWrapper>

        {/* DONATION CARDS */}
        <Root_DonationCards>
          {donationPlans
            .find((item) => item.id === selectedDonationType)
            ?.values.map(({ id, value, desc }) => (
              <DonationCard key={id}>
                <Typography variant="h5">{value}€</Typography>

                <Typography
                  variant="body1"
                  sx={{ textAlign: 'center', whiteSpace: 'pre-line' }}
                >
                  {desc}
                </Typography>

                <Btn_DonationCard variant="contained">
                  <BsArrowRight color="#1138e7" size={isDesktop ? 24 : 20} />
                </Btn_DonationCard>
              </DonationCard>
            ))}
        </Root_DonationCards>
      </DonationSelector>

      <AwardInput
        placeholder="Montant personnalisé"
        iconStart={FaSearch}
        iconEnd={BsArrowRight}
      />
      <Typography sx={{}} variant="h6">
        Soutenez selon vos moyens
      </Typography>
      <SecurePayment>
        <TbLockCheck color="#24ea0a" size={24} />

        <Typography
          sx={{ color: '#24ea0a', fontWeight: 'bold' }}
          variant="body2"
        >
          Paiement sécurisé (SSL)
        </Typography>
      </SecurePayment>
    </DonationSelectionContainer>
  );
}
