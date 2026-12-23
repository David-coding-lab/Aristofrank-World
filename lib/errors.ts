const DEFAULT_ERROR_MESSAGE = 'Something went wrong on our end. Please try again.';
const CONNECTION_ERROR_MESSAGE =
  "We couldn't connect right now. Check your internet connection and try again.";
const SERVICE_ERROR_MESSAGE =
  "We're having trouble loading this content right now. Please try again in a moment.";
const UPDATE_ERROR_MESSAGE =
  'A new version of this page is available. Please refresh and try again.';

const DATABASE_ERROR_PATTERN =
  /prisma|can't reach database|database server|datasource|postgres|p1\d{3}|p20\d{2}/i;
const NETWORK_ERROR_PATTERN =
  /failed to fetch|networkerror|network error|load failed|fetch failed|err_internet_disconnected|err_network|err_connection|timed out|timeout|aborted/i;
const CHUNK_ERROR_PATTERN =
  /chunkloaderror|loading chunk|failed to fetch dynamically imported module|importing a module script failed/i;

function isBrowserOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

function diagnosticText(error: unknown): string {
  if (typeof error === 'string') return error;
  if (!error || typeof error !== 'object') return '';

  const candidate = error as { name?: unknown; message?: unknown; code?: unknown; cause?: unknown };
  const parts = [candidate.name, candidate.message, candidate.code].filter(
    (part): part is string => typeof part === 'string'
  );

  if (candidate.cause && typeof candidate.cause === 'object') {
    parts.push(diagnosticText(candidate.cause));
  }

  return parts.join(' ');
}

/**
 * Converts any thrown value into a safe, user-facing message. Internal
 * details (database errors, network diagnostics, stack details, server
 * digests) are only inspected for classification and never rendered.
 */
export function getUserFacingErrorMessage(error: unknown): string {
  if (isBrowserOffline()) {
    return CONNECTION_ERROR_MESSAGE;
  }

  const diagnostic = diagnosticText(error);

  if (CHUNK_ERROR_PATTERN.test(diagnostic)) {
    return UPDATE_ERROR_MESSAGE;
  }

  if (DATABASE_ERROR_PATTERN.test(diagnostic)) {
    return SERVICE_ERROR_MESSAGE;
  }

  if (NETWORK_ERROR_PATTERN.test(diagnostic)) {
    return CONNECTION_ERROR_MESSAGE;
  }

  return DEFAULT_ERROR_MESSAGE;
}
