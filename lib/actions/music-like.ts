'use server';

import { revalidatePath } from 'next/cache';
import { getCurrentUser } from '@/lib/auth/session';
import { logAuthError } from '@/lib/auth/log';
import {
  AUTH_RATE_LIMIT_SCOPE,
  AUTH_RATE_LIMITS,
  consumeAuthRateLimit,
} from '@/lib/auth/rate-limit';
import { prisma } from '@/lib/prisma';
import { musicLikeSchema, type MusicLikeInput } from '@/lib/validations/music-like';
import type { MusicLikeResult } from '@/types';

/**
 * Idempotently sets the signed-in user's like on a track. The client sends the
 * desired state instead of a toggle so double-submits and retries converge on
 * the same row.
 */
export async function setMusicLikeAction(input: MusicLikeInput): Promise<MusicLikeResult> {
  const parsed = musicLikeSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, reason: 'invalid' };
  }

  const user = await getCurrentUser();
  if (!user) {
    return { ok: false, reason: 'unauthenticated' };
  }

  const limit = await consumeAuthRateLimit({
    scope: AUTH_RATE_LIMIT_SCOPE.musicLikeUser,
    key: user.id,
    policy: AUTH_RATE_LIMITS.musicLikeUser,
  });
  if (!limit.allowed) {
    return { ok: false, reason: 'rate_limit' };
  }

  const { musicId, liked } = parsed.data;

  try {
    const track = await prisma.music.findUnique({
      where: { id: musicId },
      select: { id: true },
    });
    if (!track) {
      return { ok: false, reason: 'not_found' };
    }

    if (liked) {
      await prisma.musicLike.createMany({
        data: [{ userId: user.id, musicId }],
        skipDuplicates: true,
      });
    } else {
      await prisma.musicLike.deleteMany({ where: { userId: user.id, musicId } });
    }

    const count = await prisma.musicLike.count({ where: { musicId } });
    revalidatePath('/music-production');
    revalidatePath('/artist');
    revalidatePath('/artist/[profile]', 'page');

    return { ok: true, liked, count };
  } catch (error) {
    logAuthError('music like', error);
    return { ok: false, reason: 'error' };
  }
}
