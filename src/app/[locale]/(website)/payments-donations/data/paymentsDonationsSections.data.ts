// SECTIONS
import {
  PaymentsDonationsHero,
  SupportShowcase,
  DonationSelection,
  ListSponsors,
} from '@/src/components/sections/payments-donations';

// DATA
export const paymentsDonationsSections = [
  {
    component: PaymentsDonationsHero,
    props: { animationReady: true },
  },
  {
    component: SupportShowcase,
    props: {},
  },
  {
    component: DonationSelection,
    props: {},
  },
  {
    component: ListSponsors,
    props: {},
  },
];
