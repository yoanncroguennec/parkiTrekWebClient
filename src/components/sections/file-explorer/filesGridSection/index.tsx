'use client';

import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';

import { DragDropContext, Droppable } from '@hello-pangea/dnd';
// COMPONENTS
import { EmptyAnimation, FolderCard } from './components';
// FUNCTIONS
import {
  type FileItem,
  handleDragEnd,
} from '@/src/functions/documents/document.functions';
// STYLES
import { FilesGridContainer } from './FilesGridSection.Styles';

/* =========================================================
   TYPES
========================================================= */

interface FolderPageProps {
  admin: boolean;

  currentItems: FileItem[];
  setCurrentItems: Dispatch<SetStateAction<FileItem[]>>;

  path: FileItem[];

  rootItemsState: FileItem[];
  setRootItems: Dispatch<SetStateAction<FileItem[]>>;

  updateTree: (
    items: FileItem[],
    parentId: string | null,
    newChildren: FileItem[],
  ) => FileItem[];

  selectedIds: Set<string>;
  setSelectedIds: Dispatch<SetStateAction<Set<string>>>;

  openFolder: (folder: FileItem) => void;
}

/* =========================================================
   COMPONENT
========================================================= */

export default function FilesGridSection({
  admin,
  currentItems,
  setCurrentItems,
  path,
  rootItemsState,
  setRootItems,
  updateTree,
  selectedIds,
  setSelectedIds,
  openFolder,
}: FolderPageProps) {
  // STATES
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState<string>('');

  // REFS
  const inputRef = useRef<HTMLInputElement>(null);

  /* =========================================================
     FOCUS INPUT
  ========================================================= */

  useEffect(() => {
    if (editingId && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingId]);

  /* =========================================================
     EMPTY STATE
  ========================================================= */

  if (currentItems.length === 0) {
    return <EmptyAnimation />;
  }

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <DragDropContext
      onDragEnd={(result) =>
        handleDragEnd(
          result,
          currentItems,
          setCurrentItems,
          path,
          rootItemsState,
          setRootItems,
          updateTree,
        )
      }
    >
      <Droppable droppableId="folder-droppable" direction="horizontal">
        {(provided) => (
          <FilesGridContainer
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {currentItems.map((item, index) => (
              <FolderCard
                key={item.id}
                admin={admin}
                item={item}
                index={index}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
                openFolder={openFolder}
                editingId={editingId}
                setEditingId={setEditingId}
                editingValue={editingValue}
                setEditingValue={setEditingValue}
                inputRef={inputRef}
                rootItemsState={rootItemsState}
                setRootItems={setRootItems}
                currentItems={currentItems}
                setCurrentItems={setCurrentItems}
              />
            ))}

            {provided.placeholder}
          </FilesGridContainer>
        )}
      </Droppable>
    </DragDropContext>
  );
}
