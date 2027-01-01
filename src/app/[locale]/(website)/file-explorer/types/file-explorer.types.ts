import type { IconType } from 'react-icons';

/* =========================================================
   FOLDER CATEGORY
========================================================= */

export type FolderCategoryValue = 'photos' | 'videos' | 'treks';

export interface FolderCategory {
  title: string;
  count: string;
  size: string;
  icon: IconType;
  accent: [string, string];
  image: string;
  value: FolderCategoryValue;
}

/* =========================================================
   FILE TREE
========================================================= */

export type FileNodeType = 'file' | 'folder';

export interface FileTreeNode {
  id: string;
  name: string;
  type: FileNodeType;
  children?: FileTreeNode[];
}
