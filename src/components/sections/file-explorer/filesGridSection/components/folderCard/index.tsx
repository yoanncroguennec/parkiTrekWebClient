'use client';

import type { RefObject, MouseEvent, Dispatch, SetStateAction } from 'react';

import { useMediaQuery, useTheme } from '@mui/material';
import { Draggable } from '@hello-pangea/dnd';

// FUNCTIONS
import {
  type FileItem,
  getFolderIcon,
  getFileIcon,
  renameItem,
  deleteItem,
} from '@/src/functions/documents/document.functions';

// UI
import { PrimaryMoreOptionsMenu } from '@/src/components/ui';

// CONSTANTS
import { getFolderCardMenuItems } from './constants/FolderCard.constants';

// STYLES
import {
  FolderCardContainer,
  FolderCardIcon,
  FolderCardImage,
  FolderCardTitle,
  FolderCardInput,
} from './FolderCard.Styles';

/* =========================================================
   TYPES
========================================================= */

interface FolderCardProps {
  admin: boolean;
  item: FileItem;
  index: number;

  selectedIds: Set<string>;
  setSelectedIds: Dispatch<SetStateAction<Set<string>>>;

  openFolder: (folder: FileItem) => void;

  editingId: string | null;
  setEditingId: Dispatch<SetStateAction<string | null>>;

  editingValue: string;
  setEditingValue: Dispatch<SetStateAction<string>>;

  inputRef: RefObject<HTMLInputElement | null>;

  rootItemsState: FileItem[];
  setRootItems: Dispatch<SetStateAction<FileItem[]>>;

  currentItems: FileItem[];
  setCurrentItems: Dispatch<SetStateAction<FileItem[]>>;
}

/* =========================================================
   COMPONENT
========================================================= */

export default function FolderCard({
  admin,
  item,
  index,
  selectedIds,
  setSelectedIds,
  openFolder,
  editingId,
  setEditingId,
  editingValue,
  setEditingValue,
  inputRef,
  rootItemsState,
  setRootItems,
  currentItems,
  setCurrentItems,
}: FolderCardProps) {
  // RESPONSIVE
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  // STATES
  const isSelected = selectedIds.has(item.id);
  const isEditing = editingId === item.id;

  /* =========================================================
     SELECT ITEM
  ========================================================= */

  const handleSelect = (event: MouseEvent) => {
    if (event.ctrlKey || event.metaKey) {
      const newSet = new Set(selectedIds);

      if (newSet.has(item.id)) {
        newSet.delete(item.id);
      } else {
        newSet.add(item.id);
      }

      setSelectedIds(newSet);
    } else {
      setSelectedIds(new Set([item.id]));
    }
  };

  /* =========================================================
     RENAME ITEM
  ========================================================= */

  const handleRename = () => {
    const newName = editingValue.trim();

    if (newName !== '') {
      renameItem(
        item.id,
        newName,
        rootItemsState,
        setRootItems,
        currentItems,
        setCurrentItems,
      );
    }

    setEditingId(null);
  };

  const handleStartRename = () => {
    setEditingValue(item.name);
    setEditingId(item.id);
  };

  /* =========================================================
     DELETE ITEM
  ========================================================= */

  const handleDelete = () => {
    deleteItem(
      item.id,
      rootItemsState,
      setRootItems,
      currentItems,
      setCurrentItems,
    );
  };

  /* =========================================================
     OPEN FOLDER
  ========================================================= */

  const handleOpenFolder = () => {
    if (item.type === 'folder') {
      openFolder(item);
    }
  };

  const handleDoubleClick = () => {
    if (item.type === 'folder') {
      openFolder(item);
    }
  };

  /* =========================================================
     MENU ITEMS
  ========================================================= */

  const menuItems = getFolderCardMenuItems({
    item,
    onOpen: handleOpenFolder,
    onRename: handleStartRename,
    onDelete: handleDelete,
  });

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <Draggable draggableId={item.id} index={index}>
      {(provided) => (
        <FolderCardContainer
          isSelected={isSelected}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={handleSelect}
          onDoubleClick={handleDoubleClick}
        >
          {/* OPTIONS MENU */}

          {isDesktop && admin && (
            <PrimaryMoreOptionsMenu
              items={menuItems}
              ariaLabel={`Options pour ${item.name}`}
            />
          )}

          {/* FILE / FOLDER ICON */}

          <FolderCardIcon
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.2 }}
          >
            <FolderCardImage
              src={
                item.type === 'folder'
                  ? getFolderIcon(item.name)
                  : getFileIcon(item.name)
              }
              alt={item.name}
              width={50}
              height={50}
              draggable={false}
            />
          </FolderCardIcon>

          {/* RENAME INPUT */}

          {isEditing ? (
            <FolderCardInput
              ref={inputRef}
              value={editingValue}
              onChange={(event) => setEditingValue(event.target.value)}
              onBlur={handleRename}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  event.currentTarget.blur();
                }

                if (event.key === 'Escape') {
                  event.stopPropagation();

                  setEditingValue(item.name);
                  setEditingId(null);
                }
              }}
              onClick={(event) => event.stopPropagation()}
              onDoubleClick={(event) => event.stopPropagation()}
            />
          ) : (
            <FolderCardTitle
              component="p"
              variant="body2"
              noWrap
              onDoubleClick={(event) => {
                event.stopPropagation();

                setEditingId(item.id);
                setEditingValue(item.name);
              }}
            >
              {item.name}
            </FolderCardTitle>
          )}
        </FolderCardContainer>
      )}
    </Draggable>
  );
}
