// COMPONENTS
import { FAQCategoryHeader, FAQQuestion, FAQCategoryImage } from './components';
// DATA
import type { FAQCategoryData } from '../../data/faq.data';

// STYLES
import {
  FAQCategoryContainer,
  FAQCategoryGrid,
  FAQCategoryContent,
  FAQCategoryQuestions,
} from './FAQCategory.Styles';

interface FAQCategoryProps {
  category: FAQCategoryData;
}

export default function FAQCategory({ category }: FAQCategoryProps) {
  return (
    <FAQCategoryContainer component="article">
      <FAQCategoryGrid>
        <FAQCategoryContent data-category-content>
          <FAQCategoryHeader label={category.label} number={category.number} />

          <FAQCategoryContent
            title={category.title}
            description={category.description}
          />

          <FAQCategoryQuestions data-category-questions>
            {category.questions.map((question, index) => (
              <FAQQuestion
                key={`${category.id}-${index}`}
                index={index + 1}
                question={question.question}
                answer={question.answer}
              />
            ))}
          </FAQCategoryQuestions>
        </FAQCategoryContent>

        <FAQCategoryImage
          image={category.image}
          title={category.title}
          number={category.number}
        />
      </FAQCategoryGrid>
    </FAQCategoryContainer>
  );
}
