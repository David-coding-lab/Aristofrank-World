'use client';

import Image from 'next/image';
import type { PlayerTrack } from './types';

interface MusicPlayerProps {
  track: PlayerTrack | null;
  isPlaying?: boolean;
  progress?: number; // 0 - 100
  currentTime?: number;
  duration?: number;
  onTogglePlay?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onClose?: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return `${minutes}:${String(remaining).padStart(2, '0')}`;
}

function MusicPlayer({
  track,
  isPlaying = false,
  progress = 0,
  currentTime = 0,
  duration = 0,
  onTogglePlay,
  onPrev,
  onNext,
  onClose,
}: MusicPlayerProps) {
  if (!track) return null;

  const safeProgress = Math.min(100, Math.max(0, progress));
  const totalLabel = duration > 0 ? formatTime(duration) : track.duration;

  return (
    <div
      className="
        fixed z-50 font-['Open_Sans']
        inset-x-3 bottom-3
        sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[420px]
      "
    >
      <div
        role="region"
        aria-label={`Audio player — ${track.title} by ${track.artist}`}
        className="rounded-2xl bg-[#1A1913] p-5 shadow-2xl shadow-black/50 ring-1 ring-white/10 sm:p-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <p className="font-serif text-lg font-bold text-white sm:text-xl">Now playing</p>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close player"
            className="-mr-2 -mt-2 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#A8A28A] transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="material-symbols-outlined !text-[22px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="mt-3 flex items-center gap-4">
          {/* Cover with play / pause toggle */}
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
            className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-[72px] sm:w-[72px]"
          >
            <Image
              src={track.cover}
              alt={`${track.title} — ${track.artist}`}
              fill
              sizes="72px"
              className={`object-cover ${isPlaying ? 'animate-[spin_12s_linear_infinite]' : ''}`}
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/50">
              <span
                className="material-symbols-outlined !text-[32px] text-white"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </span>
          </button>

          {/* Info + progress */}
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-lg font-bold text-white sm:text-xl">{track.title}</p>
                <p className="mt-1 truncate text-xs font-bold text-[#A8A28A]">{track.artist}</p>
              </div>

              {/* Prev / Next */}
              <div className="flex shrink-0 items-center">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous track"
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-white transition hover:bg-white/10 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="material-symbols-outlined !text-[30px]" aria-hidden="true">
                    keyboard_double_arrow_left
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next track"
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-white transition hover:bg-white/10 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="material-symbols-outlined !text-[30px]" aria-hidden="true">
                    keyboard_double_arrow_right
                  </span>
                </button>
              </div>
            </div>

            {/* Progress */}
            <div className="mt-1.5 flex items-center gap-2">
              <div
                role="progressbar"
                aria-label="Track progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(safeProgress)}
                aria-valuetext={`${formatTime(currentTime)} of ${totalLabel}`}
                className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25"
              >
                <div
                  className="h-full rounded-full bg-accent transition-[width] duration-200 ease-linear"
                  style={{ width: `${safeProgress}%` }}
                />
              </div>
              <p className="shrink-0 text-[11px] font-semibold tabular-nums text-[#A8A28A]">
                {formatTime(currentTime)} / {totalLabel}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MusicPlayer;
