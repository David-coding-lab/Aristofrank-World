const ARTIST_ROUTE_PREFIX = '/artist/';

/**
 * Extracts the lowercase artist slug from a raw route param, a stored profile
 * path, or a legacy `/artists/...` path. The only public route is
 * `/artist/[profile]`, so every stored profile URL must use `/artist/<slug>`.
 */
export function normalizeArtistSlug(value: string): string {
  const [pathPart = ''] = value.trim().split(/[?#]/, 1);
  const withoutSlashes = pathPart.replace(/^\/+|\/+$/g, '');
  if (/^artists?$/i.test(withoutSlashes)) return '';
  return withoutSlashes.replace(/^artists?\//i, '').toLowerCase();
}

/** Builds the canonical artist profile path. Falls back to the artist index when no slug is present. */
export function artistProfilePath(value: string): string {
  const slug = normalizeArtistSlug(value);
  return slug ? `${ARTIST_ROUTE_PREFIX}${slug}` : '/artist';
}
