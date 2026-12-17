import { describe, expect, it } from 'vitest';

import { isSong, isSongArray } from './song';

const VALID_SONG = {
  id: 1,
  songName: 'Never Find',
  albumName: "90's My Life",
  discType: 'Album',
  year: 1990,
  numberOfYeah: 2,
};

describe('isSong', () => {
  it('accepts a well-formed song', () => {
    expect(isSong(VALID_SONG)).toBe(true);
  });

  it.each<unknown>([
    null,
    undefined,
    42,
    'Never Find',
    [],
    {},
    { ...VALID_SONG, year: '1990' },
    { ...VALID_SONG, numberOfYeah: null },
  ])('rejects invalid payload %o', (value) => {
    expect(isSong(value)).toBe(false);
  });
});

describe('isSongArray', () => {
  it('accepts an array of well-formed songs', () => {
    expect(isSongArray([VALID_SONG, { ...VALID_SONG, id: 2 }])).toBe(true);
  });

  it('rejects a payload that is not an array', () => {
    expect(isSongArray(VALID_SONG)).toBe(false);
  });

  it('rejects arrays containing invalid songs', () => {
    expect(isSongArray([VALID_SONG, { songName: 'Missing fields' }])).toBe(false);
  });
});
