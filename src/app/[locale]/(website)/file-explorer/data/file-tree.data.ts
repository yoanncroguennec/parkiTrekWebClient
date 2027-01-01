import type { FileTreeNode } from '../types/file-explorer.types';

export const FILE_TREE: FileTreeNode[] = [
  {
    id: '1',
    name: 'Documents',
    type: 'folder',
    children: [
      {
        id: '1-1',
        name: 'Rapport.docx',
        type: 'file',
      },
      {
        id: '1-2',
        name: 'Projets',
        type: 'folder',
        children: [
          {
            id: '1-2-1',
            name: 'Projet1.docx',
            type: 'file',
          },
          {
            id: '1-2-2',
            name: 'Projet2.docx',
            type: 'file',
          },
        ],
      },
    ],
  },
  {
    id: '2',
    name: 'Image.png',
    type: 'file',
  },
  {
    id: '3',
    name: 'Musique',
    type: 'folder',
    children: [
      {
        id: '3-1',
        name: 'Chanson1.mp3',
        type: 'file',
      },
      {
        id: '3-2',
        name: 'Chanson2.mp3',
        type: 'file',
      },
    ],
  },
];
