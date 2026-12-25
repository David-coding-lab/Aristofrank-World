import type { EventCategory } from './event-categories';
import type { StreamingLink } from './streaming-links';

/** Serializable view models shared between Prisma queries and UI components. */

export interface ArtistSummary {
  id: string;
  name: string;
  genre: string[];
  profileUrl: string;
  profileImage: string;
}

export interface ArtistDetail extends ArtistSummary {
  bio: string;
  streamingLinks: StreamingLink[];
}

export interface MusicSummary {
  id: string;
  title: string;
  description: string;
  audioUrl: string;
  coverImage: string;
  artistProfileUrl: string;
  artistName: string;
  duration: string;
  /** Monotonic ISO release timestamp used to decide Latest Release eligibility. */
  createdAt: string;
  streamingLinks: StreamingLink[];
  /** Public total from `MusicLike`; rendered as a truncated count at 1,000+. */
  likeCount: number;
  /** Whether the current viewer has liked this track. Always false for guests. */
  likedByViewer: boolean;
}

/** Newest release shown on `/artist`, optionally promoted from a spotlighted artist. */
export interface LatestRelease {
  track: MusicSummary;
  spotlighted: boolean;
}

export interface EventSummary {
  id: string;
  title: string;
  date: string;
  description: string;
  location: string;
  category: EventCategory;
  ticketPrice: number;
  availableTickets: number;
  coverImage: string;
}

export interface MediaSummary {
  id: string;
  title: string;
  thumbnailImage: string;
  sourceUrl: string;
  category: string;
}

export interface VideoSummary {
  id: string;
  title: string;
  thumbnailImage: string;
  videoUrl: string;
}

export interface TestimonialSummary {
  id: string;
  name: string;
  comment: string;
  rating: number;
  company: string | null;
}

export interface TeamMemberSummary {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}
