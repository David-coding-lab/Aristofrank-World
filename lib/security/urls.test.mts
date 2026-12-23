import assert from 'node:assert/strict';
import test from 'node:test';
import { isGoogleProfileImageUrl, parseHttpsUrl } from './urls.ts';

test('parseHttpsUrl accepts clean HTTPS URLs only', () => {
  assert.equal(parseHttpsUrl('https://example.com/a?b=1')?.hostname, 'example.com');
  assert.equal(parseHttpsUrl('http://example.com'), null);
  assert.equal(parseHttpsUrl('https://user:pass@example.com'), null);
  assert.equal(parseHttpsUrl('https://example.com/\n'), null);
  assert.equal(parseHttpsUrl(`https://example.com/${'a'.repeat(2100)}`), null);
});

test('isGoogleProfileImageUrl restricts pictures to googleusercontent.com over HTTPS', () => {
  assert.equal(isGoogleProfileImageUrl('https://lh3.googleusercontent.com/a/photo'), true);
  assert.equal(isGoogleProfileImageUrl('https://googleusercontent.com/a/photo'), true);
  assert.equal(isGoogleProfileImageUrl('https://evilgoogleusercontent.com/a/photo'), false);
  assert.equal(isGoogleProfileImageUrl('http://lh3.googleusercontent.com/a/photo'), false);
});
