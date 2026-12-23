/**
 * Supported music platforms, in display order. `field` matches the column
 * name on both `Artist` and `Music`; `key` identifies the icon and label.
 */
export const MUSIC_PLATFORM_FIELDS = [
  { key: 'spotify', field: 'spotifyUrl', label: 'Spotify' },
  { key: 'appleMusic', field: 'appleMusicUrl', label: 'Apple Music' },
  { key: 'boomplay', field: 'boomplayUrl', label: 'Boomplay' },
  { key: 'audiomack', field: 'audiomackUrl', label: 'Audiomack' },
  { key: 'youtubeMusic', field: 'youtubeMusicUrl', label: 'YouTube Music' },
  { key: 'soundcloud', field: 'soundcloudUrl', label: 'SoundCloud' },
  { key: 'deezer', field: 'deezerUrl', label: 'Deezer' },
  { key: 'tidal', field: 'tidalUrl', label: 'Tidal' },
] as const;

export type MusicPlatformKey = (typeof MUSIC_PLATFORM_FIELDS)[number]['key'];
export type MusicPlatformField = (typeof MUSIC_PLATFORM_FIELDS)[number]['field'];

/** Flat platform URL fields as stored on the `Artist` and `Music` tables. */
export type StreamingLinkFields = Partial<Record<MusicPlatformField, string | null | undefined>>;

/** Serializable link view model rendered by the music platform buttons. */
export interface StreamingLink {
  platform: MusicPlatformKey;
  label: string;
  url: string;
}

/** Prisma select fragment covering every optional streaming link column. */
export const streamingLinkSelect = {
  spotifyUrl: true,
  appleMusicUrl: true,
  boomplayUrl: true,
  audiomackUrl: true,
  youtubeMusicUrl: true,
  soundcloudUrl: true,
  deezerUrl: true,
  tidalUrl: true,
} as const satisfies Record<MusicPlatformField, true>;

/** Accepts only absolute HTTPS URLs so stored links are safe as anchor hrefs. */
export function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Converts flat database columns into ordered platform links, skipping empty
 * or invalid values so only configured music-app buttons are rendered.
 */
export function collectStreamingLinks(fields: StreamingLinkFields): StreamingLink[] {
  const links: StreamingLink[] = [];

  for (const platform of MUSIC_PLATFORM_FIELDS) {
    const raw = fields[platform.field];
    if (typeof raw !== 'string') continue;

    const url = raw.trim();
    if (!url || !isHttpsUrl(url)) continue;

    links.push({ platform: platform.key, label: platform.label, url });
  }

  return links;
}
