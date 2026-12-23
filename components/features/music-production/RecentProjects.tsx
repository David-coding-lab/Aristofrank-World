'use client';

import { useEffect } from 'react';
import TrackList from '@/components/features/music-production/TrackList';
import { useMusicPlayer } from '@/components/features/music-production/MusicPlayerContext';
import type { PlayerTrack } from '@/components/features/music-production/types';

interface RecentProjectsProps {
  tracks: PlayerTrack[];
}

export default function RecentProjects({ tracks }: RecentProjectsProps) {
  const { currentTrack, setQueue, playTrack } = useMusicPlayer();

  // Hand this page's tracks to the app-wide player so next/previous follow the
  // visible list while audio keeps playing across navigation.
  useEffect(() => {
    setQueue(tracks);
  }, [setQueue, tracks]);

  if (tracks.length === 0) {
    return (
      <p className="font-['Open_Sans'] text-sm text-sand sm:text-base">
        No tracks have been published yet.
      </p>
    );
  }

  return (
    <div className="w-full">
      <TrackList
        tracks={tracks}
        activeTrackId={currentTrack?.id ?? null}
        onSelectTrack={(track) => playTrack(track.id)}
      />

      <p className="mt-8 text-center font-['Open_Sans'] text-xs leading-relaxed text-sand/70">
        Demo instrumentals courtesy of{' '}
        <a
          href="https://www.soundhelix.com/audio-examples"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-sand/40 underline-offset-2 transition hover:text-accent"
        >
          SoundHelix
        </a>{' '}
        and T. Sch&uuml;rger.
      </p>
    </div>
  );
}
