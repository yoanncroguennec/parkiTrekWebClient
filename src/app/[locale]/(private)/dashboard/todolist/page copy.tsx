import React from 'react'

export default function Page() {
  return (
    <div>
      
    </div>
  )
}

// 'use client';

// import { useMemo, useState } from 'react';
// import {
//   FiCalendar,
//   FiCheckCircle,
//   FiChevronDown,
//   FiChevronRight,
//   FiFilter,
//   FiLayers,
//   FiSearch,
//   FiTarget,
//   FiTrendingUp,
//   FiX,
// } from 'react-icons/fi';
// import { FaMountain } from 'react-icons/fa';
// import {
//   Box,
//   Button,
//   Checkbox,
//   Chip,
//   Collapse,
//   IconButton,
//   InputAdornment,
//   LinearProgress,
//   Paper,
//   Stack,
//   TextField,
//   Typography,
// } from '@mui/material';
// import { Category, Filter, Task } from './types';
// import { initialCategories } from './data/index.data';
// import {
//   Filters,
//   Header,
//   Hero,
//   QuickStats,
//   TodoCategoryList,
//   TodoEmptyState,
//   Toolbar,
// } from '@/src/components/common/(private)/admin/todolist';
// import { MdAdd } from 'react-icons/md';

// // --------------------------------------------------
// // HELPERS
// // --------------------------------------------------

// const getTasks = (category: Category) =>
//   category.subcategories.flatMap((sub) => sub.tasks);

// const getStatus = (task: Task): Filter => {
//   if (task.completed) return 'completed';

//   const done = task.subtasks.filter((s) => s.completed).length;

//   return done > 0 ? 'progress' : 'todo';
// };

// const getSubtaskProgress = (task: Task) =>
//   task.subtasks.length
//     ? (task.subtasks.filter((s) => s.completed).length / task.subtasks.length) *
//       100
//     : task.completed
//       ? 100
//       : 0;

// const priorityLabels = {
//   low: 'Basse',
//   medium: 'Moyenne',
//   high: 'Haute',
//   urgent: 'Urgente',
// };

// const priorityColors = {
//   low: '#81938A',
//   medium: '#B38D50',
//   high: '#C47D62',
//   urgent: '#C65B57',
// };

// // --------------------------------------------------
// // COMPONENT
// // --------------------------------------------------

// export default function ParkiTrekTodo() {
//   const [categories, setCategories] = useState<Category[]>(initialCategories);

//   const [expandedCategories, setExpandedCategories] = useState<string[]>([
//     'branding',
//     'website',
//   ]);

//   const [expandedSubcategories, setExpandedSubcategories] = useState<string[]>([
//     'branding-visual',
//     'web-pages',
//   ]);

//   const [expandedTasks, setExpandedTasks] = useState<string[]>([]);

//   const [search, setSearch] = useState('');
//   const [filter, setFilter] = useState<Filter>('all');

//   // GLOBAL STATS

//   const allTasks = useMemo(() => categories.flatMap(getTasks), [categories]);

//   const total = allTasks.length;
//   const completed = allTasks.filter((task) => task.completed).length;
//   const inProgress = allTasks.filter(
//     (task) => getStatus(task) === 'progress',
//   ).length;

//   const progress = total ? (completed / total) * 100 : 0;

//   const totalSubtasks = allTasks.reduce(
//     (sum, task) => sum + task.subtasks.length,
//     0,
//   );

//   const doneSubtasks = allTasks.reduce(
//     (sum, task) => sum + task.subtasks.filter((sub) => sub.completed).length,
//     0,
//   );

//   // TOGGLE HELPERS

//   const toggleArray = (
//     setter: React.Dispatch<React.SetStateAction<string[]>>,
//     id: string,
//   ) => {
//     setter((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
//     );
//   };

//   const updateTask = (
//     categoryId: string,
//     subcategoryId: string,
//     taskId: string,
//     updater: (task: Task) => Task,
//   ) => {
//     setCategories((prev) =>
//       prev.map((category) =>
//         category.id !== categoryId
//           ? category
//           : {
//               ...category,
//               subcategories: category.subcategories.map((sub) =>
//                 sub.id !== subcategoryId
//                   ? sub
//                   : {
//                       ...sub,
//                       tasks: sub.tasks.map((task) =>
//                         task.id === taskId ? updater(task) : task,
//                       ),
//                     },
//               ),
//             },
//       ),
//     );
//   };

//   const toggleTask = (
//     categoryId: string,
//     subcategoryId: string,
//     task: Task,
//   ) => {
//     const next = !task.completed;

