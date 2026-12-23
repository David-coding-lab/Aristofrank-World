import type { LatestRelease, MusicSummary } from './types';

/** Latest Release cards only show tracks released within this many months. */
export const LATEST_RELEASE_MAX_AGE_MONTHS = 1;

/**
 * Returns the oldest instant still eligible for a Latest Release card. Months
 * vary in length, so end-of-month dates clamp to the last valid day of the
 * target month (for example, March 31 minus one month is February 28/29).
 */
export function getLatestReleaseCutoff(now: Date = new Date()): Date {
  const cutoff = new Date(now.getTime());
  const dayOfMonth = cutoff.getUTCDate();
  cutoff.setUTCDate(1);
  cutoff.setUTCMonth(cutoff.getUTCMonth() - LATEST_RELEASE_MAX_AGE_MONTHS);
  const lastDayOfMonth = new Date(
    Date.UTC(cutoff.getUTCFullYear(), cutoff.getUTCMonth() + 1, 0)
  ).getUTCDate();
  cutoff.setUTCDate(Math.min(dayOfMonth, lastDayOfMonth));
  return cutoff;
}

/** Returns true when a release is recent enough for a Latest Release card. */
export function isWithinLatestReleaseWindow(
  createdAt: string | Date,
  now: Date = new Date()
): boolean {
  const releasedAt = typeof createdAt === 'string' ? new Date(createdAt) : createdAt;
  if (Number.isNaN(releasedAt.getTime())) return false;
  return releasedAt.getTime() >= getLatestReleaseCutoff(now).getTime();
}

/** Returns the track only when it falls inside the Latest Release window. */
export function getRecentRelease(
  track: MusicSummary | null,
  now: Date = new Date()
): MusicSummary | null {
  if (!track) return null;
  return isWithinLatestReleaseWindow(track.createdAt, now) ? track : null;
}

/**
 * Picks the release for the artists page spotlight card. An editor can flag an
 * artist as spotlighted in the database; when that artist has a recent track
 * it wins over the newest recent release in the overall catalogue. Older
 * tracks are skipped so the card never advertises a stale release.
 */
export function chooseLatestRelease(
  spotlightedTrack: MusicSummary | null,
  newestTrack: MusicSummary | null,
  now: Date = new Date()
): LatestRelease | null {
  const spotlighted = getRecentRelease(spotlightedTrack, now);
  if (spotlighted) return { track: spotlighted, spotlighted: true };

  const newest = getRecentRelease(newestTrack, now);
  if (newest) return { track: newest, spotlighted: false };

  return null;
}
