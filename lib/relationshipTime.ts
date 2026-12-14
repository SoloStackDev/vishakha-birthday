export interface ElapsedTime {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Parses "YYYY-MM-DD", "YYYY-MM-DDTHH:mm" or "YYYY-MM-DDTHH:mm:ss" as LOCAL time.
 * (new Date("YYYY-MM-DD") would be parsed as UTC, which shifts the day in many timezones.)
 */
export function parseLocalDate(value: string): Date {
  const match = value
    .trim()
    .match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
  if (!match) {
    const fallback = new Date(value);
    if (Number.isNaN(fallback.getTime())) {
      throw new Error(`Invalid relationshipStartDate: "${value}"`);
    }
    return fallback;
  }
  const [, y, mo, d, h = "0", mi = "0", s = "0"] = match;
  return new Date(+y, +mo - 1, +d, +h, +mi, +s);
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

/** Adds whole calendar months, clamping the day (Jan 31 + 1 month = Feb 28/29). */
function addMonths(date: Date, months: number): Date {
  const target = new Date(
    date.getFullYear(),
    date.getMonth() + months,
    1,
    date.getHours(),
    date.getMinutes(),
    date.getSeconds(),
    date.getMilliseconds(),
  );
  const day = Math.min(date.getDate(), daysInMonth(target.getFullYear(), target.getMonth()));
  target.setDate(day);
  return target;
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

/**
 * Real calendar difference between two dates (years, months, days, then clock time),
 * the same way a person would count it on a calendar. Handles month lengths,
 * leap years and daylight-saving changes.
 */
export function getElapsedTime(start: Date, now: Date): ElapsedTime {
  if (now <= start) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let totalMonths =
    (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  let anchor = addMonths(start, totalMonths);
  while (anchor > now) {
    totalMonths -= 1;
    anchor = addMonths(start, totalMonths);
  }

  let days = 0;
  while (addDays(anchor, days + 1) <= now) days += 1;
  anchor = addDays(anchor, days);

  let remainder = Math.floor((now.getTime() - anchor.getTime()) / 1000);
  const hours = Math.floor(remainder / 3600);
  remainder -= hours * 3600;
  const minutes = Math.floor(remainder / 60);
  const seconds = remainder - minutes * 60;

  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    days,
    hours,
    minutes,
    seconds,
  };
}