//     updateTask(categoryId, subcategoryId, task.id, (current) => ({
//       ...current,
//       completed: next,
//       subtasks: current.subtasks.map((sub) => ({
//         ...sub,
//         completed: next,
//       })),
//     }));
//   };

//   const toggleSubtask = (
//     categoryId: string,
//     subcategoryId: string,
//     task: Task,
//     subtaskId: string,
//   ) => {
//     updateTask(categoryId, subcategoryId, task.id, (current) => {
//       const subtasks = current.subtasks.map((sub) =>
//         sub.id === subtaskId ? { ...sub, completed: !sub.completed } : sub,
//       );

//       return {
//         ...current,
//         subtasks,
//         completed:
//           subtasks.length > 0 && subtasks.every((sub) => sub.completed),
//       };
//     });
//   };

//   const toggleCategory = (category: Category) => {
//     const tasks = getTasks(category);
//     const allDone = tasks.length > 0 && tasks.every((task) => task.completed);
//     const next = !allDone;

//     setCategories((prev) =>
//       prev.map((item) =>
//         item.id !== category.id
//           ? item
//           : {
//               ...item,
//               subcategories: item.subcategories.map((sub) => ({
//                 ...sub,
//                 tasks: sub.tasks.map((task) => ({
//                   ...task,
//                   completed: next,
//                   subtasks: task.subtasks.map((st) => ({
//                     ...st,
//                     completed: next,
//                   })),
//                 })),
//               })),
//             },
//       ),
//     );
//   };

//   // FILTERS

//   const filteredCategories = categories
//     .map((category) => ({
//       ...category,
//       subcategories: category.subcategories
//         .map((sub) => ({
//           ...sub,
//           tasks: sub.tasks.filter((task) => {
//             const matchesSearch =
//               `${task.title} ${task.description} ${sub.name} ${category.name}`
//                 .toLowerCase()
//                 .includes(search.toLowerCase());

//             const matchesFilter =
//               filter === 'all' || getStatus(task) === filter;

//             return matchesSearch && matchesFilter;
//           }),
//         }))
//         .filter((sub) => sub.tasks.length > 0),
//     }))
//     .filter((category) => category.subcategories.length > 0);

//   // --------------------------------------------------
//   // RENDER
//   // --------------------------------------------------

//   return (
//     <Box
//       sx={{
//         minHeight: '100vh',
//         bgcolor: '#F5F6F1',
//         color: '#203A30',
//         px: { xs: 2, md: 5, lg: 7 },
//         py: { xs: 3, md: 5 },
//         fontFamily: 'inherit',
//       }}
//     >
//       <Box maxWidth={1320} mx="auto">
//         {/* HEADER */}
//         <Header />

//         <Stack
//           sx={{
//             flexDirection: 'row',
//             width: '100vw',
//           }}
//         >
//           <Hero progress={progress} total={total} completed={completed} />
//           {/* QUICK STATS */}
//           <QuickStats
//             categories={categories}
//             total={total}
//             completed={completed}
//             inProgress={inProgress}
//             doneSubtasks={doneSubtasks}
//             totalSubtasks={totalSubtasks}
//           />
//         </Stack>

//         <Stack
//           sx={{
//             alignItems: 'center',
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             margin: '20px 0',
//             padding: '0 20px',
//           }}
//         >
//           <Filters filter={filter} setFilter={setFilter} />

//           <Toolbar
//             categories={categories}
//             expandedCategories={expandedCategories}
//             expandedSubcategories={expandedSubcategories}
//             setExpandedCategories={setExpandedCategories}
//             setExpandedSubcategories={setExpandedSubcategories}
//             search={search}
//             setSearch={setSearch}
//             onAddTask={() => {}}
//           />
//         </Stack>

//         {/* CATEGORY LIST */}

//         <Stack spacing={1.5}>
//           {filteredCategories.map((category, index) => {
//             const Icon = category.icon;
//             const tasks = getTasks(category);
//             const done = tasks.filter((task) => task.completed).length;
//             const percent = tasks.length ? (done / tasks.length) * 100 : 0;

//             const isExpanded = expandedCategories.includes(category.id);
//             const allDone = tasks.length > 0 && done === tasks.length;

//             return (
//               <Paper
//                 key={category.id}
//                 elevation={0}
//                 sx={{
//                   border: '1px solid #E8ECE5',
//                   borderRadius: '18px',
//                   overflow: 'hidden',
//                   bgcolor: '#FFFFFF',
//                   transition: 'all .3s ease',
//                   '&:hover': {
//                     borderColor: `${category.color}70`,
//                     boxShadow: '0 8px 25px #193A3008',
//                   },
//                 }}
//               >
//                 {/* CATEGORY HEADER */}

