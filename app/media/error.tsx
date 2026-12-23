'use client';

import { ErrorState } from '@/components/ui/ErrorState';

export default function MediaError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorState error={error} reset={reset} title="Unable to load media coverage" />;
}
