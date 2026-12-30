import {
  Box,
  Checkbox,
  Chip,
  Collapse,
  IconButton,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { FiChevronDown } from 'react-icons/fi';

import TodoSubcategory from './todoSubcategory';
import type { TodoCategoryCardProps } from '@/src/app/[locale]/(private)/dashboard/todolist/types';

export default function TodoCategoryCard({
  category,
  expandedCategories,
  expandedSubcategories,
  expandedTasks,
  setExpandedCategories,
  setExpandedSubcategories,
  toggleCategoryAccordion,
  toggleSubcategoryAccordion,
  toggleCategory,
  toggleTask,
  toggleSubtask,
}: TodoCategoryCardProps) {
  const Icon = category.icon;

  const tasks = category.subcategories.flatMap((sub) => sub.tasks);
  const completed = tasks.filter((task) => task.completed).length;
  const progress = tasks.length ? (completed / tasks.length) * 100 : 0;

  const isExpanded = expandedCategories.includes(category.id);
  const allDone = tasks.length > 0 && completed === tasks.length;

  return (
    <Paper
      elevation={0}
      sx={{
        border: '1px solid #E8ECE5',
        borderRadius: '18px',
        overflow: 'hidden',
        bgcolor: '#FFFFFF',
        transition: 'all .3s ease',
        '&:hover': {
          borderColor: `${category.color}70`,
          boxShadow: '0 8px 25px #193A3008',
        },
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        spacing={1.5}
        px={{ xs: 1.5, md: 2.5 }}
        py={2}
      >
        <Checkbox
          checked={allDone}
          indeterminate={completed > 0 && !allDone}
          onChange={() => toggleCategory(category)}
          sx={{
            color: category.color,
            p: 0.5,
            '&.Mui-checked, &.MuiCheckbox-indeterminate': {
              color: category.color,
            },
          }}
        />

        <Box
          sx={{
            width: 43,
            height: 43,
            flexShrink: 0,
            borderRadius: '14px',
            bgcolor: `${category.color}16`,
            color: category.color,
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <Icon size={20} />
        </Box>

        <Box flex={1} minWidth={0}>
          <Typography fontSize={13} fontWeight={750} color="#263D32">
            {category.name}
          </Typography>

          <Typography fontSize={10} color="text.secondary" mt={0.3}>
            {category.description}
          </Typography>
        </Box>

        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Box
            sx={{
              width: { xs: 45, sm: 75 },
              display: { xs: 'none', sm: 'block' },
            }}
          >
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 4,
                borderRadius: 5,
                bgcolor: '#EEF0EB',
                '& .MuiLinearProgress-bar': {
                  bgcolor: category.color,
                  borderRadius: 5,
                },
              }}
            />
          </Box>

          <Chip
            size="small"
            label={`${completed}/${tasks.length}`}
            sx={{
              height: 23,
              fontSize: 10,
              fontWeight: 750,
              bgcolor: allDone ? '#E8F1E5' : '#F2F3EF',
              color: allDone ? '#50774F' : '#7D887F',
            }}
          />
          <IconButton
            size="small"
            onClick={() => toggleCategoryAccordion(category.id)}
            sx={{
              color: '#75847B',
              transition: 'transform .25s',
              transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
            }}
          >
            <FiChevronDown size={18} />
          </IconButton>
        </Stack>
      </Stack>

      <Collapse in={isExpanded}>
        <Box
          sx={{
            borderTop: '1px solid #F0F2ED',
            px: { xs: 1.5, md: 3 },
            py: 1.5,
            bgcolor: '#FCFDFB',
          }}
        >
          <TodoSubcategory
            category={category}
            expandedSubcategories={expandedSubcategories}
            expandedTasks={expandedTasks}
            setExpandedSubcategories={setExpandedSubcategories}
            toggleSubcategoryAccordion={toggleSubcategoryAccordion}
            toggleTask={toggleTask}
            toggleSubtask={toggleSubtask}
          />
        </Box>
      </Collapse>

      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 3,
          bgcolor: '#F2F4F0',
          '& .MuiLinearProgress-bar': {
            bgcolor: category.color,
          },
        }}
      />
    </Paper>
  );
}
