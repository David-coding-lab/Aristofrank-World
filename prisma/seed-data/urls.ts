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
