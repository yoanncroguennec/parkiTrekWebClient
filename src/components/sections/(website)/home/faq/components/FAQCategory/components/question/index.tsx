// HOOKS
import { useFAQAccordionAnimation, useFAQIconHover, useFAQRefs } from './hooks';
// ICONS
import { MdAdd } from 'react-icons/md';

// STYLES
import {
  FAQQuestionAccordion,
  FAQQuestionSummary,
  FAQQuestionHeader,
  FAQQuestionNumber,
  FAQQuestionText,
  FAQQuestionIcon,
  FAQQuestionLineContainer,
  FAQQuestionLine,
  FAQQuestionDetails,
  FAQQuestionAnswerWrapper,
  FAQQuestionAnswerText,
} from './FAQQuestion.Styles';

interface FAQQuestionProps {
  index: number;
  question: string;
  answer: string;
}

export default function FAQQuestion({
  index,
  question,
  answer,
}: FAQQuestionProps) {
  const { iconRef, lineRef, answerRef } = useFAQRefs();

  const { handleChange } = useFAQAccordionAnimation({
    iconRef,
    lineRef,
    answerRef,
  });

  const { handleMouseEnter, handleMouseLeave } = useFAQIconHover({
    iconRef,
  });

  return (
    <FAQQuestionAccordion disableGutters elevation={0} onChange={handleChange}>
      <FAQQuestionSummary
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        expandIcon={
          <FAQQuestionIcon ref={iconRef}>
            <MdAdd />
          </FAQQuestionIcon>
        }
      >
        <FAQQuestionHeader>
          <FAQQuestionNumber>
            {String(index).padStart(2, '0')}
          </FAQQuestionNumber>

          <FAQQuestionText>{question}</FAQQuestionText>
        </FAQQuestionHeader>
      </FAQQuestionSummary>

      {/* LIGNE ANIMÉE */}

      <FAQQuestionLineContainer>
        <FAQQuestionLine ref={lineRef} />
      </FAQQuestionLineContainer>

      {/* RÉPONSE */}

      <FAQQuestionDetails>
        <FAQQuestionAnswerWrapper ref={answerRef}>
          <FAQQuestionAnswerText>{answer}</FAQQuestionAnswerText>
        </FAQQuestionAnswerWrapper>
      </FAQQuestionDetails>
    </FAQQuestionAccordion>
  );
}
