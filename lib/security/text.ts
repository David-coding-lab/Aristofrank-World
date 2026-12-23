/**
 * Plain-text input hygiene shared by server validators and client forms.
 * These helpers reject unsafe characters instead of silently rewriting data;
 * every rendered value is still escaped by React or the email templates.
 */

const FORBIDDEN_CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/;
const BIDI_CONTROL_CHARS = /[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/;
const INLINE_LINE_BREAKS = /[\t\n\r]/;
const ANGLE_BRACKETS = /[<>]/;

export interface TextSafetyOptions {
  /** Allow LF and tab characters in addition to ordinary printable text. */
  multiline?: boolean;
}

export function hasUnsafeControlChars(
  value: string,
  { multiline = false }: TextSafetyOptions = {}
): boolean {
  if (FORBIDDEN_CONTROL_CHARS.test(value) || BIDI_CONTROL_CHARS.test(value)) return true;
  return !multiline && INLINE_LINE_BREAKS.test(value);
}

export function hasAngleBrackets(value: string): boolean {
  return ANGLE_BRACKETS.test(value);
}

/** Normalize Windows/old-Mac line endings and trim trailing line whitespace. */
export function normalizeMultilineText(value: string): string {
  return value
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/, ''))
    .join('\n')
    .trim();
}

/** Collapse runs of spaces or tabs in single-line fields. */
export function collapseInlineWhitespace(value: string): string {
  return value.replace(/[ \t]+/g, ' ').trim();
}

/**
 * Truncates like totals at whole thousands once they reach four digits.
 * 0–999 render exactly; 1,000–1,999 render as "1k", 12,345 as "12k".
 */
export function formatLikeCount(count: number): string {
  if (!Number.isFinite(count) || count <= 0) return '0';
  const whole = Math.floor(count);
  if (whole < 1000) return String(whole);
  return `${Math.floor(whole / 1000)}k`;
}
