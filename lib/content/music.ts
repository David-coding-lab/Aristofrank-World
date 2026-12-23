import 'server-only';

import type { Prisma } from '@prisma/client';
import { isDatabaseConfigured, prisma } from '@/lib/prisma';
import { collectStreamingLinks, streamingLinkSelect } from './streaming-links';
import type { MusicSummary } from './types';

const musicSelect = {
  id: true,
  title: true,
  description: true,
  audioUrl: true,
  coverImage: true,
  artistProfileUrl: true,
  duration: true,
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
    streamingLinks: collectStreamingLinks(row),
  }));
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
