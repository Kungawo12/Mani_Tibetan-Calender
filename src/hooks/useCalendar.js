/**
 * useCalendar
 *
 * Thin React wrapper around src/calendar.js so screens don't call the
 * engine directly. Re-derives data when the date or school selection
 * changes. All calendar math is local/offline — no network calls.
 */
import { useMemo } from 'react';
import calendar from '../calendar';

/**
 * Get full day data for a single Gregorian date.
 */
export function useDay(date, schools) {
  return useMemo(() => {
    return calendar.getDay(date.getFullYear(), date.getMonth() + 1, date.getDate(), schools);
  }, [date.getFullYear(), date.getMonth(), date.getDate(), JSON.stringify(schools)]);
}

/**
 * Get full month data (array of day objects) for a Gregorian year/month.
 * @param {number} year
 * @param {number} month - 1-indexed (1-12)
 * @param {string[]} schools
 */
export function useMonth(year, month, schools) {
  return useMemo(() => {
    return calendar.getMonth(year, month, schools);
  }, [year, month, JSON.stringify(schools)]);
}
