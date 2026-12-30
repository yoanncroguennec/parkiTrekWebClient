'use client';

import { useMemo, useState } from 'react';
import { Box } from '@mui/material';
import { Category, Filter, Task } from './types';
import { initialCategories } from './data/index.data';
import {
  TodoCategoryList,
  TodoDashboard,
  TodoEmptyState,
} from '@/src/components/common/(private)/admin/todolist';

export default function ParkiTrekTodo() {
  // --------------------------------------------------
  // STATES
  // --------------------------------------------------

  const [categories, setCategories] = useState<Category[]>(initialCategories);

  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    'branding',
    'website',
  ]);

  const [expandedSubcategories, setExpandedSubcategories] = useState<string[]>([
    'branding-visual',
    'web-pages',
  ]);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  // --------------------------------------------------
  // HELPERS
  // --------------------------------------------------

  const getTasks = (category: Category) =>
    category.subcategories.flatMap((sub) => sub.tasks);

  const getStatus = (task: Task): Filter => {
    if (task.completed) return 'completed';

    const done = task.subtasks.filter((sub) => sub.completed).length;

    return done > 0 ? 'progress' : 'todo';
  };

  // ACCORDION CATEGORIES
  const toggleCategoryAccordion = (id: string) => {
    setExpandedCategories((prev) => (prev.includes(id) ? [] : [id]));
  };

  // ACCORDION SUBCATEGORIES
  const toggleSubcategoryAccordion = (id: string) => {
    setExpandedSubcategories((prev) => (prev.includes(id) ? [] : [id]));
  };
  // --------------------------------------------------
  // GLOBAL STATS
  // --------------------------------------------------

  const allTasks = useMemo(() => categories.flatMap(getTasks), [categories]);

  const total = allTasks.length;

  const completed = allTasks.filter((task) => task.completed).length;

  const inProgress = allTasks.filter(
    (task) => getStatus(task) === 'progress',
  ).length;

  const progress = total ? (completed / total) * 100 : 0;

  const totalSubtasks = allTasks.reduce(
    (sum, task) => sum + task.subtasks.length,
    0,
  );

  const doneSubtasks = allTasks.reduce(
    (sum, task) => sum + task.subtasks.filter((sub) => sub.completed).length,
    0,
  );

  // --------------------------------------------------
  // UPDATE TASK
  // --------------------------------------------------

  const updateTask = (
    categoryId: string,
    subcategoryId: string,
    taskId: string,
    updater: (task: Task) => Task,
  ) => {
    setCategories((prev) =>
      prev.map((category) =>
        category.id !== categoryId
          ? category
          : {
              ...category,
              subcategories: category.subcategories.map((sub) =>
                sub.id !== subcategoryId
                  ? sub
                  : {
                      ...sub,
                      tasks: sub.tasks.map((task) =>
                        task.id === taskId ? updater(task) : task,
                      ),
                    },
              ),
            },
      ),
    );
  };

  // --------------------------------------------------
  // TOGGLE TASK
  // --------------------------------------------------

  const toggleTask = (
    categoryId: string,
    subcategoryId: string,
    task: Task,
  ) => {
    const next = !task.completed;

    updateTask(categoryId, subcategoryId, task.id, (current) => ({
      ...current,
      completed: next,
      subtasks: current.subtasks.map((sub) => ({
        ...sub,
        completed: next,
      })),
    }));
  };

  // --------------------------------------------------
  // TOGGLE SUBTASK
  // --------------------------------------------------

  const toggleSubtask = (
    categoryId: string,
    subcategoryId: string,
    task: Task,
    subtaskId: string,
  ) => {
    updateTask(categoryId, subcategoryId, task.id, (current) => {
      const subtasks = current.subtasks.map((sub) =>
        sub.id === subtaskId ? { ...sub, completed: !sub.completed } : sub,
      );

      return {
        ...current,
        subtasks,
        completed:
          subtasks.length > 0 && subtasks.every((sub) => sub.completed),
      };
    });
  };

  // --------------------------------------------------
  // TOGGLE CATEGORY
  // --------------------------------------------------

  const toggleCategory = (category: Category) => {
    const tasks = getTasks(category);

    const allDone = tasks.length > 0 && tasks.every((task) => task.completed);

    const next = !allDone;

    setCategories((prev) =>
      prev.map((item) =>
        item.id !== category.id
          ? item
          : {
              ...item,
              subcategories: item.subcategories.map((sub) => ({
                ...sub,
                tasks: sub.tasks.map((task) => ({
                  ...task,
                  completed: next,
                  subtasks: task.subtasks.map((st) => ({
                    ...st,
                    completed: next,
                  })),
                })),
              })),
            },
      ),
    );
  };

  // --------------------------------------------------
  // FILTERS
  // --------------------------------------------------

  const filteredCategories = useMemo(() => {
    return categories
      .map((category) => ({
        ...category,
        subcategories: category.subcategories
          .map((sub) => ({
            ...sub,
            tasks: sub.tasks.filter((task) => {
              const matchesSearch =
                `${task.title} ${task.description} ${sub.name} ${category.name}`
                  .toLowerCase()
                  .includes(search.toLowerCase());

              const matchesFilter =
                filter === 'all' || getStatus(task) === filter;

              return matchesSearch && matchesFilter;
            }),
          }))
          .filter((sub) => sub.tasks.length > 0),
      }))
      .filter((category) => category.subcategories.length > 0);
  }, [categories, search, filter]);

  // --------------------------------------------------
  // ACTIONS
  // --------------------------------------------------

  const handleAddTask = () => {
    // À connecter à ton formulaire de création de tâche.
  };

  const handleResetFilters = () => {
    setSearch('');
    setFilter('all');
  };
  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#F5F6F1',
        color: '#203A30',
        px: { xs: 2, md: 5, lg: 7 },
        py: { xs: 3, md: 5 },
        fontFamily: 'inherit',
      }}
    >
      <Box sx={{ margin: "0 auto", }}>
        <TodoDashboard
          categories={categories}
          total={total}
          completed={completed}
          inProgress={inProgress}
          doneSubtasks={doneSubtasks}
          totalSubtasks={totalSubtasks}
          progress={progress}
          filter={filter}
          setFilter={setFilter}
          expandedCategories={expandedCategories}
          expandedSubcategories={expandedSubcategories}
          setExpandedCategories={setExpandedCategories}
          setExpandedSubcategories={setExpandedSubcategories}
          search={search}
          setSearch={setSearch}
          onAddTask={handleAddTask}
        />

        {/* CATEGORY LIST */}
        {filteredCategories.length > 0 ? (
          <TodoCategoryList
            categories={filteredCategories}
            expandedCategories={expandedCategories}
            expandedSubcategories={expandedSubcategories}
            expandedTasks={[]}
            setExpandedCategories={setExpandedCategories}
            setExpandedSubcategories={setExpandedSubcategories}
            setExpandedTasks={() => {}}
            toggleCategoryAccordion={toggleCategoryAccordion}
            toggleSubcategoryAccordion={toggleSubcategoryAccordion}
            toggleCategory={toggleCategory}
            toggleTask={toggleTask}
            toggleSubtask={toggleSubtask}
          />
        ) : (
          <TodoEmptyState onReset={handleResetFilters} />
        )}
      </Box>
    </Box>
  );
}
