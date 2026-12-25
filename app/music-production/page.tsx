import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/features/layout/SiteHeader';
import { SiteFooter } from '@/components/features/layout/SiteFooter';
import MusicBanner from '@/components/features/music-production/MusicBanner';
import RecentProjects from '@/components/features/music-production/RecentProjects';
import ArtistsCard from '@/components/features/music-production/ArtistsCard';
import { musicToPlayerTrack } from '@/components/features/music-production/musicToPlayerTrack';
import { getMusic } from '@/lib/content/music';
import { getArtists } from '@/lib/content/artists';
import { getCurrentUser } from '@/lib/auth/session';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Music Production',
  description:
    'Bespoke composition, recording, mixing, mastering, and sonic branding for artists and brands.',
  path: '/music-production',
});

async function MusicProduction() {
  const viewer = await getCurrentUser();
  const [music, artists] = await Promise.all([
    getMusic({ viewerId: viewer?.id ?? null }),
    getArtists(),
  ]);
  const tracks = music.map(musicToPlayerTrack);
  // Tracks are ordered oldest first, so the final entry is the newest release.
  const featured = music[music.length - 1] ?? null;

  return (
    <div className="h-fit w-full bg-primary">
      <SiteHeader />

      <main>
        <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
          <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-accent">
            Our Services
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Music Production
          </h1>
          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-sand sm:text-lg">
            From first demo to final master — bespoke composition, recording, mixing, and sonic
            branding built to give your story its own sound.
          </p>

          <div className="mt-10">
            {featured ? (
              <MusicBanner
                songId={featured.id}
                songName={featured.title}
                songDescription={featured.description}
                songImage={featured.coverImage}
                artistName={featured.artistName}
                streamingLinks={featured.streamingLinks}
                initialLiked={featured.likedByViewer}
                likeCount={featured.likeCount}
                isSignedIn={Boolean(viewer)}
              />
            ) : (
              <p className="rounded-2xl bg-[#201F18] p-8 font-body text-sm text-sand">
                No featured production yet. Check back soon for new releases from the studio.
              </p>
            )}
          </div>
        </section>

        {artists.length > 0 && (
          <section
            className="mx-auto mt-16 max-w-6xl px-4 sm:mt-20 sm:px-6"
            aria-labelledby="top-artists-heading"
          >
            <div className="flex items-center justify-between gap-4">
              <h2
                id="top-artists-heading"
                className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl"
              >
                Top Artists
              </h2>
              <Link
                href="/artist"
                className="inline-flex min-h-[44px] items-center font-body text-sm font-semibold text-accent transition-colors hover:text-white"
              >
                See More
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {artists.map((artist) => (
                <ArtistsCard
                  key={artist.id}
                  artistName={artist.name}
                  artistRoles={artist.genre.join(', ')}
                  artistImage={artist.profileImage}
                  artistLink={artist.profileUrl}
                />
              ))}
            </div>
          </section>
        )}

        <section
          className="mx-auto mt-16 max-w-6xl px-4 pb-16 sm:mt-20 sm:px-6"
          aria-labelledby="recent-projects-heading"
        >
          <h2
            id="recent-projects-heading"
            className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl"
          >
            Recent Projects
          </h2>
          <div className="mt-6">
            <RecentProjects tracks={tracks} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

export default MusicProduction;
