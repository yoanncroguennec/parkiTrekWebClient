// COMPONENTS
import { QuoteDefault } from '@/src/components/ui';
import { ContactForm, ContactIntro } from './components';

// STYLES
import {
  ContactMainGrid,
  ContactLeftColumn,
  ContactRightColumn,
  ContactMountainCard,
} from './ContactSection.Styles';

/* =====================================================
   TYPES
===================================================== */
export interface QuoteLine {
  text: string;
  color: string;
}

export interface QuoteData {
  bgImg: string | null;
  lines: QuoteLine[];
}

/* =====================================================
   DATA
===================================================== */

export const quoteLines: QuoteData[] = [
  {
    bgImg: '/assets/imgs/img1.jpg',
    lines: [
      {
        text: 'Chaque échange peut faire avancer le mouvement.',
        color: '#FFF',
      },
      {
        text: 'Ensemble plus loin.',
        color: '#F29305',
      },
    ],
  },
];

/* =====================================================
   COMPONENT
===================================================== */

export default function ContactSection() {
  return (
    <ContactMainGrid>
      <ContactLeftColumn>
        <ContactIntro />

        <QuoteDefault quote={quoteLines[0]} />
      </ContactLeftColumn>

      <ContactRightColumn>
        {/* CARTE DÉCORATIVE */}

        <ContactMountainCard className="mountain-card floating-decoration" />

        {/* FORMULAIRE */}

        <ContactForm />
      </ContactRightColumn>
    </ContactMainGrid>
  );
}
