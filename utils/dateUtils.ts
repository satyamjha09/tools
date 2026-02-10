
/**
 * Since we are forbidden from using date-fns or moment, we use Intl.DateTimeFormat
 * and the native Date object. We treat "local" as the selected timezone.
 */

export const TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Paris",
  "Asia/Tokyo",
  "Asia/Dubai",
  "Australia/Sydney"
];

export function getTzOffset(timezone: string, date: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    timeZoneName: 'longOffset'
  }).formatToParts(date);
  const offsetPart = parts.find(p => p.type === 'timeZoneName')?.value || '';
  // Formats like GMT+05:30 or GMT-08:00
  if (!offsetPart || offsetPart === 'UTC' || offsetPart === 'GMT') return 0;
  
  const match = offsetPart.match(/[+-](\d{2}):(\d{2})/);
  if (!match) return 0;
  
  const hours = parseInt(match[1] || '0', 10);
  const minutes = parseInt(match[2] || '0', 10);
  const sign = offsetPart.startsWith('GMT-') ? -1 : 1;
  return sign * (hours * 60 + minutes);
}

export function formatInTz(date: Date, timezone: string, options: Intl.DateTimeFormatOptions = {}): string {
  return new Intl.DateTimeFormat('en-US', {
    ...options,
    timeZone: timezone
  }).format(date);
}

export function getCalendarDays(year: number, month: number, timezone: string) {
  // Get first day of month in the target timezone context
  // month is 0-indexed
  const firstDay = new Date(Date.UTC(year, month, 1));
  const lastDay = new Date(Date.UTC(year, month + 1, 0));
  
  // We need to know which weekday the 1st is
  // Note: Date.getUTCDay() is fine here because we constructed as UTC
  const startingDayOfWeek = firstDay.getUTCDay();
  
  const days = [];
  
  // Padding from previous month
  const prevMonthLastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    days.push({
      date: new Date(Date.UTC(year, month - 1, prevMonthLastDay - i)),
      isCurrentMonth: false
    });
  }
  
  // Current month days
  for (let i = 1; i <= lastDay.getUTCDate(); i++) {
    days.push({
      date: new Date(Date.UTC(year, month, i)),
      isCurrentMonth: true
    });
  }
  
  // Padding for next month
  const remaining = 42 - days.length; // 6 rows of 7
  for (let i = 1; i <= remaining; i++) {
    days.push({
      date: new Date(Date.UTC(year, month + 1, i)),
      isCurrentMonth: false
    });
  }
  
  return days;
}

export function isSameDay(d1: Date, d2: Date): boolean {
  return (
    d1.getUTCFullYear() === d2.getUTCFullYear() &&
    d1.getUTCMonth() === d2.getUTCMonth() &&
    d1.getUTCDate() === d2.getUTCDate()
  );
}

export function isBefore(d1: Date, d2: Date): boolean {
  return d1.getTime() < d2.getTime();
}

export function isAfter(d1: Date, d2: Date): boolean {
  return d1.getTime() > d2.getTime();
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

export function getTodayUTC(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}
