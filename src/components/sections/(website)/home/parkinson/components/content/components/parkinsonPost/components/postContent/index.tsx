import type { RefObject } from 'react';

// ICONS
import { MdArrowOutward } from 'react-icons/md';

// STYLES
import {
  PostArrow,
  PostContentContainer,
  PostFooter,
  PostFooterText,
  PostTitle,
  TitleLine,
} from './PostContent.Styles';

const TITLE_LINES = [
  'COMPRENDRE',
  'LA MALADIE',
  '&',
  'SE FAIRE',
  'ACCOMPAGNER',
];

interface PostContentProps {
  titleRef: RefObject<HTMLDivElement | null>;
}

export default function PostContent({ titleRef }: PostContentProps) {
  return (
    <PostContentContainer>
      {/* TITLE */}
      <PostTitle ref={titleRef}>
        {TITLE_LINES.map((line, index) => (
          <TitleLine
            key={`${line}-${index}`}
            component="div"
            indented={index >= 2}
          >
            {line}
          </TitleLine>
        ))}
      </PostTitle>

      {/* FOOTER */}
      <PostFooter>
        <PostFooterText component="p">
          Il n&apos;est pas nécessaire d&apos;aller vite.
          <br />
          <br />
          Il faut simplement continuer d&apos;avancer.
        </PostFooterText>

        <PostArrow component="span" aria-label="Continuer">
          <MdArrowOutward />
        </PostArrow>
      </PostFooter>
    </PostContentContainer>
  );
}
