import {
  FAQCategoryLabelRow,
  FAQCategoryLabel,
  FAQCategoryLabelLine,
  FAQCategoryNumber,
} from './FAQCategoryHeader.Styles';

interface FAQCategoryHeaderProps {
  label: string;
  number: string;
}

export default function FAQCategoryHeader({
  label,
  number,
}: FAQCategoryHeaderProps) {
  return (
    <FAQCategoryLabelRow>
      <FAQCategoryLabel>{label}</FAQCategoryLabel>

      <FAQCategoryLabelLine />

      <FAQCategoryNumber data-category-number>{number}</FAQCategoryNumber>
    </FAQCategoryLabelRow>
  );
}
