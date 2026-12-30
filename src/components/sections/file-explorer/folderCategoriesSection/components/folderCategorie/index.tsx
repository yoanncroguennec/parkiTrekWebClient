// ICONS
import { HiOutlineDotsVertical, HiOutlineArrowRight } from 'react-icons/hi';
// TYPES
import type { PhotoCardProps } from './types/folderCategorie.types';
// STYLES
import {
  ArrowButton,
  CardImage,
  CardMeta,
  CardTitle,
  CardWrapper,
  Content,
  ContentLeft,
  GreenShape,
  IconContainer,
  ImageOverlay,
  MenuButton,
} from './FolderCategorie.Styles';

export default function FolderCategorie({
  title,
  filesCount,
  size,
  image,
  onClick,
  onMouseEnter,
  onMouseLeave,
  folderColor,
  FolderIcon,
  selected,
  hovered,
}: PhotoCardProps) {
  return (
    <CardWrapper
      folderColor={folderColor}
      selected={selected}
      hovered={hovered}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <CardImage
        className="card-image"
        sx={{
          backgroundImage: `url("${image}")`,
        }}
      />

      <ImageOverlay />

      {/* Green organic shape */}
      <GreenShape />

      <MenuButton
        type="button"
        aria-label="Options"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        <HiOutlineDotsVertical />
      </MenuButton>

      <Content>
        <ContentLeft>
          <IconContainer folderColor={folderColor}>
            <FolderIcon />
          </IconContainer>

          <CardTitle>{title}</CardTitle>

          <CardMeta>
            {filesCount} fichiers • {size}
          </CardMeta>
        </ContentLeft>

        <ArrowButton
          type="button"
          aria-label={`Ouvrir ${title}`}
          onClick={(event) => {
            event.stopPropagation();
            onClick?.();
          }}
        >
          <HiOutlineArrowRight />
        </ArrowButton>
      </Content>
    </CardWrapper>
  );
}
