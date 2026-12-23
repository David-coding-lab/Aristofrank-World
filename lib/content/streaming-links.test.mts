import assert from 'node:assert/strict';
import test from 'node:test';
import { collectStreamingLinks, isHttpsUrl } from './streaming-links.ts';

test('collectStreamingLinks keeps only configured https URLs in display order', () => {
  const links = collectStreamingLinks({
    tidalUrl: 'https://tidal.com/search?q=ayo',
    spotifyUrl: '  https://open.spotify.com/search/ayo  ',
    boomplayUrl: 'https://www.boomplay.com/search?keyword=ayo',
    audiomackUrl: 'javascript:alert(1)',
    deezerUrl: 'http://www.deezer.com/search/ayo',
    soundcloudUrl: '',
    appleMusicUrl: null,
  });

  assert.deepEqual(links, [
    {
      platform: 'spotify',
      label: 'Spotify',
      url: 'https://open.spotify.com/search/ayo',
    },
    {
      platform: 'boomplay',
      label: 'Boomplay',
      url: 'https://www.boomplay.com/search?keyword=ayo',
    },
    {
      platform: 'tidal',
      label: 'Tidal',
      url: 'https://tidal.com/search?q=ayo',
    },
  ]);
});

test('collectStreamingLinks returns an empty list when no links are stored', () => {
  assert.deepEqual(collectStreamingLinks({}), []);
  assert.deepEqual(collectStreamingLinks({ spotifyUrl: null, appleMusicUrl: undefined }), []);
});

test('isHttpsUrl accepts https and rejects other or malformed values', () => {
  assert.equal(isHttpsUrl('https://open.spotify.com/artist/example'), true);
  assert.equal(isHttpsUrl('http://open.spotify.com/artist/example'), false);
  assert.equal(isHttpsUrl('javascript:alert(1)'), false);
  assert.equal(isHttpsUrl('not-a-url'), false);
});
