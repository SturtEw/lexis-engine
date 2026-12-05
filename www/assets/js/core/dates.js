/**
 * CEW English - Local calendar days.
 * Streaks, daily goals and weekly goals follow the student's own clock, not
 * UTC (in Brazil an evening session in UTC already counts as "tomorrow").
 */

const pad = n => String(n).padStart(2, '0');

/** 'YYYY-MM-DD' in local time. */
export function localDay(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Date at local midnight for a 'YYYY-MM-DD' key. */
export function dayToDate(day) {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Day key n days before (negative = after) the given day key. */
export function addDays(day, n) {
  const d = dayToDate(day);
  d.setDate(d.getDate() + n);
  return localDay(d);
}

/** Whole days from day a to day b (b - a). */
export function daysBetween(a, b) {
  return Math.round((dayToDate(b) - dayToDate(a)) / 86400000);
}

/** Monday of the week that contains the day, as a day key. */
export function weekStart(day) {
  const d = dayToDate(day);
  const offset = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - offset);
  return localDay(d);
}
