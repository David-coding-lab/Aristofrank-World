'use client';

import { ErrorState } from '@/components/ui/ErrorState';
import './globals.css';

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body>
        <main className="min-h-screen bg-background">
          <ErrorState error={error} retry={retry} />
        </main>
      </body>
    </html>
  );
}
