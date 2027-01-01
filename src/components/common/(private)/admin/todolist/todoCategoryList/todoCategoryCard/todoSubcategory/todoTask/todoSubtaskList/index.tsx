import {
  Category,
  Task,
} from '@/src/app/[locale]/(private)/dashboard/todolist/types';
import {
  Box,
  Checkbox,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';
import { FiCheckCircle } from 'react-icons/fi';

type Props = {
  category: Category;
  task: Task;
  onToggleSubtask: (subtaskId: string) => void;
};

export default function TodoSubtaskList({
  category,
  task,
  onToggleSubtask,
}: Props) {
  const total = task.subtasks.length;
  const completed = task.subtasks.filter((subtask) => subtask.completed).length;
  const progress = total ? (completed / total) * 100 : 0;

  return (
    <Box
      sx={{
        mx: 2,
        mb: 1.5,
        pl: 2,
        borderLeft: `1px dashed ${category.color}65`,
      }}
    >
      <Stack spacing={0.5}>
        {task.subtasks.map((subtask) => (
          <Stack
            key={subtask.id}
            spacing={1}
            sx={{
              alignItems: "center",
              flexDirection: "row",
            }}
          >
            <Checkbox
              size="small"
              checked={subtask.completed}
              onChange={() => onToggleSubtask(subtask.id)}
              sx={{
                p: 0.3,
                color: category.color,
                '&.Mui-checked': { color: category.color },
              }}
            />

            <Typography
              color={subtask.completed ? 'text.disabled' : '#617168'}
              sx={{
                flex: 1,
                fontSize: 12,
                textDecoration: subtask.completed ? 'line-through' : 'none',
              }}
            >
              {subtask.title}
            </Typography>

            {subtask.completed && (
              <FiCheckCircle size={12} color={category.color} />
            )}
          </Stack>
        ))}
      </Stack>

      <Stack spacing={1} sx={{ 
        alignItems: "center",
        flexDirection: "row",
      }}>
        <Box sx={{ flex: 1 }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 3,
              borderRadius: 5,
              bgcolor: '#EEF0EB',
              '& .MuiLinearProgress-bar': {
                bgcolor: category.color,
              },
            }}
          />
        </Box>

        <Typography color="text.secondary" sx={{ fontSize: 12, }}>
          {completed}/{total}
        </Typography>
      </Stack>
    </Box>
  );
}
