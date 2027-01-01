import { Box, Stack } from '@mui/material';

import {
  Filters,
  Header,
  Hero,
  QuickStats,
  Toolbar,
} from '@/src/components/common/(private)/admin/todolist/todoDashboard/components';
import { TodoDashboardProps } from '@/src/app/[locale]/(private)/dashboard/todolist/types';

export default function TodoDashboard({
  categories,
  total,
  completed,
  inProgress,
  doneSubtasks,
  totalSubtasks,
  progress,
  filter,
  setFilter,
  expandedCategories,
  expandedSubcategories,
  setExpandedCategories,
  setExpandedSubcategories,
  search,
  setSearch,
  onAddTask,
}: TodoDashboardProps) {
  return (
    <>
      <Header />

      <Stack spacing={2} sx={{ flexDirection: { xs: 'column', lg: 'row' }, width: "100%" }}>
        <Hero progress={progress} total={total} completed={completed} />

        <QuickStats
          categories={categories}
          total={total}
          completed={completed}
          inProgress={inProgress}
          doneSubtasks={doneSubtasks}
          totalSubtasks={totalSubtasks}
        />
      </Stack>

      <Stack
    sx={{
          flexDirection: { xs: 'column', md: 'row' },
        alignItems: { xs: 'stretch', md: 'center' },
        justifyContent: "space-between",
        gap: 2,
        marginBottom: 3,
    }}
      >
        <Filters filter={filter} setFilter={setFilter} />

        <Toolbar
          categories={categories}
          expandedCategories={expandedCategories}
          expandedSubcategories={expandedSubcategories}
          setExpandedCategories={setExpandedCategories}
          setExpandedSubcategories={setExpandedSubcategories}
          search={search}
          setSearch={setSearch}
          onAddTask={onAddTask}
        />
      </Stack>
    </>
  );
}
