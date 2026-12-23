'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import MusicPlayer from './MusicPlayer';
import { MusicPlayerContext, type MusicPlayerState } from './MusicPlayerContext';
import type { PlayerTrack } from './types';

interface MusicPlayerProviderProps {
  children: ReactNode;
}

/**
 * App-wide audio player mounted in the root layout so playback survives
 * client-side navigation. Pages register their playable queue through
 * `setQueue`; the single <audio> element and floating player live here and
 * never unmount while the visitor moves between routes.
 */
export function MusicPlayerProvider({ children }: MusicPlayerProviderProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const pendingPlayRef = useRef(false);
  const [queue, setQueueState] = useState<PlayerTrack[]>([]);
  const [currentTrack, setCurrentTrack] = useState<PlayerTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const setQueue = useCallback((tracks: PlayerTrack[]) => {
    setQueueState((previous) => {
      const unchanged =
        previous.length === tracks.length &&
        previous.every(
          (track, index) =>
            track.id === tracks[index].id && track.audioUrl === tracks[index].audioUrl
        );
      return unchanged ? previous : tracks;
    });
  }, []);

  const playTrack = useCallback(
    (trackId: string) => {
      const audio = audioRef.current;
      if (!audio) return;

      const target =
        queue.find((track) => track.id === trackId) ??
        (currentTrack?.id === trackId ? currentTrack : null);
      if (!target) return;

      if (currentTrack?.id === trackId) {
        audio.currentTime = 0;
        void audio.play().catch(() => setIsPlaying(false));
        return;
      }

      pendingPlayRef.current = true;
      setCurrentTime(0);
      setDuration(0);
      setCurrentTrack(target);
    },
    [currentTrack, queue]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack || !pendingPlayRef.current) return;

    pendingPlayRef.current = false;
    audio.load();
    void audio.play().catch(() => setIsPlaying(false));
  }, [currentTrack]);

  const stepTrack = useCallback(
    (offset: number) => {
      if (queue.length === 0) return;

      const currentIndex = currentTrack
        ? queue.findIndex((track) => track.id === currentTrack.id)
        : -1;
      const baseIndex = currentIndex === -1 ? (offset > 0 ? -1 : 0) : currentIndex;
      const nextIndex = (baseIndex + offset + queue.length) % queue.length;
      playTrack(queue[nextIndex].id);
    },
    [currentTrack, playTrack, queue]
  );

  const playNext = useCallback(() => stepTrack(1), [stepTrack]);
  const playPrevious = useCallback(() => stepTrack(-1), [stepTrack]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack) {
      const firstTrack = queue[0];
      if (firstTrack) playTrack(firstTrack.id);
      return;
    }

    if (audio.paused) {
      void audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [currentTrack, playTrack, queue]);

  const closePlayer = useCallback(() => {
    audioRef.current?.pause();
    pendingPlayRef.current = false;
    setCurrentTrack(null);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  const progress = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const value = useMemo<MusicPlayerState>(
    () => ({
      queue,
      currentTrack,
      isPlaying,
      progress,
      currentTime,
      duration,
      setQueue,
      playTrack,
      togglePlay,
      playNext,
      playPrevious,
      closePlayer,
    }),
    [
      closePlayer,
      currentTime,
      currentTrack,
      duration,
      isPlaying,
      playNext,
      playPrevious,
      playTrack,
      progress,
      queue,
      setQueue,
      togglePlay,
    ]
  );

  return (
    <MusicPlayerContext.Provider value={value}>
      {children}
      <MusicPlayer
        track={currentTrack}
        isPlaying={isPlaying}
        progress={progress}
        currentTime={currentTime}
        duration={duration}
        onTogglePlay={togglePlay}
        onPrev={playPrevious}
        onNext={playNext}
        onClose={closePlayer}
      />
      <audio
        ref={audioRef}
        src={currentTrack?.audioUrl}
        preload="metadata"
        className="hidden"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={playNext}
        onError={() => setIsPlaying(false)}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          setCurrentTime(audio.currentTime);
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setDuration(audio.duration);
          }
        }}
        onLoadedMetadata={(event) => {
          const audio = event.currentTarget;
          if (Number.isFinite(audio.currentTime) && audio.currentTime > 0) {
            setCurrentTime(audio.currentTime);
          }
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setDuration(audio.duration);
          }
        }}
      />
    </MusicPlayerContext.Provider>
  );
}
