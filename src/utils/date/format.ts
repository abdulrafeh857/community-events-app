const DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
};

const TIME_OPTIONS: Intl.DateTimeFormatOptions = {
  hour: 'numeric',
  minute: '2-digit',
};

const DATE_TIME_OPTIONS: Intl.DateTimeFormatOptions = {
  ...DATE_OPTIONS,
  ...TIME_OPTIONS,
};

/** Formats a date as a locale-aware date string (e.g. "Jun 21, 2026"). */
export function formatDate(date: Date, locale = 'en-US'): string {
  return new Intl.DateTimeFormat(locale, DATE_OPTIONS).format(date);
}

/** Formats a date as a locale-aware time string (e.g. "3:30 PM"). */
export function formatTime(date: Date, locale = 'en-US'): string {
  return new Intl.DateTimeFormat(locale, TIME_OPTIONS).format(date);
}

/** Formats a date as a combined locale-aware date and time string. */
export function formatDateTime(date: Date, locale = 'en-US'): string {
  return new Intl.DateTimeFormat(locale, DATE_TIME_OPTIONS).format(date);
}