//                 <Stack
//                   direction="row"
//                   alignItems="center"
//                   spacing={1.5}
//                   px={{ xs: 1.5, md: 2.5 }}
//                   py={2}
//                 >
//                   <Checkbox
//                     checked={allDone}
//                     indeterminate={done > 0 && !allDone}
//                     onChange={() => toggleCategory(category)}
//                     sx={{
//                       color: category.color,
//                       p: 0.5,
//                       '&.Mui-checked': { color: category.color },
//                       '&.MuiCheckbox-indeterminate': {
//                         color: category.color,
//                       },
//                     }}
//                   />

//                   <Box
//                     sx={{
//                       width: 43,
//                       height: 43,
//                       flexShrink: 0,
//                       borderRadius: '14px',
//                       bgcolor: `${category.color}16`,
//                       color: category.color,
//                       display: 'grid',
//                       placeItems: 'center',
//                     }}
//                   >
//                     <Icon size={20} />
//                   </Box>

//                   <Box flex={1} minWidth={0}>
//                     <Typography fontSize={13} fontWeight={750} color="#263D32">
//                       {category.name}
//                     </Typography>

//                     <Typography fontSize={10} color="text.secondary" mt={0.3}>
//                       {category.description}
//                     </Typography>
//                   </Box>

//                   <Stack direction="row" alignItems="center" spacing={1.5}>
//                     <Box
//                       sx={{
//                         width: { xs: 45, sm: 75 },
//                         display: { xs: 'none', sm: 'block' },
//                       }}
//                     >
//                       <LinearProgress
//                         variant="determinate"
//                         value={percent}
//                         sx={{
//                           height: 4,
//                           borderRadius: 5,
//                           bgcolor: '#EEF0EB',
//                           '& .MuiLinearProgress-bar': {
//                             bgcolor: category.color,
//                             borderRadius: 5,
//                           },
//                         }}
//                       />
//                     </Box>

//                     <Chip
//                       size="small"
//                       label={`${done}/${tasks.length}`}
//                       sx={{
//                         height: 23,
//                         fontSize: 10,
//                         fontWeight: 750,
//                         bgcolor: allDone ? '#E8F1E5' : '#F2F3EF',
//                         color: allDone ? '#50774F' : '#7D887F',
//                       }}
//                     />

//                     <IconButton
//                       size="small"
//                       onClick={() =>
//                         toggleArray(setExpandedCategories, category.id)
//                       }
//                       sx={{
//                         color: '#75847B',
//                         transition: 'transform .25s',
//                         transform: isExpanded
//                           ? 'rotate(180deg)'
//                           : 'rotate(0deg)',
//                       }}
//                     >
//                       <FiChevronDown size={18} />
//                     </IconButton>
//                   </Stack>
//                 </Stack>

//                 {/* SUBCATEGORIES */}

//                 <Collapse in={isExpanded}>
//                   <Box
//                     sx={{
//                       borderTop: '1px solid #F0F2ED',
//                       px: { xs: 1.5, md: 3 },
//                       py: 1.5,
//                       bgcolor: '#FCFDFB',
//                     }}
//                   >
//                     <Stack spacing={1.5}>
//                       {category.subcategories.map((sub) => {
//                         const subDone = sub.tasks.filter(
//                           (task) => task.completed,
//                         ).length;

//                         const subExpanded = expandedSubcategories.includes(
//                           sub.id,
//                         );

//                         return (
//                           <Box
//                             key={sub.id}
//                             sx={{
//                               borderLeft: `2px solid ${category.color}50`,
//                               pl: { xs: 1.5, md: 2.5 },
//                             }}
//                           >
//                             {/* SUBCATEGORY HEADER */}

//                             <Stack
//                               direction="row"
//                               alignItems="center"
//                               spacing={1}
//                               py={0.8}
//                             >
//                               <IconButton
//                                 size="small"
//                                 onClick={() =>
//                                   toggleArray(setExpandedSubcategories, sub.id)
//                                 }
//                                 sx={{ color: category.color }}
//                               >
//                                 {subExpanded ? (
//                                   <FiChevronDown size={15} />
//                                 ) : (
//                                   <FiChevronRight size={15} />
//                                 )}
//                               </IconButton>

//                               <Typography
//                                 flex={1}
//                                 fontSize={12}
//                                 fontWeight={750}
//                                 color="#415349"
//                               >
//                                 {sub.name}
//                               </Typography>

