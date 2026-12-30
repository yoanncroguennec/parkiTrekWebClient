'use client';

import type { IconType } from 'react-icons';
import { MdArrowOutward } from 'react-icons/md';

import {
  JourneyCardContainer,
  IconWrapper,
  Category,
  Title,
  Description,
  Action,
} from './Card.Styles';

interface JourneyCardProps {
  category: string;
  title: string;
  description: string;
  icon: IconType;
}

export default function JourneyCard({
  category,
  title,
  description,
  icon: Icon,
}: JourneyCardProps) {
  return (
    <JourneyCardContainer className="timeline-content">
      <IconWrapper>
        <Icon size={25} />
      </IconWrapper>

      <Category>{category}</Category>

      <Title component="h3">{title}</Title>

      <Description component="p">{description}</Description>

      <Action spacing={1}>
        DÉCOUVRIR
        <MdArrowOutward size={16} />
      </Action>
    </JourneyCardContainer>
  );
}
