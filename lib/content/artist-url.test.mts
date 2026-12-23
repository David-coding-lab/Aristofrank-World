import assert from 'node:assert/strict';
import test from 'node:test';
import { artistProfilePath, normalizeArtistSlug } from './artist-url.ts';

test('normalizeArtistSlug accepts raw params and stored paths', () => {
  assert.equal(normalizeArtistSlug('ayo-adebayo'), 'ayo-adebayo');
  assert.equal(normalizeArtistSlug('/artist/ayo-adebayo'), 'ayo-adebayo');
  assert.equal(normalizeArtistSlug('/artist/ayo-adebayo/'), 'ayo-adebayo');
  assert.equal(normalizeArtistSlug('  Ayo-Adebayo  '), 'ayo-adebayo');
});

test('normalizeArtistSlug repairs legacy plural profile links', () => {
  assert.equal(normalizeArtistSlug('/artists/alex-morgan'), 'alex-morgan');
  assert.equal(normalizeArtistSlug('artists/alex-morgan/'), 'alex-morgan');
});

test('normalizeArtistSlug drops query strings and trailing slashes', () => {
  assert.equal(normalizeArtistSlug('/artist/ayo-adebayo?ref=home'), 'ayo-adebayo');
  assert.equal(normalizeArtistSlug('/artist/ayo-adebayo/'), 'ayo-adebayo');
});

test('artistProfilePath always returns the singular canonical route', () => {
  assert.equal(artistProfilePath('Ayo-Adebayo'), '/artist/ayo-adebayo');
  assert.equal(artistProfilePath('/artist/ayo-adebayo'), '/artist/ayo-adebayo');
  assert.equal(artistProfilePath('/artists/alex-morgan'), '/artist/alex-morgan');
});

test('artistProfilePath falls back to the artist index when no slug exists', () => {
  assert.equal(artistProfilePath(''), '/artist');
  assert.equal(artistProfilePath('/artist'), '/artist');
  assert.equal(artistProfilePath('/artist/'), '/artist');
});
