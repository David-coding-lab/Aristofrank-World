'use client';

import Image from 'next/image';
import type { StreamingLink } from '@/lib/content/streaming-links';
import { useMusicPlayer } from './MusicPlayerContext';
import { MusicLikeButton } from './MusicLikeButton';
import { MusicPlatformLinks } from './MusicPlatformLinks';

interface MusicBannerProps {
  songId: string | null;
  songName: string;
  songDescription: string;
  songImage: string;
  artistName: string;
  streamingLinks: StreamingLink[];
  /** Server-loaded like state for the current viewer. */
  initialLiked?: boolean;
  /** Public total loaded with the track. */
  likeCount?: number;
  /** Guests are sent to sign-in when they try to like a track. */
  isSignedIn?: boolean;
  /** Small uppercase line above the song title. */
  eyebrow?: string;
  /** Heading level keeps the document outline intact when nested in a section. */
  headingLevel?: 'h2' | 'h3';
  /** Reserve fetch priority for the primary above-the-fold image only. */
  priorityImage?: boolean;
}

function MusicBanner({
  songId,
  songName,
  songDescription,
  songImage,
  artistName,
  streamingLinks,
  initialLiked = false,
  likeCount = 0,
  isSignedIn = false,
  eyebrow = 'Featured Production',
  headingLevel = 'h2',
  priorityImage = true,
}: MusicBannerProps) {
  const { playTrack } = useMusicPlayer();
  const Heading = headingLevel;

  return (
    <div className="flex w-full flex-col items-center gap-8 rounded-2xl bg-[#201F18] p-6 font-['Open_Sans'] sm:p-8 md:flex-row md:gap-8 xl:gap-12">
      {/* Cover image */}
      <div className="relative aspect-[1.23/1] w-full shrink-0 overflow-hidden rounded-2xl md:w-[40%] xl:w-[45%]">
        <Image
          src={songImage}
          alt={`${songName} — ${artistName}`}
          fill
          priority={priorityImage}
          sizes="(max-width: 768px) 100vw, 45vw"
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex w-full flex-1 flex-col md:w-auto">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent sm:text-base">
          {eyebrow} &middot; {artistName}
        </p>

        <Heading className="mt-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
          &ldquo;{songName}&rdquo;
        </Heading>

        <p className="mt-5 max-w-xl text-sm font-semibold leading-relaxed text-neutral-400 sm:text-base">
          {songDescription}
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:mt-10">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => songId && playTrack(songId)}
              disabled={!songId}
              className="flex min-h-[44px] items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-black transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="material-symbols-outlined !text-[20px]" aria-hidden="true">
                play_arrow
              </span>
              Play Now
            </button>

            <MusicLikeButton
              musicId={songId}
              songName={songName}
              initialLiked={initialLiked}
              initialCount={likeCount}
              isSignedIn={isSignedIn}
            />
          </div>

          <MusicPlatformLinks links={streamingLinks} iconOnly />
        </div>
      </div>
    </div>
  );
}

export default MusicBanner;
