/** Event categories shown as filter tabs on the events page. */
export const EVENT_CATEGORIES = [
  { value: 'MUSIC', label: 'Music' },
  { value: 'MASTERCLASS', label: 'Masterclass' },
  { value: 'EXPERIENCE', label: 'Experience' },
] as const;

export type EventCategory = (typeof EVENT_CATEGORIES)[number]['value'];
