// COMPONENTS
import { FolderCategorie } from './components';
// ICONS
import { HiOutlineFolder } from 'react-icons/hi';
// TYPES
import {
  FolderCategoryValue,
  FolderCategory,
} from '@/src/app/[locale]/(website)/file-explorer/types';
// STYLES
import {
  FoldersCardsContainer,
  FoldersListContainer,
  Header,
  Icon,
} from './FolderCategoriesSection.Styles';

type Props = {
  folder_categories: FolderCategory[];
  selectedFolderCategorie: FolderCategoryValue;
  setSelectedFolderCategorie: (value: FolderCategoryValue) => void;
  hoveredFolderCategorie: FolderCategoryValue | null;
  setHoveredFolderCategorie: (value: FolderCategoryValue | null) => void;
};

export default function FoldersListSection({
  folder_categories,
  selectedFolderCategorie,
  setSelectedFolderCategorie,
  hoveredFolderCategorie,
  setHoveredFolderCategorie,
}: Props) {
  return (
    <FoldersListContainer>
      <Header>
        <Icon>
          <HiOutlineFolder />
        </Icon>
        MES DOSSIERS
      </Header>
      <FoldersCardsContainer>
        {folder_categories.map((folder) => {
          const Icon = folder.icon;

          return (
            <FolderCategorie
              key={folder.value}
              title={folder.title}
              filesCount={folder.count}
              size={folder.size}
              image={folder.image}
              folderColor={folder.accent}
              FolderIcon={Icon}
              selected={selectedFolderCategorie === folder.value}
              hovered={hoveredFolderCategorie === folder.value}
              onClick={() => setSelectedFolderCategorie(folder.value)}
              onMouseEnter={() => setHoveredFolderCategorie(folder.value)}
              onMouseLeave={() => setHoveredFolderCategorie(null)}
            />
          );
        })}
      </FoldersCardsContainer>
    </FoldersListContainer>
  );
}
