import { MdArrowOutward } from 'react-icons/md';

// STYLES
import {
  FAQCategoryTitle,
  FAQCategoryDescription,
  FAQCategoryProjectButton,
} from './FAQCategoryContent.Styles';

interface FAQCategoryContentProps {
  title: string;
  description: string;
}

export default function FAQCategoryContent({
  title,
  description,
}: FAQCategoryContentProps) {
  return (
    <>
      <FAQCategoryTitle component="h3">{title}</FAQCategoryTitle>

      <FAQCategoryDescription>{description}</FAQCategoryDescription>

      <FAQCategoryProjectButton type="button">
        Découvrir le projet
        <MdArrowOutward />
      </FAQCategoryProjectButton>
    </>
  );
}
