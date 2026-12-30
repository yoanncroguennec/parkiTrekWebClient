'use client';

import {
  Box,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';

// ICONS
import { LuClock3 } from 'react-icons/lu';
import { HiOutlineChevronDown } from 'react-icons/hi';
import { BsGrid, BsTable } from 'react-icons/bs';

// STYLES
import {
  FolderExplorerToolbarContainer,
  ContentToolbarTitle,
  SectionActions,
  SortButton,
  ViewButton,
} from './FolderExplorerToolbar.Styles';
import { FileItem } from '@/src/functions/documents/document.functions';
import { PrimaryBreadcrumb, PrimaryMoreOptionsMenu } from '@/src/components/ui';
import { getFolderExplorerMenuItems } from './constants/folderExplorerToolbar.constants';

type Props = {
  title: string;
  viewMode: 'grid' | 'table';
  onViewModeChange: () => void;

  admin: boolean;
  currentItems: FileItem[];
  setCurrentItems: React.Dispatch<React.SetStateAction<FileItem[]>>;
  path: FileItem[];
  rootItemsState: FileItem[];
  setRootItems: React.Dispatch<React.SetStateAction<FileItem[]>>;
  updateTree: (
    items: FileItem[],
    parentId: string | null,
    newChildren: FileItem[],
  ) => FileItem[];
  goBack: (index: number) => void;
};

export default function FolderExplorerToolbar({
  title,
  viewMode,
  onViewModeChange,

  admin,
  currentItems,
  setCurrentItems,
  path,
  rootItemsState,
  setRootItems,
  updateTree,
  goBack,
}: Props) {
  // RESPONSIVE
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const isGridView = viewMode === 'grid';

  const menuItems = getFolderExplorerMenuItems({
    currentItems,
    setCurrentItems,
    path,
    rootItemsState,
    setRootItems,
    updateTree,
  });

  return (
    <FolderExplorerToolbarContainer>
      <Stack
        sx={{
          gap: 1.5,
        }}
      >
        <ContentToolbarTitle>
          <LuClock3 />

          <Typography>{title}</Typography>
        </ContentToolbarTitle>

        <PrimaryBreadcrumb path={path} goBack={goBack} />
      </Stack>

      <SectionActions>
        {isDesktop && (
          <Tooltip placement="top" title={isGridView ? 'Tableau' : 'Icônes'}>
            <ViewButton
              active
              aria-label={
                isGridView ? 'Passer en vue tableau' : 'Passer en vue grille'
              }
              onClick={onViewModeChange}
            >
              {isGridView ? <BsTable /> : <BsGrid />}
            </ViewButton>
          </Tooltip>
        )}

        <SortButton endIcon={<HiOutlineChevronDown />}>Trier par</SortButton>

        {isDesktop && admin && (
          <PrimaryMoreOptionsMenu
            items={menuItems}
            ariaLabel="Créer un élément"
          />
        )}
      </SectionActions>
    </FolderExplorerToolbarContainer>
  );
}
