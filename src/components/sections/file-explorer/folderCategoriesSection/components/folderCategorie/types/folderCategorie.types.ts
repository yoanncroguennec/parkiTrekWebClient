import { IconType } from 'react-icons';

export type PhotoCardProps = {
  title: string;
  filesCount: string;
  size: string;
  image: string;
  folderColor: string[];
  FolderIcon: IconType;

  selected: boolean;
  hovered: boolean;

  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
};
