'use client';

import { DataGrid } from '@mui/x-data-grid';
import { columns } from './config/columns';
import { rows } from './data/files';
import { FilesTableContainer } from './FilesTableSection.Styles';

export default function FilesTableSection() {
  return (
    <FilesTableContainer>
      <DataGrid
        rows={rows}
        columns={columns}
        autoHeight
        hideFooter
        disableRowSelectionOnClick
        disableColumnResize={false}
        rowHeight={69}
        columnHeaderHeight={48}
      />
    </FilesTableContainer>
  );
}
