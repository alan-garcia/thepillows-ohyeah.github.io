import type { Song } from '../types/song';

const SEARCHABLE_FIELDS = ['songName', 'albumName'] as const;

export function filterSongs(
  songs: readonly Song[],
  searchTerm: string,
): readonly Song[] {
  const normalizedTerm = searchTerm.trim().toLowerCase();

  if (normalizedTerm.length === 0) {
    return songs;
  }

  return songs.filter((song) =>
    [...SEARCHABLE_FIELDS.map((field) => song[field]), String(song.year)].some(
      (value) => value.toLowerCase().includes(normalizedTerm),
    ),
  );
}
