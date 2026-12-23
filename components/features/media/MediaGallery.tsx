'use client';

import { useState } from 'react';
import MediaCard from './MediaCard';
import type { MediaSummary } from '@/lib/content/types';

const FILTERS = ['All', 'News', 'Opinion', 'Culture'] as const;
type MediaFilter = (typeof FILTERS)[number];

interface MediaGalleryProps {
  entries: MediaSummary[];
}

function matchesFilter(entry: MediaSummary, filter: MediaFilter): boolean {
  if (filter === 'All') return true;
  return entry.category.trim().toLowerCase() === filter.toLowerCase();
}

/** Filterable editorial grid; entries come from the Media table. */
function MediaGallery({ entries }: MediaGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<MediaFilter>('All');
  const visibleEntries = entries.filter((entry) => matchesFilter(entry, activeFilter));

  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 px-4 pb-4 pt-5 sm:px-6 lg:pb-6">
        <div
          role="group"
          aria-label="Filter media by category"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {FILTERS.map((filter) => {
            const isActive = filter === activeFilter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`min-h-[44px] whitespace-nowrap rounded-lg px-4 py-2 font-['Open_Sans',sans-serif] text-xs font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-5 sm:text-sm md:text-base ${
                  isActive
                    ? 'bg-accent text-[#171611]'
                    : 'bg-[#393628] text-white hover:bg-[#4A4737]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <p className="font-body text-xs text-sand sm:text-sm" aria-live="polite">
          {visibleEntries.length} {visibleEntries.length === 1 ? 'story' : 'stories'}
          {activeFilter === 'All' ? '' : ` in ${activeFilter}`}
        </p>
      </div>

      <section
        aria-label={
          activeFilter === 'All' ? 'All media coverage' : `${activeFilter} media coverage`
        }
        className="mx-auto w-full max-w-screen-xl px-4 pb-14 pt-4 sm:px-6 sm:pb-16 lg:px-8"
      >
        {visibleEntries.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleEntries.map((entry) => (
              <MediaCard key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <p className="mx-auto max-w-xl rounded-2xl bg-[#201F18] p-8 text-center font-body text-sm leading-relaxed text-sand sm:text-base">
            No {activeFilter === 'All' ? 'media coverage' : activeFilter.toLowerCase()} stories have
            been published yet. Check back soon.
          </p>
        )}
      </section>
    </div>
  );
}

export default MediaGallery;
