'use client';

import { RefObject, useRef } from 'react';
// COMPONENTS
import {
  ActivitiesScreen,
  HomeScreen,
  Notifications,
  PhoneFrame,
} from './components';
// HOOKS
import { usePushNotificationsAnimation } from './hooks/usePushNotificationsAnimation';
// DATAS
import { pushNotifications } from './data/appPhones.data';
// STYLES
import {
  PhonesContainer,
  SecondaryPhone,
  MainPhone,
  NotificationsLayer,
} from './AppPhones.Styles';

interface AppPhonesProps {
  mainPhoneRef: RefObject<HTMLDivElement | null>;
  secondaryPhoneRef: RefObject<HTMLDivElement | null>;
}

export default function AppPhones({
  mainPhoneRef,
  secondaryPhoneRef,
}: AppPhonesProps) {
  const notificationsRef = useRef<HTMLDivElement>(null);

  usePushNotificationsAnimation(notificationsRef);

  return (
    <PhonesContainer>
      {/* TÉLÉPHONE SECONDAIRE */}
      <SecondaryPhone ref={secondaryPhoneRef}>
        <PhoneFrame>
          <ActivitiesScreen />
        </PhoneFrame>
      </SecondaryPhone>

      {/* TÉLÉPHONE PRINCIPAL */}
      <MainPhone ref={mainPhoneRef}>
        <NotificationsLayer ref={notificationsRef}>
          {pushNotifications.map((item) => (
            <Notifications key={item.title} item={item} />
          ))}
        </NotificationsLayer>

        <PhoneFrame>
          <HomeScreen />
        </PhoneFrame>
      </MainPhone>
    </PhonesContainer>
  );
}
