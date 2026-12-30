'use client';

import { useRef, useState } from 'react';
import { Container } from '@mui/material';

// COMPONENTS
import FAQCategory from './components/FAQCategory';

// DATAS
import { faqCategories } from './data/faq.data';

// HOOKS
import { useFAQAnimations, useFAQNavigation } from './hooks';
// STYLES
import {
  FAQSectionContainer,
  FAQBackgroundText,
  FAQIntro,
  FAQEyebrow,
  FAQTitleWrapper,
  FAQTitle,
  FAQNavigation,
  FAQCategoryButton,
  FAQCategories,
  FAQCategorySection,
  FAQShowMoreButton,
} from './FAQSection.Styles';

const FAQ_INITIAL_COUNT = 3;

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const categoriesRef = useRef<HTMLDivElement | null>(null);

  // Nombre de catégories actuellement affichées
  const [visibleCount, setVisibleCount] = useState(FAQ_INITIAL_COUNT);

  useFAQAnimations({
    sectionRef,
    titleRef,
    categoriesRef,
  });

  const { scrollToCategory, handleToggleCategories, allCategoriesVisible } =
    useFAQNavigation({
      sectionRef,
      visibleCount,
      setVisibleCount,
    });

  // Catégories visibles selon le nombre sélectionné
  const visibleCategories = faqCategories.slice(0, visibleCount);

  return (
    <FAQSectionContainer ref={sectionRef} component="section">
      <FAQBackgroundText aria-hidden="true">FAQ</FAQBackgroundText>

      <Container maxWidth="lg">
        {/* ======================================================
            INTRODUCTION
        ====================================================== */}

        <FAQIntro>
          <FAQEyebrow>Questions fréquentes</FAQEyebrow>

          <FAQTitleWrapper>
            <FAQTitle ref={titleRef} component="h2">
              Tout savoir.
              <br />
              Avant de partir.
            </FAQTitle>
          </FAQTitleWrapper>
        </FAQIntro>

        {/* ======================================================
            NAVIGATION DES CATÉGORIES
        ====================================================== */}

        <FAQNavigation>
          {faqCategories.map((category) => (
            <FAQCategoryButton
              key={category.id}
              type="button"
              onClick={() => scrollToCategory(category.id)}
            >
              {category.number} {category.label}
            </FAQCategoryButton>
          ))}
        </FAQNavigation>

        {/* ======================================================
            CATÉGORIES FAQ
        ====================================================== */}

        <FAQCategories ref={categoriesRef}>
          {visibleCategories.map((category) => (
            <FAQCategorySection key={category.id} id={`faq-${category.id}`}>
              <FAQCategory category={category} />
            </FAQCategorySection>
          ))}
        </FAQCategories>

        {/* ======================================================
            BOUTON VOIR PLUS / VOIR MOINS
        ====================================================== */}

        {faqCategories.length > FAQ_INITIAL_COUNT && (
          <FAQShowMoreButton
            type="button"
            onClick={handleToggleCategories}
            aria-expanded={allCategoriesVisible}
          >
            {allCategoriesVisible ? 'Voir moins −' : 'Voir plus +'}
          </FAQShowMoreButton>
        )}
      </Container>
    </FAQSectionContainer>
  );
}
