import assert from 'node:assert/strict';
import test from 'node:test';
import { getUserFacingErrorMessage } from './errors.ts';

test('database and Prisma errors never expose internal details', () => {
  const prismaError = new Error(
    "Can't reach database server at `db.example.com:5432`. PrismaClientInitializationError P1001"
  );
  prismaError.name = 'PrismaClientInitializationError';

  const message = getUserFacingErrorMessage(prismaError);
  assert.doesNotMatch(message, /prisma|database|db\.example\.com|5432|p1001/i);
  assert.match(message, /try again|trouble loading/i);
});

test('network errors produce a friendly connection message', () => {
  const message = getUserFacingErrorMessage(new TypeError('Failed to fetch'));
  assert.doesNotMatch(message, /failed to fetch|typeerror/i);
  assert.match(message, /connection|connect/i);
});

test('chunk load errors ask the user to refresh', () => {
  const error = new Error('Loading chunk 123 failed');
  error.name = 'ChunkLoadError';

  const message = getUserFacingErrorMessage(error);
  assert.doesNotMatch(message, /chunk|123/i);
  assert.match(message, /refresh/i);
});

test('unknown and non-Error values fall back to a generic message', () => {
  for (const value of [undefined, null, 42, 'secret internal stack trace', new Error('boom')]) {
    const message = getUserFacingErrorMessage(value);
    assert.doesNotMatch(message, /secret|stack|boom|42/i);
    assert.match(message, /something went wrong/i);
  }
});

test('sanitized server render errors keep the generic message', () => {
  const error: Error & { digest?: string } = new Error(
    'An error occurred in the Server Components render. The specific message is omitted in production builds to avoid leaking sensitive details.'
  );
  error.digest = '1234567890';

  const message = getUserFacingErrorMessage(error);
  assert.doesNotMatch(message, /server components|digest|1234567890/i);
  assert.match(message, /something went wrong/i);
});
