export type MusicLikeResult =
  | {
      ok: true;
      liked: boolean;
      count: number;
    }
  | {
      ok: false;
      reason: 'invalid' | 'unauthenticated' | 'rate_limit' | 'not_found' | 'error';
    };
