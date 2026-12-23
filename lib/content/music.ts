import 'server-only';

import type { Prisma } from '@prisma/client';
import { isDatabaseConfigured, prisma } from '@/lib/prisma';
import { chooseLatestRelease } from './latest-release';
import { collectStreamingLinks, streamingLinkSelect } from './streaming-links';
import type { LatestRelease, MusicSummary } from './types';

const musicSelect = {
  id: true,
  title: true,
  description: true,
  audioUrl: true,
  coverImage: true,
  artistProfileUrl: true,
  duration: true,
  createdAt: true,
  ...streamingLinkSelect,
} as const satisfies Prisma.MusicSelect;

type MusicRow = Prisma.MusicGetPayload<{ select: typeof musicSelect }>;

interface MusicQueryOptions {
  limit?: number;
  artistProfileUrl?: string;
}

const FALLBACK_ARTIST_NAME = 'Aristofrank World';

async function withArtistNames(rows: MusicRow[]): Promise<MusicSummary[]> {
  if (rows.length === 0) return [];

  const profileUrls = [...new Set(rows.map((row) => row.artistProfileUrl))];
  const artists = await prisma.artist.findMany({
    where: { profileUrl: { in: profileUrls } },
    select: { profileUrl: true, name: true },
  });
  const namesByProfileUrl = new Map(artists.map((artist) => [artist.profileUrl, artist.name]));

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    description: row.description,
    audioUrl: row.audioUrl,
    coverImage: row.coverImage,
    artistProfileUrl: row.artistProfileUrl,
    artistName: namesByProfileUrl.get(row.artistProfileUrl) ?? FALLBACK_ARTIST_NAME,
    duration: row.duration,
    createdAt: row.createdAt.toISOString(),
    streamingLinks: collectStreamingLinks(row),
  }));
}

async function getNewestTrack(artistProfileUrls?: string[]): Promise<MusicSummary | null> {
  const row = await prisma.music.findFirst({
    where: artistProfileUrls ? { artistProfileUrl: { in: artistProfileUrls } } : undefined,
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    select: musicSelect,
  });

  if (!row) return null;

  const [track] = await withArtistNames([row]);
  return track;
}

/**
 * Returns the newest track in the catalogue, unless an artist is flagged as
 * spotlighted: then that artist's newest track is promoted instead. Older
 * releases are excluded; falls back to the newest recent track when the
 * spotlighted artist has nothing in the Latest Release window.
 */
export async function getLatestRelease(now: Date = new Date()): Promise<LatestRelease | null> {
  if (!isDatabaseConfigured) return null;

  const spotlightedArtists = await prisma.artist.findMany({
    where: { isSpotlighted: true },
    orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    select: { profileUrl: true },
  });
  const spotlightedProfileUrls = [
    ...new Set(spotlightedArtists.map((artist) => artist.profileUrl)),
  ];

  const [spotlightedTrack, newestTrack] = await Promise.all([
    spotlightedProfileUrls.length > 0
      ? getNewestTrack(spotlightedProfileUrls)
      : Promise.resolve(null),
    getNewestTrack(),
  ]);

  return chooseLatestRelease(spotlightedTrack, newestTrack, now);
}

/**
 * Returns published tracks in catalogue order. Pass `artistProfileUrl` to scope
 * the query to one artist, or `limit` for featured banners.
 */
export async function getMusic(options: MusicQueryOptions = {}): Promise<MusicSummary[]> {
  if (!isDatabaseConfigured) return [];

  const rows = await prisma.music.findMany({
    where: options.artistProfileUrl ? { artistProfileUrl: options.artistProfileUrl } : undefined,
    orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    ...(options.limit ? { take: options.limit } : {}),
    select: musicSelect,
  });

  return withArtistNames(rows);
}
