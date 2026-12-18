import React, { useState } from 'react';
import { ArrowUpRight, Info, Phone, Wifi } from 'lucide-react';
import { travelEsimAffiliates } from '../config/travelEsimAffiliates';
import {
  airalo, airMobile, euroRates, holafly, limitedReviewCheck, melon, nedbank, priceCheck, providers, ratingCheck,
  touristSim, type Platform, type Rating,
} from '../data/travelEsims';
import { fixedOffers, hasLimitedReviews, isRecentPriceCheck, localBundles, sortRatings, zar } from '../utils/travelEsims';

const link = 'font-bold text-[#176329] underline decoration-emerald-700/50 underline-offset-4 hover:decoration-current';
const heading = 'text-2xl sm:text-3xl font-black tracking-tight text-[#031636]';
const card = 'bg-white rounded-2xl border border-slate-200 p-5 sm:p-6';
const small = 'text-sm leading-relaxed text-slate-600';
const label = 'text-xs font-bold tracking-wider uppercase text-[#176329]';
const tableHeader = 'text-xs text-slate-600 bg-slate-50 border-y border-slate-200';
const reviewBadge = 'block w-fit mt-1 rounded-md bg-amber-50 px-1.5 py-1 text-[11px] leading-tight font-bold text-amber-950';
const usd = (amount: number) => 'US$' + amount.toFixed(2);
const date = (iso: string, month: 'long' | 'short' = 'long') => new Date(iso).toLocaleDateString('en-GB', {
  timeZone: 'UTC', day: 'numeric', month, year: 'numeric',
});

