import {
  Actions,
  ContactButton,
  WebsiteButton,
} from './PractitionerActions.Styles';

import { MdArrowOutward } from 'react-icons/md';

import type { Practitioner } from '@/src/types/practitioners/practitioner.types';

interface PractitionerCardActionsProps {
  practitioner: Practitioner;
}

export default function PractitionerCardActions({
  practitioner,
}: PractitionerCardActionsProps) {
  return (
    <Actions>
      <ContactButton
        href={`tel:${practitioner.phone}`}
        variant="contained"
        fullWidth
      >
        Contacter
      </ContactButton>

      <WebsiteButton
        href={practitioner.website}
        rel="noopener noreferrer"
        variant="outlined"
        aria-label="Visiter le site internet"
      >
        <MdArrowOutward />
      </WebsiteButton>
    </Actions>
  );
}
