import {
  ContactItem,
  ContactList,
  ContactText,
  LocationIcon,
  PhoneIcon,
  EmailIcon,
} from './PractitionerContact.Styles';

import { MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';

import type { Practitioner } from '@/src/types/practitioners/practitioner.types';

interface PractitionerCardContactProps {
  practitioner: Practitioner;
}

export default function PractitionerCardContact({
  practitioner,
}: PractitionerCardContactProps) {
  return (
    <ContactList>
      <ContactItem>
        <LocationIcon>
          <MdLocationOn />
        </LocationIcon>

        <ContactText variant="body2" color="text.secondary">
          {practitioner.address}, {practitioner.postalCode} {practitioner.city}
        </ContactText>
      </ContactItem>

      <ContactItem>
        <PhoneIcon>
          <MdPhone />
        </PhoneIcon>

        <ContactText variant="body2">{practitioner.phone}</ContactText>
      </ContactItem>

      <ContactItem>
        <EmailIcon>
          <MdEmail />
        </EmailIcon>

        <ContactText variant="body2">{practitioner.email}</ContactText>
      </ContactItem>
    </ContactList>
  );
}
