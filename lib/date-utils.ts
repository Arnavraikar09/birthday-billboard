/**
 * IST (Asia/Kolkata) Date Utilities
 * Enforces Indian Standard Time for all calendar calculations and booking windows.
 */

export const IST_TIMEZONE = 'Asia/Kolkata';

/**
 * Returns today's date in IST formatted as YYYY-MM-DD.
 */
export function getTodayIST(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: IST_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

/**
 * Returns date offset by `days` from today in IST (YYYY-MM-DD).
 */
export function getISTDateOffset(days: number): string {
  const todayStr = getTodayIST();
  const [year, month, day] = todayStr.split('-').map(Number);
  // Noon UTC avoids any boundary issues across timezones
  const d = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().split('T')[0];
}

/**
 * Returns the two allowed booking dates: Tomorrow and Day After Tomorrow in IST.
 * Same-day bookings and dates beyond +2 days are forbidden.
 */
export function getBookableDatesIST(): {
  today: string;
  tomorrow: string;
  dayAfterTomorrow: string;
} {
  const today = getTodayIST();
  const tomorrow = getISTDateOffset(1);
  const dayAfterTomorrow = getISTDateOffset(2);

  return { today, tomorrow, dayAfterTomorrow };
}

/**
 * Validates if a target date (YYYY-MM-DD) is bookable under the core rules:
 * Only Tomorrow (+1) or Day After Tomorrow (+2) in IST.
 */
export function isDateBookableIST(dateStr: string): boolean {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const { tomorrow, dayAfterTomorrow } = getBookableDatesIST();
  return dateStr === tomorrow || dateStr === dayAfterTomorrow;
}

/**
 * Formats YYYY-MM-DD nicely for display, e.g. "Tomorrow (Nov 30)" or "Monday (Dec 1)"
 */
export function formatDateLabelIST(dateStr: string): {
  relativeLabel: string;
  formattedDate: string;
  dayOfWeek: string;
} {
  const { today, tomorrow, dayAfterTomorrow } = getBookableDatesIST();

  const [y, m, d] = dateStr.split('-').map(Number);
  const dateObj = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));

  const dayOfWeek = new Intl.DateTimeFormat('en-US', {
    timeZone: IST_TIMEZONE,
    weekday: 'long',
  }).format(dateObj);

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    timeZone: IST_TIMEZONE,
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(dateObj);

  let relativeLabel = formattedDate;
  if (dateStr === today) {
    relativeLabel = 'Today';
  } else if (dateStr === tomorrow) {
    relativeLabel = 'Tomorrow';
  } else if (dateStr === dayAfterTomorrow) {
    relativeLabel = 'Day After Tomorrow';
  }

  return { relativeLabel, formattedDate, dayOfWeek };
}
