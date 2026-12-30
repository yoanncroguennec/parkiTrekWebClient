'use client';

import { MdArrowOutward } from 'react-icons/md';

// HOOKS
import { useFAQCategoryImageAnimation } from './hooks/useFAQCategoryImageAnimation';

// STYLES
import {
  FAQCategoryImageContainer,
  FAQCategoryImage as FAQCategoryImageElement,
  FAQCategoryImageOverlay,
  FAQCategoryImageLabel,
  FAQCategoryImageArrow,
  FAQCategoryImageFooter,
  FAQCategoryImageFooterLabel,
  FAQCategoryImageFooterNumber,
} from './FAQCategoryImage.Styles';

interface FAQCategoryImageProps {
  image: string;
  title: string;
  number: string;
}

export default function FAQCategoryImage({
  image,
  title,
  number,
}: FAQCategoryImageProps) {
  const {
    imageRef,
    imageInnerRef,
    arrowRef,
    handleMouseEnter,
    handleMouseLeave,
  } = useFAQCategoryImageAnimation();

  return (
    <FAQCategoryImageContainer
      ref={imageRef}
      data-category-image
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <FAQCategoryImageElement ref={imageInnerRef} src={image} alt={title} />

      <FAQCategoryImageOverlay />

      <FAQCategoryImageLabel>Exploration</FAQCategoryImageLabel>

      <FAQCategoryImageArrow ref={arrowRef}>
        <MdArrowOutward />
      </FAQCategoryImageArrow>

      <FAQCategoryImageFooter>
        <FAQCategoryImageFooterLabel>Parki Trek</FAQCategoryImageFooterLabel>

        <FAQCategoryImageFooterNumber>{number}</FAQCategoryImageFooterNumber>
      </FAQCategoryImageFooter>
    </FAQCategoryImageContainer>
  );
}
