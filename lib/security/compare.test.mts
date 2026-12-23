import assert from 'node:assert/strict';
import test from 'node:test';
import { constantTimeEqual } from './compare.ts';

test('constantTimeEqual compares equal and unequal strings', () => {
  assert.equal(constantTimeEqual('abc123', 'abc123'), true);
  assert.equal(constantTimeEqual('abc123', 'abc124'), false);
  assert.equal(constantTimeEqual('short', 'longer'), false);
  assert.equal(constantTimeEqual('', ''), true);
});
