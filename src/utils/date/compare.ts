/** Returns true when the date falls on the current calendar day. */
export function isToday(date: Date): boolean {
  const now = new Date();

  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

/** Returns true when the date is before the current moment. */
export function isPast(date: Date): boolean {
  return date.getTime() < Date.now();
}

/** Returns true when the date is after the current moment. */
export function isUpcoming(date: Date): boolean {
  return date.getTime() > Date.now();
}

/** Returns the number of calendar days from today until the given date. Negative if in the past. */
export function daysUntil(date: Date): number {
  const millisecondsPerDay = 86_400_000;
  const today = startOfDay(new Date());
  const target = startOfDay(date);

  return Math.round((target.getTime() - today.getTime()) / millisecondsPerDay);
}

function startOfDay(date: Date): Date {
  const normalized = new Date(date);
  normalized.setHours(0, 0, 0, 0);
  return normalized;
}
