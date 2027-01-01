'use client';

import { ReactNode, useState } from 'react';
// LAYOUTS
import { Topbar_FileExplorer } from '@/src/components/common/layouts/topBar';
// UI
import { BackgroundGlow } from '@/src/components/ui';
// DATA
import { BACKGROUND_GLOWS, FILE_TREE, FOLDER_CATEGORIES } from './data';
import {
  ContentContainer,
  FileExplorerContainer,
  FolderExplorerContainer,
} from './FileExplorerClient.Styles';
import {
  FilesGridSection,
  FilesTableSection,
  FolderCategoriesSection,
  LatestPhotosSection,
} from '@/src/components/sections/file-explorer';
import { FolderCategoryValue } from './types';
import {
  FolderExplorerToolbar,
  Sidebar_FileExplorer,
} from '@/src/components/common/layouts';
import {
  FileItem,
  STORAGE_KEY,
  updateTree,
} from '@/src/functions/documents/document.functions';
import LatestYoutubeVideos from '@/src/components/sections/file-explorer/lastFilesSection/videos';
import LatestTreks from '@/src/components/sections/file-explorer/lastFilesSection/treks';
import { useMediaQuery, useTheme } from '@mui/material';

// STYLES

export default function FileExplorerClient() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const [admin] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [selectedFolderCategorie, setSelectedFolderCategorie] =
    useState<FolderCategoryValue>('photos');
  const [hoveredFolderCategorie, setHoveredFolderCategorie] =
    useState<FolderCategoryValue | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const [rootItemsState, setRootItems] = useState<FileItem[]>(() => {
    if (typeof window === 'undefined') {
      return FILE_TREE;
    }

    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return FILE_TREE;
    }

    try {
      return JSON.parse(saved) as FileItem[];
    } catch {
      return FILE_TREE;
    }
  });

  const [currentItems, setCurrentItems] = useState<FileItem[]>(() => {
    if (typeof window === 'undefined') {
      return FILE_TREE;
    }

    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return FILE_TREE;
    }

    try {
      return JSON.parse(saved) as FileItem[];
    } catch {
      return FILE_TREE;
    }
  });

  const [path, setPath] = useState<FileItem[]>([]);

  const goBack = (index: number) => {
    const newPath = index === -1 ? [] : path.slice(0, index + 1);

    setPath(newPath);

    setCurrentItems(
      newPath.length === 0
        ? rootItemsState
        : newPath[newPath.length - 1].children || [],
    );

    setSelectedIds(new Set());
  };

  const openFolder = (folder: FileItem) => {
    if (folder.type !== 'folder' || !folder.children) {
      return;
    }

    setPath((prev) => [...prev, folder]);
    setCurrentItems(folder.children);
    setSelectedIds(new Set());
  };

  const categorySections: Record<FolderCategoryValue, () => ReactNode> = {
    photos: () => (
      <LatestPhotosSection
        totalPhotos={128}
        galleryUrl="/photos"
        title="DERNIÈRES"
        description="Mes derniers clichés capturés lors de mes explorations."
      />
    ),

    videos: () => (
      <LatestYoutubeVideos channelUrl="https://www.youtube.com/@TON_IDENTIFIANT" />
    ),

    treks: () => (
      <LatestTreks
        allTreksUrl="/treks"
        title="Derniers"
        description="Mes aventures les plus récentes sur les sentiers."
      />
    ),
  };

  return (
    <FileExplorerContainer>
      {BACKGROUND_GLOWS.map((glow, index) => (
        <BackgroundGlow key={index} {...glow} />
      ))}

      {isDesktop && <Sidebar_FileExplorer admin={admin} />}

      <ContentContainer>
        <Topbar_FileExplorer />

        {categorySections[selectedFolderCategorie]()}

        <FolderCategoriesSection
          folder_categories={FOLDER_CATEGORIES}
          selectedFolderCategorie={selectedFolderCategorie}
          setSelectedFolderCategorie={setSelectedFolderCategorie}
          hoveredFolderCategorie={hoveredFolderCategorie}
          setHoveredFolderCategorie={setHoveredFolderCategorie}
        />

        <FolderExplorerContainer>
          <FolderExplorerToolbar
            title="Fichiers récents"
            viewMode={viewMode}
            onViewModeChange={() =>
              setViewMode(viewMode === 'grid' ? 'table' : 'grid')
            }
            admin={admin}
            currentItems={currentItems}
            setCurrentItems={setCurrentItems}
            path={path}
            rootItemsState={rootItemsState}
            setRootItems={setRootItems}
            updateTree={updateTree}
            goBack={goBack}
          />

          {viewMode == 'grid' ? (
            <FilesGridSection
              admin={admin}
              currentItems={currentItems}
              setCurrentItems={setCurrentItems}
              path={path}
              rootItemsState={rootItemsState}
              setRootItems={setRootItems}
              updateTree={updateTree}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              openFolder={openFolder}
            />
          ) : (
            isDesktop && <FilesTableSection />
          )}
        </FolderExplorerContainer>
      </ContentContainer>
    </FileExplorerContainer>
  );
}
