import { EVENT_CATEGORIES } from '../../lib/content/event-categories';
import { artistProfilePath, normalizeArtistSlug } from '../../lib/content/artist-url';
import {
  MUSIC_PLATFORM_FIELDS,
  isHttpsUrl,
  type StreamingLinkFields,
} from '../../lib/content/streaming-links';
import type { SeedData } from './types';

const REQUIRED_MEDIA_CATEGORIES = ['News', 'Opinion', 'Culture'];

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Invalid seed data: ${message}`);
}

function assertUnique(values: string[], label: string): void {
  const duplicates = values.filter((value, index) => values.indexOf(value) !== index);
  assert(duplicates.length === 0, `duplicate ${label}: ${duplicates.join(', ')}`);
}

function assertStreamingLinks(links: StreamingLinkFields, label: string): void {
  for (const platform of MUSIC_PLATFORM_FIELDS) {
    const value = links[platform.field];
    if (value === undefined || value === null) continue;
    assert(
      typeof value === 'string' && value.trim().length > 0 && isHttpsUrl(value.trim()),
      `${label} has an invalid ${platform.field}`
    );
  }
}

/** Cross-reference checks so a bad link fails before a transaction touches the database. */
export function validateSeedData(data: SeedData): void {
  assertUnique(
    data.artists.map((artist) => artist.id),
    'artist id'
  );
  assertUnique(
    data.artists.map((artist) => artist.profileUrl),
    'artist profileUrl'
  );
  assert(data.artists.length > 0, 'at least one artist is required');

  const spotlightedArtists = data.artists.filter((artist) => artist.isSpotlighted);
  assert(
    spotlightedArtists.length <= 1,
    `only one artist can be spotlighted (got ${spotlightedArtists.map((artist) => artist.name).join(', ')})`
  );

  for (const artist of data.artists) {
    assert(
      artist.profileUrl === artistProfilePath(normalizeArtistSlug(artist.profileUrl)),
      `artist ${artist.name} must use /artist/<slug> profileUrl (got ${artist.profileUrl})`
    );
    assert(artist.genre.length > 0, `artist ${artist.name} needs at least one genre`);
    assert(
      typeof artist.isSpotlighted === 'boolean',
      `artist ${artist.name} isSpotlighted must be a boolean`
    );
    assert(isHttpsUrl(artist.profileImage), `artist ${artist.name} has an invalid profileImage`);
    assert(artist.bio.trim().length > 0, `artist ${artist.name} needs a bio`);
    assertStreamingLinks(artist, `artist ${artist.name}`);
  }

  const artistProfileUrls = new Set(data.artists.map((artist) => artist.profileUrl));

  assertUnique(
    data.music.map((track) => track.id),
    'music id'
  );
  assertUnique(
    data.music.map((track) => track.audioUrl),
    'music audioUrl'
  );
  for (const track of data.music) {
    assert(
      artistProfileUrls.has(track.artistProfileUrl),
      `track ${track.title} references unknown artist ${track.artistProfileUrl}`
    );
    assert(isHttpsUrl(track.audioUrl), `track ${track.title} has an invalid audioUrl`);
    assert(isHttpsUrl(track.coverImage), `track ${track.title} has an invalid coverImage`);
    assert(/^\d{2}:\d{2}$/.test(track.duration), `track ${track.title} duration must be mm:ss`);
    assert(
      track.createdAt instanceof Date && !Number.isNaN(track.createdAt.getTime()),
      `track ${track.title} has an invalid createdAt`
    );
    assertStreamingLinks(track, `track ${track.title}`);
  }

  assertUnique(
    data.testimonials.map((testimonial) => testimonial.id),
    'testimonial id'
  );
  for (const testimonial of data.testimonials) {
    assert(
      Number.isInteger(testimonial.rating) && testimonial.rating >= 1 && testimonial.rating <= 5,
      `testimonial ${testimonial.name} rating must be an integer from 1 to 5`
    );
    assert(
      testimonial.comment.trim().length > 0,
      `testimonial ${testimonial.name} needs a comment`
    );
  }

  assertUnique(
    data.events.map((event) => event.id),
    'event id'
  );
  for (const event of data.events) {
    assert(
      event.date instanceof Date && !Number.isNaN(event.date.getTime()),
      `event ${event.title} has an invalid date`
    );
    assert(
      EVENT_CATEGORIES.some((category) => category.value === event.category),
      `event ${event.title} has an invalid category`
    );
    assert(isHttpsUrl(event.coverImage), `event ${event.title} has an invalid coverImage`);
    assert(event.ticketPrice >= 0, `event ${event.title} ticketPrice cannot be negative`);
    assert(event.availableTickets >= 0, `event ${event.title} availableTickets cannot be negative`);
  }

  assertUnique(
    data.media.map((entry) => entry.id),
    'media id'
  );
  assertUnique(
    data.media.map((entry) => entry.sourceUrl),
    'media sourceUrl'
  );
  for (const entry of data.media) {
    assert(isHttpsUrl(entry.sourceUrl), `media ${entry.title} has an invalid sourceUrl`);
    assert(isHttpsUrl(entry.thumbnailImage), `media ${entry.title} has an invalid thumbnailImage`);
  }
  for (const category of REQUIRED_MEDIA_CATEGORIES) {
    assert(
      data.media.some((entry) => entry.category === category),
      `media is missing the ${category} category`
    );
  }

  assertUnique(
    data.videos.map((video) => video.id),
    'video id'
  );
  assertUnique(
    data.videos.map((video) => video.videoUrl),
    'video videoUrl'
  );
  for (const video of data.videos) {
    assert(isHttpsUrl(video.videoUrl), `video ${video.title} has an invalid videoUrl`);
    assert(isHttpsUrl(video.thumbnailImage), `video ${video.title} has an invalid thumbnailImage`);
  }

  assertUnique(
    data.services.map((service) => service.id),
    'service id'
  );
  assertUnique(
    data.services.map((service) => service.slug),
    'service slug'
  );
  for (const service of data.services) {
    assert(service.name.trim().length > 0, 'service name is required');
    assert(service.description.trim().length > 0, `service ${service.name} needs a description`);
  }
}
