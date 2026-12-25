import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/env';
import { isDatabaseConfigured } from '@/lib/prisma';
import { getArtists } from '@/lib/content/artists';
import { artistProfilePath } from '@/lib/content/artist-url';
import type { ArtistSummary } from '@/lib/content/types';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl || 'http://localhost:3000';
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: base,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${base}/about-us`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/artist`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${base}/events`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${base}/media`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${base}/music-production`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/video-production`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/services`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/contact-us`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/privacy-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${base}/terms`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  let artists: ArtistSummary[] = [];

  if (isDatabaseConfigured) {
    try {
      artists = await getArtists();
    } catch {
      // Database unavailable at build time — fall back to static routes only.
    }
  }

  // Events and media entries render on their index routes, which are already
  // listed above; only artist profiles have distinct public URLs.
  const seenArtistPaths = new Set<string>();
  const artistRoutes: MetadataRoute.Sitemap = [];

  for (const artist of artists) {
    const path = artistProfilePath(artist.profileUrl);
    if (path === '/artist' || seenArtistPaths.has(path)) continue;

    seenArtistPaths.add(path);
    artistRoutes.push({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  return [...staticRoutes, ...artistRoutes];
}
