import React from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';
import {
  FiCalendar,
  FiCheckCircle,
  FiLayers,
  FiTarget,
  FiTrendingUp,
} from 'react-icons/fi';

import { QuickStatsWrapper } from './QuickStats.Styles';
import type { Category } from '@/src/app/[locale]/(private)/dashboard/todolist/types';

type QuickStatsProps = {
  categories: Category[];
  total: number;
  completed: number;
  inProgress: number;
  doneSubtasks: number;
  totalSubtasks: number;
};

export default function QuickStats({
  categories,
  total,
  completed,
  inProgress,
  doneSubtasks,
  totalSubtasks,
}: QuickStatsProps) {
  const stats = [
    {
      label: 'Catégories',
      value: categories.length,
      icon: FiLayers,
    },
    {
      label: 'Tâches',
      value: total,
      icon: FiTarget,
    },
    {
      label: 'Terminées',
      value: completed,
      icon: FiCheckCircle,
    },
    {
      label: 'À réaliser',
      value: total - completed,
      icon: FiCalendar,
    },
    {
      label: 'Tâches terminées',
      value: `${completed}/${total}`,
      icon: FiCheckCircle,
    },
    {
      label: 'En cours',
      value: inProgress,
      icon: FiTrendingUp,
    },
    {
      label: 'Sous-tâches',
      value: `${doneSubtasks}/${totalSubtasks}`,
      icon: FiLayers,
    },
  ];

  return (
    <QuickStatsWrapper>
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Paper
            key={stat.label}
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 3,
              bgcolor: '#FFFFFF',
              border: '1px solid #E9EDE5',
              transition: 'all .25s ease',
              '&:hover': {
                transform: 'translateY(-3px)',
                boxShadow: '0 10px 25px #193A300C',
              },
            }}
          >
            <Stack spacing={1} sx={{ alignItems: "center", flexDirection: "row", }}>
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  bgcolor: '#EEF3EA',
                  color: '#62816A',
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: 2,
                }}
              >
                <Icon size={16} />
              </Box>

              <Typography color="text.secondary" sx={{ fontSize: 12, }}>
                {stat.label}
              </Typography>
            </Stack>

            <Typography
              sx={{
                fontSize: 27, fontWeight: 750, marginTop: 1.5, letterSpacing: "-1px",
              }}
            >
              {stat.value}
            </Typography>
          </Paper>
        );
      })}
    </QuickStatsWrapper>
  );
}
