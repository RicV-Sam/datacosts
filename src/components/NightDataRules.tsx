import React from 'react';
import { Link } from 'react-router-dom';
import { nightDataWindows, nightHoursChecked } from '../data/nightDataWindows';
import { formatNightTime } from '../utils/nightDataTime';

export const NightDataRules: React.FC = () => (
  <section id="night-data-hours" className="mb-12 scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
    <h2 className="text-2xl font-black tracking-tight">Night data times by network and bundle</h2>
    <p className="mt-3 leading-7">
      All hours use South African time. We checked these usage rules on{' '}
      <time dateTime={nightHoursChecked}>12 December 2026</time>. The price comparison below has its own check dates.
    </p>
    <dl className="mt-4 divide-y divide-slate-200">
      {nightDataWindows.map(rule => (
        <div key={rule.name} className="py-4">
          <dt className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-bold">
            <a href={rule.source} className="text-[#1b6d24] underline underline-offset-4">{rule.network} {rule.name}</a>
            <span className="tabular-nums text-slate-900">{formatNightTime(rule.start)}–{formatNightTime(rule.stop)}</span>
          </dt>
          <dd className="mt-1 text-sm leading-6 text-slate-700">{rule.note}</dd>
        </div>
      ))}
    </dl>
    <p className="border-t border-slate-200 pt-4 leading-7">
      <strong>Why do MTN times differ?</strong> The{' '}
      <a href="https://www.mtn.co.za/home/terms-and-conditions/content/mtn-internet-bundles" className="underline">general Internet Bundles table</a>{' '}
      lists 23:59–05:00. The checker follows the narrower 00:01–04:59 hours in the dedicated Night Express and BozzaGigs LTE terms.
    </p>
    <p className="mt-4 leading-7">
      <Link className="underline" to="/tools/usable-data-cost-calculator/">Calculate cost per GB actually used</Link> or{' '}
      <Link className="underline" to="/guides/data-expiry-rollover-south-africa/">check expiry and extension rules</Link>.
    </p>
  </section>
);
