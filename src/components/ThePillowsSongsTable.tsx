import { useMemo, useState } from 'react';
import type { ChangeEvent } from 'react';
import { Alert, Box, useMediaQuery } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';

import { useSongs } from '../hooks/useSongs';
import type { Song } from '../types/song';
import { filterSongs } from '../utils/filterSongs';

// MUI X adds a `title` attribute to every cell rendered with its default
// renderer, which duplicates the visible text. Rendering the formatted value
// ourselves keeps the cell content but drops the redundant tooltip.
const renderCellValue = ({ formattedValue }: { formattedValue?: unknown; }): string => {
  if (typeof formattedValue === 'string' || typeof formattedValue === 'number') {
    return String(formattedValue);
  }

  return '';
};

const COLUMNS: readonly GridColDef<Song>[] = [
  { field: 'id', headerName: '#', width: 60, renderCell: renderCellValue },
  {
    field: 'songName',
    headerName: 'Song Name',
    width: 390,
    flex: 1,
    renderCell: renderCellValue,
  },
  {
    field: 'albumName',
    headerName: 'Album Name',
    width: 250,
    flex: 1,
    renderCell: renderCellValue,
  },
  { field: 'discType', headerName: 'Disc Type', width: 120, renderCell: renderCellValue },
  {
    field: 'year',
    headerName: 'Year',
    type: 'number',
    width: 90,
    renderCell: renderCellValue,
  },
  {
    field: 'numberOfYeah',
    headerName: 'Yeahs',
    type: 'number',
    width: 100,
    renderCell: renderCellValue,
  },
];

const ThePillowsSongsTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { songs, isLoading, error } = useSongs();
  const isCompact = useMediaQuery('(max-width: 640px)');
  const isMedium = useMediaQuery('(max-width: 900px)');

  const filteredSongs = useMemo(
    () => filterSongs(songs, searchTerm),
    [songs, searchTerm],
  );

  // Keep the table readable on phones: the song, year and yeah columns are
  // enough to browse, while the full metadata is still available on desktop.
  const columnVisibilityModel = useMemo(
    () => ({
      id: !isCompact,
      albumName: !isMedium,
      discType: !isMedium,
    }),
    [isCompact, isMedium],
  );

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  return (
    <>
      <div className="tp-search">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="m21 21-4.34-4.34" />
          <circle cx="11" cy="11" r="8" />
        </svg>

        <label htmlFor="tp-search-song" className="visually-hidden">
          Search a song, album, disc type or year
        </label>

        <input
          id="tp-search-song"
          type="search"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search a song, album, or year"
        />
      </div>

      <p className="tp-result-count" role="status" aria-live="polite">
        {isLoading ? 'Loading songs…' : `${filteredSongs.length} songs`}
      </p>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box>
        <DataGrid<Song>
          columns={COLUMNS}
          rows={filteredSongs}
          loading={isLoading}
          columnVisibilityModel={columnVisibilityModel}
          getRowHeight={isCompact ? () => 'auto' : undefined}
          density="compact"
          initialState={{
            sorting: {
              sortModel: [{ field: 'numberOfYeah', sort: 'desc' }],
            },
            pagination: {
              paginationModel: {
                page: 0,
                pageSize: 10,
              },
            },
          }}
          pageSizeOptions={[10, 25, { value: -1, label: 'All' }]}
          autoHeight
          disableRowSelectionOnClick
          disableColumnFilter
          disableColumnMenu
          disableAutosize
          disableColumnResize
        />
      </Box>
    </>
  );
};

export default ThePillowsSongsTable;
