import { describe, expect, it } from 'vitest';

import type { Song } from '../types/song';
import { filterSongs } from './filterSongs';

const SONGS: readonly Song[] = [
  {
    id: 1,
    songName: 'Never Find',
    albumName: "90's My Life",
    discType: 'Album',
    year: 1990,
    numberOfYeah: 2,
  },
  {
    id: 2,
    songName: 'Like a Lovesong (Back to Back)',
    albumName: 'Little Busters',
    discType: 'Album',
    year: 1998,
    numberOfYeah: 76,
  },
  {
    id: 3,
    songName: 'Rookie Jet',
    albumName: 'Thank you, My Twilight',
    discType: 'Album',
    year: 2002,
    numberOfYeah: 42,
  },
];

describe('filterSongs', () => {
  it('returns every song when the search term is empty or blank', () => {
    expect(filterSongs(SONGS, '')).toEqual(SONGS);
    expect(filterSongs(SONGS, '   ')).toEqual(SONGS);
  });

  it('matches song names case-insensitively', () => {
    expect(filterSongs(SONGS, 'ROOKIE')).toEqual([SONGS[2]]);
  });

  it('matches album names', () => {
    expect(filterSongs(SONGS, 'little busters')).toEqual([SONGS[1]]);
  });

  it('matches years as text', () => {
    expect(filterSongs(SONGS, '1990')).toEqual([SONGS[0]]);
    expect(filterSongs(SONGS, '200')).toEqual([SONGS[2]]);
  });

  it('returns an empty list when nothing matches', () => {
    expect(filterSongs(SONGS, 'not a real song')).toEqual([]);
  });

  it('does not mutate the original list', () => {
    const snapshot = [...SONGS];

    filterSongs(SONGS, 'jet');

    expect(SONGS).toEqual(snapshot);
  });
});
