import type { NightDataWindow } from '../data/nightDataWindows';

const minutesPerDay = 24 * 60;

export function formatNightTime(minutes: number): string {
  return [Math.floor(minutes / 60), minutes % 60].map(value => String(value).padStart(2, '0')).join(':');
}

// South African Standard Time is UTC+2 year-round, regardless of the visitor's time zone.
export function southAfricanMinute(timestamp: number): number {
  const date = new Date(timestamp);
  return ((date.getUTCHours() + 2) % 24) * 60 + date.getUTCMinutes();
}

export function nightWindowStatus(rule: NightDataWindow, minute: number) {
  const open = minute >= rule.start && minute < rule.stop;
  const boundary = open ? rule.stop : rule.start;
  return { open, boundary, minutes: (boundary - minute + minutesPerDay) % minutesPerDay };
}
