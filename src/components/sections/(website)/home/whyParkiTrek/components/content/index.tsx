// DATAS
import { highlightedWords } from './data/Content.data';
// ICONS
import { MdArrowOutward } from 'react-icons/md';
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
  HighlightedWord,
} from './Content.Styles';
import { PrimaryButton } from '@/src/components/ui';

export default function Content() {
  function handleOnHistory() {
    console.log('Histoire');
  }

  return (
    <ContentRoot>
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
        <LabelContainer component="div" className="content-label">
          <LabelLine />
          <LabelText>UN PROJET. UN COMBAT.</LabelText>
        </LabelContainer>

        {/* TITRE */}
        <ContentTitle component="h2" className="content-title">
          POURQUOI
          <br />
          PARKI TREK ?
        </ContentTitle>

        {/* PARAGRAPHE 1 */}
        <ContentParagraph
          component="p"
          paragraphSpacing
          className="content-paragraph"
        >
          Parce que Parkinson ne se résume pas à un diagnostic.
          <br />
          <br />
          Derrière la maladie, il y a des personnes, des projets, des envies,
          des combats et encore énormément de choses à vivre.
        </ContentParagraph>

        {/* PARAGRAPHE 2 */}
        <ContentParagraph component="p" className="content-paragraph">
          Parki Trek est né de cette volonté :
          <br />
          {highlightedWords.map(({ word, separator }) => (
            <span key={word}>
              <HighlightedWord className="content-highlighted-word">
                {word}
              </HighlightedWord>
              {separator}
            </span>
          ))}
        </ContentParagraph>

        {/* BOUTON */}
        <div className="content-button">
          <PrimaryButton
            buttons={[
              {
                active: true,
                endIcon: MdArrowOutward,
                onClick: handleOnHistory,
                text: 'Découvrir mon histoire',
                variant: 'contained',
                background: 'linear-gradient(90deg, #22c55e, #84cc16)',
                boxShadow: '0 15px 35px rgba(34,197,94,.35)',
                backgroundHover: 'linear-gradient(90deg, #22c55e, #84cc16)',
              },
            ]}
          />
        </div>
      </ContentBody>
    </ContentRoot>
  );
}
