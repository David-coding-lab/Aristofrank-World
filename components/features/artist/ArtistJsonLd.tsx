import { siteUrl } from '@/lib/env';
import type { ArtistDetail } from '@/lib/content/types';

interface ArtistJsonLdProps {
  artist: ArtistDetail;
}

/** Server-rendered Person structured data for an artist profile. */
export function ArtistJsonLd({ artist }: ArtistJsonLdProps) {
  const base = siteUrl || 'http://localhost:3000';
  const sameAs = artist.streamingLinks.map((link) => link.url);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: artist.name,
    description: artist.bio,
    image: artist.profileImage,
    url: `${base}${artist.profileUrl}`,
    jobTitle: artist.genre.join(', '),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    worksFor: {
      '@type': 'Organization',
      name: 'Aristofrank World',
      url: base,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  );
}
