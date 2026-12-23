import assert from 'node:assert/strict';
import test from 'node:test';
import {
  collapseInlineWhitespace,
  formatLikeCount,
  hasAngleBrackets,
  hasUnsafeControlChars,
  normalizeMultilineText,
} from './text.ts';

test('formatLikeCount shows exact totals below 1,000 and whole thousands at 1,000+', () => {
  assert.equal(formatLikeCount(0), '0');
  assert.equal(formatLikeCount(1), '1');
  assert.equal(formatLikeCount(999), '999');
  assert.equal(formatLikeCount(1000), '1k');
  assert.equal(formatLikeCount(1999), '1k');
  assert.equal(formatLikeCount(12345), '12k');
  assert.equal(formatLikeCount(-3), '0');
  assert.equal(formatLikeCount(Number.NaN), '0');
});

test('hasUnsafeControlChars rejects controls and bidi overrides but allows multiline breaks when opted in', () => {
  assert.equal(hasUnsafeControlChars('Ada Lovelace'), false);
  assert.equal(hasUnsafeControlChars('Ada\nLovelace'), true);
  assert.equal(hasUnsafeControlChars('Ada\nLovelace', { multiline: true }), false);
  assert.equal(hasUnsafeControlChars('Ada\u0000Lovelace'), true);
  assert.equal(hasUnsafeControlChars('Ada\u202ELovelace', { multiline: true }), true);
  assert.equal(hasUnsafeControlChars('Ada\tLovelace', { multiline: true }), false);
});

test('hasAngleBrackets flags markup delimiters', () => {
  assert.equal(hasAngleBrackets('Plain text'), false);
  assert.equal(hasAngleBrackets('<script>alert(1)</script>'), true);
  assert.equal(hasAngleBrackets('a < b'), true);
});

test('text normalizers trim single-line and multiline input safely', () => {
  assert.equal(collapseInlineWhitespace('  Ayo   Adebayo \t '), 'Ayo Adebayo');
  assert.equal(normalizeMultilineText('  Line one  \r\nLine two\t\r\n\r\n'), 'Line one\nLine two');
});
