import { Box, Collapse, IconButton, Stack, Typography } from '@mui/material';
import { FiChevronDown, FiChevronRight } from 'react-icons/fi';

import TodoTask from './todoTask';
import type { TodoSubcategoryProps } from '@/src/app/[locale]/(private)/dashboard/todolist/types';

export default function TodoSubcategory({
  category,
  expandedSubcategories,
  expandedTasks,
  setExpandedSubcategories,
  toggleSubcategoryAccordion,
  toggleTask,
  toggleSubtask,
}: TodoSubcategoryProps) {
  return (
    <Stack spacing={1.5}>
      {category.subcategories.map((subcategory) => {
        const completed = subcategory.tasks.filter(
          (task) => task.completed,
        ).length;

        const isExpanded = expandedSubcategories.includes(subcategory.id);

        return (
          <Box
            key={subcategory.id}
            sx={{
              borderLeft: `2px solid ${category.color}50`,
              pl: { xs: 1.5, md: 2.5 },
            }}
          >
            <Stack spacing={1} sx={{ alignItems: "center", flexDirection: "row", }}>
              <IconButton
                size="small"
                onClick={() => toggleSubcategoryAccordion(subcategory.id)}
                sx={{ color: category.color }}
              >
                {isExpanded ? (
                  <FiChevronDown size={15} />
                ) : (
                  <FiChevronRight size={15} />
                )}
              </IconButton>

              <Typography
                sx={{
                  flex: 1,
                fontSize: 12,
                fontWeight: 750,
                color: "#415349"
                }}
              >
                {subcategory.name}
              </Typography>

              <Typography sx={{ fontSize: 10, color: "text.secondary", }}>
                {completed}/{subcategory.tasks.length}
              </Typography>
            </Stack>

            <Collapse in={isExpanded}>
              <Stack spacing={1}>
                {subcategory.tasks.map((task) => (
                  <TodoTask
                    key={task.id}
                    category={category}
                    subcategoryId={subcategory.id}
                    task={task}
                    onToggleTask={() =>
                      toggleTask(category.id, subcategory.id, task)
                    }
                    onToggleSubtask={(subtaskId) =>
                      toggleSubtask(
                        category.id,
                        subcategory.id,
                        task,
                        subtaskId,
                      )
                    }
                  />
                ))}
              </Stack>
            </Collapse>
          </Box>
        );
      })}
    </Stack>
  );
}

// import {
//   Box,
//   Collapse,
//   IconButton,
//   Stack,
//   Typography,
// } from '@mui/material';

// import { FiChevronDown, FiChevronRight } from 'react-icons/fi';

// import TodoTask from './todoTask';

// import type { TodoSubcategoryProps } from '@/src/app/[locale]/(private)/dashboard/todolist/types';

// export default function TodoSubcategory({
//   category,
//   expandedSubcategories,
//   expandedTasks,
//   toggleSubcategoryAccordion,
//   toggleTask,
//   toggleSubtask,
// }: TodoSubcategoryProps) {
//   return (
//     <Stack spacing={1.5}>
//       {category.subcategories.map((subcategory) => {
//         const completed = subcategory.tasks.filter(
//           (task) => task.completed,
//         ).length;

//         const total = subcategory.tasks.length;

//         const isExpanded = expandedSubcategories.includes(
//           subcategory.id,
//         );

//         return (
//           <Box key={subcategory.id}>
//             {/* En-tête */}
//             <Stack
//               direction="row"
//               alignItems="center"
//               justifyContent="space-between"
//               onClick={() =>
//                 toggleSubcategoryAccordion(subcategory.id)
//               }
//               sx={{ cursor: 'pointer' }}
//             >
//               <Box>
//                 <Typography fontWeight={600}>
//                   {subcategory.name}
//                 </Typography>

//                 <Typography variant="caption" color="text.secondary">
//                   {completed}/{total} tâches terminées
//                 </Typography>
//               </Box>

//               <IconButton
//                 size="small"
//                 sx={{ color: category.color }}
//               >
//                 {isExpanded ? (
//                   <FiChevronDown size={16} />
//                 ) : (
//                   <FiChevronRight size={16} />
//                 )}
//               </IconButton>
//             </Stack>

//             {/* Contenu */}
//             <Collapse
//               in={isExpanded}
//               timeout={250}
//               unmountOnExit
//             >
//               <Stack spacing={1} sx={{ pt: 2 }}>
//                 {subcategory.tasks.map((task) => (
//                   <TodoTask
//                     key={task.id}
//                     task={task}
//                     categoryId={category.id}
//                     subcategoryId={subcategory.id}
//                     expandedTasks={expandedTasks}
//                     toggleTask={toggleTask}
//                     toggleSubtask={toggleSubtask}
//                   />
//                 ))}
//               </Stack>
//             </Collapse>
//           </Box>
//         );
//       })}
//     </Stack>
//   );
// }
