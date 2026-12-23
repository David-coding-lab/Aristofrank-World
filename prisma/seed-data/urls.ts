import type { MusicPlatformField } from '../../lib/content/streaming-links';

const UNSPLASH_IMAGE_BASE = 'https://images.unsplash.com/photo-';
const SOUNDHELIX_TRACK_BASE = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-';

/** Builds a resized, auto-formatted Unsplash CDN URL for a photo id. */
export function unsplashImage(imageId: string, width = 900): string {
  return `${UNSPLASH_IMAGE_BASE}${imageId}?auto=format&fit=crop&w=${width}&q=80`;
}

/** SoundHelix example tracks are free to use with credit to SoundHelix and T. Schürger. */
export function soundHelixTrack(songNumber: number): string {
  return `${SOUNDHELIX_TRACK_BASE}${songNumber}.mp3`;
}

/**
 * Demo streaming links point at each platform's search for the artist or
 * track, since the seeded roster and catalogue are fictional. Replace the
 * database columns with real release/profile URLs when available.
 */
export function streamingSearchLinks(query: string): Record<MusicPlatformField, string> {
  const encoded = encodeURIComponent(query);

  return {
    spotifyUrl: `https://open.spotify.com/search/${encoded}`,
    appleMusicUrl: `https://music.apple.com/us/search?term=${encoded}`,
    boomplayUrl: `https://www.boomplay.com/search?keyword=${encoded}`,
    audiomackUrl: `https://audiomack.com/search?q=${encoded}`,
    youtubeMusicUrl: `https://music.youtube.com/search?q=${encoded}`,
    soundcloudUrl: `https://soundcloud.com/search?q=${encoded}`,
    deezerUrl: `https://www.deezer.com/search/${encoded}`,
    tidalUrl: `https://tidal.com/search?q=${encoded}`,
  };
}
