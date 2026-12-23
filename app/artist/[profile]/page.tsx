import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/features/layout/SiteHeader';
import { SiteFooter } from '@/components/features/layout/SiteFooter';
import ProfileBanner from '@/app/artist/[profile]/components/ProfileBanner';
import RecentProjects from '@/components/features/music-production/RecentProjects';
import ArtistsCard from '@/components/features/music-production/ArtistsCard';
import { musicToPlayerTrack } from '@/components/features/music-production/musicToPlayerTrack';
import CTASection from '@/components/ui/CTASection';
import { ArtistBreadcrumbs } from '@/components/features/artist/ArtistBreadcrumbs';
import { ArtistJsonLd } from '@/components/features/artist/ArtistJsonLd';
import { LatestReleaseSection } from '@/components/features/artist/LatestReleaseSection';
import { getArtistBySlug, getRelatedArtists } from '@/lib/content/artists';
import { getRecentRelease } from '@/lib/content/latest-release';
import { getMusic } from '@/lib/content/music';
import { getCurrentUser } from '@/lib/auth/session';
import { pageMetadata, truncateDescription } from '@/lib/seo';

interface ArtistProfilePageProps {
  params: Promise<{ profile: string }>;
}

export async function generateMetadata({ params }: ArtistProfilePageProps): Promise<Metadata> {
  const { profile } = await params;
  const artist = await getArtistBySlug(profile);

  if (!artist) {
    return {
      title: 'Artist not found',
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    title: artist.name,
    description: truncateDescription(artist.bio),
    path: artist.profileUrl,
    imageUrl: artist.profileImage,
    imageAlt: `${artist.name} — ${artist.genre.join(', ')}`,
  });
}

export default async function ArtistProfilePage({ params }: ArtistProfilePageProps) {
  const { profile } = await params;
  const artist = await getArtistBySlug(profile);

  if (!artist) notFound();

  const viewer = await getCurrentUser();
  const [music, relatedArtists] = await Promise.all([
    getMusic({ artistProfileUrl: artist.profileUrl, viewerId: viewer?.id ?? null }),
    getRelatedArtists(artist.id),
  ]);
  // Tracks are ordered oldest first, so the final entry is the newest release.
  const latestRelease = getRecentRelease(music.length > 0 ? music[music.length - 1] : null);
  const tracks = music.map(musicToPlayerTrack);

  return (
    <div className="h-fit w-full bg-primary">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <ArtistBreadcrumbs artistName={artist.name} profileUrl={artist.profileUrl} />
        <ProfileBanner
          artistName={artist.name}
          artistDescription={artist.bio}
          artistImage={artist.profileImage}
          artistSongStyle={artist.genre.join(', ')}
          streamingLinks={artist.streamingLinks}
        />
      </main>

      {latestRelease && (
        <LatestReleaseSection
          release={latestRelease}
          headingId="artist-latest-release-heading"
          isSignedIn={Boolean(viewer)}
          className="mx-auto mt-16 max-w-6xl px-4 sm:mt-20 sm:px-6"
        />
      )}

      <section
        className="mx-auto mt-16 max-w-6xl px-4 sm:mt-20 sm:px-6"
        aria-labelledby="artist-songs-heading"
      >
        <h2
          id="artist-songs-heading"
          className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl"
        >
          Songs
        </h2>
        <div className="mt-6">
          {tracks.length > 0 ? (
            <RecentProjects tracks={tracks} />
          ) : (
            <p className="font-body text-sm text-sand sm:text-base">
              No tracks have been published for {artist.name} yet.
            </p>
          )}
        </div>
      </section>

      {relatedArtists.length > 0 && (
        <section
          className="mx-auto mb-16 mt-16 max-w-6xl px-4 sm:mt-20 sm:px-6"
          aria-labelledby="more-artists-heading"
        >
          <div className="flex items-center justify-between gap-4">
            <h2
              id="more-artists-heading"
              className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl"
            >
              More Artists
            </h2>
            <Link
              href="/artist"
              className="inline-flex min-h-[44px] items-center font-body text-sm font-semibold text-accent transition-colors hover:text-white"
            >
              See More
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArtists.map((related) => (
              <ArtistsCard
                key={related.id}
                artistName={related.name}
                artistRoles={related.genre.join(', ')}
                artistImage={related.profileImage}
                artistLink={related.profileUrl}
              />
            ))}
          </div>
        </section>
      )}

      <CTASection />
      <SiteFooter />
      <ArtistJsonLd artist={artist} />
    </div>
  );
}
