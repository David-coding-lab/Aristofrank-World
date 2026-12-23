'use client';

import { useEffect } from 'react';
import { useMusicPlayer } from './MusicPlayerContext';
import type { PlayerTrack } from './types';

interface PlayerQueueSyncProps {
  tracks: PlayerTrack[];
}

/** Registers a playable queue with the app-wide player without rendering track rows. */
export function PlayerQueueSync({ tracks }: PlayerQueueSyncProps) {
  const { setQueue } = useMusicPlayer();

  useEffect(() => {
    setQueue(tracks);
  }, [setQueue, tracks]);

  return null;
}
