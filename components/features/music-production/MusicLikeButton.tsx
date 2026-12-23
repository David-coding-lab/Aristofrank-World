'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { setMusicLikeAction } from '@/lib/actions/music-like';
import { formatLikeCount } from '@/lib/security/text';

interface MusicLikeButtonProps {
  musicId: string | null;
  songName: string;
  initialLiked: boolean;
  initialCount: number;
  isSignedIn: boolean;
}

export function MusicLikeButton({
  musicId,
  songName,
  initialLiked,
  initialCount,
  isSignedIn,
}: MusicLikeButtonProps) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(Math.max(0, initialCount));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  const likeLabel = count === 1 ? '1 like' : `${count} likes`;
  const ariaLabel = `${liked ? 'Unlike' : 'Like'} ${songName}. ${likeLabel}`;

  function redirectToSignIn() {
    const redirect = `${pathname || '/'}${window.location.search}`;
    router.push(`/sign-in?redirect=${encodeURIComponent(redirect)}`);
  }

  async function handleToggle() {
    if (!musicId || pending) return;

    if (!isSignedIn) {
      redirectToSignIn();
      return;
    }

    const previousLiked = liked;
    const previousCount = count;
    const nextLiked = !liked;

    setError(null);
    setPending(true);
    setLiked(nextLiked);
    setCount(Math.max(0, previousCount + (nextLiked ? 1 : -1)));

    try {
      const result = await setMusicLikeAction({ musicId, liked: nextLiked });
      if (result.ok) {
        setLiked(result.liked);
        setCount(result.count);
        return;
      }

      setLiked(previousLiked);
      setCount(previousCount);

      if (result.reason === 'unauthenticated') {
        redirectToSignIn();
        return;
      }
      setError(
        result.reason === 'rate_limit'
          ? 'Too many likes right now. Please try again in a minute.'
          : 'Could not update your like. Please try again.'
      );
    } catch {
      setLiked(previousLiked);
      setCount(previousCount);
      setError('Could not update your like. Please try again.');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <button
        type="button"
        onClick={handleToggle}
        disabled={!musicId || pending}
        aria-label={ariaLabel}
        aria-pressed={liked}
        aria-busy={pending}
        className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-bold tabular-nums transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-wait disabled:opacity-70 ${
          liked
            ? 'border-accent text-accent'
            : 'border-neutral-500 text-white hover:border-white'
        }`}
      >
        <span
          className="material-symbols-outlined"
          style={{ fontVariationSettings: `'FILL' ${liked ? 1 : 0}` }}
          aria-hidden="true"
        >
          favorite
        </span>
        <span aria-hidden="true">{formatLikeCount(count)}</span>
      </button>
      {error && (
        <p role="alert" className="max-w-[240px] text-xs font-medium text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
