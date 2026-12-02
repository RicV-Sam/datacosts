import { useEffect, useState } from 'react';

const DAY_MS = 86_400_000;

function utcDayStart(timestamp: number): number {
  return Math.floor(timestamp / DAY_MS) * DAY_MS;
}

// The saved comparison is dated. Only a visitor's browser can evaluate today's awards.
export function useMonthlyDealDate(): Date | null {
  const [day, setDay] = useState(() =>
    typeof window === 'undefined' || window.__PRERENDER_INJECTED === true ? null : utcDayStart(Date.now())
  );
  const isSnapshot = day === null;

  useEffect(() => {
    if (isSnapshot) return;
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const now = Date.now();
      setDay(utcDayStart(now));
      timer = window.setTimeout(refresh, DAY_MS - now % DAY_MS);
    }
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('pageshow', refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('pageshow', refresh);
    };
  }, [isSnapshot]);

  return day === null ? null : new Date(day);
}
