'use client';

import { Box, BoxProps, styled } from '@mui/material';

export const FilesTableContainer = styled(Box)<BoxProps>(() => ({
  // border: "6px solid #FFF",
  // borderRadius: "25px",
  width: '1500px',
  backgroundColor: '#061116 !important',
  /* ------------------------------------------------------------------ */
  /*                              ROOT                                  */
  /* ------------------------------------------------------------------ */
  '& .MuiDataGrid-root': {
    border: 'none',
    backgroundColor: '#061116',
  },

  /* ------------------------------------------------------------------ */
  /*                           COLUMN HEADERS                            */
  /* ------------------------------------------------------------------ */
  '& .MuiDataGrid-columnHeaders': {
    backgroundColor: '#061116',
    borderBottom: '1px solid #17252b !important',
    color: '#1efd12',
  },
  '& .MuiDataGrid-columnHeader': {
    backgroundColor: '#061116 !important',
    outline: 'none !important',
  },
  '& .MuiDataGrid-columnHeaderTitle': {
    fontSize: 13,
    fontWeight: 500,
  },

  /* ------------------------------------------------------------------ */
  /*                                CELLS                               */
  /* ------------------------------------------------------------------ */
  '& .MuiDataGrid-cell': {
    borderBottom: '1px solid #17252b',
    outline: 'none !important',
    display: 'flex',
    alignItems: 'center',
  },

  /* ------------------------------------------------------------------ */
  /*                                ROWS                                */
  /* ------------------------------------------------------------------ */

  '& .MuiDataGrid-row': {
    backgroundColor: '#0A181C !important',
    minHeight: '69px !important',
    maxHeight: '69px !important',
  },
  '& .MuiDataGrid-row:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.025) !important',
  },
  '& .MuiDataGrid-row.Mui-selected': {
    backgroundColor: '#0b191f',
  },
  '& .MuiDataGrid-row.Mui-selected:hover': {
    backgroundColor: '#0b191f !important',
  },

  /* ------------------------------------------------------------------ */
  /*                              FOOTER                                */
  /* ------------------------------------------------------------------ */
  '& .MuiDataGrid-footerContainer': {
    display: 'none',
  },

  /* ------------------------------------------------------------------ */
  /*                         COLUMN SEPARATOR                            */
  /* ------------------------------------------------------------------ */
  '& .MuiDataGrid-columnSeparator': {
    display: 'none',
  },

  /* ------------------------------------------------------------------ */
  /*                               FILLER                                */
  /* ------------------------------------------------------------------ */
  // "& .MuiDataGrid-filler": {
  //   display: "none",
  // },
  '& .MuiDataGrid-filler': {
    backgroundColor: '#061116 !important',
  },
  /* ------------------------------------------------------------------ */
  /*                           VIRTUAL SCROLLER                          */
  /* ------------------------------------------------------------------ */
  '& .MuiDataGrid-virtualScroller': {
    overflowX: 'hidden',
  },
}));
