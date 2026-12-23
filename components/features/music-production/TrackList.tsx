'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { PlayerTrack } from './types';

interface TrackRowProps {
  track: PlayerTrack;
  isActive: boolean;
  onSelect?: (track: PlayerTrack) => void;
}

function TrackRow({ track, isActive, onSelect }: TrackRowProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(track)}
      aria-label={`Play ${track.title} by ${track.artist}`}
      aria-pressed={isActive}
      className={`group flex w-full items-center gap-3 rounded-xl border p-2 text-left transition sm:gap-4 sm:p-3 ${
        isActive ? 'border-accent/60 bg-white/5' : 'border-transparent hover:bg-white/5'
      }`}
    >
      {/* Cover art */}
      <div className="relative flex h-16 w-16 shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-20">
        <Image
          src={track.cover}
          alt={`${track.title} — ${track.artist}`}
          fill
          sizes="80px"
          className="object-cover"
        />

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span
            className="material-symbols-outlined !text-[40px] text-white"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            play_arrow
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
        <div className="min-w-0">
          <p
            className={`truncate text-base font-bold sm:text-lg ${
              isActive ? 'text-accent' : 'text-secondary'
            }`}
          >
            &ldquo;{track.title}&rdquo;
          </p>
          <p className="mt-1 truncate text-sm font-bold text-[#A8A28A] transition group-hover:text-white">
            {track.artist}
          </p>
        </div>

        {/* Duration */}
        <p className="shrink-0 pr-1 text-sm font-bold tabular-nums text-[#A8A28A] sm:pr-2 sm:text-base">
          {track.duration}
        </p>
      </div>
    </button>
  );
}

interface TrackListProps {
  tracks: PlayerTrack[];
  initialCount?: number;
  step?: number;
  activeTrackId?: string | null;
  onSelectTrack?: (track: PlayerTrack) => void;
}

function TrackList({
  tracks,
  initialCount = 3,
  step = 3,
  activeTrackId = null,
  onSelectTrack,
}: TrackListProps) {
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const hasMore = visibleCount < tracks.length;

  return (
    <div className="flex w-full flex-col font-['Open_Sans']">
      <div className="flex flex-col gap-3 sm:gap-4">
        {tracks.slice(0, visibleCount).map((track) => (
          <TrackRow
            key={track.id}
            track={track}
            isActive={track.id === activeTrackId}
            onSelect={onSelectTrack}
          />
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={() => setVisibleCount((count) => count + step)}
          className="mx-auto mt-8 min-h-[44px] rounded-full border border-accent px-10 py-3.5 text-sm font-bold text-accent transition hover:bg-accent hover:text-black"
        >
          Show More
        </button>
      )}
    </div>
  );
}

export default TrackList;
