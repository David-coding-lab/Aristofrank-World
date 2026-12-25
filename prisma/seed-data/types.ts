import type { EventCategory } from '../../lib/content/event-categories';
import type { StreamingLinkFields } from '../../lib/content/streaming-links';

export interface ArtistSeed extends StreamingLinkFields {
  id: string;
  name: string;
  genre: string[];
  profileUrl: string;
  profileImage: string;
  bio: string;
  isSpotlighted: boolean;
}

export interface MusicSeed extends StreamingLinkFields {
  id: string;
  title: string;
  description: string;
  audioUrl: string;
  coverImage: string;
  artistProfileUrl: string;
  duration: string;
  /** Release timestamp used for "latest release" ordering. */
  createdAt: Date;
}

export interface TestimonialSeed {
  id: string;
  name: string;
  comment: string;
  rating: number;
  company: string;
}

export interface EventSeed {
  id: string;
  title: string;
  date: Date;
  description: string;
  location: string;
  category: EventCategory;
  ticketPrice: number;
  availableTickets: number;
  coverImage: string;
}

export interface MediaSeed {
  id: string;
  title: string;
  thumbnailImage: string;
  sourceUrl: string;
  category: string;
}

export interface VideoSeed {
  id: string;
  title: string;
  thumbnailImage: string;
  videoUrl: string;
}

export interface ServiceSeed {
  id: string;
  name: string;
  description: string;
  icon: string;
  slug: string;
}

export interface SeedData {
  artists: ArtistSeed[];
  music: MusicSeed[];
  testimonials: TestimonialSeed[];
  events: EventSeed[];
  media: MediaSeed[];
  videos: VideoSeed[];
  services: ServiceSeed[];
}
