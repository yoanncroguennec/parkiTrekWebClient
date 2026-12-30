import { FiFolder, FiFileText } from 'react-icons/fi';

import {
  createFile,
  createFolder,
  type FileItem,
} from '@/src/functions/documents/document.functions';

import type { MoreOptionsMenuItem } from '@/src/components/ui/navigation/moreMenu';

type CreateMenuItemsProps = {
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
};

export const getFolderExplorerMenuItems = ({
  currentItems,
  setCurrentItems,
  path,
  rootItemsState,
  setRootItems,
  updateTree,
}: CreateMenuItemsProps): MoreOptionsMenuItem[] => [
  {
    id: 'create-folder',
    label: 'Nouveau dossier',
    icon: <FiFolder />,
    onClick: () =>
      createFolder(
        'Nouveau dossier',
        currentItems,
        setCurrentItems,
        path,
        rootItemsState,
        setRootItems,
        updateTree,
      ),
  },
  {
    id: 'create-file',
    label: 'Nouveau fichier',
    icon: <FiFileText />,
    onClick: () =>
      createFile(
        'NouveauFichier.txt',
        currentItems,
        setCurrentItems,
        path,
        rootItemsState,
        setRootItems,
        updateTree,
      ),
  },
];
