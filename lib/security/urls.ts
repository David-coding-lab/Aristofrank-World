/**
 * URL checks for external profile data before it is stored or rendered.
 * Only HTTPS URLs are accepted, and credentials/fragments are rejected.
 */

export const MAX_EXTERNAL_URL_LENGTH = 2048;

export function parseHttpsUrl(value: string): URL | null {
  if (!value || value.length > MAX_EXTERNAL_URL_LENGTH) return null;
  if (/[\u0000-\u001f\u007f]/.test(value)) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.username || parsed.password) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function isGoogleProfileImageUrl(value: string): boolean {
  const parsed = parseHttpsUrl(value);
  if (!parsed) return false;
  return (
    parsed.hostname === 'googleusercontent.com' ||
    parsed.hostname.endsWith('.googleusercontent.com')
  );
}
