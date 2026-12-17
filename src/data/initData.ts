interface YearlyYeahs {
  year: number;
  yeahs: number;
}

interface DecadeYeahs {
  decade: string;
  yeahs: number;
}

interface LabelYeahs {
  label: string;
  yeahs: number;
  color: string;
}

interface RankedSong {
  rank: number;
  yeahs: number;
  song: string;
  album: string;
  year: number;
}

export interface MilestoneSong {
  badge: string;
  song: string;
  album: string;
  year: number;
}

interface YearStat {
  value: number;
  label: string;
  fillColor: string;
  description: string;
}

export const TOTAL_YEAHS = 647;

export const yeahsPerYear = [
  { year: 1990, yeahs: 2 },
  { year: 1991, yeahs: 0 },
  { year: 1992, yeahs: 14 },
  { year: 1993, yeahs: 0 },
  { year: 1994, yeahs: 25 },
  { year: 1995, yeahs: 39 },
  { year: 1996, yeahs: 6 },
  { year: 1997, yeahs: 29 },
  { year: 1998, yeahs: 114 },
  { year: 1999, yeahs: 101 },
  { year: 2000, yeahs: 20 },
  { year: 2001, yeahs: 36 },
  { year: 2002, yeahs: 67 },
  { year: 2003, yeahs: 25 },
  { year: 2004, yeahs: 25 },
  { year: 2005, yeahs: 8 },
  { year: 2006, yeahs: 10 },
  { year: 2007, yeahs: 41 },
  { year: 2008, yeahs: 26 },
  { year: 2009, yeahs: 5 },
  { year: 2010, yeahs: 0 },
  { year: 2011, yeahs: 17 },
  { year: 2012, yeahs: 1 },
  { year: 2013, yeahs: 0 },
  { year: 2014, yeahs: 12 },
  { year: 2015, yeahs: 0 },
  { year: 2016, yeahs: 1 },
  { year: 2017, yeahs: 9 },
  { year: 2018, yeahs: 14 },
  { year: 2019, yeahs: 0 },
  { year: 2020, yeahs: 0 },
  { year: 2021, yeahs: 0 },
  { year: 2022, yeahs: 0 },
  { year: 2023, yeahs: 0 },
  { year: 2024, yeahs: 0 },
  { year: 2025, yeahs: 0 },
] satisfies readonly YearlyYeahs[];

export const yeahsPerDecade = [
  { decade: '1990 - 1999', yeahs: 330 },
  { decade: '2000 - 2009', yeahs: 263 },
  { decade: '2010 - 2019', yeahs: 54 },
  { decade: '2020 - 2025', yeahs: 0 },
] satisfies readonly DecadeYeahs[];

export const yeahsPerLabel = {
  labels: [
    {
      label: 'Captain Records (1990)',
      yeahs: 2,
      color: '#ffbc09',
    },
    {
      label: 'Pony Canyon (1991-1993)',
      yeahs: 14,
      color: '#e70023',
    },
    {
      label: 'King Records (1994-2006)',
      yeahs: 505,
      color: '#009944',
    },
    {
      label: 'Avex Trax (2006-2016)',
      yeahs: 90,
      color: '#004ca3',
    },
    {
      label: 'Delicious Label (2016-2025)',
      yeahs: 36,
      color: '#080808',
    },
  ],
} satisfies { labels: readonly LabelYeahs[] };

export const topYeahSongs = [
  {
    rank: 1,
    yeahs: 76,
    song: 'Like a Lovesong (Back to Back)',
    album: 'Little Busters',
    year: 1998,
  },
  {
    rank: 2,
    yeahs: 42,
    song: 'Rookie Jet',
    album: 'Thank you, My Twilight',
    year: 2002,
  },
  {
    rank: 3,
    yeahs: 35,
    song: 'Back Seat Dog',
    album: 'Happy Bivouac',
    year: 1999,
  },
] satisfies readonly RankedSong[];

export const firstYeahSong = {
  badge: "First 'yeah' song",
  song: 'Never Find',
  album: "90's My Life",
  year: 1990,
} satisfies MilestoneSong;

export const lastYeahSong = {
  badge: "Last 'yeah' song",
  song: 'Before going bed',
  album: 'Rebroadcast',
  year: 2018,
} satisfies MilestoneSong;

export const yearStats = [
  {
    value: 68.57,
    label: '24',
    fillColor: '#28a745',
    description: "years with some 'yeahs'! 😀",
  },
  {
    value: 45.71,
    label: '16',
    fillColor: '#28a745',
    description: "years with 'yeahs' in a row! 😄",
  },
  {
    value: 34.28,
    label: '12',
    fillColor: '#dc3545',
    description: "years with no 'yeahs' ☹️",
  },
] satisfies readonly YearStat[];
