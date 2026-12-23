import assert from 'node:assert/strict';
import test from 'node:test';
import { contactSchema } from './contact.ts';

const valid = {
  name: '  Ayo   Adebayo ',
  email: 'ayo@example.com',
  phone: '+234 (801) 234-5678',
  company: 'Golden  Hour',
  service: 'music-production',
  budget: 'Under  $5,000',
  message: '  Project line one  \r\n\r\nLine two\t\r\n',
};

test('contactSchema accepts and normalizes valid plain-text input', () => {
  const parsed = contactSchema.safeParse(valid);
  assert.equal(parsed.success, true);
  if (!parsed.success) return;
  assert.equal(parsed.data.name, 'Ayo Adebayo');
  assert.equal(parsed.data.company, 'Golden Hour');
  assert.equal(parsed.data.message, 'Project line one\n\nLine two');
});

test('contactSchema accepts omitted optional fields and an empty service', () => {
  const parsed = contactSchema.safeParse({
    name: 'Ayo Adebayo',
    email: 'ayo@example.com',
    service: '',
    message: 'A message with enough detail.',
  });
  assert.equal(parsed.success, true);
});

test('contactSchema rejects markup and control characters in text fields', () => {
  assert.equal(contactSchema.safeParse({ ...valid, name: '<b>Ayo</b>' }).success, false);
  assert.equal(
    contactSchema.safeParse({ ...valid, company: 'Acme\u202Eorp' }).success,
    false
  );
  assert.equal(
    contactSchema.safeParse({ ...valid, message: 'Hello <script>alert(1)</script>' }).success,
    false
  );
  assert.equal(contactSchema.safeParse({ ...valid, budget: '100\u0000' }).success, false);
});

test('contactSchema rejects unknown services and invalid phone numbers', () => {
  assert.equal(contactSchema.safeParse({ ...valid, service: 'anything' }).success, false);
  assert.equal(contactSchema.safeParse({ ...valid, phone: 'call me' }).success, false);
  assert.equal(contactSchema.safeParse({ ...valid, phone: '123' }).success, false);
  assert.equal(contactSchema.safeParse({ ...valid, phone: '+1234567890123456' }).success, false);
});
