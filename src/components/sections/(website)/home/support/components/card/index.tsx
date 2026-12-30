import { MdOutlineArrowOutward } from 'react-icons/md';
import type { CardData } from '../../data/support.data';

import {
  CardBack,
  CardCta,
  CardCtaArrow,
  CardCtaGroup,
  CardDescription,
  CardFace,
  CardImage,
  CardOverlay,
  CardRoot,
  CardTitle,
} from './Card.Styles';
import { Box } from '@mui/material';

type Props = {
  card: CardData;
  index: number;
  cardRef: (element: HTMLDivElement | null) => void;
};

export default function Card({ card, index, cardRef }: Props) {
  const Icon = card.icon;

  return (
    <CardRoot ref={cardRef}>
      {/* FRONT */}
      <CardFace>
        <CardImage
          src={card.image}
          alt={card.title}
          fill
          sizes="(max-width: 999px) 100vw, 33vw"
          priority={index === 0}
        />

        <CardOverlay />
      </CardFace>

      {/* BACK */}
      <CardBack cardIndex={index}>
        <Box
          sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
            gap: 2,
            boxSizing: 'border-box',
            p: { xs: 3, md: 4 },
          }}
        >
          <Icon size={55} />

          <CardTitle component="h3" gutterBottom>
            {card.title}
          </CardTitle>

          {card.desc && (
            <CardDescription component="p" gutterBottom>
              {card.desc}
            </CardDescription>
          )}

          <CardCtaGroup>
            <CardCta component="span">{card.ctaLabel}</CardCta>
            <CardCtaArrow>
              <MdOutlineArrowOutward size={28} />
            </CardCtaArrow>
          </CardCtaGroup>
        </Box>
      </CardBack>
    </CardRoot>
  );
}
