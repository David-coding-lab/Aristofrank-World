'use client';

import { useMemo, useState, type ReactNode } from 'react';
import ArtistCard from '@/components/ui/ArtistCard';
import NavLinks from '@/components/ui/NavLinks';
import type { ArtistSummary } from '@/lib/content/types';

interface ArtistDirectoryProps {
  artists: ArtistSummary[];
  /** Server-rendered content shown between the genre tabs and the artist grid. */
  children?: ReactNode;
}

const ARTISTS_PER_PAGE = 6;
const ALL_LABEL = 'All';

/** Collects each distinct genre from the roster in alphabetical order. */
function collectGenreLabels(artists: ArtistSummary[]): string[] {
  const genres = new Map<string, string>();
  for (const artist of artists) {
    for (const rawGenre of artist.genre) {
      const label = rawGenre.trim();
      if (!label) continue;
      const key = label.toLowerCase();
      if (!genres.has(key)) genres.set(key, label);
    }
  }
  return [...genres.values()].sort((first, second) => first.localeCompare(second));
}

export function ArtistDirectory({ artists, children }: ArtistDirectoryProps) {
  const genreLabels = useMemo(() => collectGenreLabels(artists), [artists]);
  const filterLabels = useMemo(() => [ALL_LABEL, ...genreLabels], [genreLabels]);
  const [activeFilter, setActiveFilter] = useState(ALL_LABEL);
  const [visibleCount, setVisibleCount] = useState(ARTISTS_PER_PAGE);

  const normalizedFilter = activeFilter.toLowerCase();
  const filteredArtists =
    activeFilter === ALL_LABEL
      ? artists
      : artists.filter((artist) =>
          artist.genre.some((genre) => genre.trim().toLowerCase() === normalizedFilter)
        );

  const visibleArtists = filteredArtists.slice(0, visibleCount);

  function handleFilterChange(label: string) {
    setActiveFilter(label);
    setVisibleCount(ARTISTS_PER_PAGE);
  }

  return (
    <>
      <div className="mt-10 mb-12 flex w-full justify-start sm:mt-12 sm:mb-16">
        <NavLinks links={filterLabels} defaultActive={ALL_LABEL} onChange={handleFilterChange} />
      </div>

      {children}

      <div className="mb-20 flex flex-col gap-10">
        {visibleArtists.length > 0 ? (
          <div
            className="mx-auto grid w-full max-w-7xl
              grid-cols-[repeat(auto-fill,minmax(min(100%,250px),280px))]
              justify-center gap-4 px-4 sm:px-6 lg:px-8"
          >
            {visibleArtists.map((artist) => (
              <ArtistCard
                key={artist.id}
                artistName={artist.name}
                artistSongStyle={artist.genre.join(', ')}
                profileLink={artist.profileUrl}
                imageUrl={artist.profileImage}
              />
            ))}
          </div>
        ) : (
          <p className="mx-auto max-w-7xl px-4 text-center text-sm text-sand sm:px-6 sm:text-base">
            No artists in this genre yet.
          </p>
        )}

        {visibleCount < filteredArtists.length && (
          <button
            type="button"
            onClick={() => setVisibleCount((previous) => previous + ARTISTS_PER_PAGE)}
            className="self-center rounded-md bg-[#393628] px-6 py-3
              text-sm font-medium text-white transition-colors
              hover:bg-[#4a4736]"
          >
            Load More
          </button>
        )}
      </div>
    </>
  );
}
