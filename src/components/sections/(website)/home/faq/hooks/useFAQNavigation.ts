'use client';

import type { Dispatch, RefObject, SetStateAction } from 'react';

// DATAS
import { faqCategories } from '../data/faq.data';

interface UseFAQNavigationProps {
  sectionRef: RefObject<HTMLElement | null>;
  visibleCount: number;
  setVisibleCount: Dispatch<SetStateAction<number>>;
}

const FAQ_INITIAL_COUNT = 3;
const FAQ_INCREMENT = 3;

export function useFAQNavigation({
  sectionRef,
  visibleCount,
  setVisibleCount,
}: UseFAQNavigationProps) {
  // ============================================================
  // ÉTAT DE L'AFFICHAGE
  // ============================================================

  const allCategoriesVisible = visibleCount >= faqCategories.length;

  // ============================================================
  // NAVIGATION VERS UNE CATÉGORIE
  // ============================================================

  function scrollToCategory(id: string) {
    const categoryIndex = faqCategories.findIndex(
      (category) => category.id === id,
    );

    if (categoryIndex === -1) {
      return;
    }

    // Afficher la catégorie sélectionnée si elle est masquée.
    if (categoryIndex >= visibleCount) {
      const nextVisibleCount = Math.min(
        Math.ceil((categoryIndex + 1) / FAQ_INCREMENT) * FAQ_INCREMENT,
        faqCategories.length,
      );

      setVisibleCount(nextVisibleCount);
    }

    // Attendre le rendu React avant de défiler.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const element = document.getElementById(`faq-${id}`);

        if (!element) {
          return;
        }

        const offset = 100;

        const top =
          element.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({
          top,
          behavior: 'smooth',
        });
      });
    });
  }

  // ============================================================
  // AFFICHER PLUS / AFFICHER MOINS
  // ============================================================

  function handleToggleCategories() {
    if (allCategoriesVisible) {
      // Revenir aux 3 premières catégories.
      setVisibleCount(FAQ_INITIAL_COUNT);

      // Remonter au début de la section FAQ.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const element = sectionRef.current;

          if (!element) {
            return;
          }

          const top = element.getBoundingClientRect().top + window.scrollY;

          window.scrollTo({
            top,
            behavior: 'smooth',
          });
        });
      });

      return;
    }

    // Afficher les 3 catégories suivantes.
    setVisibleCount((previousCount) =>
      Math.min(previousCount + FAQ_INCREMENT, faqCategories.length),
    );
  }

  return {
    scrollToCategory,
    handleToggleCategories,
    allCategoriesVisible,
  };
}
