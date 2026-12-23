import type { MusicSummary } from '@/lib/content/types';
import type { PlayerTrack } from './types';

/** Converts a database track into the view model consumed by the audio player. */
export function musicToPlayerTrack(track: MusicSummary): PlayerTrack {
  return {
    id: track.id,
    title: track.title,
    artist: track.artistName,
    artistProfileUrl: track.artistProfileUrl,
    cover: track.coverImage,
    duration: track.duration,
    audioUrl: track.audioUrl,
  };
}
