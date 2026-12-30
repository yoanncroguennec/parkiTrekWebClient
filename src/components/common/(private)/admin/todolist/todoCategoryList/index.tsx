import { Stack } from '@mui/material';
import TodoCategoryCard from './todoCategoryCard';
import type { TodoCategoryListProps } from '@/src/app/[locale]/(private)/dashboard/todolist/types';

export default function TodoCategoryList({
  categories,
  ...props
}: TodoCategoryListProps) {
  return (
    <Stack spacing={1.5}>
      {categories.map((category) => (
        <TodoCategoryCard key={category.id} category={category} {...props} />
      ))}
    </Stack>
  );
}
