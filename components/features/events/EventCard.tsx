'use client';

import { useState } from 'react';
import NavLinks from '@/components/ui/NavLinks';
import Cards from '@/components/features/events/Card';
import { EVENT_CATEGORIES, type EventCategory } from '@/lib/content/event-categories';
import type { EventSummary } from '@/lib/content/types';

interface EventCardProps {
  events: EventSummary[];
}

const EVENTS_PER_PAGE = 6;
const ALL_LABEL = 'All';
const FILTER_LABELS = [ALL_LABEL, ...EVENT_CATEGORIES.map((category) => category.label)];

function categoryForFilter(label: string): EventCategory | null {
  return EVENT_CATEGORIES.find((category) => category.label === label)?.value ?? null;
}

function EventCard({ events }: EventCardProps) {
  const [activeFilter, setActiveFilter] = useState(ALL_LABEL);
  const [currentPage, setCurrentPage] = useState(1);

  const activeCategory = categoryForFilter(activeFilter);
  const filteredEvents = activeCategory
    ? events.filter((event) => event.category === activeCategory)
    : events;

  const totalPages = Math.ceil(filteredEvents.length / EVENTS_PER_PAGE);
  const startIndex = (currentPage - 1) * EVENTS_PER_PAGE;
  const visibleEvents = filteredEvents.slice(startIndex, startIndex + EVENTS_PER_PAGE);

  function handleFilterChange(label: string) {
    setActiveFilter(label);
    setCurrentPage(1);
  }

  return (
    <section className="w-full">
      <div className="flex justify-start">
        <NavLinks links={FILTER_LABELS} defaultActive={ALL_LABEL} onChange={handleFilterChange} />
      </div>

      {visibleEvents.length === 0 ? (
        <p className="mx-auto max-w-7xl px-4 py-12 text-center text-sand">
          No upcoming events{activeCategory ? ` in ${activeFilter}` : ''} at the moment.
        </p>
      ) : (
        <div
          className="mx-auto mt-10 grid w-full max-w-7xl
          grid-cols-1 items-stretch gap-6 px-4
          sm:grid-cols-2 sm:px-6
          lg:grid-cols-3 lg:gap-8 lg:px-8"
        >
          {visibleEvents.map((event) => (
            <Cards
              key={event.id}
              eventImage={event.coverImage}
              eventDate={new Date(event.date).toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })}
              eventTitle={event.title}
              eventDescription={event.description}
              eventLocation={event.location}
              ticketPrice={event.ticketPrice}
              availableTickets={event.availableTickets}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Event pagination"
          className="mt-12 mb-20 flex flex-wrap items-center
            justify-center gap-2 px-4"
        >
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            disabled={currentPage === 1}
            className="rounded-md border border-[#393628] px-3 py-2
              text-sm text-white transition-colors
              hover:bg-[#393628] disabled:cursor-not-allowed
              disabled:opacity-40"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;
            const isActive = currentPage === page;

            return (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-w-10 rounded-md px-3 py-2
                  text-sm font-semibold transition-colors ${
                    isActive ? 'bg-accent text-primary' : 'text-white hover:bg-[#393628]'
                  }`}
              >
                {page}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
            disabled={currentPage === totalPages}
            className="rounded-md border border-[#393628] px-3 py-2
              text-sm text-white transition-colors
              hover:bg-[#393628] disabled:cursor-not-allowed
              disabled:opacity-40"
          >
            Next
          </button>
        </nav>
      )}
    </section>
  );
}

export default EventCard;
