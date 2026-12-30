import type { IconType } from 'react-icons';
import type { Dispatch, SetStateAction } from 'react';

export type ToggleArray = (
  setter: Dispatch<SetStateAction<string[]>>,
  id: string,
) => void;

export type TodoTaskProps = {
  category: Category;
  subcategoryId: string;
  task: Task;
  expandedTasks: string[];
  setExpandedTasks: Dispatch<SetStateAction<string[]>>;
  toggleArray: ToggleArray;
  toggleTask: (categoryId: string, subcategoryId: string, task: Task) => void;
  toggleSubtask: (
    categoryId: string,
    subcategoryId: string,
    task: Task,
    subtaskId: string,
  ) => void;
};

export type TodoEmptyStateProps = {
  onReset: () => void;
};

export type TodoDashboardProps = {
  categories: Category[];
  total: number;
  completed: number;
  inProgress: number;
  doneSubtasks: number;
  totalSubtasks: number;
  progress: number;
  filter: Filter;
  setFilter: Dispatch<SetStateAction<Filter>>;
  expandedCategories: string[];
  expandedSubcategories: string[];
  setExpandedCategories: Dispatch<SetStateAction<string[]>>;
  setExpandedSubcategories: Dispatch<SetStateAction<string[]>>;
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  onAddTask: () => void;
};

export type TodoCategoryAccordion = (id: string) => void;

export type TodoCategoryCardProps = {
  category: Category;
  expandedCategories: string[];
  expandedSubcategories: string[];
  expandedTasks: string[];

  setExpandedCategories: Dispatch<SetStateAction<string[]>>;
  setExpandedSubcategories: Dispatch<SetStateAction<string[]>>;
  setExpandedTasks: Dispatch<SetStateAction<string[]>>;

  toggleCategoryAccordion: TodoCategoryAccordion;
  toggleSubcategoryAccordion: TodoCategoryAccordion;

  toggleCategory: (category: Category) => void;
  toggleTask: (categoryId: string, subcategoryId: string, task: Task) => void;
  toggleSubtask: (
    categoryId: string,
    subcategoryId: string,
    task: Task,
    subtaskId: string,
  ) => void;
};

export type TodoCategoryListProps = {
  categories: Category[];
} & Omit<TodoCategoryCardProps, 'category'>;

export type TodoSubcategoryProps = {
  category: Category;
  expandedSubcategories: string[];
  expandedTasks: string[];
  setExpandedSubcategories: Dispatch<SetStateAction<string[]>>;

  toggleSubcategoryAccordion: TodoCategoryAccordion;

  toggleTask: TodoCategoryCardProps['toggleTask'];
  toggleSubtask: TodoCategoryCardProps['toggleSubtask'];
};

export type Subtask = {
  id: string;
  title: string;
  completed: boolean;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string;
  completed: boolean;
  subtasks: Subtask[];
};

export type Subcategory = {
  id: string;
  name: string;
  tasks: Task[];
};

export type Category = {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: IconType;
  subcategories: Subcategory[];
};

export type Filter = 'all' | 'todo' | 'progress' | 'completed';
