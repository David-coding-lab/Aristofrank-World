import assert from 'node:assert/strict';
import test from 'node:test';
import {
  resetPasswordSchema,
  resolveGoogleDisplayName,
  signUpSchema,
} from './auth.ts';

const baseSignUp = {
  name: '  Ayo   Adebayo ',
  email: 'ayo@example.com',
  password: 'correct horse battery staple',
  confirmPassword: 'correct horse battery staple',
};

test('signUpSchema normalizes names and rejects markup or control characters', () => {
  const valid = signUpSchema.safeParse(baseSignUp);
  assert.equal(valid.success, true);
  if (valid.success) assert.equal(valid.data.name, 'Ayo Adebayo');

  assert.equal(signUpSchema.safeParse({ ...baseSignUp, name: '<b>Ayo</b>' }).success, false);
  assert.equal(signUpSchema.safeParse({ ...baseSignUp, name: 'Ayo\nAdebayo' }).success, false);
  assert.equal(signUpSchema.safeParse({ ...baseSignUp, name: 'A\u202Edebayo' }).success, false);
});

test('resetPasswordSchema requires a 43-character base64url token', () => {
  const token = 'A'.repeat(43);
  const valid = resetPasswordSchema.safeParse({
    token,
    password: 'new password value',
    confirmPassword: 'new password value',
  });
  assert.equal(valid.success, true);

  for (const badToken of ['', 'short', 'A'.repeat(42), 'A'.repeat(44), `${'A'.repeat(42)}+`]) {
    assert.equal(
      resetPasswordSchema.safeParse({
        token: badToken,
        password: 'new password value',
        confirmPassword: 'new password value',
      }).success,
      false
    );
  }
});

test('resolveGoogleDisplayName sanitizes provider names and falls back safely', () => {
  assert.equal(resolveGoogleDisplayName('  Ada   Lovelace ', 'ada@example.com'), 'Ada Lovelace');
  assert.equal(resolveGoogleDisplayName('<b>Ada</b>', 'ada.lovelace@example.com'), 'ada.lovelace');
  assert.equal(resolveGoogleDisplayName(null, '<bad>@example.com'), 'Aristofrank user');
  assert.equal(resolveGoogleDisplayName('A\u202Eda', 'ada@example.com'), 'ada');
});
