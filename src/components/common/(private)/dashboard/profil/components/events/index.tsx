'use client';

import { Divider } from '@mui/material';

import {
  MdCalendarMonth,
  MdLocationOn,
  MdArrowForward,
  MdGroups,
  MdFavorite,
  MdAdd,
} from 'react-icons/md';

import eventsDataJson from '@/src/data/events/events.json';

import type { EventsData } from '@/src/types/event/event.types';
import { Link } from '@/i18n/navigation';
import { CardContainer } from '@/src/components/ui/containers';

import { EVENT_CATEGORY_CONFIG } from './constants/eventCategories.constants';

import type { Event } from '@/src/types/event/event.types';

import {
  EventsList,
  EventItem,
  EventHeader,
  EventCategoryChip,
  FeaturedChip,
  EventTitle,
  EventDescription,
  EventInfo,
  EventInfoItem,
  EventInfoText,
  EventFooter,
  EventParticipants,
  EventPrice,
  EventActionButton,
  EventsFooter,
  AllEventsButton,
} from './Events.Styles';

const imgBgCard = '/assets/imgs/(private)/dashboard/profil/bgProfil.jpg';

const eventsData = eventsDataJson as EventsData;

export default function Events() {
  const events: Event[] = eventsData.events.slice(0, 2);

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(date));

  return (
    <CardContainer
      cardMedia={imgBgCard}
      iconButton={MdAdd}
      hrefButton="/create/event"
      titleButtonAdd="Créer un événement"
      iconTitle={MdCalendarMonth}
      title="Mes événements"
    >
      <EventsList divider={<Divider />}>
        {events.map((event) => {
          const category = EVENT_CATEGORY_CONFIG[event.category] ?? {
            label: event.category,
            color: '#52616B',
            background: '#EDF0F2',
          };

          return (
            <EventItem key={event.id}>
              {/* CATEGORY */}
              <EventHeader>
                <EventCategoryChip
                  label={category.label}
                  size="small"
                  categoryColor={category.color}
                  categoryBackground={category.background}
                />

                {event.featured && (
                  <FeaturedChip
                    icon={<MdFavorite size={15} />}
                    label="À découvrir"
                    size="small"
                  />
                )}
              </EventHeader>

              {/* TITLE */}
              <EventTitle>{event.title}</EventTitle>

              {/* DESCRIPTION */}
              <EventDescription variant="body2" color="text.secondary">
                {event.description}
              </EventDescription>

              {/* DATE */}
              <EventInfo>
                <EventInfoItem>
                  <MdCalendarMonth />

                  <EventInfoText>{formatDate(event.date.start)}</EventInfoText>
                </EventInfoItem>

                {/* LOCATION */}
                <EventInfoItem>
                  <MdLocationOn />

                  <EventInfoText color="text.secondary">
                    {event.location.city} ({event.location.postalCode})
                  </EventInfoText>
                </EventInfoItem>
              </EventInfo>

              {/* PARTICIPANTS AND PRICE */}
              <EventFooter>
                <EventParticipants>
                  <MdGroups />

                  <EventInfoText color="text.secondary">
                    {event.participants} participants
                  </EventInfoText>
                </EventParticipants>

                <EventPrice>
                  {event.registration.price === 0
                    ? 'Gratuit'
                    : `${event.registration.price} €`}
                </EventPrice>
              </EventFooter>

              {/* ACTION */}
              <EventActionButton
                variant="outlined"
                endIcon={<MdArrowForward />}
                fullWidth
              >
                Découvrir l&apos;événement
              </EventActionButton>
            </EventItem>
          );
        })}
      </EventsList>

      {/* FOOTER */}
      <EventsFooter>
        <AllEventsButton
          component={Link}
          href="/dashboard/events"
          fullWidth
          endIcon={<MdArrowForward />}
        >
          Voir tous les événements
        </AllEventsButton>
      </EventsFooter>
    </CardContainer>
  );
}
