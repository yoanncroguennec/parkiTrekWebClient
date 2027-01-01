import { useState } from 'react';
import {
  Box,
  Checkbox,
  Chip,
  Collapse,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { FiChevronDown, FiChevronRight } from 'react-icons/fi';
import TodoSubtaskList from './todoSubtaskList';
import type {
  Category,
  Filter,
  Task,
} from '@/src/app/[locale]/(private)/dashboard/todolist/types';

type Props = {
  category: Category;
  subcategoryId: string;
  task: Task;
  onToggleTask: () => void;
  onToggleSubtask: (subtaskId: string) => void;
};

const priorityLabels = {
  low: 'Basse',
  medium: 'Moyenne',
  high: 'Haute',
  urgent: 'Urgente',
};

const priorityColors = {
  low: '#81938A',
  medium: '#B38D50',
  high: '#C47D62',
  urgent: '#C65B57',
};

const getStatus = (task: Task): Filter => {
  if (task.completed) return 'completed';

  return task.subtasks.some((subtask) => subtask.completed)
    ? 'progress'
    : 'todo';
};

export default function TodoTask({
  category,
  subcategoryId,
  task,
  onToggleTask,
  onToggleSubtask,
}: Props) {
  const [isExpanded, setIsExpanded] = useState(false);

  const status = getStatus(task);
  const priorityColor = priorityColors[task.priority];

  return (
    <Box
      sx={{
        bgcolor: '#FFFFFF',
        border: '1px solid #EFF1EC',
        borderRadius: '12px',
        overflow: 'hidden',
      }}
    >
      <Stack spacing={1} sx={{ alignItems: "center", flexDirection: "row", }}>
        <Checkbox
          size="small"
          checked={task.completed}
          indeterminate={status === 'progress'}
          onChange={onToggleTask}
          sx={{
            color: category.color,
            p: 0.4,
            '&.Mui-checked, &.MuiCheckbox-indeterminate': {
              color: category.color,
            },
          }}
        />

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            sx={{
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? '#A0AAA2' : '#34473C',
              fontSize: 12, fontWeight: 650,
            }}
          >
            {task.title}
          </Typography>

          <Typography color="text.secondary" sx={{ fontSize: 12, }}>
            {task.description}
          </Typography>
        </Box>

        <Chip
          size="small"
          label={priorityLabels[task.priority]}
          sx={{
            display: { xs: 'none', sm: 'flex' },
            height: 21,
            fontSize: 9,
            fontWeight: 750,
            bgcolor: `${priorityColor}15`,
            color: priorityColor,
          }}
        />

        <Stack sx={{ direction: "row", alignItems: "center", }} spacing={0.5}>
          <Typography
            color="text.secondary"
            sx={{ display: { xs: 'none', md: 'block' }, fontSize: 12, }}
          >
            {task.dueDate
              ? new Date(`${task.dueDate}T00:00:00`).toLocaleDateString('fr-FR')
              : ''}
          </Typography>

          {task.subtasks.length > 0 && (
            <IconButton
              size="small"
              onClick={() => setIsExpanded((prev) => !prev)}
              sx={{ color: '#8B988F' }}
              aria-label={
                isExpanded
                  ? 'Replier les sous-tâches'
                  : 'Déplier les sous-tâches'
              }
            >
              {isExpanded ? (
                <FiChevronDown size={15} />
              ) : (
                <FiChevronRight size={15} />
              )}
            </IconButton>
          )}
        </Stack>
      </Stack>

      {task.subtasks.length > 0 && (
        <Collapse in={isExpanded}>
          <TodoSubtaskList
            category={category}
            task={task}
            onToggleSubtask={onToggleSubtask}
          />
        </Collapse>
      )}
    </Box>
  );
}
