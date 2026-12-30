'use client';

import { useRef } from 'react';
// COMPONENTS
import ParkinsonPost from './components/parkinsonPost';
// HOOKS
import { useContentAnimations } from './hooks/useContentAnimations';
// STYLES
import {
  ContentRoot,
  ContentBody,
  FloatingQuote,
  FloatingQuoteText,
  LabelContainer,
  LabelLine,
  LabelText,
  ContentTitle,
  ContentParagraph,
} from './Content.Styles';

export default function Content() {
  const containerRef = useRef<HTMLDivElement>(null);

  useContentAnimations({ containerRef });

  return (
    <ContentRoot component="section" ref={containerRef}>
      {/* CITATION FLOTTANTE */}
      <FloatingQuote className="content-quote">
        <FloatingQuoteText component="blockquote">
          « Transformer
          <br />
          une épreuve
          <br />
          en aventure
          <br />
          collective. »
        </FloatingQuoteText>
      </FloatingQuote>

      {/* CONTENU */}
      <ContentBody component="div">
        {/* LABEL */}
        <LabelContainer className="content-label" component="div">
          <LabelLine />
          <LabelText component="p">LE REGARD SUR LA MALADIE.</LabelText>
        </LabelContainer>

        {/* TITLE */}
        <ContentTitle component="h2" className="content-title">
          PARKINSON
          <br />
          NE DOIT PAS
          <br />
          ÊTRE UNE FIN.
        </ContentTitle>

        {/* PARAGRAPH 1 */}
        <ContentParagraph
          component="p"
          paragraphSpacing
          className="content-paragraph"
        >
          Parkinson est une maladie neurologique et neurodégénérative qui peut
          bouleverser le quotidien.
          <br />
          <br />
          Mais derrière les symptômes, il y a toujours une personne avec ses
          rêves, ses projets et son envie d&apos;avancer.
        </ContentParagraph>
      </ContentBody>

      <ParkinsonPost />
    </ContentRoot>
  );
}
