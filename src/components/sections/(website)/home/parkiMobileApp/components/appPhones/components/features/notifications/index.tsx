// DATAS
import type { PushNotificationsData } from '../../../data/appPhones.data';
// STYLES
import {
  Content,
  Description,
  IconWrapper,
  NotificationContainer,
  Text,
  Title,
} from './Notifications.Styles';

interface NotificationsProps {
  item: PushNotificationsData;
}

export default function Notifications({ item }: NotificationsProps) {
  const Icon = item.icon;

  return (
    <NotificationContainer className="parki-floating-card">
      <Content>
        <IconWrapper notificationColor={item.color}>
          <Icon />
        </IconWrapper>

        <Text>
          <Title component="h3">{item.title}</Title>

          {item.text && <Description component="p">{item.text}</Description>}
        </Text>
      </Content>
    </NotificationContainer>
  );
}
