import { z } from 'zod';
import { singleLineText } from './text.ts';

/** Track ids are Prisma cuids or seeded identifiers such as `music-01`. */
export const musicIdSchema = singleLineText({ label: 'Track id', min: 1, max: 64 }).pipe(
  z.string().regex(/^[A-Za-z0-9_-]+$/, 'Invalid track id')
);

export const musicLikeSchema = z
  .object({
    musicId: musicIdSchema,
    liked: z.boolean(),
  })
  .strict();

export type MusicLikeInput = z.infer<typeof musicLikeSchema>;
