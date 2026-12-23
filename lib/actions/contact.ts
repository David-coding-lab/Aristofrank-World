'use server';

import { prisma } from '@/lib/prisma';
import { env, hasEmailConfig } from '@/lib/env';
import { sendContactNotificationEmail, sendContactAutoReplyEmail } from '@/lib/auth/email';
import { normalizeEmail } from '@/lib/auth/identity';
import { logAuthError } from '@/lib/auth/log';
import {
  AUTH_RATE_LIMIT_SCOPE,
  AUTH_RATE_LIMITS,
  consumeAuthRateLimit,
} from '@/lib/auth/rate-limit';
import { currentRequestMeta } from '@/lib/auth/request';
import { contactSchema, type ContactInput, fieldErrorsOf } from '@/lib/validations/contact';
import type { FieldErrors } from '@/types';

export type ContactResult =
  | { ok: true }
  | {
      ok: false;
      reason: 'invalid' | 'rate_limit' | 'error';
      fieldErrors?: FieldErrors;
    };

export async function submitContactAction(input: ContactInput): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      reason: 'invalid',
      fieldErrors: fieldErrorsOf(parsed.error),
    };
  }

  if (process.env.NODE_ENV === 'production' && !hasEmailConfig()) {
    logAuthError('contact form', new Error('Email delivery is not configured'));
    return { ok: false, reason: 'error' };
  }

  const contact = parsed.data;
  const email = normalizeEmail(contact.email);
  const meta = await currentRequestMeta();

  const ipLimit = await consumeAuthRateLimit({
    scope: AUTH_RATE_LIMIT_SCOPE.contactIp,
    key: meta.ipAddress,
    policy: AUTH_RATE_LIMITS.contactIp,
  });
  if (!ipLimit.allowed) return { ok: false, reason: 'rate_limit' };

  const emailLimit = await consumeAuthRateLimit({
    scope: AUTH_RATE_LIMIT_SCOPE.contactEmail,
    key: email,
    policy: AUTH_RATE_LIMITS.contactEmail,
  });
  if (!emailLimit.allowed) return { ok: false, reason: 'rate_limit' };

  try {
    const inserted = await prisma.contactInquiry.createMany({
      data: [
        {
          name: contact.name,
          email,
          phone: contact.phone || null,
          company: contact.company || null,
          service: contact.service || null,
          budget: contact.budget || null,
          message: contact.message,
        },
      ],
    });
    if (inserted.count !== 1) {
      throw new Error('Contact inquiry insert did not persist a row');
    }

    const siteUrl = env.siteUrl || 'http://localhost:3000';

    await Promise.allSettled([
      sendContactNotificationEmail({
        name: contact.name,
        email,
        phone: contact.phone || undefined,
        company: contact.company || undefined,
        service: contact.service || undefined,
        budget: contact.budget || undefined,
        message: contact.message,
        siteUrl,
      }),
      sendContactAutoReplyEmail({
        name: contact.name,
        email,
        siteUrl,
      }),
    ]);

    return { ok: true };
  } catch (error) {
    logAuthError('contact form submission', error);
    return { ok: false, reason: 'error' };
  }
}
