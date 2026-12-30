'use client';

import { Box, Typography } from '@mui/material';

// STYLES
import {
  ContactDescription,
  ContactTitleContainer,
  ContactTitleLineWrapper,
  ContactTitleLine,
  ContactHandwrittenNote,
  ContactHandwrittenText,
  ContactHandwrittenCurve,
} from './ContactIntro.Styles';

export default function ContactIntro() {
  return (
    <Box>
      {/* TITRE */}

      <ContactTitleContainer>
        <Typography
          id="contact-title"
          component="h1"
          aria-label="Les plus beaux chemin sont ceux que l'on partage."
          variant="inherit"
        >
          {['Les plus beaux chemin', "sont ceux que l'on partage."].map(
            (line, index) => (
              <ContactTitleLineWrapper key={line}>
                <ContactTitleLine
                  component="span"
                  data-line={index}
                  $accent={index === 1}
                >
                  {line}
                </ContactTitleLine>
              </ContactTitleLineWrapper>
            ),
          )}
        </Typography>
      </ContactTitleContainer>

      {/* DESCRIPTION */}

      <ContactDescription>
        Une rencontre, une idée, une question, un partennariat ou sponsor, un
        élan de solidarité.
        <br />
        Et si nos chemins se croisaient pour faire avancer la lutte contre
        Parkinson ?
      </ContactDescription>

      {/* NOTE MANUSCRITE */}

      <ContactHandwrittenNote>
        <ContactHandwrittenText>
          Une question ?
          <br />
          Une idée ?
          <br />
          Envie de collaborer ?
        </ContactHandwrittenText>

        <ContactHandwrittenCurve />
      </ContactHandwrittenNote>
    </Box>
  );
}