//                               <Typography fontSize={10} color="text.secondary">
//                                 {subDone}/{sub.tasks.length}
//                               </Typography>
//                             </Stack>

//                             {/* TASKS */}

//                             <Collapse in={subExpanded}>
//                               <Stack spacing={1} mt={0.5}>
//                                 {sub.tasks.map((task) => {
//                                   const taskExpanded = expandedTasks.includes(
//                                     task.id,
//                                   );

//                                   const taskStatus = getStatus(task);
//                                   const subProgress = getSubtaskProgress(task);

//                                   return (
//                                     <Box
//                                       key={task.id}
//                                       sx={{
//                                         bgcolor: '#FFFFFF',
//                                         border: '1px solid #EFF1EC',
//                                         borderRadius: '12px',
//                                         overflow: 'hidden',
//                                       }}
//                                     >
//                                       {/* TASK HEADER */}

//                                       <Stack
//                                         direction="row"
//                                         alignItems="center"
//                                         spacing={1}
//                                         px={1.2}
//                                         py={1}
//                                       >
//                                         <Checkbox
//                                           size="small"
//                                           checked={task.completed}
//                                           indeterminate={
//                                             taskStatus === 'progress'
//                                           }
//                                           onChange={() =>
//                                             toggleTask(
//                                               category.id,
//                                               sub.id,
//                                               task,
//                                             )
//                                           }
//                                           sx={{
//                                             color: category.color,
//                                             p: 0.4,
//                                             '&.Mui-checked': {
//                                               color: category.color,
//                                             },
//                                             '&.MuiCheckbox-indeterminate': {
//                                               color: category.color,
//                                             },
//                                           }}
//                                         />

//                                         <Box flex={1} minWidth={0}>
//                                           <Typography
//                                             fontSize={12}
//                                             fontWeight={650}
//                                             sx={{
//                                               textDecoration: task.completed
//                                                 ? 'line-through'
//                                                 : 'none',
//                                               color: task.completed
//                                                 ? '#A0AAA2'
//                                                 : '#34473C',
//                                             }}
//                                           >
//                                             {task.title}
//                                           </Typography>

//                                           <Typography
//                                             fontSize={10}
//                                             color="text.secondary"
//                                             mt={0.3}
//                                           >
//                                             {task.description}
//                                           </Typography>
//                                         </Box>

//                                         <Chip
//                                           size="small"
//                                           label={priorityLabels[task.priority]}
//                                           sx={{
//                                             display: {
//                                               xs: 'none',
//                                               sm: 'flex',
//                                             },
//                                             height: 21,
//                                             fontSize: 9,
//                                             fontWeight: 750,
//                                             bgcolor: `${priorityColors[task.priority]}15`,
//                                             color:
//                                               priorityColors[task.priority],
//                                           }}
//                                         />

//                                         <Stack
//                                           direction="row"
//                                           alignItems="center"
//                                           spacing={0.5}
//                                         >
//                                           <Typography
//                                             fontSize={9}
//                                             color="text.secondary"
//                                             sx={{
//                                               display: {
//                                                 xs: 'none',
//                                                 md: 'block',
//                                               },
//                                             }}
//                                           >
//                                             {task.dueDate
//                                               ? new Date(
//                                                   `${task.dueDate}T00:00:00`,
//                                                 ).toLocaleDateString('fr-FR')
//                                               : ''}
//                                           </Typography>

//                                           {task.subtasks.length > 0 && (
//                                             <IconButton
//                                               size="small"
//                                               onClick={() =>
//                                                 toggleArray(
//                                                   setExpandedTasks,
//                                                   task.id,
//                                                 )
//                                               }
//                                               sx={{ color: '#8B988F' }}
//                                             >
//                                               {taskExpanded ? (
//                                                 <FiChevronDown size={15} />
//                                               ) : (
//                                                 <FiChevronRight size={15} />
//                                               )}
//                                             </IconButton>
//                                           )}
//                                         </Stack>
//                                       </Stack>

//                                       {/* SUBTASKS */}

