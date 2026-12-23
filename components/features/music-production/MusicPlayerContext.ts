'use client';

import { createContext, useContext } from 'react';
import type { PlayerTrack } from './types';

export interface MusicPlayerState {
  /** Tracks registered by the current page, used for next/previous. */
  queue: PlayerTrack[];
  currentTrack: PlayerTrack | null;
  isPlaying: boolean;
  progress: number;
  currentTime: number;
  duration: number;
  setQueue: (tracks: PlayerTrack[]) => void;
  playTrack: (trackId: string) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrevious: () => void;
  closePlayer: () => void;
}

export const MusicPlayerContext = createContext<MusicPlayerState | null>(null);

export function useMusicPlayer(): MusicPlayerState {
  const context = useContext(MusicPlayerContext);
  if (!context) {
    throw new Error('useMusicPlayer must be used within a MusicPlayerProvider');
  }
  return context;
}
