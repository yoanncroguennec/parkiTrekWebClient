'use client';
// ICONS
import { MdCheckCircle } from 'react-icons/md';
// STYLES
import {
  ActivityContainer,
  ActivityHeader,
  ActivityIcon,
  ActivityContent,
  ActivityTitle,
  ActivitySubtitle,
  ActivityTag,
  ActivityDetails,
  ActivityDetail,
} from './ActivityItem.Styles';
import type { IconType } from 'react-icons';

type Props = {
  title: string;
  subtitle: string;
  Icon: IconType;
  tag: string;
};

export default function ActivityItem({ title, subtitle, Icon, tag }: Props) {
  return (
    <ActivityContainer>
      {/* =================================================
          HEADER
      ================================================= */}

      <ActivityHeader>
        {/* ICON */}

        <ActivityIcon>
          <Icon />
        </ActivityIcon>

        {/* TEXT */}

        <ActivityContent>
          <ActivityTitle>{title}</ActivityTitle>

          <ActivitySubtitle>{subtitle}</ActivitySubtitle>
        </ActivityContent>

        {/* TAG */}

        <ActivityTag label={tag} size="small" />
      </ActivityHeader>

      {/* =================================================
          DETAILS
      ================================================= */}

      <ActivityDetails>
        <ActivityDetail>
          <MdCheckCircle size={9} color="#72C889" />
          Activité adaptée aux capacités
        </ActivityDetail>

        <ActivityDetail>
          <MdCheckCircle size={9} color="#72C889" />
          Progression personnalisée
        </ActivityDetail>
      </ActivityDetails>
    </ActivityContainer>
  );
}