function Choice({ title, options, unit, value, onChange }: {
  title: string; options: number[]; unit: string; value: number; onChange: (n: number) => void;
}) {
  return (
    <fieldset className="min-w-0 flex-1">
      <legend className="mb-1.5 text-sm font-bold">{title}</legend>
      <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
        {options.map(option => (
          <button type="button" key={option} aria-pressed={value === option} onClick={() => onChange(option)}
            className="min-h-11 flex-1 rounded-lg text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-200 aria-pressed:bg-[#033b37] aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">
            {option} {unit}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function TravelEsimPartners({ gb, days }: { gb: number; days: number }) {
  return (
    <aside aria-labelledby="esim-partner-title" className="border-t border-slate-200 bg-[#f1f7f5] px-4 py-5 sm:px-7">
      <h3 id="esim-partner-title" className={label}>Affiliate links</h3>
      <p id="esim-commission" className="mt-1 text-sm leading-relaxed text-slate-700">
        DataCost may earn a commission if you buy through these links. This does not affect the rankings.
      </p>
      <p className="mt-3 text-sm leading-relaxed">
        Search for <strong>South Africa</strong> on either site. Look for at least <strong className="whitespace-nowrap">{gb} GB</strong> valid for <strong className="whitespace-nowrap">{days} days</strong> or longer.
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {travelEsimAffiliates.map(({ name, href }) => (
          <a key={name} href={href} target="_blank" rel="sponsored nofollow noopener" referrerPolicy="origin"
            aria-describedby="esim-commission"
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#033b37] px-3 py-2.5 text-sm font-bold text-white hover:bg-[#052939] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">
            Visit {name}<ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only"> (affiliate link, opens in a new tab)</span>
          </a>
        ))}
      </div>
    </aside>
  );
}

function FixedPlans({ gb, days, setGb, setDays }: {
  gb: number; days: number; setGb: (n: number) => void; setDays: (n: number) => void;
}) {
  const offers = fixedOffers(gb, days);
  const first = offers[0];
  const recent = isRecentPriceCheck();
  const leaders = offers.filter(o => o.usd === first.usd);
  return (
    <section id="esim-options" aria-labelledby="plan-title" className="google-anno-skip scroll-mt-20 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="p-4 sm:p-7">
        <h2 className={heading} id="plan-title">Compare travel eSIM prices</h2>
        <p className={small + ' mt-2'}>We show the lowest price per provider for at least the data and days you select. Check when the plan starts before you install it.</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:gap-6">
          <Choice title="Trip length" options={[7, 14, 30]} unit="days" value={days} onChange={setDays} />
          <Choice title="Data for the whole trip" options={[1, 3, 5, 10, 20]} unit="GB" value={gb} onChange={setGb} />
        </div>
      </div>
      <div className="bg-[#042939] text-white px-4 sm:px-7 py-4 sm:py-5" role="status" aria-atomic="true">
        {recent && first ? (
          <>
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wide text-[#b4f7c3]">Lowest price in sample · {date(priceCheck, 'short')}</p>
            <div className="flex items-end justify-between gap-2 mt-1.5">
              <div>
                <p className="text-xl sm:text-2xl font-black">{leaders.map(o => o.name).join(' & ')}</p>
                <p className="text-sm text-slate-200">{leaders.length === 1 ? first.size + ' GB valid for ' + first.duration + ' days' : 'At least ' + gb + ' GB for ' + days + ' days'}</p>
              </div>
              <div className="shrink-0 text-right">
                <strong className="text-2xl sm:text-3xl tracking-tight">≈ R{zar(first.usd)}</strong>
                <p className="text-sm text-slate-200">{usd(first.usd)}</p>
              </div>
            </div>
            {leaders.filter(o => hasLimitedReviews(o.name)).map(o => (
              <p key={o.name} className="mt-2 text-sm leading-snug text-amber-100">
                {leaders.length > 1 && o.name + ' · '}<strong>Limited review history.</strong> We haven’t tested this service.
                {o.startsOnInstall && ' Install on your travel day.'}
              </p>
            ))}
          </>
        ) : <p>{first ? 'Historical examples from ' + date(priceCheck) + '. Check all prices again before relying on them.' : 'No single plan in the sample covers this trip.'}</p>}
      </div>
      <table className="w-full text-left text-sm tabular-nums">
        <caption className="sr-only">South Africa fixed travel data for at least {gb} GB and {days} days, checked {date(priceCheck)}</caption>
        <thead className={tableHeader}>
          <tr>
            <th scope="col" className="pl-4 sm:pl-7 py-3">Provider</th>
            <th scope="col" className="py-3">Plan</th>
            <th scope="col" className="hidden sm:table-cell">SA network</th>
            <th scope="col" className="pr-4 sm:pr-7 text-right whitespace-nowrap">Est. total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {offers.map(o => (
            <tr key={o.name} className={recent && o.usd === first.usd ? 'bg-emerald-50/70' : ''}>
              <th scope="row" className="py-3.5 pl-4 sm:pl-7 pr-1">
                <a href={o.source} className={link} aria-label={o.name + ' South Africa plan source'}>{o.name}<ArrowUpRight className="inline size-3 ml-0.5" aria-hidden="true" /></a>
                {hasLimitedReviews(o.name) && <a href="#ratings" className={reviewBadge + ' underline underline-offset-2'}>Limited review history</a>}
                <span className="block text-xs font-medium text-slate-600 mt-1 sm:hidden">{o.networks ?? 'Check network'}</span>
                {o.startsOnInstall && <span className="block mt-1 text-xs font-semibold text-slate-700">Starts on installation</span>}
              </th>
              <td className="py-3.5 pr-1 whitespace-nowrap"><strong>{o.size} GB</strong><span className="block text-xs text-slate-600">{o.duration} days</span></td>
              <td className="hidden sm:table-cell text-slate-700">{o.networks ?? 'Check selected plan'}</td>
              <td className="pl-1 pr-4 sm:pr-7 text-right py-3.5 whitespace-nowrap">
                <strong className="text-base">R{zar(o.usd)}</strong>
                <span className="block text-xs text-slate-600">{usd(o.usd)}</span>
                {o.promotion && <span className="block text-xs font-bold text-amber-900">Sale price</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={'px-4 sm:px-7 py-4 border-t border-slate-200 space-y-3 ' + small}>
        <p>Provider names link to the published prices. Check the network and hotspot limits for your exact plan. Your bank’s exchange rate and fees can change the total.</p>
        <p><strong>Limited review history</strong> means we could check the price but found too little independent feedback to recommend the service. <a href="#ratings" className={link}>Check customer ratings</a>.</p>
        <details>
          <summary className="cursor-pointer font-bold text-[#176329]">How we checked prices and when each plan starts</summary>
          <p className="mt-3">We compared published US dollar prices on {date(priceCheck)}. Each provider gets its least expensive qualifying package in our sample. We include advertised sale prices, which can end early. We exclude coupons, combined purchases, regional plans and sign-in rewards.</p>
          <p className="mt-2">Using the <a className={link} href={euroRates.url}>ECB rates for {date(euroRates.date)}</a>, we divide R{euroRates.zar} by US${euroRates.usd} per euro, then round each converted total to the nearest rand.</p>
          <ul className="mt-3 space-y-2">
            {providers.map(p => <li key={p.name}><a href={p.activationSource ?? p.source} className={link}>{p.name}</a> · {p.activation}</li>)}
          </ul>
        </details>
      </div>
      <TravelEsimPartners gb={gb} days={days} />
    </section>
  );
}

function OtherTravelPlans() {
  return (
    <section aria-labelledby="other-plans" className="google-anno-skip space-y-4">
      <h2 id="other-plans" className={heading}>Need calls or unlimited data?</h2>
      <p className={small}>These examples have different benefits and stay separate from the fixed-data comparison. Both prices were checked on {date(priceCheck)}.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <article className={card}>
          <div className={label}><Phone className="inline size-4 mr-2" aria-hidden="true" />Calls and data</div>
          <h3 className="text-lg font-bold mt-2">Airalo · {airalo.gb} GB for {airalo.days} days</h3>
          <p className="font-bold my-2">{usd(airalo.usd)} · about R{zar(airalo.usd)}</p>
          <p className={small}>The Cell C package includes {airalo.minutes} minutes. Check which numbers you can call, whether you get a local number and which identity checks apply.</p>
          <a href={airalo.source} className={link + ' inline-block mt-3 text-sm'}>Airalo package details</a>
        </article>
        <article className={card}>
          <div className={label}><Wifi className="inline size-4 mr-2" aria-hidden="true" />Unlimited phone data</div>
          <h3 className="text-lg font-bold mt-2">Holafly · {holafly.days} days</h3>
          <p className="font-bold my-2">{usd(holafly.usd)} · about R{zar(holafly.usd)}</p>
          <p className={small}>You can share {holafly.hotspotGb} GB by hotspot across the week. Fair use can slow speeds. Holafly lists Cell C, MTN, Telkom and Vodacom for visitors. This plan has no local number and excludes use in your home country.</p>
          <a href={holafly.source} className={link + ' inline-block mt-3 text-sm'}>Holafly sharing and coverage terms</a>
        </article>
      </div>
    </section>
  );
}

function LocalPlans({ gb, days }: { gb: number; days: number }) {
  const { air, bank } = localBundles(gb, days);
  return (
    <section id="local-sims" aria-labelledby="local-title" className="google-anno-skip scroll-mt-20 space-y-4">
      <h2 className={heading} id="local-title">What a South African line costs</h2>
      <p className={small}>Already have a local line or need a South African number? These prepaid examples follow your <a href="#esim-options" className={link}>{gb} GB and {days} days selection</a>. They exclude new-line fees, bank charges and bonus data. Prices checked {date(priceCheck)}.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <article className={card}>
          <p className={label}>AirMobile · MTN network</p>
          <h3 className="font-black text-xl my-2">{air ? 'R' + air[1] + ' for ' + air[0] + ' GB' : 'No single top-up this large in our sample'}</h3>
          <p className={small}>Paid top-ups expire at the end of the following month. Choose eSIM at sign-up. Afrihost asks for a South African ID or foreign passport and proof of residence no more than three months old. Check which documents it accepts for your stay.</p>
          <p className="mt-3 text-sm"><a className={link} href={airMobile.source}>Top-ups</a> · <a className={link} href={airMobile.expiry}>Expiry</a> · <a className={link} href={airMobile.rica}>RICA documents</a></p>
        </article>
        <article className={card}>
          <p className={label}>Nedbank Connect · Bank customers</p>
          <h3 className="font-black text-xl my-2">{bank ? 'R' + bank[2] + ' for ' + bank[0] + ' GB' : 'No matching bundle in our sample'}</h3>
          <p className={small}>{bank && <strong>Valid for {bank[1]} days. </strong>}You need a Nedbank transactional account and a registered Connect line. You can choose eSIM. Check your address for RICA in the Money app or Online Banking.</p>
          <p className="mt-3 text-sm"><a className={link} href={nedbank.source}>Prepaid prices</a> · <a className={link} href={nedbank.terms}>Eligibility and setup</a></p>
        </article>
      </div>
      <div className={card + ' space-y-3 text-sm leading-relaxed text-slate-700'}>
        <h3 className="font-bold text-base text-[#031636]">Two other ways to get 10 GB</h3>
        <p><a className={link} href={melon.source}>Melon Mobile</a> costs <strong>R{melon.monthlyZar} a month</strong> for 10 GB with calls and texts subject to fair use. It renews automatically. Check the <a className={link} href={melon.terms}>cancellation terms</a> if you only need one month.</p>
        <p><a className={link} href={touristSim.source}>Vodacom Travel SIM</a> costs <strong>R{touristSim.priceZar} once off</strong> for 30 days with 10 GB, 100 minutes, 100 SMS and R150 airtime. The tourist terms do not confirm an eSIM version. Ask the airport store about stock and SIM format.</p>
      </div>
    </section>
  );
}

const platforms = { trust: 'Trustpilot', apple: 'Apple ZA', play: 'Google Play ZA' };
const keys = Object.keys(platforms) as Platform[];

function ratingCell(name: string, platform: Platform, rating: Rating | null) {
  if (!rating) return <td key={platform} className="text-xs text-slate-600">Unverified</td>;
  const count = rating.count?.toLocaleString('en-US');
  const score = rating.score?.toFixed(1);
  const unit = platform === 'trust' ? 'reviews' : 'ratings';
  const missing = platform === 'apple' ? 'Insufficient reviews' : 'No score';
  return (
    <td key={platform} className="py-2 [overflow-wrap:anywhere]">
      <a href={rating.url} className="inline-block py-1 text-center"
        aria-label={name + ' on ' + platforms[platform] + (score ? ', ' + score + ' out of 5, ' + count + ' ' + unit : ', ' + missing)}>
        {score ? <>
          <span className={link + ' block text-base'}>{score}</span>
          <span className="block text-xs text-slate-600">{count}<span className="hidden sm:inline"> {unit}</span></span>
        </> : <span className={link + ' text-xs'}>{missing}</span>}
      </a>
    </td>
  );
}

function CustomerRatings() {
  const [order, setOrder] = useState<Platform | 'name'>('trust');
  return (
    <section id="ratings" aria-labelledby="rating-title" className="google-anno-skip scroll-mt-20 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className={heading} id="rating-title">How customers rate the providers</h2>
        <label className="text-sm font-medium">Sort by
          <select className="ml-2 rounded-xl border border-slate-300 bg-white p-2.5 font-bold" value={order}
            onChange={e => setOrder(e.target.value as typeof order)}>
            {keys.map(key => <option key={key} value={key}>{platforms[key]}</option>)}
            <option value="name">Provider name</option>
          </select>
        </label>
      </div>
      <p className={small}>On {date(ratingCheck)}, Holafly, Saily and Jetpac shared the top TrustScore at 4.7 out of 5. Holafly had the most reviews of the three and the highest Google Play score in this sample. Jetpac’s Apple score was based on just 20 ratings.</p>
      <div className="bg-white overflow-hidden rounded-2xl border border-slate-200">
        <table className="w-full table-fixed text-center text-xs sm:text-sm tabular-nums">
          <caption className="px-3 py-3 text-sm text-left text-slate-600">Scores out of 5 with the number of reviews or ratings below. Select a score to see its source.</caption>
          <thead className={tableHeader}>
            <tr>
              <th scope="col" aria-sort={order === 'name' ? 'ascending' : undefined} className="w-[26%] pl-2 sm:pl-5 text-left py-3">Provider</th>
              {keys.map(key => <th key={key} scope="col" className="px-0.5" aria-sort={order === key ? 'descending' : undefined}>{platforms[key]}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {sortRatings(order).map(row => (
              <tr key={row.name} className="hover:bg-slate-50">
                <th scope="row" className="pl-2 sm:pl-5 py-2 text-left font-bold">
                  {row.name}
                  {hasLimitedReviews(row.name) && <span className={reviewBadge}>Limited review history</span>}
                </th>
                {keys.map(key => ratingCell(row.name, key, row[key]))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={'space-y-2 ' + small}>
        <p>Trustpilot scores cover each company worldwide. Apple shows the South African App Store. We set Google Play to South Africa, but scores vary by country and device. Play counts can include users outside South Africa. Equal scores are ordered by number of ratings.</p>
        <p>We checked LET’S GO eSIM and Roamfly on {date(limitedReviewCheck)}. Neither had enough Apple reviews for an average. Google Play showed no score and we couldn’t verify a TrustScore for either provider. We leave missing scores out of the rankings.</p>
        <p className="flex gap-2"><Info aria-hidden="true" className="size-5 shrink-0 text-[#176329]" />These ratings describe the company or app. They cannot tell you whether you’ll have signal at a particular lodge, road or campsite.</p>
      </div>
    </section>
  );
}

export function TravelEsimComparison() {
  const [days, setDays] = useState(30);
  const [gb, setGb] = useState(10);
  return (
    <>
      <FixedPlans gb={gb} days={days} setGb={setGb} setDays={setDays} />
      <OtherTravelPlans />
      <LocalPlans gb={gb} days={days} />
      <CustomerRatings />
    </>
  );
}
