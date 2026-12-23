'use client';

import { ErrorState } from '@/components/ui/ErrorState';

export default function VideoProductionError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorState error={error} reset={reset} title="Unable to load video showcase" />;
}
