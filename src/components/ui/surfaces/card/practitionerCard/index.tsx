import { MdAccessTime, MdCalendarMonth } from 'react-icons/md';

import type { Practitioner } from '@/src/types/practitioners/practitioner.types';

import {
  StyledCard,
  CardContent,
  Description,
  CardDivider,
  OpeningHours,
  OpeningHoursText,
  Appointment,
} from './PractitionerCard.Styles';

import {
  PractitionerCardHeader,
  PractitionerCardContact,
  PractitionerCardActions,
} from './components';

interface PractitionerCardProps {
  practitioner: Practitioner;
}

export default function PractitionerCard({
  practitioner,
}: PractitionerCardProps) {
  const today = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
  }).format(new Date());

  const todayOpening = practitioner.openingHours.find(
    (hour) => hour.day.toLowerCase() === today,
  );

  return (
    <StyledCard elevation={0}>
      <CardContent spacing={2}>
        <PractitionerCardHeader practitioner={practitioner} />

        <Description variant="body2" color="text.secondary">
          {practitioner.description}
        </Description>

        <CardDivider />

        <PractitionerCardContact practitioner={practitioner} />

        <OpeningHours>
          <MdAccessTime />

          <OpeningHoursText variant="body2">
            {todayOpening?.isOpen
              ? `Aujourd'hui : ${todayOpening.open} – ${todayOpening.close}`
              : 'Fermé aujourd’hui'}
          </OpeningHoursText>
        </OpeningHours>

        <PractitionerCardActions practitioner={practitioner} />

        <Appointment variant="caption" color="text.secondary">
          <MdCalendarMonth />

          {practitioner.appointmentRequired
            ? 'Sur rendez-vous'
            : 'Sans rendez-vous'}
        </Appointment>
      </CardContent>
    </StyledCard>
  );
}
