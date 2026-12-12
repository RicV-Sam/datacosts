import React, { useEffect, useState } from 'react';
import { Clock3, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { nightDataWindows } from '../data/nightDataWindows';
import { formatNightTime, nightWindowStatus, southAfricanMinute } from '../utils/nightDataTime';

const networks = [...new Set(nightDataWindows.map(rule => rule.network))];
const selectClass = 'mt-1 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-medium text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b6d24] disabled:bg-slate-100 disabled:text-slate-500';

function countdown(minutes: number): string {
  if (minutes === 1) return '1 minute or less';
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return 'Up to ' + [hours && `${hours}h`, rest && `${rest} min`].filter(Boolean).join(' ');
}

function useSouthAfricanMinute() {
  // A build-time clock would leave a false answer in the GitHub Pages HTML.
  const [minute, setMinute] = useState<number | null>(null);
  useEffect(() => {
    if (window.__PRERENDER_INJECTED) return;
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const now = Date.now();
      setMinute(southAfricanMinute(now));
      timer = window.setTimeout(refresh, 60_000 - now % 60_000);
    }
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('pageshow', refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('pageshow', refresh);
    };
  }, []);
  return minute;
}

export function NightDataChecker() {
  const minute = useSouthAfricanMinute();
  const [network, setNetwork] = useState('');
  const [bundle, setBundle] = useState('');
  const options = nightDataWindows.filter(rule => rule.network === network);
  const rule = options.find(option => option.name === bundle);
  const status = rule && minute !== null ? nightWindowStatus(rule, minute) : null;
  const unknown = network === 'other' || bundle === 'other';

  return (
    <section id="night-data-checker" aria-labelledby="night-check-heading" className="google-anno-skip mb-6 scroll-mt-32 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="night-check-heading" className="text-2xl font-black tracking-tight text-[#031636]">Can I use my night data now?</h2>
        {minute !== null && (
          <span className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-bold tabular-nums text-slate-800">
            <Clock3 className="size-4" aria-hidden />{formatNightTime(minute)} SAST
          </span>
        )}
      </div>
      {minute === null ? (
        <p className="mt-3">Match your bundle to the <a href="#night-data-hours" className="underline">published hours below</a> using South African time.</p>
      ) : (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-[2fr_3fr]">
            <div className="min-w-0">
              <label htmlFor="night-network" className="text-sm font-bold text-slate-700">Network</label>
              <select id="night-network" className={selectClass} value={network} onChange={event => {
                setNetwork(event.target.value);
                setBundle('');
              }}>
                <option value="">Choose a network</option>
                {networks.map(name => <option key={name}>{name}</option>)}
                <option value="other">Other network</option>
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor="night-bundle" className="text-sm font-bold text-slate-700">Bundle</label>
              <select id="night-bundle" className={selectClass} disabled={options.length === 0} value={bundle} onChange={event => setBundle(event.target.value)}>
                <option value="">Choose a bundle</option>
                {options.map(option => <option key={option.name}>{option.name}</option>)}
                <option value="other">Other or unsure</option>
              </select>
            </div>
          </div>
          <div role="status" aria-atomic="false" className="mt-4">
            {status && rule ? (
              <div className="rounded-2xl bg-[#031636] p-4 text-white sm:p-5">
                <div className="flex items-start gap-3">
                  <Moon className="mt-1 size-5 shrink-0 text-[#a0f399]" aria-hidden />
                  <div>
                    <p className="text-lg font-extrabold">{status.open ? 'Within night hours' : 'Outside night hours'}</p>
                    <p className="mt-1 font-bold tabular-nums text-[#a0f399]">
                      {status.open ? 'Stop by' : 'Next start'} {formatNightTime(status.boundary)} SAST
                      {' · '}<span role="timer">{countdown(status.minutes)}{status.open ? ' left' : ' to go'}</span>
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-100">{rule.note}{' '}
                  <a className="font-bold underline underline-offset-4" href={rule.source}>{rule.network} terms</a>
                </p>
              </div>
            ) : unknown ? (
              <p className="rounded-xl bg-amber-50 p-4 text-slate-900">Hours unconfirmed. Check the expiry and usage times in your network app or purchase message before downloading.</p>
            ) : (
              <p className="text-sm text-slate-700">Choose the exact bundle on your purchase message. Times use your device clock converted to South African time.</p>
            )}
          </div>
        </>
      )}
      <p className="mt-3 text-sm leading-6 text-slate-700">
        <Link to="/guides/how-to-check-data-balance/" className="font-bold text-[#1b6d24] underline underline-offset-4">Check your balance</Link> and expiry first.
        Outside these hours, or if your night data runs out, downloads may use anytime data or airtime.
      </p>
    </section>
  );
}
