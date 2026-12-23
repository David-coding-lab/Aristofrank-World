import Link from 'next/link';
import MusicBanner from '@/components/features/music-production/MusicBanner';
import { musicToPlayerTrack } from '@/components/features/music-production/musicToPlayerTrack';
import { PlayerQueueSync } from '@/components/features/music-production/PlayerQueueSync';
import type { MusicSummary } from '@/lib/content/types';

interface LatestReleaseSectionProps {
  release: MusicSummary;
  headingId: string;
  spotlighted?: boolean;
  showProfileLink?: boolean;
  registerPlayerQueue?: boolean;
  priorityImage?: boolean;
  isSignedIn?: boolean;
  className?: string;
}

/**
 * Spotlight card for an artist's newest release. Reuses the featured music
 * banner so playback, likes, and platform buttons behave consistently.
 */
export function LatestReleaseSection({
  release,
  headingId,
  spotlighted = false,
  showProfileLink = false,
  registerPlayerQueue = false,
  priorityImage = false,
  isSignedIn = false,
  className = '',
}: LatestReleaseSectionProps) {
  return (
    <section className={className} aria-labelledby={headingId}>
      {registerPlayerQueue && <PlayerQueueSync tracks={[musicToPlayerTrack(release)]} />}

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h2
            id={headingId}
            className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl"
          >
            Latest Release
          </h2>
          {spotlighted && (
            <span className="inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-body text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              Artist Spotlight
            </span>
          )}
        </div>

        {showProfileLink && (
          <Link
            href={release.artistProfileUrl}
            className="inline-flex min-h-[44px] items-center gap-1 font-body text-sm font-semibold text-accent transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            View {release.artistName}&apos;s profile <span aria-hidden="true">&rarr;</span>
          </Link>
        )}
      </div>

      <div className="mt-6">
        <MusicBanner
          songId={release.id}
          songName={release.title}
          songDescription={release.description}
          songImage={release.coverImage}
          artistName={release.artistName}
          streamingLinks={release.streamingLinks}
          eyebrow="Latest Release"
          headingLevel="h3"
          priorityImage={priorityImage}
          initialLiked={release.likedByViewer}
          likeCount={release.likeCount}
          isSignedIn={isSignedIn}
        />
      </div>
    </section>
  );
}
