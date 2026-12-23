import { z } from 'zod';
import {
  collapseInlineWhitespace,
  hasAngleBrackets,
  hasUnsafeControlChars,
  normalizeMultilineText,
} from '../security/text.ts';

interface PlainTextOptions {
  label: string;
  max: number;
  min?: number;
}

function minimumMessage(label: string, min: number): string {
  return min <= 1 ? `${label} is required` : `${label} must be at least ${min} characters`;
}

function isPlainText(value: string, multiline: boolean): boolean {
  return !hasUnsafeControlChars(value, { multiline }) && !hasAngleBrackets(value);
}

const PLAIN_TEXT_ERROR = 'must be plain text without control characters or < >';

/** Trimmed, whitespace-collapsed single-line plain text. */
export function singleLineText({ label, max, min = 0 }: PlainTextOptions) {
  return z
    .string()
    .transform(collapseInlineWhitespace)
    .pipe(
      z
        .string()
        .min(min, minimumMessage(label, min))
        .max(max, `${label} is too long`)
        .refine((value) => isPlainText(value, false), `${label} ${PLAIN_TEXT_ERROR}`)
    );
}

/** Multiline plain text with normalized line endings and trimmed trailing spaces. */
export function multilineText({ label, max, min = 0 }: PlainTextOptions) {
  return z
    .string()
    .transform(normalizeMultilineText)
    .pipe(
      z
        .string()
        .min(min, minimumMessage(label, min))
        .max(max, `${label} is too long`)
        .refine((value) => isPlainText(value, true), `${label} ${PLAIN_TEXT_ERROR}`)
    );
}
