import React from 'react';
import { Helmet } from 'react-helmet-async';
import { bundles, networkMetadata } from '../data';
import { ussdRepository } from '../data/ussd';
import { networkPages } from '../data/networks';
import { rainHomeWifi, rainHomeWifiSchema } from '../data/rainHomeWifi';
import { RainHomeWifi } from '../components/RainHomeWifi';
import { Footer } from '../components/Footer';
import { TrustPanel } from '../components/TrustPanel';
import { ArrowLeft, ChevronRight, ShieldCheck, Zap, Info, Smartphone, HelpCircle, Clock, Tag, ExternalLink, CheckCircle2, Link as LinkIcon } from 'lucide-react';
import { NetworkName, NavigateFunction, Bundle } from '../types';
import { buildBundleItemListSchema } from '../utils/structuredData';
import { getBundleSourceSummary, isVerifiedBundleSource, MANUAL_PRICE_CHECK_NOTE } from '../utils/bundleSource';
import { formatIsoForDisplay, getDefaultPublishedIso, getNetworkModifiedIso, getNetworkPageModifiedIso, getNetworkUssdModifiedIso } from '../seo/contentDates';
import { DEFAULT_OG_IMAGE_URL, SITE_BRAND_NAME, SITE_PRODUCT_NAME, SITE_URL, toCanonicalUrl } from '../seo/siteConstants';

interface NetworkPageProps {
  networkSlug: string;
  onNavigate: NavigateFunction;
  onScrollTo: (id: string) => void;
}

interface SummaryCard {
  label: string;
  bundle: Bundle;
}

const formatCurrency = (value: number) => `R${value}`;
const formatValue = (bundle: Bundle) => bundle.volume.toLowerCase() === 'unlimited'
  ? 'Not applicable — unlimited plan'
  : `R${bundle.costPerGb.toFixed(2)}/GB`;

const isHourlyBundle = (bundle: Bundle) => bundle.type === 'Hourly' || (bundle.type !== 'Daily' && bundle.validity.toLowerCase().includes('hour'));
const isDailyBundle = (bundle: Bundle) => bundle.type === 'Daily' || (bundle.validity.toLowerCase().includes('day') && !bundle.validity.toLowerCase().includes('7 day') && !bundle.validity.toLowerCase().includes('30 day'));
const isWeeklyBundle = (bundle: Bundle) => bundle.type === 'Weekly' || bundle.validity.toLowerCase().includes('week') || bundle.validity.toLowerCase().includes('7 day');
const isMonthlyBundle = (bundle: Bundle) => bundle.type === 'Monthly' || bundle.validity.toLowerCase().includes('30 day') || bundle.validity.toLowerCase().includes('month');
// A night bonus does not make the separately stated anytime allowance night-only.
const isNightBundle = (bundle: Bundle) => bundle.productType === 'night_data';
const isSocialBundle = (bundle: Bundle) => bundle.type === 'Social' || bundle.name.toLowerCase().includes('whatsapp') || bundle.name.toLowerCase().includes('social');

const getNetworkBundleType = (bundle: Bundle): string => {
  if (isSocialBundle(bundle)) return 'Social';
  if (isNightBundle(bundle)) return 'Night';
  if (isHourlyBundle(bundle)) return 'Hourly';
  if (isDailyBundle(bundle)) return 'Daily';
  if (isWeeklyBundle(bundle)) return 'Weekly';
  if (isMonthlyBundle(bundle) && bundle.validity.toLowerCase().includes('recurring')) return 'Monthly Recurring';
  if (isMonthlyBundle(bundle)) return 'Monthly Once-off';
  return bundle.type;
};

const getBundleWatchOut = (bundle: Bundle): string => {
  if (bundle.watchOut) return bundle.watchOut;
  if (bundle.note) return bundle.note;
  if (isSocialBundle(bundle)) return 'App-limited access';
  if (isNightBundle(bundle)) return 'Night-only usage window';
  if (bundle.validity.toLowerCase().includes('1 hour')) return 'Very short validity';
  if (bundle.validity.toLowerCase().includes('1 day')) return 'Short validity';
  if (bundle.validity.toLowerCase().includes('recurring')) return 'Auto-renews';
  return 'Check offer terms';
};

