import { artistProfilePath } from '../../lib/content/artist-url';
import type { ArtistSeed } from './types';
import { streamingSearchLinks, unsplashImage } from './urls';

function artist(
  seed: Omit<ArtistSeed, 'profileUrl' | 'isSpotlighted'> & {
    slug: string;
    isSpotlighted?: boolean;
  }
): ArtistSeed {
  const { slug, isSpotlighted = false, ...rest } = seed;
  return {
    ...rest,
    isSpotlighted,
    profileUrl: artistProfilePath(slug),
    ...streamingSearchLinks(seed.name),
  };
}

/** Fictional roster created for the client demo. Ayo is the seeded spotlight artist. */
export const artists: ArtistSeed[] = [
  artist({
    id: 'artist-ayo-adebayo',
    slug: 'ayo-adebayo',
    name: 'Ayo Adebayo',
    genre: ['Afrobeats', 'Afropop'],
    profileImage: unsplashImage('1506794778202-cad84cf45f1d'),
    bio: "Ayo Adebayo is a Lagos-born Afrobeats singer and songwriter who pairs sun-warmed guitar lines with crisp, dance-ready percussion. Drawing on the city's after-hours energy, he writes about ambition, romance, and the quiet pride of building something lasting.",
    isSpotlighted: true,
  }),
  artist({
    id: 'artist-zuri-naledi',
    slug: 'zuri-naledi',
    name: 'Zuri Naledi',
    genre: ['Amapiano', 'Afro-House'],
    profileImage: unsplashImage('1531123897727-8f129e1688ce'),
    bio: 'Zuri Naledi is a Johannesburg producer and DJ shaping a warm, percussive take on amapiano and Afro-house. Raised between Soweto and Durban, she layers log drums, airy keys, and deep basslines into sets that move from sunset rooftops to peak-time dance floors.',
  }),
  artist({
    id: 'artist-kofi-mensah',
    slug: 'kofi-mensah',
    name: 'Kofi Mensah',
    genre: ['Highlife', 'Afropop'],
    profileImage: unsplashImage('1531384441138-2736e62e0919'),
    bio: "Kofi Mensah is an Accra guitarist and bandleader keeping highlife's golden era alive for a new generation. His music threads bright palm-wine guitar runs through modern Afropop production, with lyrics that celebrate family, faith, and everyday joy.",
  }),
  artist({
    id: 'artist-tomi-okafor',
    slug: 'tomi-okafor',
    name: 'Tomi Okafor',
    genre: ['Alté', 'Electropop'],
    profileImage: unsplashImage('1534528741775-53994a69daeb'),
    bio: 'Tomi Okafor is an alté singer and producer from Lagos who lives in the space between R&B, synth-pop, and experimental Afrobeats. Their hazy vocals and minimalist beats turn late-night restlessness into songs that feel both intimate and widescreen.',
  }),
  artist({
    id: 'artist-amara-bennett',
    slug: 'amara-bennett',
    name: 'Amara Bennett',
    genre: ['R&B', 'Soul'],
    profileImage: unsplashImage('1531746020798-e6953c6e8e04'),
    bio: 'Amara Bennett is a London-based R&B vocalist with Nigerian roots, known for smoky phrasing and lyrics that read like diary entries. Her music pairs classic soul warmth with sparse, modern production, creating space for every honest word.',
  }),
  artist({
    id: 'artist-jules-okoye',
    slug: 'jules-okoye',
    name: 'Jules Okoye',
    genre: ['Indie Soul', 'Alté'],
    profileImage: unsplashImage('1539571696357-5a69c17a67c6'),
    bio: 'Jules Okoye is a singer-songwriter and multi-instrumentalist who blends indie soul, lo-fi hip-hop, and alté into a sound that feels like a late-night bedroom studio. Based between Enugu and Lagos, he writes about growing up, self-doubt, and stubborn hope.',
  }),
  artist({
    id: 'artist-rae-danso',
    slug: 'rae-danso',
    name: 'Rae Danso',
    genre: ['Dancehall', 'Afropop'],
    profileImage: unsplashImage('1529139574466-a303027c1d8b'),
    bio: 'Rae Danso is a Ghanaian-Jamaican dancehall artist with a fearless stage presence and a honeyed vocal bite. Her songs fuse patois flows with Afropop hooks, built for sweaty rooms and bright summer playlists.',
  }),
  artist({
    id: 'artist-nia-laurent',
    slug: 'nia-laurent',
    name: 'Nia Laurent',
    genre: ['Neo-Soul', 'R&B'],
    profileImage: unsplashImage('1544005313-94ddf0286df2'),
    bio: 'Nia Laurent is a Cape Town-born neo-soul singer whose music moves at its own unhurried pace. Blending jazz chords, soft percussion, and poetic storytelling, she writes about love, memory, and the landscapes that shaped her.',
  }),
];
