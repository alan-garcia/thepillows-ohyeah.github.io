export interface Song {
  id: number;
  songName: string;
  albumName: string;
  discType: string;
  year: number;
  numberOfYeah: number;
}

export function isSong(value: unknown): value is Song {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'number' &&
    typeof candidate.songName === 'string' &&
    typeof candidate.albumName === 'string' &&
    typeof candidate.discType === 'string' &&
    typeof candidate.year === 'number' &&
    typeof candidate.numberOfYeah === 'number'
  );
}

export function isSongArray(value: unknown): value is Song[] {
  return Array.isArray(value) && value.every(isSong);
}
