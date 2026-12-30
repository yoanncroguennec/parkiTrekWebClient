import type { ReactNode } from 'react';
import type { IconType } from 'react-icons';

export interface CardContainerProps {
  children: ReactNode;

  cardMedia?: string;

  iconButton?: IconType;
  titleButtonAdd?: string;

  // Navigation
  hrefButton?: string;

  // Action
  onClickButton?: () => void;

  iconTitle?: IconType;
  title?: string;
}
