'use client';

import { ErrorState } from '@/components/ui/ErrorState';

export default function VideoProductionError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return <ErrorState error={error} retry={retry} title="Unable to load video showcase" />;
}
