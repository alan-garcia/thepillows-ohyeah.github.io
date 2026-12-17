import { useEffect, useState } from 'react';

import { isSongArray } from '../types/song';
import type { Song } from '../types/song';

interface UseSongsResult {
  songs: Song[];
  isLoading: boolean;
  error: string | null;
}

const SONGS_URL = `${import.meta.env.BASE_URL}thepillowsYeahSongs.json`;

export function useSongs(): UseSongsResult {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchSongs(): Promise<void> {
      try {
        const response = await fetch(SONGS_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Could not load the songs list (HTTP ${response.status}).`);
        }

        const payload: unknown = await response.json();
        if (!isSongArray(payload)) {
          throw new Error('The songs list has an unexpected format.');
        }

        setSongs(payload);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          error instanceof Error
            ? error.message
            : 'Unknown error while loading the songs list.',
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void fetchSongs();

    return () => controller.abort();
  }, []);

  return { songs, isLoading, error };
}