//                                       {task.subtasks.length > 0 && (
//                                         <Collapse in={taskExpanded}>
//                                           <Box
//                                             sx={{
//                                               mx: 2,
//                                               mb: 1.5,
//                                               pl: 2,
//                                               borderLeft: `1px dashed ${category.color}65`,
//                                             }}
//                                           >
//                                             <Stack spacing={0.5}>
//                                               {task.subtasks.map((st) => (
//                                                 <Stack
//                                                   key={st.id}
//                                                   direction="row"
//                                                   alignItems="center"
//                                                   spacing={1}
//                                                 >
//                                                   <Checkbox
//                                                     size="small"
//                                                     checked={st.completed}
//                                                     onChange={() =>
//                                                       toggleSubtask(
//                                                         category.id,
//                                                         sub.id,
//                                                         task,
//                                                         st.id,
//                                                       )
//                                                     }
//                                                     sx={{
//                                                       p: 0.3,
//                                                       color: category.color,
//                                                       '&.Mui-checked': {
//                                                         color: category.color,
//                                                       },
//                                                     }}
//                                                   />

//                                                   <Typography
//                                                     fontSize={11}
//                                                     flex={1}
//                                                     color={
//                                                       st.completed
//                                                         ? 'text.disabled'
//                                                         : '#617168'
//                                                     }
//                                                     sx={{
//                                                       textDecoration:
//                                                         st.completed
//                                                           ? 'line-through'
//                                                           : 'none',
//                                                     }}
//                                                   >
//                                                     {st.title}
//                                                   </Typography>

//                                                   {st.completed && (
//                                                     <FiCheckCircle
//                                                       size={12}
//                                                       color={category.color}
//                                                     />
//                                                   )}
//                                                 </Stack>
//                                               ))}
//                                             </Stack>

//                                             <Stack
//                                               direction="row"
//                                               alignItems="center"
//                                               spacing={1}
//                                               mt={1}
//                                             >
//                                               <Box flex={1}>
//                                                 <LinearProgress
//                                                   variant="determinate"
//                                                   value={subProgress}
//                                                   sx={{
//                                                     height: 3,
//                                                     borderRadius: 5,
//                                                     bgcolor: '#EEF0EB',
//                                                     '& .MuiLinearProgress-bar':
//                                                       {
//                                                         bgcolor: category.color,
//                                                       },
//                                                   }}
//                                                 />
//                                               </Box>

//                                               <Typography
//                                                 fontSize={9}
//                                                 color="text.secondary"
//                                               >
//                                                 {
//                                                   task.subtasks.filter(
//                                                     (st) => st.completed,
//                                                   ).length
//                                                 }
//                                                 /{task.subtasks.length}
//                                               </Typography>
//                                             </Stack>
//                                           </Box>
//                                         </Collapse>
//                                       )}
//                                     </Box>
//                                   );
//                                 })}
//                               </Stack>
//                             </Collapse>
//                           </Box>
//                         );
//                       })}
//                     </Stack>
//                   </Box>
//                 </Collapse>

//                 {/* CATEGORY PROGRESS */}

//                 <LinearProgress
//                   variant="determinate"
//                   value={percent}
//                   sx={{
//                     height: 3,
//                     bgcolor: '#F2F4F0',
//                     '& .MuiLinearProgress-bar': {
//                       bgcolor: category.color,
//                     },
//                   }}
//                 />
//               </Paper>
//             );
//           })}

//           {filteredCategories.length > 0 ? (
//             <TodoCategoryList
//               categories={filteredCategories}
//               expandedCategories={expandedCategories}
//               expandedSubcategories={expandedSubcategories}
//               expandedTasks={[]}
//               setExpandedCategories={setExpandedCategories}
//               setExpandedSubcategories={setExpandedSubcategories}
//               setExpandedTasks={() => {}}
//               toggleArray={toggleArray}
//               toggleCategory={toggleCategory}
//               toggleTask={toggleTask}
//               toggleSubtask={toggleSubtask}
//             />
//           ) : (
//             <TodoEmptyState onReset={handleResetFilters} />
//           )}

//           {filteredCategories.length === 0 && (
//             <Paper
//               elevation={0}
//               sx={{
//                 py: 7,
//                 textAlign: 'center',
//                 borderRadius: 4,
//                 border: '1px solid #E8ECE5',
//               }}
//             >
//               <FiSearch size={28} color="#91A194" />
//               <Typography fontWeight={700} mt={2}>
//                 Aucun résultat
//               </Typography>
//               <Typography color="text.secondary" fontSize={12} mt={0.5}>
//                 Essaie une autre recherche ou modifie les filtres.
//               </Typography>

//               <Button
//                 onClick={() => {
//                   setSearch('');
//                   setFilter('all');
//                 }}
//                 sx={{ mt: 2, textTransform: 'none' }}
//               >
//                 Réinitialiser les filtres
//               </Button>
//             </Paper>
//           )}
//         </Stack>
//       </Box>
//     </Box>
//   );
// }
