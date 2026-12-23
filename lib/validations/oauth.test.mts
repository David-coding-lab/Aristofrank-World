import assert from 'node:assert/strict';
import test from 'node:test';
import {
  googleProfileImageSchema,
  oauthCodeSchema,
  oauthStateSchema,
  pkceVerifierSchema,
  providerSubjectSchema,
} from './oauth.ts';
import { musicLikeSchema } from './music-like.ts';

test('OAuth state, verifier, and code schemas enforce strict formats', () => {
  const token = 'B'.repeat(43);
  assert.equal(oauthStateSchema.safeParse(token).success, true);
  assert.equal(pkceVerifierSchema.safeParse(token).success, true);
  assert.equal(oauthStateSchema.safeParse(`${token.slice(0, -1)}+`).success, false);
  assert.equal(oauthStateSchema.safeParse('short').success, false);

  assert.equal(oauthCodeSchema.safeParse('4/0AeanS0b-_.~').success, true);
  assert.equal(oauthCodeSchema.safeParse('').success, false);
  assert.equal(oauthCodeSchema.safeParse('code with spaces').success, false);
  assert.equal(oauthCodeSchema.safeParse('a'.repeat(2049)).success, false);
});

test('OAuth provider fields reject malformed subjects and non-Google image hosts', () => {
  assert.equal(providerSubjectSchema.safeParse('109876543210987654321').success, true);
  assert.equal(providerSubjectSchema.safeParse('../subject').success, false);
  assert.equal(providerSubjectSchema.safeParse('a'.repeat(256)).success, false);

  assert.equal(
    googleProfileImageSchema.safeParse('https://lh3.googleusercontent.com/a/photo').success,
    true
  );
  assert.equal(googleProfileImageSchema.safeParse('https://example.com/a.png').success, false);
  assert.equal(googleProfileImageSchema.safeParse('http://lh3.googleusercontent.com/a').success, false);
});

test('musicLikeSchema requires a track id and an explicit boolean state', () => {
  assert.equal(musicLikeSchema.safeParse({ musicId: 'music-01', liked: true }).success, true);
  assert.equal(musicLikeSchema.safeParse({ musicId: 'cm123_abc-DEF', liked: false }).success, true);
  assert.equal(musicLikeSchema.safeParse({ musicId: '../music-01', liked: true }).success, false);
  assert.equal(musicLikeSchema.safeParse({ musicId: 'music-01', liked: 'true' }).success, false);
  assert.equal(
    musicLikeSchema.safeParse({ musicId: 'music-01', liked: true, extra: 1 }).success,
    false
  );
});
