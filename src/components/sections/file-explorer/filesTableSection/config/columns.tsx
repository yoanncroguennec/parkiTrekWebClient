import { Typography } from '@mui/material';
import { type GridColDef, type GridRenderCellParams } from '@mui/x-data-grid';
import { FileRow, fileTypeConfig } from '../data/files';
import { MdFolder, MdMoreVert, MdStarBorder } from 'react-icons/md';
import {
  ThumbnailImage,
  ThumbnailIconContainer,
  FileNameText,
  TypeContainer,
  TypeIconContainer,
  TypeText,
  ActionsContainer,
  ActionButton,
} from './columns.Styles';

export const columns: GridColDef<FileRow>[] = [
  /* ---------------------------------- IMAGE OR ICON --------------------------------- */
  {
    field: 'thumbnail',
    headerName: 'Image',
    width: 150,
    renderCell: (params) =>
      params.row.thumbnail ? (
        <ThumbnailImage src={params.row.thumbnail} alt={params.row.name} />
      ) : (
        <ThumbnailIconContainer>
          <MdFolder size={25} color="#ff4b4b" />
        </ThumbnailIconContainer>
      ),
  },

  /* ---------------------------------- NAME --------------------------------- */

  {
    field: 'name',
    headerName: 'Nom',
    minWidth: 300,
    renderCell: (params) => <FileNameText>{params.value}</FileNameText>,
  },

  /* ---------------------------------- TYPE --------------------------------- */

  {
    field: 'type',
    headerName: 'Type',
    minWidth: 250,
    renderCell: (params) => {
      const config = fileTypeConfig[params.row.type];
      const Icon = config.icon;

      return (
        <TypeContainer>
          <TypeIconContainer sx={{ color: config.color }}>
            <Icon size={22} />
          </TypeIconContainer>

          <TypeText>{params.row.type}</TypeText>
        </TypeContainer>
      );
    },
  },

  /* ------------------------------- MODIFIED AT ------------------------------ */

  {
    field: 'modifiedAt',
    headerName: 'Modifié le',
    minWidth: 250,

    renderCell: (params: GridRenderCellParams<FileRow, string>) => (
      <Typography
        sx={{
          fontSize: 14,
          color: '#aab6bb',
        }}
      >
        {params.value}
      </Typography>
    ),
  },

  /* ---------------------------------- SIZE --------------------------------- */

  {
    field: 'size',
    headerName: 'Taille',
    minWidth: 150,

    renderCell: (params: GridRenderCellParams<FileRow, string>) => (
      <Typography
        sx={{
          fontSize: 14,
          color: '#aab6bb',
        }}
      >
        {params.value}
      </Typography>
    ),
  },

  /* -------------------------------- ACTIONS -------------------------------- */

  {
    field: 'actions',
    headerName: 'Actions',
    width: 150,

    sortable: false,
    filterable: false,
    disableColumnMenu: true,
    renderCell: () => (
      <ActionsContainer>
        <ActionButton size="small">
          <MdStarBorder size={22} />
        </ActionButton>

        <ActionButton size="small">
          <MdMoreVert size={22} />
        </ActionButton>
      </ActionsContainer>
    ),
  },
];
