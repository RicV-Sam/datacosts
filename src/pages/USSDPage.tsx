import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Copy, HelpCircle, Phone, Search, ShieldCheck } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MobileNav } from '../components/MobileNav';
import { TrustPanel } from '../components/TrustPanel';
import { ussdRepository } from '../data/ussd';
import { NavigateFunction, USSDEntry } from '../types';
import { copyUssdCodeToClipboard, toAnalyticsOperator, toUssdCodeType } from '../utils/tracking';
import { registeredUssdCodeId } from '../seo/wp1AnalyticsRegistry';
import { formatIsoForDisplay, getDefaultPublishedIso, getRouteModifiedIso } from '../seo/contentDates';
import {
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_URL,
  DEFAULT_OG_IMAGE_WIDTH,
  SITE_EDITOR_BIO,
  SITE_EDITOR_NAME,
  SITE_EDITOR_ROLE,
  SITE_PRODUCT_NAME,
  SITE_URL,
  toCanonicalUrl
} from '../seo/siteConstants';
import { AuthorReviewBlock } from '../components/AuthorReviewBlock';
import { getMajorNetworkCodes } from '../utils/ussdSelection';

interface USSDPageProps {
  onBack: () => void;
  onScrollTo: (id: string) => void;
  onNavigate: NavigateFunction;
}

type NetworkName = 'MTN' | 'Vodacom' | 'Telkom' | 'Cell C';

const MAJOR_NETWORKS: Array<{ name: NetworkName; slug: string; id: string; summary: string; ussdPage: string; networkPage: string }> = [
  {
    name: 'MTN',
    slug: 'mtn',
    id: 'mtn-ussd-codes',
    summary: 'Use MTN shortcuts for balance, buying bundles, and account self-service without opening the app.',
    ussdPage: '/mtn-ussd-codes/',
    networkPage: '/network/mtn/'
  },
  {
    name: 'Vodacom',
    slug: 'vodacom',
    id: 'vodacom-ussd-codes',
    summary: 'Vodacom users can check balances, buy data, and reach self-service menus from the dialler.',
    ussdPage: '/vodacom-ussd-codes/',
    networkPage: '/network/vodacom/'
  },
  {
    name: 'Telkom',
    slug: 'telkom',
    id: 'telkom-ussd-codes',
    summary: 'Telkom USSD is especially useful for balance checks, Mo’Nice access, and quick prepaid bundle actions.',
    ussdPage: '/telkom-ussd-codes/',
    networkPage: '/network/telkom/'
  },
  {
    name: 'Cell C',
    slug: 'cell-c',
    id: 'cell-c-ussd-codes',
    summary: 'Cell C USSD shortcuts help with balance checks, bundle buying, and account actions when airtime is tight.',
    ussdPage: '/cell-c-ussd-codes/',
    networkPage: '/network/cell-c/'
  }
];

const ANCHOR_LINKS = [
  { href: '#mtn-ussd-codes', label: 'MTN USSD codes' },
  { href: '#vodacom-ussd-codes', label: 'Vodacom USSD codes' },
  { href: '#telkom-ussd-codes', label: 'Telkom USSD codes' },
  { href: '#cell-c-ussd-codes', label: 'Cell C USSD codes' },
  { href: '#rain-ussd-note', label: 'Rain support path' },
  { href: '#airtime-advance-codes', label: 'Airtime advance codes' },
  { href: '#please-call-me-codes', label: 'Please call me codes' },
  { href: '#data-balance-codes', label: 'Data balance codes' },
  { href: '#buy-data-codes', label: 'Buy data codes' },
  { href: '#faq', label: 'FAQ' }
];

function findFirstCode(network: string, patterns: string[]): string {
  const row = ussdRepository.find((entry) =>
    entry.network === network && patterns.some((pattern) => `${entry.action} ${entry.category}`.toLowerCase().includes(pattern))
  );
  return row?.code || 'Check menu';
}

function isDialable(code: string): boolean {
  return code.includes('*') || code.includes('#') || /^\d+$/.test(code);
}

function canDialEntry(entry: USSDEntry): boolean {
  return entry.status === 'verified' && entry.dialable === true && isDialable(entry.code);
}

