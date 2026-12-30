import { FiFolder, FiEdit2, FiTrash2 } from 'react-icons/fi';

import type { FileItem } from '@/src/functions/documents/document.functions';
import type { MoreOptionsMenuItem } from '@/src/components/ui/navigation/moreMenu';

/* =========================================================
   TYPES
========================================================= */

interface FolderCardMenuConfigProps {
  item: FileItem;
  onOpen: () => void;
  onRename: () => void;
  onDelete: () => void;
}

/* =========================================================
   MENU ITEMS
========================================================= */

export const getFolderCardMenuItems = ({
  item,
  onOpen,
  onRename,
  onDelete,
}: FolderCardMenuConfigProps): MoreOptionsMenuItem[] => [
  ...(item.type === 'folder'
    ? [
        {
          id: 'open',
          label: 'Ouvrir',
          icon: <FiFolder />,
          onClick: onOpen,
        },
      ]
    : []),

  {
    id: 'rename',
    label: 'Renommer',
    icon: <FiEdit2 />,
    onClick: onRename,
  },

  {
    id: 'delete',
    label: 'Supprimer',
    icon: <FiTrash2 />,
    onClick: onDelete,
  },
];
