import React from 'react';
import { rainHomeWifi } from '../data/rainHomeWifi';

const linkStyle = 'font-semibold text-[#1b6d24] underline underline-offset-4 hover:text-[#031636]';

export function RainHomeWifi() {
  const { plans, sources, checked, rainOneMonthly } = rainHomeWifi;
  const [home, pro] = plans;
  const reviewDate = new Date(checked).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

  return (
    <section aria-labelledby="rain-wifi-prices" className="google-anno-skip mb-10">
      <h2 id="rain-wifi-prices" className="text-2xl font-black tracking-tight text-[#031636]">
        Rain 5G home WiFi prices
      </h2>
      <p className="mt-2 mb-4 text-sm text-slate-600">
        Checked against <a className={linkStyle} href={sources.plans}>Rain’s plan list</a> on <time dateTime={checked}>{reviewDate}</time>.
      </p>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full table-fixed text-left text-sm sm:text-base">
          <caption className="sr-only">Rain month-to-month packages, equipment and recurring costs in rand</caption>
          <thead className="bg-[#031636] text-white">
            <tr>
              <th scope="col" className="w-[48%] px-3 py-3 sm:px-5">Plan and router</th>
              <th scope="col" className="px-1 py-3 text-right sm:px-4">Monthly</th>
              <th scope="col" className="px-2 py-3 text-right sm:px-5">12 months</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {plans.map(plan => (
              <tr key={plan.name} className="align-top">
                <th scope="row" className="px-3 py-4 text-left sm:px-5">
                  <span className="block font-bold text-[#031636]">{plan.name}</span>
                  <span className="block mt-1 font-semibold text-[#1b6d24]">{plan.speed}</span>
                  <span className="block text-sm font-normal text-slate-600">{plan.equipment}</span>
                </th>
                <td className="px-1 py-4 text-right font-black tabular-nums text-[#031636] sm:px-4">R{plan.monthly}</td>
                <td className="px-2 py-4 text-right font-semibold tabular-nums text-slate-700 sm:px-5">R{(plan.monthly * 12).toLocaleString('en-ZA')}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          All three plans run month to month. The 12-month estimate assumes an unchanged rate and excludes delivery and optional extras.
        </p>
      </div>
      <div className="mt-5 space-y-4 leading-relaxed text-slate-700">
        <p>
          <strong>Is Pro worth the extra R{pro.monthly - home.monthly} a month?</strong> It doubles the speed limit,
          but a weak 5G signal can still hold you back. Check your address with <a className={linkStyle} href={sources.plans}>Rain</a> before ordering.
          If only the rooms far from the router are slow, try moving it first. Premium includes two extenders for wider indoor coverage.
        </p>
        <p>
          <strong>First payment.</strong> Rain does not list one upfront amount for all home WiFi orders.
          Check the amount due today, the delivery charge and your next payment date at checkout.
          Standard delivery in major metros is usually free. See <a className={linkStyle} href={sources.terms}>Rain’s terms, sections 5 and 9</a>.
        </p>
        <p>
          <strong>Equipment and limits.</strong> Use the supplied router at an eligible address and return loaned equipment when you cancel.
          Home data has no fixed monthly cap, but Rain’s acceptable use policy applies. Speeds depend on local conditions.
          See <a className={linkStyle} href={sources.faq}>Rain’s home WiFi FAQ</a> and <a className={linkStyle} href={sources.terms}>device and service terms</a>.
        </p>
        <p>
          <strong>Need mobile data too?</strong> The separate <a className={linkStyle} href={sources.homeAndMobile}>rainOne Unlimited</a> plan
          starts at R{rainOneMonthly} a month for up to 30 Mbps at home and a LoopPhone with unlimited mobile data in your selected city.
          That’s R{rainOneMonthly - home.monthly} more per month than the home-only 30 Mbps plan. Check the allowances for travel and hotspot use.
        </p>
        <a className={linkStyle} href="/fibre/fibre-vs-rain-5g-south-africa/">Compare Rain 5G with fibre at your address</a>
      </div>
    </section>
  );
}