const callbackSources: Record<NetworkName, string> = {
  MTN: 'https://www.mtn.co.za/home/help/content/ussd-codes',
  Vodacom: 'https://now.vodacom.co.za/do-it-yourself/the-most-useful-ussd-codes-for-vodacom-users/',
  Telkom: 'https://www.telkom.co.za/help-guide',
  'Cell C': 'https://www.cellc.co.za/cellc/connectforfree-info'
};

const callbackFormats = MAJOR_NETWORKS.map(({ name }) => ({
  name,
  code: ussdRepository.find((entry) =>
    entry.network === name && entry.id.endsWith('.please_call_me') && entry.status === 'verified'
  )?.code
}));

function PleaseCallMeGuide() {
  const [selected, setSelected] = useState<NetworkName>('MTN');
  const format = callbackFormats.find(({ name }) => name === selected)?.code;

  return (
    <section id="please-call-me-codes" className="google-anno-skip mb-8 scroll-mt-28 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-2xl font-black tracking-tight">Please Call Me codes</h2>
      <p className="mt-2 leading-relaxed text-slate-700">
        To ask someone to call you back, use the code for the SIM you’re sending from. In your phone’s dialler, replace <strong>number</strong> with the other person’s mobile number and press Call.
      </p>
      <fieldset className="mt-4">
        <legend className="mb-2 text-sm font-bold">Choose your SIM to see an example</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {callbackFormats.map(({ name, code }) => (
            <label key={name} className={`flex min-h-12 cursor-pointer flex-wrap items-center gap-x-2 rounded-xl border px-3 py-2 text-sm ${selected === name ? 'border-[#1b6d24] bg-green-50' : 'border-slate-200'}`}>
              <input type="radio" name="callback-network" value={name} checked={selected === name} onChange={() => setSelected(name)} className="size-4 accent-[#1b6d24]" />
              <span className="font-bold">{name}</span>
              <code className="ml-auto font-bold">{code ?? 'Ask your network'}</code>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 rounded-xl bg-slate-100 p-4 leading-relaxed" aria-live="polite" aria-atomic="true">
        {format ? (
          <p>
            <strong>{selected} example</strong> · For a number starting with 082, dial <code className="break-all font-bold">{format.replace('number', '082XXXXXXX')}</code>. Replace the seven Xs with the remaining digits.
          </p>
        ) : <p>Check the current callback format with {selected}.</p>}
      </div>
      <h3 className="mt-4 font-bold">Did the request fail?</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-700">
        On a dual SIM phone, check which SIM made the request. Remove spaces, check both stars and the final #, then try again. On MTN, you can also dial <strong>*121#</strong> for the CallBack menu. If your network reports a daily limit, wait until you can send another request.
      </p>
      <p className="mt-4 text-sm">
        <Link to="/save-ussd-codes/" className="font-bold text-[#1b6d24] underline underline-offset-4">Copy or save your network’s USSD codes</Link> for later. Choose your network in the tool to get the blank Please Call Me format.
      </p>
      <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
        <span>Callback formats checked on 12 December 2026</span>
        {callbackFormats.map(({ name }) => <a key={name} className="font-semibold underline underline-offset-2" href={callbackSources[name]}>{name}</a>)}
      </p>
    </section>
  );
}

export const USSDPage: React.FC<USSDPageProps> = ({ onBack, onScrollTo, onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeNetwork, setActiveNetwork] = useState<'All' | NetworkName>('All');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const pageTitle = 'USSD Codes South Africa: MTN, Vodacom, Telkom, Cell C Balance and Please Call Me';
  const metaDescription =
    'Find South African USSD codes for MTN, Vodacom, Telkom and Cell C: balance checks, buy-data shortcuts, Please Call Me codes, recharge routes and airtime advance menus.';
  const canonicalUrl = toCanonicalUrl('/ussd-codes-south-africa/');
  const datePublishedIso = getDefaultPublishedIso();
  const dateModifiedIso = getRouteModifiedIso('/ussd-codes-south-africa/');
  const lastUpdated = formatIsoForDisplay(dateModifiedIso);

  const faqItems = [
    {
      question: 'What is the USSD code to check airtime or data balance in South Africa?',
      answer:
        'Common balance shortcuts are MTN *136#, Vodacom *136#, Telkom *188#, and Cell C *101#. If a code routes differently on your line, use the network-specific USSD page for that operator.'
    },
    {
      question: 'How do I buy data using USSD in South Africa?',
      answer:
        'Use MTN *136*2#, the Vodacom *135# menu, Telkom *180#, or the Cell C *147# menu. Follow the current prompts before confirming a bundle.'
    },
    {
      question: 'What is the Please Call Me code in South Africa?',
      answer:
        'MTN publishes *121*the-number#, Vodacom and Telkom publish *140*the-number#, and Cell C publishes *111*the-number#. Replace the-number with the recipient\'s mobile number.'
    },
    {
      question: 'Can I borrow airtime with USSD?',
      answer:
        'Sometimes, yes. MTN documents *151# and the XtraTime option under *136*2#. Vodacom publishes *135*082# for eligible Airtime/Data Advance customers. Other operators may place advance access inside their main self-service menus.'
    }
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'USSD Codes South Africa', item: canonicalUrl }
    ]
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'USSD Codes South Africa for MTN, Vodacom, Telkom and Cell C',
    description: metaDescription,
    url: canonicalUrl,
    datePublished: datePublishedIso,
    dateModified: dateModifiedIso,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_PRODUCT_NAME,
      url: SITE_URL
    },
    reviewedBy: {
      '@type': 'Person',
      name: SITE_EDITOR_NAME,
      jobTitle: SITE_EDITOR_ROLE,
      description: SITE_EDITOR_BIO
    }
  };

  const answerBlocks = [
    {
      id: 'data-balance-codes',
      title: 'Data balance codes',
      description: 'Check balance before you browse again so airtime does not start paying out-of-bundle rates by mistake.',
      items: MAJOR_NETWORKS.map((network) => ({
        network: network.name,
        code: findFirstCode(network.name, ['balance'])
      }))
    },
    {
      id: 'buy-data-codes',
      title: 'Buy data codes',
      description: 'Use these shortcuts when you need a bundle fast and do not want to rely on the operator app.',
      items: MAJOR_NETWORKS.map((network) => ({
        network: network.name,
        code: findFirstCode(network.name, ['buy data', 'bundles', 'data'])
      }))
    },
    {
      id: 'airtime-advance-codes',
      title: 'Airtime advance codes',
      description: 'Borrow airtime routes vary more by operator and eligibility, so these entries stay conservative unless the shortcut is clearly verified.',
      items: [
        { network: 'Vodacom', code: '*135# menu' },
        { network: 'MTN', code: findFirstCode('MTN', ['xtratime', 'advance']) },
        { network: 'Telkom', code: '*180# menu' },
        { network: 'Cell C', code: '*147# menu' }
      ]
    }
  ];

  const priorityCodes = [
    { network: 'MTN', task: 'MTN balance check', code: '*136#', href: '/mtn-ussd-codes/' },
    { network: 'Vodacom', task: 'Direct balance check', code: '*136#', href: '/vodacom-ussd-codes/' },
    { network: 'Vodacom', task: 'Self-service and bundle menu', code: '*135#', href: '/vodacom-ussd-codes/' },
    { network: 'Telkom', task: 'Check balance', code: '*188#', href: '/telkom-ussd-codes/' },
    { network: 'Cell C', task: 'How to check Cell C balance', code: '*101#', href: '/cell-c-ussd-codes/' },
    { network: 'Cell C', task: 'Buy bundles and account menu', code: '*147#', href: '/network/cell-c/' },
    { network: 'Airtime advance', task: 'Compare borrow-airtime routes', code: 'See guide', href: '/airtime-advance-codes/' }
  ];

  const filteredCodes = useMemo(() => {
    return ussdRepository.filter((entry) => {
      const matchesNetwork = activeNetwork === 'All' || entry.network === activeNetwork;
      const haystack = `${entry.network} ${entry.action} ${entry.category} ${entry.code}`.toLowerCase();
      const matchesSearch = !searchTerm.trim() || haystack.includes(searchTerm.toLowerCase());
      return matchesNetwork && matchesSearch;
    });
  }, [activeNetwork, searchTerm]);

  const dialCode = (code: string) => {
    const dialableCode = code.replace(/#/g, '%23');
    window.location.href = `tel:${dialableCode}`;
  };

  const copyToClipboard = async (entry: USSDEntry) => {
    const success = await copyUssdCodeToClipboard(entry.code, {
      operator: toAnalyticsOperator(entry.network),
      codeType: toUssdCodeType(`${entry.category} ${entry.action}`),
      codeId: registeredUssdCodeId(entry.id),
      placement: 'ussd_hub'
    });
    if (!success) return;
    setCopiedCode(entry.id);
    setTimeout(() => setCopiedCode(null), 1500);
  };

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
        <meta property="og:image:width" content={String(DEFAULT_OG_IMAGE_WIDTH)} />
        <meta property="og:image:height" content={String(DEFAULT_OG_IMAGE_HEIGHT)} />
        <meta property="og:image:alt" content={DEFAULT_OG_IMAGE_ALT} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE_URL} />
        <meta name="twitter:image:alt" content={DEFAULT_OG_IMAGE_ALT} />
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Header onScrollTo={onScrollTo} activeSection="ussd" />

      <main className="max-w-4xl mx-auto px-4 py-10">
        <nav className="mb-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-[#1b6d24] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to comparison
          </button>
        </nav>

        <header className="mb-8">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 leading-[0.9]">
            <span className="text-[#1b6d24]">USSD Codes South Africa</span>: MTN, Vodacom, Telkom and Cell C
          </h1>
          <p className="text-lg text-slate-600 font-medium leading-relaxed max-w-3xl">
            Check your balance, buy data or send a <a href="#please-call-me-codes" className="font-bold text-[#1b6d24] underline underline-offset-4">Please Call Me</a>. Choose the network of the SIM you’re using.
          </p>
          <p className="text-xs text-slate-500 mt-3">Last updated: {lastUpdated}</p>
        </header>

        <section className="mb-8 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
          <h2 className="text-2xl font-black tracking-tight mb-3">Quick USSD codes</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-5">
            Start with these current South African USSD routes for balance checks, verified Please Call Me formats, Telkom self-service, data bundles, and airtime advance help.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-100">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Network</th>
                  <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Use this for</th>
                  <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Code or route</th>
                  <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Next step</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {priorityCodes.map((row) => (
                  <tr key={`${row.network}-${row.task}`}>
                    <td className="px-4 py-3 font-black text-slate-900">{row.network}</td>
                    <td className="px-4 py-3 text-slate-700">{row.task}</td>
                    <td className="px-4 py-3 font-mono font-black text-slate-900">{row.code}</td>
                    <td className="px-4 py-3">
                      <Link to={row.href} className="font-bold text-[#1b6d24] hover:underline">
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <PleaseCallMeGuide />

        <TrustPanel
          lastReviewed="2 October 2026 (full directory)"
          sources="Operator USSD menus, public support pages, and in-page conservative notes where direct shortcuts can vary by SIM or tariff."
          className="mb-10"
        />

        <section className="mb-10 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
          <h2 className="text-lg font-black tracking-tight mb-4">On this page</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ANCHOR_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="min-h-[44px] rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700 hover:border-[#1b6d24] hover:text-[#1b6d24] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>

        <section className="mb-10 bg-[#031636] text-white rounded-3xl p-6 shadow-sm">
          <h2 className="text-xl font-black tracking-tight mb-2">Need quick access to network-specific codes?</h2>
          <p className="text-sm text-slate-200 leading-relaxed mb-4">
            Jump straight to the dedicated operator pages if you only need one network's balance, buy-data, airtime advance, or account shortcuts.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/mtn-ussd-codes/" className="inline-flex min-h-[44px] items-center rounded-xl bg-[#a0f399] px-4 text-sm font-black text-[#031636]">MTN USSD codes</Link>
            <Link to="/vodacom-ussd-codes/" className="inline-flex min-h-[44px] items-center rounded-xl bg-[#a0f399] px-4 text-sm font-black text-[#031636]">Vodacom USSD</Link>
            <Link to="/telkom-ussd-codes/" className="inline-flex min-h-[44px] items-center rounded-xl bg-[#a0f399] px-4 text-sm font-black text-[#031636]">Telkom USSD codes</Link>
            <Link to="/cell-c-ussd-codes/" className="inline-flex min-h-[44px] items-center rounded-xl bg-[#a0f399] px-4 text-sm font-black text-[#031636]">Cell C USSD codes</Link>
            <Link to="/airtime-advance-codes/" className="inline-flex min-h-[44px] items-center rounded-xl bg-white px-4 text-sm font-black text-[#031636]">airtime advance codes</Link>
            <Link to="/network/rain/" className="inline-flex min-h-[44px] items-center rounded-xl bg-white px-4 text-sm font-black text-[#031636]">Rain support</Link>
          </div>
        </section>

        <section className="mb-10 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-black tracking-tight mb-4">Quick Answer</h2>
          <p className="text-slate-700 leading-relaxed">
            Common balance shortcuts are <strong>MTN *136#</strong>, <strong>Vodacom *136#</strong>, <strong>Telkom *188#</strong> and <strong>Cell C *101#</strong>. For more options, see <Link to="/mtn-ussd-codes/" className="font-semibold text-[#1b6d24] hover:underline">MTN USSD codes</Link>, <Link to="/telkom-ussd-codes/" className="font-semibold text-[#1b6d24] hover:underline">Telkom USSD codes</Link> or <Link to="/cell-c-ussd-codes/" className="font-semibold text-[#1b6d24] hover:underline">how to check Cell C balance</Link>.
          </p>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            For network-price or bundle intent instead of code lookup, go to the <Link to="/network/vodacom/" className="font-semibold text-[#1b6d24] hover:underline">Vodacom data prices page</Link>. If your query is <Link to="/guides/how-to-check-vodacom-airtime-balance/" className="font-semibold text-[#1b6d24] hover:underline">how to check balance on Vodacom</Link>, use the dedicated guide. For broader prepaid pricing research, open the <Link to="/guides/cheapest-data-south-africa/" className="font-semibold text-[#1b6d24] hover:underline">cheapest data comparison guide</Link>.
          </p>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            For an MTN-specific walkthrough, use <Link to="/guides/how-to-check-mtn-data-balance/" className="font-semibold text-[#1b6d24] hover:underline">how to check data balance on MTN in South Africa</Link>. If you are checking when an off-peak bundle can be used, see the <Link to="/guides/cheap-night-data-south-africa/" className="font-semibold text-[#1b6d24] hover:underline">MTN night data time</Link> guide instead.
          </p>
        </section>

        <section className="mb-10 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-black tracking-tight mb-4">Fix Airtime and Data Problems</h2>
          <p className="text-slate-700 leading-relaxed mb-5">
            If your airtime is disappearing, see our full fix guide before topping up again. If bundles are dropping too quickly, follow the dedicated data troubleshooting pages.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link to="/guides/how-to-stop-airtime-being-used-automatically/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Stop airtime being used automatically</div>
              <p className="text-sm text-slate-600 mt-1">Fix recurring deductions, WASP charges, and premium SMS issues.</p>
            </Link>
            <Link to="/guides/why-is-my-data-disappearing-south-africa/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Why your data disappears</div>
              <p className="text-sm text-slate-600 mt-1">Check background data, app updates, and out-of-bundle triggers.</p>
            </Link>
            <Link to="/guides/why-is-my-data-finishing-so-fast/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Why data finishes so fast</div>
              <p className="text-sm text-slate-600 mt-1">Apply practical mobile settings that make bundles last longer.</p>
            </Link>
            <Link to="/guides/stop-wasp-subscriptions-south-africa/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">How to stop WASP services</div>
              <p className="text-sm text-slate-600 mt-1">Cancel hidden subscription billing and protect future recharges.</p>
            </Link>
            <Link to="/fix/mobile-data-on-but-not-working/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Mobile data is on but not working</div>
              <p className="text-sm text-slate-600 mt-1">Use this when balance checks pass but browsing still fails.</p>
            </Link>
            <Link to="/fix/vodacom-data-not-working/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Vodacom data not working</div>
              <p className="text-sm text-slate-600 mt-1">Check Vodacom balance, APN, signal, and account status.</p>
            </Link>
            <Link to="/fix/mtn-data-not-working/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">MTN data not working</div>
              <p className="text-sm text-slate-600 mt-1">Troubleshoot MTN data after checking USSD balances.</p>
            </Link>
            <Link to="/fix/stop-wasp-services-vodacom/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Stop WASP services on Vodacom</div>
              <p className="text-sm text-slate-600 mt-1">A focused quick fix for recurring premium deductions.</p>
            </Link>
          </div>
        </section>

        <section className="mb-10 space-y-5">
          {answerBlocks.map((block) => (
            <article key={block.id} id={block.id} className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-black tracking-tight mb-3">{block.title}</h2>
              <p className="text-slate-700 leading-relaxed mb-5">{block.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {block.items.map((item) => (
                  <div key={`${block.id}-${item.network}`} className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{item.network}</div>
                    <div className="font-black text-slate-900">{item.code}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
        <section className="mb-10 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-black tracking-tight mb-6">Balance checks and next steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link to="/guides/how-to-check-data-balance/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">How to Check Data Balance</div>
              <p className="text-sm text-slate-600 mt-1">Use the balance guide before you buy another bundle.</p>
            </Link>
            <Link to="/guides/how-to-check-mtn-data-balance/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Check MTN data balance</div>
              <p className="text-sm text-slate-600 mt-1">Use MTN USSD and app routes before browsing again.</p>
            </Link>
            <Link to="/data-problems/how-to-check-data-balance-vodacom-ussd/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Check Vodacom data balance</div>
              <p className="text-sm text-slate-600 mt-1">Use Vodacom USSD and VodaPay to confirm active bundles.</p>
            </Link>
            <Link to="/guides/how-to-check-mtn-airtime-balance/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Check MTN airtime balance</div>
              <p className="text-sm text-slate-600 mt-1">Confirm airtime before out-of-bundle usage starts.</p>
            </Link>
            <Link to="/guides/how-to-check-vodacom-airtime-balance/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Check Vodacom airtime balance</div>
              <p className="text-sm text-slate-600 mt-1">Useful if airtime keeps dropping after data ends.</p>
            </Link>
            <Link to="/guides/how-to-buy-data-mtn/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">How to Buy Data on MTN</div>
              <p className="text-sm text-slate-600 mt-1">Operator-specific buy path for MTN users.</p>
            </Link>
            <Link to="/guides/how-to-buy-data-vodacom/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">How to Buy Data on Vodacom</div>
              <p className="text-sm text-slate-600 mt-1">Use this when Vodacom app access is not the fastest option.</p>
            </Link>
            <Link to="/guides/how-to-buy-data-telkom/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">How to Buy Data on Telkom</div>
              <p className="text-sm text-slate-600 mt-1">See the main Telkom bundle-buy flow and Mo’Nice context.</p>
            </Link>
            <Link to="/guides/how-to-buy-data-cell-c/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">How to Buy Data on Cell C</div>
              <p className="text-sm text-slate-600 mt-1">Useful if you need a fast Cell C buy-data path from airtime.</p>
            </Link>
            <Link to="/guides/stop-wasp-subscriptions-south-africa/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Stop WASP Subscriptions</div>
              <p className="text-sm text-slate-600 mt-1">Use this if airtime keeps disappearing in small recurring deductions.</p>
            </Link>
            <Link to="/fix/airtime-disappearing-south-africa/" className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-[#1b6d24] transition-colors">
              <div className="font-black text-slate-900">Airtime disappearing quick fix</div>
              <p className="text-sm text-slate-600 mt-1">Check whether deductions are WASP, data fallback, or renewals.</p>
            </Link>
          </div>
        </section>

        <section className="mb-10 space-y-6">
          {MAJOR_NETWORKS.map((network) => {
            const codes = getMajorNetworkCodes(ussdRepository, network.name);
            return (
              <section key={network.name} id={network.id} className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm scroll-mt-28">
                <h2 className="text-2xl font-black tracking-tight mb-3">{network.name} USSD codes</h2>
                <p className="text-slate-700 leading-relaxed mb-5">{network.summary}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
                  {codes.map((entry, index) => (
                    <div key={`${network.name}-${entry.code}-${index}`} className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">{entry.category}</div>
                        <span
                          className={`rounded-full px-2 py-1 text-[9px] font-black uppercase tracking-wider ${
                            entry.status === 'verified'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-800'
                          }`}
                        >
                          {entry.status === 'verified' ? 'Verified' : 'Needs live-SIM review'}
                        </span>
                      </div>
                      <div className="font-black text-slate-900">{entry.action}</div>
                      <div className="text-sm text-slate-600 mb-3">{entry.explanation}</div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => copyToClipboard(entry)}
                          className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-black uppercase tracking-wider hover:border-[#1b6d24] hover:text-[#1b6d24]"
                        >
                          {copiedCode === entry.id ? (
                            <span className="inline-flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Copied</span>
                          ) : (
                            <span className="inline-flex items-center gap-1"><Copy className="w-3 h-3" /> Copy</span>
                          )}
                        </button>
                        {canDialEntry(entry) ? (
                          <button
                            onClick={() => dialCode(entry.code)}
                            className="px-3 py-2 rounded-lg bg-[#031636] text-white text-xs font-black uppercase tracking-wider hover:bg-[#1b6d24] inline-flex items-center gap-1"
                          >
                            <Phone className="w-3 h-3" /> Dial
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link to={network.ussdPage} className="text-sm font-bold text-[#1b6d24] hover:underline">Open full {network.name} USSD page</Link>
                  <Link to={network.networkPage} className="text-sm font-bold text-[#1b6d24] hover:underline">View {network.name} network page</Link>
                </div>
              </section>
            );
          })}

          <section id="rain-ussd-note" className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm scroll-mt-28">
            <h2 className="text-2xl font-black tracking-tight mb-3">Rain support path</h2>
            <p className="text-slate-700 leading-relaxed mb-5">
              Rain plans are usually managed through online account tools rather than a public prepaid USSD menu. Use the Rain network page when you want current package context, and verify account actions inside Rain&apos;s official account area.
            </p>
            <Link to="/network/rain/" className="text-sm font-bold text-[#1b6d24] hover:underline">View Rain data prices and packages</Link>
          </section>
        </section>
        <section className="mb-10 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-black tracking-tight mb-4">Search all available codes</h2>
          <div className="flex flex-wrap gap-2 mb-5">
            {(['All', ...MAJOR_NETWORKS.map((network) => network.name)] as Array<'All' | NetworkName>).map((network) => (
              <button
                key={network}
                onClick={() => setActiveNetwork(network)}
                className={`px-4 py-2 rounded-xl border text-xs font-black uppercase tracking-wider transition-colors ${
                  activeNetwork === network
                    ? 'bg-[#1b6d24] text-white border-[#1b6d24]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#1b6d24] hover:text-[#1b6d24]'
                }`}
              >
                {network}
              </button>
            ))}
          </div>
          <div className="relative mb-6">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by task, code, or network"
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-[#1b6d24]"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredCodes.map((entry, index) => (
              <div key={`${entry.network}-${entry.code}-${index}`} className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">{entry.network} / {entry.category}</div>
                  <span
                    className={`rounded-full px-2 py-1 text-[9px] font-black uppercase tracking-wider ${
                      entry.status === 'verified'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-800'
                    }`}
                  >
                    {entry.status === 'verified' ? 'Verified' : 'Needs live-SIM review'}
                  </span>
                </div>
                <div className="font-black text-slate-900">{entry.action}</div>
                <div className="text-sm text-slate-600 mb-3">{entry.explanation}</div>
                <div className="font-black text-slate-900">{entry.code}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-black tracking-tight mb-4 inline-flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#1b6d24]" />
            Methodology and trust
          </h2>
          <p className="text-slate-700 leading-relaxed">
            <strong>Independent analysis:</strong> DataCost compiles public network shortcuts and common consumer workflows so users can solve prepaid tasks faster.
          </p>
          <p className="text-slate-700 leading-relaxed mt-3">
            Codes and menu trees can change. Where a direct network-wide shortcut is not clearly supported, this page keeps the wording conservative and points users back to the operator menu instead of inventing a direct code.
          </p>
          <p className="text-slate-700 mt-3">
            See our <Link to="/guides/cheapest-data-south-africa/" className="text-[#1b6d24] font-semibold hover:underline">cheapest data guide</Link>, <Link to="/network/" className="text-[#1b6d24] font-semibold hover:underline">network comparison hub</Link>, and <Link to="/methodology/" className="text-[#1b6d24] font-semibold hover:underline">methodology</Link>.
          </p>
        </section>

        <section id="faq" className="mb-12">
          <h2 className="text-2xl font-black tracking-tight mb-6 inline-flex items-center gap-2 scroll-mt-28">
            <HelpCircle className="w-5 h-5 text-[#1b6d24]" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqItems.map((item) => (
              <article key={item.question} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">{item.question}</h3>
                <p className="text-sm text-slate-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <AuthorReviewBlock
          lastReviewed={lastUpdated}
          trustSummary="Based on public network USSD menus, operator support pages, conservative shortcut wording, and South African prepaid user workflows."
          className="mb-12"
        />
      </main>

      <Footer onScrollTo={onScrollTo} onNavigateTo={onNavigate} />
      <MobileNav onScrollTo={onScrollTo} activeSection="ussd" />
    </div>
  );
};
