import { z } from 'zod';
import { emailSchema } from './auth.ts';
import { multilineText, singleLineText } from './text.ts';

export const CONTACT_SERVICE_VALUES = [
  'creative-design',
  'promotions',
  'video-production',
  'music-production',
  'artist-management',
  'other',
] as const;

export type ContactServiceValue = (typeof CONTACT_SERVICE_VALUES)[number];

export const CONTACT_SERVICE_OPTIONS: ReadonlyArray<{
  value: ContactServiceValue;
  label: string;
}> = [
  { value: 'creative-design', label: 'Creative Design' },
  { value: 'promotions', label: 'Promotions' },
  { value: 'video-production', label: 'Video Production' },
  { value: 'music-production', label: 'Music Production' },
  { value: 'artist-management', label: 'Artist Management' },
  { value: 'other', label: 'Other' },
];

const phoneSchema = singleLineText({ label: 'Phone number', max: 32 }).refine((value) => {
  if (value === '') return true;
  const digitCount = value.match(/\d/g)?.length ?? 0;
  return /^\+?[0-9().\-\s]+$/.test(value) && digitCount >= 7 && digitCount <= 15;
}, 'Enter a valid phone number');

export const contactSchema = z.object({
  name: singleLineText({ label: 'Name', min: 2, max: 128 }),
  email: emailSchema,
  phone: phoneSchema.optional(),
  company: singleLineText({ label: 'Company name', max: 128 }).optional(),
  service: z.enum(['', ...CONTACT_SERVICE_VALUES], { error: 'Please select a valid service' }).optional(),
  budget: singleLineText({ label: 'Budget range', max: 64 }).optional(),
  message: multilineText({ label: 'Message', min: 10, max: 5000 }),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function fieldErrorsOf(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === 'string' && !(key in result)) {
      result[key] = issue.message;
    }
  }
  return result;
}
