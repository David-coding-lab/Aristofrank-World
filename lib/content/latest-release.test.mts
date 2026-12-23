import assert from 'node:assert/strict';
import test from 'node:test';
import {
  chooseLatestRelease,
  getLatestReleaseCutoff,
  getRecentRelease,
  isWithinLatestReleaseWindow,
} from './latest-release.ts';
import type { MusicSummary } from './types.ts';

const NOW = new Date('2026-12-23T12:00:00.000Z');

function track(
  id: string,
  title: string,
  artistName: string,
  createdAt = '2026-12-20T09:00:00.000Z'
): MusicSummary {
  return {
    id,
    title,
    description: `${title} description`,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverImage: 'https://images.unsplash.com/photo-1',
    artistProfileUrl: `/artist/${artistName.toLowerCase().replace(/\s+/g, '-')}`,
    artistName,
    duration: '05:00',
    createdAt,
    streamingLinks: [],
    likeCount: 0,
    likedByViewer: false,
  };
}

test('chooseLatestRelease prefers a recent spotlighted artist track', () => {
  const spotlighted = track('music-05', 'Golden Hour', 'Ayo Adebayo');
  const newest = track('music-10', 'Homecoming', 'Nia Laurent');

  assert.deepEqual(chooseLatestRelease(spotlighted, newest, NOW), {
    track: spotlighted,
    spotlighted: true,
  });
});

test('chooseLatestRelease falls back to the newest release when no spotlight track exists', () => {
  const newest = track('music-10', 'Homecoming', 'Nia Laurent');

  assert.deepEqual(chooseLatestRelease(null, newest, NOW), {
    track: newest,
    spotlighted: false,
  });
});

test('chooseLatestRelease skips a stale spotlight track and uses the newest recent track', () => {
  const staleSpotlight = track(
    'music-05',
    'Golden Hour',
    'Ayo Adebayo',
    '2026-11-13T09:00:00.000Z'
  );
  const newest = track('music-10', 'Homecoming', 'Nia Laurent');

  assert.deepEqual(chooseLatestRelease(staleSpotlight, newest, NOW), {
    track: newest,
    spotlighted: false,
  });
});

test('chooseLatestRelease returns null when every candidate is older than one month', () => {
  const staleSpotlight = track(
    'music-05',
    'Golden Hour',
    'Ayo Adebayo',
    '2026-11-13T09:00:00.000Z'
  );
  const staleNewest = track('music-10', 'Homecoming', 'Nia Laurent', '2026-11-20T09:00:00.000Z');

  assert.equal(chooseLatestRelease(staleSpotlight, staleNewest, NOW), null);
  assert.equal(chooseLatestRelease(null, null, NOW), null);
});

test('getLatestReleaseCutoff clamps end-of-month dates to the last valid day', () => {
  assert.equal(
    getLatestReleaseCutoff(new Date('2026-03-31T10:00:00.000Z')).toISOString(),
    '2026-02-28T10:00:00.000Z'
  );
  assert.equal(
    getLatestReleaseCutoff(new Date('2024-03-31T10:00:00.000Z')).toISOString(),
    '2024-02-29T10:00:00.000Z'
  );
});

test('isWithinLatestReleaseWindow includes the cutoff instant and rejects anything older', () => {
  assert.equal(isWithinLatestReleaseWindow('2026-11-23T12:00:00.000Z', NOW), true);
  assert.equal(isWithinLatestReleaseWindow('2026-11-23T11:59:59.999Z', NOW), false);
  assert.equal(isWithinLatestReleaseWindow('not-a-date', NOW), false);
});

test('getRecentRelease returns the track only when it is inside the release window', () => {
  const recent = track('music-10', 'Homecoming', 'Nia Laurent');
  const stale = track('music-01', 'Lagos After Dark', 'Ayo Adebayo', '2026-10-01T09:00:00.000Z');

  assert.deepEqual(getRecentRelease(recent, NOW), recent);
  assert.equal(getRecentRelease(stale, NOW), null);
  assert.equal(getRecentRelease(null, NOW), null);
});
