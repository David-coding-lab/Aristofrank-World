'use client';

import { getUserFacingErrorMessage } from '@/lib/errors';

interface ErrorStateProps {
  error: unknown;
  reset?: () => void;
  retry?: () => void;
  title?: string;
  tone?: 'light' | 'dark';
}

export function ErrorState({
  error,
  reset,
  retry,
  title = 'Something went wrong',
  tone = 'light',
}: ErrorStateProps) {
  const isDark = tone === 'dark';
  const handleRetry = retry ?? reset;

  return (
    <div
      role="alert"
      className="flex min-h-[50vh] w-full flex-col items-center justify-center px-4 py-12 text-center sm:px-6"
    >
      <span className="material-symbols-outlined text-5xl text-error" aria-hidden="true">
        error
      </span>
      <h2 className={`mt-4 text-xl font-bold sm:text-2xl ${isDark ? 'text-white' : 'text-dark'}`}>
        {title}
      </h2>
      <p
        className={`mt-2 max-w-md text-sm sm:text-base ${
          isDark ? 'text-white/70' : 'text-dark/60'
        }`}
      >
        {getUserFacingErrorMessage(error)}
      </p>
      {handleRetry && (
        <button
          type="button"
          onClick={handleRetry}
          className={`mt-6 min-h-[44px] w-full rounded-lg px-6 py-3 text-sm font-medium transition-colors sm:w-auto sm:text-base ${
            isDark
              ? 'bg-accent text-primary hover:bg-white'
              : 'bg-primary text-white hover:bg-primary/90'
          }`}
        >
          Try again
        </button>
      )}
    </div>
  );
}
