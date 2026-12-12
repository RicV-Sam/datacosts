import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Router, Smartphone } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MobileNav } from '../components/MobileNav';
import { Breadcrumbs, buildBreadcrumbSchema } from '../components/Breadcrumbs';
import { TrustPanel } from '../components/TrustPanel';
import { devices, providers, settingsFor, settingsDescription, settingsRoute, settingsTitle, type Device } from '../data/internetSettings';
import { formatIsoForDisplay, getRouteModifiedIso } from '../seo/contentDates';
import { DEFAULT_OG_IMAGE_URL, SITE_BRAND_NAME, SITE_PRODUCT_NAME, SITE_URL, toCanonicalUrl } from '../seo/siteConstants';
import type { NavigateFunction } from '../types';

const canonicalUrl = toCanonicalUrl(settingsRoute);
const modified = getRouteModifiedIso(settingsRoute);
const crumbs = [
  { label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' },
  { label: 'Internet settings', href: settingsRoute },
];
const article = {
  '@context': 'https://schema.org', '@type': 'Article', headline: settingsTitle, url: canonicalUrl,
  description: settingsDescription, image: DEFAULT_OG_IMAGE_URL,
  datePublished: '2026-12-12T00:00:00.000Z', dateModified: modified,
  author: { '@type': 'Organization', name: SITE_BRAND_NAME, url: SITE_URL },
  publisher: { '@type': 'Organization', name: SITE_PRODUCT_NAME, url: SITE_URL },
};
const textLink = 'font-bold text-[#196322] underline underline-offset-4 hover:text-[#031636]';
const deviceKeys = Object.keys(devices) as Device[];

function SetupFinder() {
  const [provider, setProvider] = useState(providers[0]);
  const [device, setDevice] = useState<Device>('android');
  const { method, next, guide, guideLabel } = settingsFor(provider, device);
  const managedRain = provider.slug === 'rain' && device === 'router';

  return (
    <section className="google-anno-skip my-7 rounded-3xl border border-slate-200 bg-white shadow-sm" aria-label="Internet settings finder">
      <div className="grid gap-5 p-5 sm:p-7">
        <fieldset>
          <legend className="mb-2 font-bold">Which network is your SIM on?</legend>
          <div className="flex flex-wrap gap-2">
            {providers.map((option) => (
              <label key={option.slug} className="flex min-w-20 flex-1 cursor-pointer">
                <input type="radio" name="network" value={option.slug} checked={option === provider}
                  onChange={() => setProvider(option)} className="peer sr-only" />
                <span className="flex min-h-12 w-full items-center justify-center gap-1 rounded-xl border border-slate-300 px-2 text-sm font-bold peer-checked:border-[#031636] peer-checked:bg-[#031636] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-700">
                  {option === provider && <Check size={16} aria-hidden="true" />}{option.name}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-bold">What are you setting up?</legend>
          <div className="flex flex-wrap gap-2">
            {deviceKeys.map((key) => {
              const Icon = key === 'router' ? Router : Smartphone;
              return (
                <label key={key} className="flex min-w-fit flex-1 cursor-pointer">
                  <input type="radio" name="device" value={key} checked={device === key}
                    onChange={() => setDevice(key)} className="peer sr-only" />
                  <span className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 text-sm font-bold peer-checked:border-[#031636] peer-checked:bg-[#031636] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-700">
                    {device === key ? <Check size={16} aria-hidden="true" /> : <Icon size={16} aria-hidden="true" />}
                    {devices[key].label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>
      <div className="rounded-b-3xl border-t border-emerald-200 bg-[#eff8ef] p-5 sm:p-7" aria-live="polite" aria-atomic="true">
        <p className="mb-2 text-sm font-bold text-[#196322]">{provider.name} · {devices[device].label}</p>
        <h2 className="text-xl font-black tracking-tight sm:text-2xl">{method.heading}</h2>
        <p className="mt-2 leading-relaxed">{method.detail}</p>
        <p className="mt-3 leading-relaxed">{next}</p>
        {device !== 'router' && <p className="mt-3 text-sm leading-relaxed">{provider.fallback}</p>}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
          <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#196322] px-4 font-bold text-white" to={guide}>{guideLabel}<ArrowRight size={16} aria-hidden="true" /></Link>
          <a className={textLink + ' inline-flex min-h-11 items-center'} href={method.source}>{provider.name} support</a>
          {!managedRain && <a className={textLink + ' inline-flex min-h-11 items-center'} href={devices[device].source}>{devices[device].reference}</a>}
        </div>
      </div>
    </section>
  );
}

type Props = { onNavigate: NavigateFunction; onScrollTo: (id: string) => void };

export function InternetSettingsPage({ onNavigate, onScrollTo }: Props) {
  return (
    <div className="min-h-screen bg-mesh pb-24 font-sans text-[#031636]">
      <Helmet>
        <title>{settingsTitle}</title><meta name="description" content={settingsDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" /><meta property="og:site_name" content={SITE_PRODUCT_NAME} />
        <meta property="og:title" content={settingsTitle} /><meta property="og:description" content={settingsDescription} />
        <meta property="og:url" content={canonicalUrl} /><meta property="og:image" content={DEFAULT_OG_IMAGE_URL} />
        <meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={settingsTitle} />
        <meta name="twitter:description" content={settingsDescription} /><meta name="twitter:image" content={DEFAULT_OG_IMAGE_URL} />
        <script type="application/ld+json">{JSON.stringify(article)}</script>
        <script type="application/ld+json">{JSON.stringify(buildBreadcrumbSchema(crumbs))}</script>
      </Helmet>
      <Header onScrollTo={onScrollTo} activeSection="guides" />
      <main className="mx-auto max-w-4xl px-4 py-6 md:py-10">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-5 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">Internet settings for South African phones and routers</h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">Choose your network and device to find the right setup steps. An access point name (APN) tells your device how to connect to mobile data. A home router can need a different setting from a phone on the same network.</p>
        <SetupFinder />
        <section className="my-9">
          <h2 className="text-2xl font-black">Phone settings and router setup by network</h2>
          <p className="mt-2 text-slate-700">Only install settings you requested from your network. If your device already connects, leave its profile in place.</p>
          <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {providers.map((p) => (
              <article key={p.slug} className="grid gap-3 p-5 sm:grid-cols-[8rem_1fr]">
                <h3 className="text-lg font-black">{p.name}</h3>
                <div className="space-y-3 text-sm leading-relaxed text-slate-700">
                  <p><strong>Phone</strong> · {p.phone.detail}</p>
                  <p><strong>Router</strong> · {p.router.detail}</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    <Link className={textLink} to={'/fix/' + p.slug + '-apn-settings/'}>{p.name} APN help</Link>
                    <a className={textLink} href={p.phone.source}>{p.name} support</a>
                    {p.router.source !== p.phone.source && <a className={textLink} href={p.router.source}>{p.name} home setup</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="mb-8 space-y-3 text-slate-700">
          <h2 className="text-2xl font-black text-[#031636]">No SMS or still offline?</h2>
          <p>Some phones configure the SIM automatically. On an iPhone, check for a <a href="https://support.apple.com/en-za/109324" className={textLink}>network provider update</a>. On a Pixel, check the <a href="https://support.google.com/pixelphone/answer/2926415?hl=en" className={textLink}>mobile network for your SIM</a>. If the APN fields are locked, ask the provider to check your line.</p>
          <p>Before testing a web page with Wi-Fi off, <Link to="/guides/how-to-check-data-balance/" className={textLink}>check your data balance</Link> to avoid out-of-bundle charges. If data still fails, follow the <Link to="/fix/mobile-data-on-but-not-working/" className={textLink}>phone connection checks</Link> or <Link to="/fix/lte-router-connected-no-internet/" className={textLink}>router checks</Link>.</p>
          <p>If calls and texts also stopped without warning, <Link to="/fix/sim-swap-fraud-south-africa/" className={textLink}>check for an unexpected SIM swap</Link> before changing internet settings.</p>
        </section>
        <TrustPanel lastReviewed={formatIsoForDisplay(modified)} sources="Operator setup and support pages linked above, Apple, Google Pixel and Samsung device guidance." />
      </main>
      <Footer onScrollTo={onScrollTo} onNavigateTo={onNavigate} />
      <MobileNav onScrollTo={onScrollTo} activeSection="guides" />
    </div>
  );
}
