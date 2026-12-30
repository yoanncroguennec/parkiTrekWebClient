'use client';

import { MdAdd } from 'react-icons/md';

import { Link } from '@/i18n/navigation';

import {
  CardContainerStyled,
  CardBannerStyled,
  CardBannerContentStyled,
  CardBannerActionStyled,
  CardBannerButtonStyled,
  CardBannerTitleStyled,
  CardContentStyled,
  CardBannerTitleTextStyled,
} from './CardContainer.styles';

import type { CardContainerProps } from './CardContainer.types';

export default function CardContainer({
  children,
  cardMedia,
  iconButton: IconButton,
  onClickButton,
  hrefButton,
  titleButtonAdd,
  iconTitle: IconTitle,
  title = 'Illustration',
}: CardContainerProps) {
  return (
    <CardContainerStyled elevation={0}>
      {cardMedia && (
        <CardBannerStyled cardMedia={cardMedia}>
          <CardBannerContentStyled>
            {titleButtonAdd && (
              <CardBannerActionStyled>
                <CardBannerButtonStyled
                  {...(hrefButton
                    ? {
                        component: Link,
                        href: hrefButton,
                      }
                    : {
                        onClick: onClickButton,
                      })}
                  startIcon={
                    IconButton ? <IconButton size={22} /> : <MdAdd size={22} />
                  }
                  variant="contained"
                >
                  {titleButtonAdd}
                </CardBannerButtonStyled>
              </CardBannerActionStyled>
            )}

            <CardBannerTitleStyled>
              {IconTitle && <IconTitle color="white" size={25} />}

              <CardBannerTitleTextStyled variant="h6">
                {title}
              </CardBannerTitleTextStyled>
            </CardBannerTitleStyled>
          </CardBannerContentStyled>
        </CardBannerStyled>
      )}

      <CardContentStyled elevation={1}>{children}</CardContentStyled>
    </CardContainerStyled>
  );
}