export const NetworkPage: React.FC<NetworkPageProps> = ({ networkSlug, onNavigate, onScrollTo }) => {
  const pageData = networkPages[networkSlug];

  const networkKey = pageData?.networkName as NetworkName | undefined;
  const network = networkKey ? networkMetadata[networkKey] : null;
  // The fixed-wireless comparison uses a dated home WiFi list and a separate schema.
  const isRain = networkSlug === 'rain';
  const networkBundles = isRain ? [] : bundles.filter(b => b.network === networkKey);
  const ussdCodes = ussdRepository.filter(u => u.network === networkKey);

  if (!network || !pageData) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <Helmet>
          <title>Network Not Found | DataCost</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <h1 className="text-4xl font-black mb-4">Network Not Found</h1>
        <p className="text-slate-600 mb-8 max-w-md text-center">
          We couldn't find the network you're looking for. It may have been removed or the URL is incorrect.
        </p>
        <button 
          onClick={() => onNavigate('home')}
          className="px-8 py-4 bg-[#031636] text-white rounded-2xl font-black hover:bg-emerald-600 transition-colors"
        >
          View All Networks
        </button>
      </div>
    );
  }

  const sortedBundles = [...networkBundles].sort((a, b) => a.price - b.price);
  const verifiedBundles = sortedBundles.filter(isVerifiedBundleSource);
  const mtnPrepaidExamples = verifiedBundles.filter(
    (bundle) => bundle.network === 'MTN' && bundle.productType === 'smartphone_once_off_data' && bundle.anytimeData
  );
  const hasManualRequiredRows = sortedBundles.some((bundle) => bundle.sourceConfidence === 'manual_required');
  const generalUseBundles = verifiedBundles.filter(
    (bundle) =>
      bundle.productType === 'smartphone_once_off_data' &&
      !isNightBundle(bundle) &&
      !isSocialBundle(bundle) &&
      !isHourlyBundle(bundle)
  );
  const nightBundles = verifiedBundles.filter((bundle) => bundle.productType === 'night_data' && isNightBundle(bundle));

  const bestCheapGeneralBundle = [...generalUseBundles].sort((a, b) => a.price - b.price)[0];
  const best1GbOption = generalUseBundles.filter((bundle) => bundle.volume.toLowerCase().includes('1gb')).sort((a, b) => a.price - b.price)[0];
  const bestMonthlyValue = generalUseBundles.filter((bundle) => isMonthlyBundle(bundle)).sort((a, b) => a.costPerGb - b.costPerGb)[0];
  const bestNightBundle = [...nightBundles].sort((a, b) => a.costPerGb - b.costPerGb)[0];
  const bestHeavyUser = generalUseBundles
    .filter((bundle) => isMonthlyBundle(bundle) && (bundle.volume.toLowerCase().includes('10gb') || bundle.volume.toLowerCase().includes('20gb') || bundle.volume.toLowerCase().includes('30gb') || bundle.volume.toLowerCase().includes('50gb')))
    .sort((a, b) => a.costPerGb - b.costPerGb)[0];

  const summaryCards: SummaryCard[] = [
    bestCheapGeneralBundle ? { label: `Lowest verified general-use ${network.name} price`, bundle: bestCheapGeneralBundle } : null,
    best1GbOption ? { label: `Lowest verified ${network.name} 1GB price`, bundle: best1GbOption } : null,
    bestMonthlyValue ? { label: `Best verified monthly ${network.name} value`, bundle: bestMonthlyValue } : null,
    bestNightBundle ? { label: `Best verified ${network.name} night value`, bundle: bestNightBundle } : null,
    bestHeavyUser ? { label: `Best verified ${network.name} heavy-use value`, bundle: bestHeavyUser } : null
  ].filter((item): item is SummaryCard => item !== null);

  const comparisonRows = pageData.comparisonSummary || [];

  const priorityNetworkMeta: Record<string, { title: string; description: string; heroHeading: string }> = {
    rain: {
      title: 'Rain WiFi Packages in South Africa | 5G Home Internet Prices',
      description: 'Compare Rain 5G home WiFi packages by monthly price, speed and router. See 12-month costs, first payment checks and how rainOne adds mobile data.',
      heroHeading: 'Rain WiFi Packages in'
    },
    mtn: {
      title: 'MTN Data Bundles, Deals & USSD Codes in South Africa',
      description: 'Compare MTN data bundles, prepaid options, USSD codes and ways to save on MTN data in South Africa.',
      heroHeading: 'MTN Data Bundles, Deals & USSD Codes'
    },
    vodacom: {
      title: 'Vodacom Data Deals: Prices, Bundles & USSD Codes',
      description: 'Compare Vodacom prepaid data deals, data prices, bundles, balance checks and USSD routes before you buy in South Africa.',
      heroHeading: 'Vodacom Prepaid Data Deals & Prices'
    },
    'cell-c': {
      title: 'Cell C Data Deals & Prepaid Bundles (2026)',
      description: 'Compare Cell C data deals and prepaid bundles by price, validity and cost per GB, with current-menu checks before you buy.',
      heroHeading: 'Cell C Data Deals & Prepaid Bundles'
    }
  };
  const routeMeta = priorityNetworkMeta[networkSlug];
  const pageTitle = routeMeta?.title || `${network.name} Data Prices: Bundles & USSD Codes`;
  const metaDescription =
    routeMeta?.description || `Compare ${network.name} data prices in South Africa, including prepaid bundles, monthly options, USSD balance codes, and value notes before you buy.`;
  const heroHeading = routeMeta?.heroHeading || `${network.name} Data Prices`;
  const canonicalUrl = toCanonicalUrl(`/network/${networkSlug}/`);
  const dateModifiedIso = getNetworkPageModifiedIso(networkSlug);
  const sourceCheckedIso = getNetworkModifiedIso(networkSlug);
  const ussdCheckedIso = getNetworkUssdModifiedIso(networkSlug);
  const datePublishedIso = getDefaultPublishedIso();
  const lastUpdated = formatIsoForDisplay(dateModifiedIso);
  const sourceCheckedLabel = formatIsoForDisplay(sourceCheckedIso);
  const ussdCheckedLabel = formatIsoForDisplay(ussdCheckedIso);

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: pageTitle,
    description: metaDescription,
    url: canonicalUrl,
    datePublished: datePublishedIso,
    dateModified: dateModifiedIso,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_PRODUCT_NAME,
      url: SITE_URL
    }
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: pageTitle,
    description: metaDescription,
    url: canonicalUrl,
    datePublished: datePublishedIso,
    dateModified: dateModifiedIso,
    author: {
      '@type': 'Organization',
      name: SITE_BRAND_NAME,
      url: SITE_URL
    },
    image: DEFAULT_OG_IMAGE_URL
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pageData.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Networks', item: toCanonicalUrl('/network/') },
      { '@type': 'ListItem', position: 3, name: `${network.name} Data Prices`, item: canonicalUrl }
    ]
  };

  const bundleItemListSchema = isRain ? rainHomeWifiSchema(canonicalUrl) : buildBundleItemListSchema(
    `${network.name} Mobile Data Bundles`,
    canonicalUrl,
    verifiedBundles,
    () => canonicalUrl
  );

  const howToBuyGuideBySlug: Record<string, string> = {
    vodacom: '/guides/how-to-buy-data-vodacom/',
    mtn: '/guides/how-to-buy-data-mtn/',
    telkom: '/guides/how-to-buy-data-telkom/',
    'cell-c': '/guides/how-to-buy-data-cell-c/'
  };
  const howToBuyGuideHref = howToBuyGuideBySlug[networkSlug];
  const balanceGuideLinksBySlug: Record<string, Array<{ href: string; label: string; description: string }>> = {
    mtn: [
      { href: '/guides/how-to-check-mtn-data-balance/', label: 'How to check MTN data balance', description: 'USSD and app steps for MTN data checks.' },
      { href: '/guides/how-to-check-mtn-airtime-balance/', label: 'How to check MTN airtime balance', description: 'Confirm airtime before out-of-bundle use.' }
    ],
    vodacom: [
      { href: '/data-problems/how-to-check-data-balance-vodacom-ussd/', label: 'How to check Vodacom data balance', description: 'USSD and VodaPay steps for data checks.' },
      { href: '/guides/how-to-check-vodacom-airtime-balance/', label: 'How to check Vodacom airtime balance', description: 'Confirm airtime and troubleshoot deductions.' }
    ]
  };
  const fixGuideLinksBySlug: Record<string, Array<{ href: string; label: string; description: string }>> = {
    mtn: [
      { href: '/fix/mtn-data-not-working/', label: 'MTN data not working', description: 'Check balance, APN, signal, and account status before topping up again.' },
      { href: '/guides/how-to-check-subscriptions-on-mtn/', label: 'How to check subscriptions on MTN', description: 'Review recurring paid services when airtime is disappearing.' },
      { href: '/fix/lte-router-connected-no-internet/', label: 'LTE router connected but no internet', description: 'Troubleshoot router Wi-Fi, SIM, APN, and LTE status.' }
    ],
    vodacom: [
      { href: '/fix/vodacom-data-not-working/', label: 'Vodacom data not working', description: 'Work through Vodacom balance, APN, signal, and account checks.' },
      { href: '/fix/stop-wasp-services-vodacom/', label: 'Stop WASP services on Vodacom', description: 'Use this when Vodacom airtime keeps dropping unexpectedly.' }
    ],
    'cell-c': [
      { href: '/fix/cell-c-apn-settings/', label: 'Cell C APN settings', description: 'Check the Cell C mobile-data profile on phones and LTE routers.' },
      { href: '/fix/cell-c-data-not-working/', label: 'Cell C data not working', description: 'Troubleshoot Cell C balance, APN, signal, and account status.' }
    ],
    telkom: [
      { href: '/fix/telkom-data-not-working/', label: 'Telkom data not working', description: 'Check Telkom APN, balance, coverage, and router status.' },
      { href: '/fix/lte-router-apn-settings-south-africa/', label: 'LTE router APN settings', description: 'Use this after changing SIMs or router network profiles.' }
    ],
    rain: [
      { href: '/fix/rain-5g-not-working/', label: 'Rain 5G not working', description: 'Check Rain account status, router placement, and signal strength.' },
      { href: '/fix/lte-router-connected-no-internet/', label: 'LTE router connected but no internet', description: 'Separate local Wi-Fi from SIM, APN, and LTE connection issues.' },
      { href: '/fix/lte-router-apn-settings-south-africa/', label: 'LTE router APN settings', description: 'Check the APN profile when a router sees the SIM but will not browse.' }
    ]
  };
  const operatorSpecificUssdLinksBySlug: Record<string, Array<{ href: string; label: string; description: string }>> = {
    mtn: [
      { href: '/mtn-ussd-codes/', label: 'MTN USSD codes', description: 'Open the MTN-specific balance, bundle, and Please Call Me shortcuts.' }
    ],
    vodacom: [
      { href: '/vodacom-ussd-codes/', label: 'Vodacom USSD codes', description: 'Open the Vodacom-specific balance, buy-data, and self-service shortcuts.' }
    ]
  };
  const operatorActionLinks = [
    ...(howToBuyGuideHref
      ? [{ href: howToBuyGuideHref, label: `How to buy ${network.name} data`, description: `Step-by-step buy flow for ${network.name}.` }]
      : []),
    ...(operatorSpecificUssdLinksBySlug[networkSlug] || []),
    ...(balanceGuideLinksBySlug[networkSlug] || []),
    ...(fixGuideLinksBySlug[networkSlug] || []),
    { href: '/fibre/fibre-vs-lte-south-africa/', label: 'Fibre vs LTE home internet', description: 'Compare fixed fibre, LTE, 5G and mobile-data fallback before using a SIM as home internet.' },
    { href: '/fibre/fibre-prices-south-africa/', label: 'Fibre prices and FNOs', description: 'Check source-backed fibre price examples and learn who owns the line before choosing mobile fallback.' },
    networkSlug === 'rain'
      ? { href: 'https://www.rain.co.za/faqs', label: 'Official Rain account help', description: 'Find product-specific account help in Rain’s official FAQ.' }
      : { href: '/airtime-advance-codes/', label: `${network.name} airtime advance codes`, description: 'Check borrow-airtime routes, eligibility, fees and repayment notes.' },
    { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Keep track of active bundles and expiry.' },
    { href: '/best-data-deals-south-africa/', label: 'Best Data Deals South Africa', description: 'Compare best-value prepaid bundle options.' },
    { href: '/guides/cheapest-data-south-africa/', label: 'Cheapest Data South Africa', description: 'Compare the lowest-cost bundle options by intent.' },
    { href: '/guides/cheapest-10gb-data-south-africa/', label: 'Cheapest 10GB Data South Africa', description: 'National comparison for regular users.' },
    { href: '/guides/cheapest-1gb-data-south-africa/', label: 'Cheapest 1GB Data South Africa', description: 'National low-volume benchmark.' }
  ];

  const vodacomTaskLinks = [
    {
      href: '/guides/how-to-check-vodacom-airtime-balance/',
      label: 'Check Vodacom airtime balance',
      description: 'Use the dedicated balance guide before topping up again.'
    },
    {
      href: '/vodacom-ussd-codes/',
      label: 'See Vodacom USSD codes',
      description: 'Open balance, buy-data, recharge, and self-service shortcuts.'
    },
    {
      href: '#vodacom-data-prices',
      label: 'Compare Vodacom data prices',
      description: 'Jump to the prepaid bundle price table on this page.'
    },
    {
      href: '/guides/cheapest-data-south-africa/',
      label: 'Find cheap Vodacom data',
      description: 'Compare cheapest-data options before choosing a bundle.'
    },
    {
      href: '/guides/why-is-my-airtime-disappearing-south-africa/',
      label: 'Stop airtime disappearing',
      description: 'Diagnose deductions, subscriptions, and out-of-bundle use.'
    }
  ];

  const getUssdCode = (matcher: (action: string, category: string) => boolean) =>
    ussdCodes.find((code) => matcher(code.action.toLowerCase(), code.category.toLowerCase()))?.code;
  const balanceCode = getUssdCode((action, category) => action.includes('balance') || category.includes('balance'));
  const buyDataCode = getUssdCode((action, category) => action.includes('buy data') || action.includes('bundles') || category.includes('data'));
  const personalisedUssdIdByNetwork: Partial<Record<NetworkName, string>> = {
    Vodacom: 'ussd.vodacom.just4you',
    MTN: 'ussd.mtn.mytownoffers',
    Telkom: 'ussd.telkom.monice'
  };
  const personalisedUssdId = personalisedUssdIdByNetwork[network.name];
  const promoCode = personalisedUssdId
    ? ussdCodes.find((code) => code.id === personalisedUssdId)?.code
    : undefined;
  const rechargeCode = getUssdCode((action, category) => action.includes('recharge') || action.includes('voucher') || category.includes('recharge') || category.includes('airtime'));

  return (
    <div className="min-h-screen bg-mesh text-[#1a1c1c] font-sans pb-24">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={SITE_PRODUCT_NAME} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE_URL} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE_URL} />
        <script type="application/ld+json">
          {JSON.stringify(webPageSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(bundleItemListSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>

      {/* NAVIGATION - Aligned with USSD/GuidePage */}
      <nav aria-label="Breadcrumb" className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); onNavigate('home'); }}
              className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-600 hover:text-[#1b6d24] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Home</span>
            </a>
            <div className="hidden sm:flex items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-300">
              <ChevronRight className="w-4 h-4" />
              <a
                href="/network/"
                onClick={(e) => { e.preventDefault(); onNavigate('network'); }}
                className="hover:text-[#1b6d24] transition-colors text-slate-600"
              >
                Networks
              </a>
              <ChevronRight className="w-4 h-4" />
              <span className="text-slate-400">{network.name}</span>
            </div>
          </div>
          <div className="hidden md:block text-[10px] font-black uppercase tracking-widest text-slate-400">
            {network.name} / 2026 Data Prices
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* HERO - Centered, high-impact */}
        <header className={isRain ? 'mb-8 text-center' : 'mb-16 text-center'}>
          <div className="flex justify-center mb-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black shadow-lg"
              style={{ backgroundColor: network.color, color: network.textColor }}
            >
              {network.logoLetter}
            </div>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#a0f399]/20 text-[#217128] rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-[#a0f399]/30">
            <Clock className="w-3 h-3" />
            Updated {lastUpdated}
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-[0.9]">
            {heroHeading} <span className="text-[#1b6d24]">South Africa</span>
          </h1>
          <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-3xl mx-auto">
            {isRain
              ? `Rain lists unlimited 5G home WiFi from R${rainHomeWifi.plans[0].monthly} a month for up to 30 Mbps. The router is included on loan. Check coverage at your address before you choose a speed.`
              : pageData.intro}
          </p>
        </header>

        {isRain && <RainHomeWifi />}

        {mtnPrepaidExamples.length > 0 && (
          <section className="mb-10 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
            <h2 className="text-2xl font-black tracking-tight">Compare MTN prepaid data</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Only the anytime allowance is available during the day. Night Express data has its own usage hours.
            </p>
            <table className="my-5 w-full text-left text-sm tabular-nums md:text-base">
              <caption className="sr-only">Selected once-off MTN bundles with separate anytime and night allowances</caption>
              <thead className="text-slate-600">
                <tr>
                  <th scope="col" className="pb-3">Valid for</th>
                  <th scope="col" className="pb-3">Anytime</th>
                  <th scope="col" className="pb-3">Night</th>
                  <th scope="col" className="pb-3 text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {mtnPrepaidExamples.map(bundle => (
                  <tr key={bundle.id} className="border-t border-slate-200">
                    <th scope="row" className="py-3 font-semibold">{bundle.validity.toLowerCase()}</th>
                    <td>{bundle.anytimeData}</td>
                    <td>{bundle.nightData || '—'}</td>
                    <td className="text-right font-bold text-[#1b6d24]">{formatCurrency(bundle.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm leading-relaxed text-slate-700">
              These are once-off examples from <a href="https://www.mtn.co.za/home/terms-and-conditions/content/mtn-internet-bundles-terms-and-conditions" className="font-semibold text-[#1b6d24] underline">MTN’s prepaid terms</a>.
              {' '}A contract may commit you to monthly payments. For a promotion on your SIM, check the expiry and renewal terms before paying.
            </p>
            <a href={howToBuyGuideHref} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-[#1b6d24] px-4 py-3 text-sm font-bold text-white hover:bg-[#15571c]">
              How to buy MTN data for 30 days
            </a>
          </section>
        )}

        <TrustPanel
          lastReviewed={lastUpdated}
          sources={(isRain
            ? 'Rain’s 5G home WiFi and rainOne plan lists, FAQ and service terms.'
            : `${network.name} public bundle pages, app or USSD self-service routes, listed prepaid bundles, and DataCost comparison tables.`) + (pageData.esim
            ? ` Bundle prices checked ${sourceCheckedLabel}. eSIM guidance checked ${formatIsoForDisplay(pageData.esim.checkedAt)}.`
            : '')}
          className="mb-12"
        />

        {!isRain && <p className="-mt-8 mb-12 text-sm font-medium leading-relaxed text-slate-600">
          Pricing rows show their source-check status. Coverage, speed and reliability are not ranked here without a current independent benchmark; check the official coverage map and test the places that matter to you.
        </p>}

        {networkSlug === 'vodacom' && (
          <section className="mb-12 bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl font-black tracking-tighter mb-4">Quick Answer</h2>
            <p className="text-slate-700 font-medium leading-relaxed">
              Use this page when the intent is <strong>Vodacom prepaid data deals</strong>, <strong>Vodacom data prices</strong>, or <strong>Vodacom data bundles</strong>. For the broader market entry point, start on the <a href="/" className="text-[#1b6d24] font-semibold hover:underline">homepage</a>. For the deeper cheapest-data comparison, open <a href="/guides/cheapest-data-south-africa/" className="text-[#1b6d24] font-semibold hover:underline">cheapest data in South Africa</a>. If you need codes rather than prices, use the <a href="/ussd-codes-south-africa/" className="text-[#1b6d24] font-semibold hover:underline">USSD directory</a>.
            </p>
            <p className="mt-3 text-sm text-slate-600 font-medium leading-relaxed">
              Checking prices before a top-up? Confirm your <a href="/guides/how-to-check-vodacom-airtime-balance/" className="text-[#1b6d24] font-semibold hover:underline">Vodacom balance and airtime</a> first so you do not buy another bundle while old airtime, data, or validity is still active.
            </p>
            <p className="mt-3 text-sm text-slate-600 font-medium leading-relaxed">
              If a bundle includes Night Owl data, compare the <a href="/network/vodacom/night-data/" className="text-[#1b6d24] font-semibold underline underline-offset-4">Vodacom night data allocations</a> and{' '}
              <a href="/guides/cheap-night-data-south-africa/" className="text-[#1b6d24] font-semibold underline underline-offset-4">check when you can use night data</a> before starting a download.
            </p>
          </section>
        )}

        {networkSlug === 'telkom' && (
          <p className="mb-8 text-slate-700 leading-relaxed">
            Looking specifically for a month of data? Compare the{' '}
            <a href="/network/telkom/monthly-data/" className="text-[#1b6d24] font-semibold hover:underline">Telkom monthly data bundles</a>
            {' '}by price, allowance and validity. For short-term options, use the bundle table below.
            {' '}For number checks, balances or purchase codes, open the{' '}
            <a href="/telkom-ussd-codes/" className="text-[#1b6d24] font-semibold hover:underline">Telkom USSD guide</a>.
          </p>
        )}

        {networkSlug === 'cell-c' && (
          <section className="mb-12 bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl font-black tracking-tighter mb-4">Cell C data deals: quick answer</h2>
            <p className="text-slate-700 font-medium leading-relaxed">
              Use this page to compare <strong>Cell C data deals</strong> and prepaid bundles by total price,
              validity and cost per GB. Start with the comparison cards and bundle table below, then verify the
              active offer in the current Cell C menu before buying because promotional options can change.
            </p>
            <p className="mt-3 text-sm text-slate-600 font-medium leading-relaxed">
              Need an account shortcut instead of a deal comparison? Open the{' '}
              <a href="/cell-c-ussd-codes/" className="text-[#1b6d24] font-semibold hover:underline">Cell C USSD codes</a>
              {' '}page. For a market-wide benchmark, compare the{' '}
              <a href="/best-data-deals-south-africa/" className="text-[#1b6d24] font-semibold hover:underline">best data deals in South Africa</a>.
              {' '}If you are leaving a fixed-term plan, follow the{' '}
              <a href="/guides/how-to-cancel-cellphone-contract-south-africa/" className="text-[#1b6d24] font-semibold hover:underline">South Africa cellphone contract cancellation guide</a>
              {' '}before choosing a replacement bundle.
            </p>
          </section>
        )}

        {networkSlug === 'vodacom' && (
          <section className="mb-12 bg-[#031636] text-white rounded-[2.5rem] p-8 md:p-10 shadow-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#a0f399]/10 text-[#a0f399] rounded-full text-[10px] font-black uppercase tracking-widest mb-5 border border-[#a0f399]/20">
              <CheckCircle2 className="w-3.5 h-3.5" />
              What do you want to do?
            </div>
            <h2 className="text-3xl font-black tracking-tighter mb-6">Choose the Vodacom task that matches your search</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {vodacomTaskLinks.map((link) => (
                <a key={link.href} href={link.href} className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:border-[#a0f399] transition-colors">
                  <div className="font-black text-white">{link.label}</div>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-slate-300">{link.description}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        {!isRain && <>
        {/* SECTION: STRENGTHS & BEST FOR - Card style */}
        <section className="mb-16 grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-[#1b6d24] rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-emerald-100">
              <ShieldCheck className="w-3.5 h-3.5" />
              Practical fit
            </div>
            <h2 className="text-2xl font-black tracking-tighter mb-4">{pageData.bestFor}</h2>
            <p className="text-slate-600 font-medium leading-relaxed">
              {pageData.verdictSummary || `${network.name} can be a strong fit when you choose bundles based on your real usage pattern, not just headline data size.`}
            </p>
          </div>
          <div className="bg-[#f8fafc] border border-slate-100 rounded-[2.5rem] p-8 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-blue-100">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Products and channels to compare
            </div>
            <ul className="space-y-3">
              {pageData.strengths.map((strength, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-700 font-bold text-sm">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#1b6d24] flex-shrink-0" />
                  {strength}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {summaryCards.length > 0 && mtnPrepaidExamples.length === 0 && (
          <section className="mb-16 bg-[#031636] text-white rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#1b6d24]/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#a0f399]/10 text-[#a0f399] rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-[#a0f399]/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                Best {network.name} bundles at a glance
              </div>
              <h2 className="text-3xl font-black tracking-tighter mb-8">{network.name} quick answers</h2>
              {network.name === 'Telkom' && (
                <p className="mb-6 text-slate-200 text-sm leading-relaxed">
                  These picks compare only source-checked rows in the table below. Telkom’s full catalogue includes other bundle sizes, so check its current menu before buying.
                </p>
              )}

              <div className="grid md:grid-cols-2 gap-5">
                {summaryCards.map((item) => (
                  <div key={item.label} className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
                    <div className="text-[#a0f399] text-[10px] font-black uppercase tracking-widest mb-2 opacity-90">{item.label}</div>
                    <div className={`text-lg font-black mb-1 ${network.name === 'Telkom' ? 'break-words' : 'line-clamp-1'}`}>{item.bundle.name}</div>
                    <div className="text-2xl font-black text-[#a0f399]">{formatCurrency(item.bundle.price)}</div>
                    <div className="text-xs text-slate-300 uppercase tracking-wider mt-2">{item.bundle.validity} | {formatValue(item.bundle)}</div>
                  </div>
                ))}
              </div>

              {pageData.personalisedSection && (
                <p className="mt-6 text-slate-300 text-sm leading-relaxed font-medium">
                  Short-validity and monthly bundles serve different usage patterns. Compare any personalised offer shown on your line with the public menu on allocation, validity and price.
                </p>
              )}
            </div>
          </section>
        )}

        <section id={networkSlug === 'vodacom' ? 'vodacom-data-prices' : undefined} className="mb-16 scroll-mt-24">
          <h2 className="text-2xl font-black tracking-tighter mb-6 flex items-center gap-2">
            <Tag className="w-6 h-6 text-[#1b6d24]" />
            {network.name} prepaid bundle prices ({sourceCheckedLabel})
          </h2>
          <p className="text-slate-600 font-medium leading-relaxed mb-5">
            We track publicly listed prepaid bundle pricing, USSD access routes and network-specific offer patterns in South Africa to compare real value, not just headline GB size.
          </p>
          {networkSlug === 'vodacom' && (
            <p className="text-slate-600 font-medium leading-relaxed mb-5">
              On 17 December 2026, we could not confirm the standalone weekly 750MB and 1.5GB or 30-day 1.5GB and 3GB offers in <a href="https://www.vodacom.co.za/vodacom/shopping/data/prepaid-data" className="text-[#1b6d24] font-semibold hover:underline">Vodacom’s prepaid menu</a>. The weekly 1.5GB offer shown there includes another 1.5GB of Night Owl data. Only the first 1.5GB is available all day.
            </p>
          )}
          {networkSlug === 'mtn' && (
            <p className="text-slate-600 font-medium leading-relaxed mb-5">
              On 17 December 2026, <a href="https://www.mtn.co.za/home/terms-and-conditions/content/mtn-internet-bundles" className="text-[#1b6d24] font-semibold hover:underline">MTN’s price list</a> and its <a href="https://www.mtn.co.za/home/terms-and-conditions/content/mtn-internet-bundles-terms-and-conditions" className="text-[#1b6d24] font-semibold hover:underline">bundle terms</a> disagreed on the 200MB daily and 1GB monthly prices. Section 3.5.4 lists the R80 monthly 1GB bundle as retired from 3 December 2026. It does not confirm another standalone 1GB price. Check the amount and expiry on your line before buying.
            </p>
          )}
          {networkSlug === 'mtn' && (
            <p className="text-slate-600 font-medium leading-relaxed mb-5">
              <a href="https://www.mtn.co.za/home/terms-and-conditions/archives/content/mtn-internet-bundles-terms-and-conditions" className="text-[#1b6d24] font-semibold hover:underline">MTN’s Internet Bundles terms (section 3.5)</a> confirm that the former 500MB (R50) and 1.2GB (R69) weekly anytime bundles stopped being available for new purchases on 3 December 2026. Check the MTN app or dial *136*2# to see the weekly offers available on your line before buying.
            </p>
          )}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[760px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Bundle Name</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Type</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Price</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Validity</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Cost per GB / Value</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Best For</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Watch Out</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {sortedBundles.map(bundle => {
                    const isHighlight = bestCheapGeneralBundle?.id === bundle.id || bestMonthlyValue?.id === bundle.id || bestHeavyUser?.id === bundle.id;
                    const sourceSummary = getBundleSourceSummary(bundle);
                    return (
                    <tr key={bundle.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-900">
                        <div className="flex items-center gap-2">
                          <span>{bundle.name}</span>
                          {isHighlight && <span className="inline-flex items-center px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-lg text-[10px] font-black uppercase tracking-widest">Best Value</span>}
                        </div>
                        <div className={`mt-1 text-[10px] font-black uppercase tracking-wider ${isVerifiedBundleSource(bundle) ? 'text-emerald-700' : 'text-amber-700'}`}>
                          {isVerifiedBundleSource(bundle) ? 'Source checked' : 'Confirm live - excluded from leader claims'}
                        </div>
                        {sourceSummary && (
                          <div className="mt-1 text-[10px] font-medium text-slate-500">{sourceSummary}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-wide">{getNetworkBundleType(bundle)}</td>
                      <td className="px-6 py-4">
                        <span className="text-lg font-black">{isVerifiedBundleSource(bundle) ? formatCurrency(bundle.price) : 'Confirm'}</span>
                        {!isVerifiedBundleSource(bundle) && <span className="block text-xs text-slate-500">Recorded reference: {formatCurrency(bundle.price)}</span>}
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wide">{bundle.validity}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 rounded-lg text-[10px] font-black uppercase tracking-widest">
                          {isVerifiedBundleSource(bundle) ? formatValue(bundle) : 'Confirm price and terms first'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-600">{isVerifiedBundleSource(bundle) ? bundle.bestFor || 'General prepaid use' : 'Confirm current terms'}</td>
                      <td className="px-6 py-4 text-sm font-medium text-amber-700">{getBundleWatchOut(bundle)}</td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-slate-50 border-t border-slate-100">
              <p className="text-[10px] text-slate-500 font-medium italic">
                {networkSlug === 'mtn'
                  ? 'Prices and availability can change. Personalised offers vary by SIM, tariff and campaign. Confirm the price, allowance, validity and restrictions shown on your own line before buying.'
                  : 'Prices and offer availability can change. Personalised deals such as Just 4 You vary by user and are not identical across all SIMs.'}
                {hasManualRequiredRows && ` ${MANUAL_PRICE_CHECK_NOTE}`}
              </p>
            </div>
          </div>
        </section>
        </>}
        {pageData.howToBuySection && (
          <>
            <section className="mb-16 bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-sm">
              <h2 className="text-2xl font-black tracking-tighter mb-6">{pageData.howToBuySection.title}</h2>
              <div className="space-y-4 text-slate-700 leading-relaxed font-medium">
                {pageData.howToBuySection.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            {pageData.personalisedSection && (
              <section className="mb-16 bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-sm">
                <h2 className="text-2xl font-black tracking-tighter mb-6">{pageData.personalisedSection.title}</h2>
                <div className="space-y-4 text-slate-700 leading-relaxed font-medium">
                  {pageData.personalisedSection.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            {pageData.editorialComparisonSection && (
              <section className="mb-16 bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-sm">
                <h2 className="text-2xl font-black tracking-tighter mb-6">{pageData.editorialComparisonSection.title}</h2>
                <div className="space-y-4 text-slate-700 leading-relaxed font-medium">
                  {pageData.editorialComparisonSection.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {comparisonRows.length > 0 && (
          <section className="mb-16 bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl font-black tracking-tighter mb-6">{network.name} vs other networks at a glance</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="px-3 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Network</th>
                    <th className="px-3 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Best for</th>
                    <th className="px-3 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Price check</th>
                    <th className="px-3 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Coverage</th>
                    <th className="px-3 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Good for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comparisonRows.map((row) => (
                    <tr key={row.network}>
                      <td className="px-3 py-3 font-bold">
                        <a href={row.href} className="text-[#1b6d24] hover:underline">{row.network}</a>
                      </td>
                      <td className="px-3 py-3 text-sm font-medium text-slate-700">{row.bestFor}</td>
                      <td className="px-3 py-3 text-sm font-medium text-slate-700">{row.usuallyCheapest}</td>
                      <td className="px-3 py-3 text-sm font-medium text-slate-700">{row.coverage}</td>
                      <td className="px-3 py-3 text-sm font-medium text-slate-700">{row.goodFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {pageData.esim && (
          <section id="esim" aria-labelledby="network-esim" className="google-anno-skip mb-12 scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6">
            <h2 id="network-esim" className="text-2xl font-black tracking-tight">{pageData.esim.title}</h2>
            <p className="mt-3 text-slate-700 leading-relaxed">{pageData.esim.advice}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold text-[#176329]">
              {pageData.esim.links.map(item => <a key={item.href} className="underline underline-offset-4" href={item.href}>{item.label}</a>)}
              <a className="underline underline-offset-4" href="/travel-sims-south-africa/">Travel eSIM prices and ratings</a>
            </div>
            <p className="mt-4 text-xs text-slate-600">eSIM guidance checked {formatIsoForDisplay(pageData.esim.checkedAt)}</p>
          </section>
        )}

        {/* SECTION 3: USSD CODES - Aligned with site system */}
        <section className="mb-16">
          <h2 className="text-2xl font-black tracking-tighter mb-4 flex items-center gap-2">
            <Smartphone className="w-6 h-6 text-[#1b6d24]" />
            {isRain ? 'Rain account and balance help' : `${network.name} USSD codes`}
          </h2>
          {isRain ? (
            <p className="text-slate-600 font-medium leading-relaxed">
              Use the Rain app or your online account for the actions available to your plan. Rain's{' '}
              <a href="https://www.rain.co.za/legal" className="text-[#1b6d24] font-semibold hover:underline">legacy 4G Mobile Services terms</a>
              {' '}say USSD is unavailable. Open{' '}
              <a href="https://www.rain.co.za/faqs" className="text-[#1b6d24] font-semibold hover:underline">Rain's official FAQ</a>
              {' '}for product-specific account help.
            </p>
          ) : (
          <>
          <p className="text-slate-600 font-medium leading-relaxed mb-6">
            These are commonly used {network.name} USSD shortcuts for balance checks, data purchases and account actions.
            Some options can vary by tariff plan or menu flow.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {ussdCodes.length > 0 ? (
              ussdCodes.map((ussd, i) => (
                <div key={i} className="bg-white border border-slate-100 p-6 rounded-[2rem] flex justify-between items-center group hover:border-[#a0f399] transition-all shadow-sm">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{ussd.action}</div>
                      <span
                        className={`rounded-full px-2 py-1 text-[9px] font-black uppercase tracking-wider ${
                          ussd.status === 'verified'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {ussd.status === 'verified' ? 'Verified' : 'Needs live-SIM review'}
                      </span>
                    </div>
                    <div className="text-2xl font-black text-[#031636] font-mono tracking-tighter group-hover:text-[#1b6d24] transition-colors">
                      {ussd.code}
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-[#a0f399]/20 group-hover:text-[#1b6d24] group-hover:border-[#a0f399]/30 transition-all">
                    <Smartphone className="w-5 h-5" />
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full bg-white border border-slate-100 p-12 rounded-[2.5rem] text-center shadow-sm">
                <HelpCircle className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                <p className="text-slate-500 font-medium italic">
                  {network.name} is managed primarily via the official app. No USSD codes are available for this network.
                </p>
              </div>
            )}
          </div>
          {(balanceCode || buyDataCode || promoCode || rechargeCode) && (
            <p className="mt-5 text-sm text-slate-600 font-medium leading-relaxed">
              {balanceCode && `${network.name} balance check code: ${balanceCode}. `}
              {buyDataCode && `${network.name} buy data code: ${buyDataCode}. `}
              {promoCode && `${network.name} personalised deals code: ${promoCode}. `}
              {rechargeCode && `${network.name} recharge code: ${rechargeCode}. `}
            </p>
          )}
          <div className="mt-5 text-xs text-slate-500 font-medium">
            Last checked {ussdCheckedLabel}. USSD codes can change by campaign or customer profile.
            {' '}
            <a href="/ussd-codes-south-africa/" className="text-[#1b6d24] font-semibold hover:underline">View full South Africa USSD directory</a>.
          </div>
          </>
          )}
        </section>

        {pageData.commonMistakes && pageData.commonMistakes.length > 0 && (
          <section className="mb-16 bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl font-black tracking-tighter mb-6">What {network.name} users usually get wrong</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {pageData.commonMistakes.map((mistake, index) => (
                <div key={index} className="p-5 rounded-2xl border border-slate-100 bg-slate-50 text-slate-700 font-medium leading-relaxed">
                  {mistake}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 4: SAVINGS TIPS - Aligned with site system */}
        <section className="mb-16">
          <h2 className="text-2xl font-black tracking-tighter mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-[#1b6d24]" />
            How to Save Money on {network.name}
          </h2>
          <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-sm">
            <div className="space-y-6">
              {pageData.tips.map((tip, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#031636] text-white rounded-xl flex items-center justify-center text-sm font-black shadow-lg group-hover:bg-[#1b6d24] transition-colors">
                    {i + 1}
                  </div>
                  <div className="pt-2">
                    <p className="text-slate-600 leading-relaxed font-medium">{tip}</p>
                  </div>
                </div>
              ))}
              {pageData.extraSavingsTips && pageData.extraSavingsTips.length > 0 ? (
                <>
                  {pageData.extraSavingsTips.map((tip, index) => (
                    <div key={index} className="flex gap-6 group">
                      <div className="flex-shrink-0 w-10 h-10 bg-[#031636] text-white rounded-xl flex items-center justify-center text-sm font-black shadow-lg group-hover:bg-[#1b6d24] transition-colors">
                        {pageData.tips.length + index + 1}
                      </div>
                      <div className="pt-2">
                        <p className="text-slate-600 leading-relaxed font-medium">{tip}</p>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div className="flex gap-6 group">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#031636] text-white rounded-xl flex items-center justify-center text-sm font-black shadow-lg group-hover:bg-[#1b6d24] transition-colors">
                    {pageData.tips.length + 1}
                  </div>
                  <div className="pt-2">
                    <p className="text-slate-600 leading-relaxed font-medium">Always compare prices with other networks before buying a large bundle.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {pageData.commonQuestionsSection && (
          <section className="mb-16 bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl font-black tracking-tighter mb-6">{pageData.commonQuestionsSection.title}</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {pageData.commonQuestionsSection.items.map((item, index) => (
                <div key={index} className={`p-5 rounded-2xl border border-slate-100 bg-slate-50 ${index === pageData.commonQuestionsSection!.items.length - 1 ? 'md:col-span-2' : ''}`}>
                  <h3 className="font-black mb-2">{item.question}</h3>
                  <p className="text-sm text-slate-600 font-medium">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        {/* SECTION 5: QUICK LINKS */}
        {pageData.narrowSearchLinks && pageData.narrowSearchLinks.length > 0 && (
          <section className="mb-16">
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Narrow your search</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {pageData.narrowSearchLinks.map((link) => (
                <a key={link.href} href={link.href} className="px-4 py-4 bg-white border border-slate-100 rounded-2xl text-center hover:border-[#1b6d24] hover:shadow-sm transition-all group">
                  <div className="font-bold text-slate-900 group-hover:text-[#1b6d24] transition-colors text-sm">{link.label}</div>
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="mb-16 bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-sm">
          <h2 className="text-2xl font-black tracking-tighter mb-4">More help with {network.name}</h2>
          <p className="mb-6 text-slate-700">
            {isRain ? 'Setting up a Rain connection? ' : 'Got data but no connection? '}
            <a href="/guides/internet-settings-south-africa/" className="font-semibold text-[#1b6d24] underline underline-offset-4">
              Check {network.name} internet settings for your device
            </a>.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {operatorActionLinks.slice(0, 8).map((link) => (
              <a key={link.href} href={link.href} className="p-5 bg-slate-50 border border-slate-100 rounded-2xl hover:border-[#1b6d24] transition-colors">
                <div className="font-bold text-slate-900">{link.label}</div>
                <p className="text-sm text-slate-600 mt-2">{link.description}</p>
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 6: INTERNAL LINKS - Aligned with site system */}
        <section className="mb-16">
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Explore more guides and tools</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <a href="/guides/cheapest-1gb-data-south-africa/" className="p-6 bg-white border border-slate-100 rounded-3xl text-left hover:border-[#1b6d24] hover:shadow-md transition-all group">
              <Info className="w-6 h-6 text-[#1b6d24] mb-3" />
              <div className="font-bold text-slate-900 group-hover:text-[#1b6d24] transition-colors">Cheapest 1GB data in South Africa</div>
              <p className="text-[10px] text-slate-500 mt-1 uppercase font-black tracking-widest">Comparison Guide</p>
            </a>
            <a href="/guides/best-monthly-data-deals-south-africa/" className="p-6 bg-white border border-slate-100 rounded-3xl text-left hover:border-[#1b6d24] hover:shadow-md transition-all group">
              <LinkIcon className="w-6 h-6 text-[#1b6d24] mb-3" />
              <div className="font-bold text-slate-900 group-hover:text-[#1b6d24] transition-colors">Best monthly data deals South Africa</div>
              <p className="text-[10px] text-slate-500 mt-1 uppercase font-black tracking-widest">Money Saver</p>
            </a>
            <a href="/ussd-codes-south-africa/" className="p-6 bg-white border border-slate-100 rounded-3xl text-left hover:border-[#1b6d24] hover:shadow-md transition-all group">
              <Smartphone className="w-6 h-6 text-[#1b6d24] mb-3" />
              <div className="font-bold text-slate-900 group-hover:text-[#1b6d24] transition-colors">South Africa USSD codes</div>
              <p className="text-[10px] text-slate-500 mt-1 uppercase font-black tracking-widest">Quick Codes</p>
            </a>
          </div>
        </section>

        {/* SECTION 7: FAQ - Network Specific FAQ */}
        <section className="mb-16 bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-sm">
          <h2 className="text-3xl font-black tracking-tighter mb-8">Frequently Asked Questions</h2>
          <div className="space-y-8">
            {pageData.faqs.map((faq, i) => (
              <div key={i} className="border-b border-slate-50 pb-8 last:border-0 last:pb-0">
                <h3 className="text-lg font-black mb-3 flex items-start gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1b6d24] flex-shrink-0" />
                  {faq.question}
                </h3>
                <p className="text-slate-600 leading-relaxed font-medium pl-[1.125rem]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="bg-white border border-slate-100 rounded-2xl p-6 text-sm text-slate-500 flex items-start gap-3 shadow-sm">
          <Info className="w-5 h-5 text-slate-400 mt-0.5" />
          <p className="font-medium">
            <strong>Independent analysis:</strong> Prices can change quickly and listed bundles are based on currently available data at the time of update. Always confirm final offer details on official operator pages. For our comparison framework, see <a href="/methodology/" className="text-[#1b6d24] font-semibold hover:underline">methodology</a> and <a href="/editorial-policy/" className="text-[#1b6d24] font-semibold hover:underline">editorial policy</a>.
          </p>
        </div>

        <div className="mt-8">
          <a
            href={network.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1b6d24] text-white rounded-xl font-black hover:bg-[#a0f399] hover:text-[#031636] transition-all"
          >
            Visit Official {network.name} Site
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </main>

      <Footer onScrollTo={onScrollTo} onNavigateTo={onNavigate} />
    </div>
  );
};
