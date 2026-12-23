import { artistProfilePath } from '../../lib/content/artist-url';
import { artists } from './artists';
import type { MusicSeed } from './types';
import { soundHelixTrack, streamingSearchLinks, unsplashImage } from './urls';

const artistNamesByProfileUrl = new Map(artists.map((artist) => [artist.profileUrl, artist.name]));
const DAY_IN_MS = 24 * 60 * 60 * 1000;
const seededAt = Date.now();

/**
 * Demo tracks are spaced three days apart and all sit inside the one-month
 * Latest Release window: music-01 is 28 days old and music-10 is 1 day old.
 */
function releaseDate(index: number): Date {
  return new Date(seededAt - (28 - index * 3) * DAY_IN_MS);
}

/**
 * Demo catalogue. Audio files are SoundHelix example tracks by T. Schürger;
 * durations were measured from the source MP3s so the UI matches playback.
 * Artist links intentionally point at the fictional demo roster. Release
 * timestamps are staggered relative to the seed run so "latest release"
 * ordering is deterministic and the demo stays inside the one-month window.
 */
const demoTracks: MusicSeed[] = [
  {
    id: 'music-01',
    title: 'Lagos After Dark',
    description:
      'A pulsing Afrobeats instrumental built for neon-lit streets, with syncopated percussion, warm bass, and a hook that refuses to sit still.',
    audioUrl: soundHelixTrack(1),
    coverImage: unsplashImage('1506157786151-b8491531f063'),
    artistProfileUrl: artistProfilePath('ayo-adebayo'),
    duration: '06:13',
    createdAt: releaseDate(0),
  },
  {
    id: 'music-02',
    title: 'Amapiano Sunrise',
    description:
      'Airy piano chords and rolling log drums drift into a patient groove — a sunrise set condensed into seven minutes of Afro-house warmth.',
    audioUrl: soundHelixTrack(2),
    coverImage: unsplashImage('1470225620780-dba8ba36b745'),
    artistProfileUrl: artistProfilePath('zuri-naledi'),
    duration: '07:06',
    createdAt: releaseDate(1),
  },
  {
    id: 'music-03',
    title: 'Highlife Sunday',
    description:
      'Bright, lilting guitar runs and gentle percussion evoke a slow Sunday afternoon in Accra, rooted in the golden age of highlife.',
    audioUrl: soundHelixTrack(3),
    coverImage: unsplashImage('1598488035139-bdbb2231ce04'),
    artistProfileUrl: artistProfilePath('kofi-mensah'),
    duration: '05:44',
    createdAt: releaseDate(2),
  },
  {
    id: 'music-04',
    title: 'Blue Hour',
    description:
      'A hazy alté mood piece: soft synths, muted drums, and a melancholic melodic thread for the quiet minutes between day and night.',
    audioUrl: soundHelixTrack(4),
    coverImage: unsplashImage('1571330735066-03aaa9429d89'),
    artistProfileUrl: artistProfilePath('tomi-okafor'),
    duration: '05:02',
    createdAt: releaseDate(3),
  },
  {
    id: 'music-05',
    title: 'Golden Hour',
    description:
      'Warm guitar figures and a relaxed Afropop bounce, written for rooftops, open windows, and the last light of the day.',
    audioUrl: soundHelixTrack(5),
    coverImage: unsplashImage('1511379938547-c1f69419868d'),
    artistProfileUrl: artistProfilePath('ayo-adebayo'),
    duration: '05:54',
    createdAt: releaseDate(4),
  },
  {
    id: 'music-06',
    title: 'Slow Burn',
    description:
      'A smouldering R&B instrumental led by a vintage-toned melody and understated rhythm — unhurried, elegant, and full of restraint.',
    audioUrl: soundHelixTrack(6),
    coverImage: unsplashImage('1511671782779-c97d3d27a1d4'),
    artistProfileUrl: artistProfilePath('amara-bennett'),
    duration: '04:40',
    createdAt: releaseDate(5),
  },
  {
    id: 'music-07',
    title: 'Velvet Static',
    description:
      'Lo-fi drums and tape-warmed keys circle a simple, hypnotic motif: an indie-soul daydream that feels like a favourite memory.',
    audioUrl: soundHelixTrack(7),
    coverImage: unsplashImage('1598653222000-6b7b7a552625'),
    artistProfileUrl: artistProfilePath('jules-okoye'),
    duration: '07:01',
    createdAt: releaseDate(6),
  },
  {
    id: 'music-08',
    title: 'Red Light Riddim',
    description:
      'A high-energy dancehall and Afropop rhythm with marching percussion, bold bass, and a hook designed for peak-time crowds.',
    audioUrl: soundHelixTrack(8),
    coverImage: unsplashImage('1493676304819-0d7a8d026dcf'),
    artistProfileUrl: artistProfilePath('rae-danso'),
    duration: '05:25',
    createdAt: releaseDate(7),
  },
  {
    id: 'music-09',
    title: 'Rolling Drums',
    description:
      'Hypnotic percussion takes centre stage as layered rhythms build and release over deep, resonant bass — a late-night amapiano workout.',
    audioUrl: soundHelixTrack(9),
    coverImage: unsplashImage('1514320291840-2e0a9bf2a9ae'),
    artistProfileUrl: artistProfilePath('zuri-naledi'),
    duration: '06:29',
    createdAt: releaseDate(8),
  },
  {
    id: 'music-10',
    title: 'Homecoming',
    description:
      'Gentle keys and a spacious neo-soul groove trace the feeling of returning somewhere familiar — a warm close to the demo catalogue.',
    audioUrl: soundHelixTrack(10),
    coverImage: unsplashImage('1524650359799-842906ca1c06'),
    artistProfileUrl: artistProfilePath('nia-laurent'),
    duration: '08:47',
    createdAt: releaseDate(9),
  },
];

/** Adds demo music-app links for each track's title and artist name. */
export const musicTracks: MusicSeed[] = demoTracks.map((track) => ({
  ...track,
  ...streamingSearchLinks(
    `${track.title} ${artistNamesByProfileUrl.get(track.artistProfileUrl) ?? ''}`.trim()
  ),
}));
