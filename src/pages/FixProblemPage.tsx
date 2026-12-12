import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, Info, LifeBuoy, ShieldCheck, TriangleAlert } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MobileNav } from '../components/MobileNav';
import { Breadcrumbs, buildBreadcrumbSchema } from '../components/Breadcrumbs';
import { TrustPanel } from '../components/TrustPanel';
import { AuthorReviewBlock } from '../components/AuthorReviewBlock';
import { FixPage, fixClusters, fixClusterLabelById, fixPages, getFixPage, getFixPagesByCluster, getFixPath, simSwapWarningFixSlugs } from '../data/fixes';
import { isNoindexRoute } from '../config/routeCatalog';
import { NavigateFunction } from '../types';
import { formatIsoForDisplay, getDefaultPublishedIso, getRouteModifiedIso } from '../seo/contentDates';
import {
  DEFAULT_OG_IMAGE_URL,
  SITE_EDITOR_BIO,
  SITE_EDITOR_NAME,
  SITE_EDITOR_ROLE,
  SITE_PRODUCT_NAME,
  SITE_URL,
  toCanonicalUrl
} from '../seo/siteConstants';
import { NotFoundPage } from './NotFoundPage';

interface FixProblemPageProps {
  onNavigate: NavigateFunction;
  onScrollTo: (id: string) => void;
}

interface FixDetailPageProps extends FixProblemPageProps {
  slug?: string;
}

const hubRelatedLinks = [
  { label: 'USSD codes hub', href: '/ussd-codes-south-africa/' },
  { label: 'Network pages', href: '/network/' },
  { label: 'Fibre and home internet', href: '/fibre/' },
  { label: 'Fibre prices and FNOs', href: '/fibre/fibre-prices-south-africa/' },
  { label: 'Fibre vs LTE/5G', href: '/fibre/fibre-vs-lte-south-africa/' },
  { label: 'Data guides', href: '/guides/' },
  { label: 'Stop WASP subscriptions', href: '/guides/stop-wasp-subscriptions-south-africa/' },
  { label: 'Out-of-bundle data costs', href: '/guides/out-of-bundle-data-costs-south-africa/' }
];

const priorityFixPaths = [
  { label: 'Suspected SIM-swap fraud', href: '/fix/sim-swap-fraud-south-africa/', note: 'Urgent steps to protect your number, bank and accounts.' },
  { label: 'Find internet settings for your SIM', href: '/guides/internet-settings-south-africa/', note: 'Choose your phone or router and check the setup method for your network.' },
  { label: '192.168.8.1 Huawei router login', href: '/fix/huawei-router-login-192-168-8-1/', note: 'Open the router admin page, find the correct password and fix login problems.' },
  { label: 'Cell C data not working', href: '/fix/cell-c-data-not-working/', note: 'Balance, APN, signal and account checks for Cell C mobile data.' },
  { label: 'Mobile data on but not working', href: '/fix/mobile-data-on-but-not-working/', note: 'Start here when the phone shows 4G/LTE/5G but pages will not load.' },
  { label: 'LTE router connected but no internet', href: '/fix/lte-router-connected-no-internet/', note: 'Router-first checks for SIM, APN, signal and device status.' },
  { label: 'Openview activation not working', href: '/fix/openview-activation-not-working/', note: 'Signal and decoder details to check before official activation support.' },
  { label: 'Prepaid meter token rejected', href: '/fix/prepaid-meter-token-rejected/', note: 'Meter-number, token sequence and KRN/TID checks before escalation.' },
  { label: 'Stop WASP services on Vodacom', href: '/fix/stop-wasp-services-vodacom/', note: 'Use when airtime deductions look subscription-related.' }
];

function uniqueLinks(links: Array<{ label: string; href: string }>) {
  const seen = new Set<string>();
  return links.filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}

function buildArticleSchema(page: FixPage, canonicalUrl: string, datePublishedIso: string, dateModifiedIso: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.h1,
    description: page.metaDescription,
    url: canonicalUrl,
    image: DEFAULT_OG_IMAGE_URL,
    datePublished: datePublishedIso,
    dateModified: dateModifiedIso,
    inLanguage: 'en',
    isAccessibleForFree: true,
    citation: page.officialSources?.map((source) => source.href),
    about: page.adminUrl
      ? [
          { '@type': 'Thing', name: '192.168.8.1 router login' },
          { '@type': 'Thing', name: 'Huawei Mobile WiFi' },
          { '@type': 'Thing', name: 'Router administration' }
        ]
      : undefined,
    author: {
      '@type': 'Person',
      name: SITE_EDITOR_NAME,
      jobTitle: SITE_EDITOR_ROLE,
      description: SITE_EDITOR_BIO
    },
    reviewedBy: {
      '@type': 'Person',
      name: SITE_EDITOR_NAME,
      jobTitle: SITE_EDITOR_ROLE
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_PRODUCT_NAME,
      url: SITE_URL
    }
  };
}

function buildHowToSchema(page: FixPage, canonicalUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: page.h1,
    description: page.summary,
    url: canonicalUrl,
    step: page.sections.steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      text: step
    }))
  };
}

function buildFaqSchema(page: FixPage) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

const FixCard: React.FC<{ page: FixPage }> = ({ page }) => {
  return (
    <Link
      to={getFixPath(page.slug)}
      className="group flex h-full flex-col rounded-3xl border border-slate-100 bg-white/90 p-5 shadow-sm transition-all hover:border-[#a0f399] hover:shadow-md"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#a0f399]/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#1b6d24]">
          {fixClusterLabelById[page.cluster]}
        </span>
        {page.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="rounded-full bg-slate-50 px-3 py-1 text-[10px] font-bold text-slate-500">
            {tag}
          </span>
        ))}
      </div>
      <h3 className="mb-3 text-lg font-black leading-tight tracking-tight text-[#031636] group-hover:text-[#1b6d24]">
        {page.title}
      </h3>
      <p className="mb-5 line-clamp-3 flex-grow text-sm font-medium leading-relaxed text-slate-600">
        {page.summary}
      </p>
      <span className="inline-flex items-center gap-2 text-sm font-black text-[#1b6d24]">
        Open fix
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
};

function PageSection({ title, children, dark = false }: { title: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <section className={dark ? 'mb-10 rounded-3xl bg-[#031636] p-6 text-white shadow-sm md:p-8' : 'mb-10 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm md:p-8'}>
      <h2 className="mb-5 text-2xl font-black tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const ListTag = ordered ? 'ol' : 'ul';
  return (
    <ListTag className={`${ordered ? 'list-decimal' : 'list-disc'} space-y-3 pl-5 text-sm font-medium leading-relaxed text-slate-700`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ListTag>
  );
}

export const FixProblemPage: React.FC<FixProblemPageProps> = ({ onNavigate, onScrollTo }) => {
  const pageTitle = 'DataCost Fixes: South African Codes, Errors and Quick Help';
  const metaDescription = 'South African help for suspected SIM-swap fraud, mobile data, APN settings, USSD, prepaid electricity errors, TV decoder issues and LTE router problems.';
  const canonicalUrl = toCanonicalUrl('/fix/');
  const datePublishedIso = getDefaultPublishedIso();
  const dateModifiedIso = getRouteModifiedIso('/fix/');
  const shouldNoindex = isNoindexRoute('/fix/');
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Fixes', href: '/fix/' }
  ];

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'DataCost Fixes',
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

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'DataCost Fix Pages',
    itemListElement: fixPages.map((page, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: page.title,
      url: toCanonicalUrl(getFixPath(page.slug))
    }))
  };

  return (
    <div className="min-h-screen bg-mesh text-[#1a1c1c] font-sans pb-24">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_PRODUCT_NAME} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE_URL} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE_URL} />
        {shouldNoindex && <meta name="robots" content="noindex,follow" />}
        {!shouldNoindex && <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>}
        <script type="application/ld+json">{JSON.stringify(buildBreadcrumbSchema(breadcrumbItems))}</script>
        {!shouldNoindex && <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>}
      </Helmet>

      <Header onScrollTo={onScrollTo} activeSection="fix-problem" />

      <main className="mx-auto max-w-7xl px-4 py-10 md:py-12">
        <Breadcrumbs items={breadcrumbItems} />

        <header className="mx-auto mb-12 max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#a0f399]/20 px-4 py-2 text-xs font-black uppercase tracking-widest text-[#1b6d24]">
            <LifeBuoy className="h-4 w-4" />
            South African quick help
          </div>
          <h1 className="mb-5 text-4xl font-black leading-[0.9] tracking-tighter md:text-6xl">DataCost Fixes</h1>
          <p className="mx-auto max-w-3xl text-lg font-medium leading-relaxed text-slate-600">
            Quick plain-English help for common South African codes, errors and service issues. Use these guides for mobile data, APN settings, USSD checks, prepaid electricity meters, decoder errors and LTE router problems, then confirm account-specific issues with the official provider.
          </p>
        </header>

        <section className="mb-12 grid gap-5 md:grid-cols-3">
          <article className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-3 text-xl font-black tracking-tight">What This Section Is For</h2>
            <p className="text-sm font-medium leading-relaxed text-slate-600">
              DataCost Fixes is for the moment when you know the symptom but not the next safe step: an APN that looks wrong, a decoder code, a prepaid meter message, disappearing airtime, or a router that says connected with no internet.
            </p>
          </article>
          <article className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-3 text-xl font-black tracking-tight">How to Use It</h2>
            <p className="text-sm font-medium leading-relaxed text-slate-600">
              Start with the closest page, try the quick checks first, then stop and contact the official provider when the issue involves billing, activation, meter status, account records or personal information.
            </p>
          </article>
          <article className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="mb-3 text-xl font-black tracking-tight">What We Avoid</h2>
            <p className="text-sm font-medium leading-relaxed text-slate-600">
              We do not invent support numbers, promise reversals, give unsafe meter advice, or pretend to be Vodacom, MTN, Telkom, Cell C, Rain, Eskom, municipalities, DStv or Openview.
            </p>
          </article>
        </section>

        <section className="mb-12 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-4 text-2xl font-black tracking-tight">Start Here</h2>
          <div className="grid gap-4 md:grid-cols-5">
            {fixClusters.map((cluster) => (
              <a
                key={cluster.id}
                href={`#${cluster.id}`}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm font-black text-slate-700 transition-colors hover:border-[#1b6d24] hover:text-[#1b6d24]"
              >
                {cluster.label}
              </a>
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-3xl border border-[#a0f399]/40 bg-[#f3fff4] p-6 shadow-sm md:p-8">
          <div className="mb-5 max-w-3xl">
            <p className="mb-2 text-[10px] font-black uppercase tracking-widest text-[#1b6d24]">Common entry points</p>
            <h2 className="text-2xl font-black tracking-tight text-[#031636]">High-priority troubleshooting paths</h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-slate-700">
              Start with these high-demand router, mobile-data, subscription, prepaid meter and decoder troubleshooting guides.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {priorityFixPaths.map((link) => (
              <Link key={link.href} to={link.href} className="group rounded-2xl border border-white bg-white p-5 shadow-sm transition-colors hover:border-[#1b6d24]">
                <h3 className="mb-2 font-black leading-tight text-[#031636] group-hover:text-[#1b6d24]">{link.label}</h3>
                <p className="text-sm font-medium leading-relaxed text-slate-600">{link.note}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-5 text-xl font-black tracking-tight">Useful DataCost Links</h2>
          <div className="grid gap-4 md:grid-cols-5">
            {hubRelatedLinks.map((link) => (
              <Link key={link.href} to={link.href} className="rounded-2xl border border-slate-100 bg-white p-4 text-sm font-bold text-slate-700 shadow-sm hover:border-[#a0f399] hover:text-[#1b6d24]">
                {link.label}
              </Link>
            ))}
          </div>
        </section>

        {fixClusters.map((cluster) => {
          const pages = getFixPagesByCluster(cluster.id);
          return (
            <section key={cluster.id} id={cluster.id} className="mb-16 scroll-mt-24">
              <div className="mb-6">
                <h2 className="mb-2 text-2xl font-black tracking-tight md:text-3xl">{cluster.title}</h2>
                <p className="max-w-3xl text-sm font-medium leading-relaxed text-slate-600">{cluster.description}</p>
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {pages.map((page) => (
                  <FixCard key={page.slug} page={page} />
                ))}
              </div>
            </section>
          );
        })}

        <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 inline-flex items-center gap-2 text-xl font-black tracking-tight">
            <ShieldCheck className="h-5 w-5 text-[#1b6d24]" />
            Safety Reminder
          </h2>
          <p className="text-sm font-medium leading-relaxed text-slate-600">
            DataCost is not the provider. These are general troubleshooting guides. Always confirm billing, account, token, activation and service-specific issues with official support. Do not share OTPs, banking passwords, card details, PINs or identity documents with unofficial support channels.
          </p>
        </section>
      </main>

      <Footer onScrollTo={onScrollTo} onNavigateTo={onNavigate} />
      <MobileNav onScrollTo={onScrollTo} activeSection="fix-problem" />
    </div>
  );
};

export const FixDetailPage: React.FC<FixDetailPageProps> = ({ onNavigate, onScrollTo, slug }) => {
  const page = getFixPage(slug);

  if (!page) {
    return <NotFoundPage onNavigate={onNavigate} onScrollTo={onScrollTo} />;
  }

  const routePath = getFixPath(page.slug);
  const canonicalUrl = toCanonicalUrl(routePath);
  const datePublishedIso = page.publishedIso || getDefaultPublishedIso();
  const isSecurity = page.cluster === 'sim-security';
  const dateModifiedIso = getRouteModifiedIso(routePath);
  const lastReviewed = formatIsoForDisplay(dateModifiedIso);
  const shouldNoindex = isNoindexRoute(routePath);
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Fixes', href: '/fix/' },
    { label: page.title, href: routePath }
  ];
  const relatedFixPages = page.relatedFixSlugs.map((relatedSlug) => getFixPage(relatedSlug)).filter(Boolean) as FixPage[];
  const relatedDataCostLinks = uniqueLinks([{ label: 'DataCost Fixes hub', href: '/fix/' }, ...page.relatedDataCostLinks]).slice(0, 8);
  const isGlobalGuide = page.scope === 'global';

  return (
    <div className="min-h-screen bg-mesh text-[#1a1c1c] font-sans pb-24">
      <Helmet>
        <title>{page.seoTitle}</title>
        <meta name="description" content={page.metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={SITE_PRODUCT_NAME} />
        <meta property="og:title" content={page.seoTitle} />
        <meta property="og:description" content={page.metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE_URL} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={page.seoTitle} />
        <meta name="twitter:description" content={page.metaDescription} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE_URL} />
        {shouldNoindex && <meta name="robots" content="noindex,follow" />}
        {!shouldNoindex && <script type="application/ld+json">{JSON.stringify(buildArticleSchema(page, canonicalUrl, datePublishedIso, dateModifiedIso))}</script>}
        {!shouldNoindex && <script type="application/ld+json">{JSON.stringify(buildHowToSchema(page, canonicalUrl))}</script>}
        <script type="application/ld+json">{JSON.stringify(buildBreadcrumbSchema(breadcrumbItems))}</script>
        {!shouldNoindex && <script type="application/ld+json">{JSON.stringify(buildFaqSchema(page))}</script>}
      </Helmet>

      <Header onScrollTo={onScrollTo} activeSection="fix-problem" />

      <main className="mx-auto max-w-4xl px-4 py-10 md:py-12">
        <Breadcrumbs items={breadcrumbItems} />

        <header className="mb-10">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#a0f399]/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#1b6d24]">
              {fixClusterLabelById[page.cluster]}
            </span>
            {page.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="rounded-full bg-white px-3 py-1 text-[10px] font-bold text-slate-500 shadow-sm">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mb-5 text-4xl font-black leading-[0.95] tracking-tighter md:text-6xl">{page.h1}</h1>
          <p className="text-lg font-medium leading-relaxed text-slate-600">{page.summary}</p>
        </header>

        {simSwapWarningFixSlugs.includes(page.slug) && (
          <aside aria-labelledby="sim-swap-warning" className="mb-10 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
            <h2 id="sim-swap-warning" className="mb-2 text-lg font-black">Suddenly lost calls or SMS?</h2>
            <p className="mb-3 text-sm font-medium leading-relaxed">Signal loss alone does not prove fraud. If calls or SMS stop unexpectedly, or you receive a SIM-swap or number-port notice you did not request, contact your mobile provider immediately. If you suspect fraud, contact your bank too; do not delay those calls while changing APN settings or restarting the phone.</p>
            <Link to="/fix/sim-swap-fraud-south-africa/" className="inline-flex min-h-[44px] items-center font-bold underline underline-offset-4">Suspected SIM-swap fraud: what to do now</Link>
          </aside>
        )}

        {page.adminUrl && (
          <section className="mb-10 border-y border-slate-200 bg-white py-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="mb-2 text-xl font-black tracking-tight text-[#031636]">Open the 192.168.8.1 router login page</h2>
                <p className="max-w-2xl text-sm font-medium leading-relaxed text-slate-600">
                  This opens a private address on your local network. It works only while you are connected to a router that uses 192.168.8.1.
                </p>
              </div>
              <a
                href={page.adminUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-shrink-0 items-center justify-center gap-2 rounded-lg bg-[#031636] px-5 text-sm font-black text-white hover:bg-[#1b6d24]"
              >
                Open 192.168.8.1
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </section>
        )}

        <PageSection title="Quick Answer">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ['Meaning', page.quickAnswer.meaning],
              [isSecurity ? 'Check before assuming fraud' : 'Most likely cause', page.quickAnswer.likelyCause],
              [isSecurity ? 'Act now' : 'First thing to try', page.quickAnswer.firstThingToTry],
              ['Contact', page.quickAnswer.contact]
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-slate-50 p-4">
                <div className="mb-2 text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</div>
                <p className="text-sm font-medium leading-relaxed text-slate-700">{value}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <TrustPanel
          lastReviewed={lastReviewed}
          sources={page.sourceSummary || 'General consumer troubleshooting patterns, DataCost internal guide links, public provider self-service concepts, and South African prepaid user needs.'}
          className="mb-10"
        />

        <PageSection title={isSecurity ? 'What the warning signs mean' : 'What It Usually Means'}>
          <BulletList items={page.sections.meaning} />
        </PageSection>

        <PageSection title={isSecurity ? 'Act immediately' : 'What to Try First'}>
          <BulletList items={page.sections.tryFirst} />
        </PageSection>

        <PageSection title={isSecurity ? 'Recovery and follow-up' : 'Step-by-Step Fix'} dark>
          <ol className="space-y-3 pl-5 text-sm font-medium leading-relaxed text-slate-200 list-decimal">
            {page.sections.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </PageSection>

        <PageSection title={isSecurity ? 'Reporting and complaints' : 'When to Contact the Provider'}>
          <BulletList items={page.sections.whenToContact} />
        </PageSection>

        <PageSection title={isSecurity ? 'Avoid scams and reduce future risk' : 'What Not to Do'}>
          <div className="mb-4 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm font-medium leading-relaxed text-red-900">
            <TriangleAlert className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
            <p>DataCost is not the provider. Do not share OTPs, banking passwords, card details, PINs or personal identity documents with unofficial support channels.</p>
          </div>
          <BulletList items={page.sections.whatNotToDo} />
        </PageSection>

        {page.officialSources && page.officialSources.length > 0 && (
          <PageSection title="Official Sources">
            <div className="grid gap-3">
              {page.officialSources.map((source) => (
                <a
                  key={source.href}
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm font-bold text-slate-700 hover:border-[#a0f399] hover:text-[#1b6d24]"
                >
                  {source.label}
                  <ExternalLink className="h-4 w-4 flex-shrink-0" />
                </a>
              ))}
            </div>
          </PageSection>
        )}

        <PageSection title="Related DataCost Guides">
          <div className="grid gap-3 md:grid-cols-2">
            {relatedDataCostLinks.map((link) => (
              <Link key={link.href} to={link.href} className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm font-bold text-slate-700 hover:border-[#a0f399] hover:text-[#1b6d24]">
                {link.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </PageSection>

        {relatedFixPages.length > 0 && (
          <PageSection title="Related Fix Pages">
            <div className="grid gap-4 md:grid-cols-2">
              {relatedFixPages.slice(0, 5).map((relatedPage) => (
                <Link key={relatedPage.slug} to={getFixPath(relatedPage.slug)} className="rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:border-[#a0f399]">
                  <div className="mb-2 text-xs font-black uppercase tracking-widest text-[#1b6d24]">{fixClusterLabelById[relatedPage.cluster]}</div>
                  <h3 className="font-black leading-tight text-[#031636]">{relatedPage.title}</h3>
                </Link>
              ))}
            </div>
          </PageSection>
        )}

        <section id="faq" className="mb-10">
          <h2 className="mb-5 text-2xl font-black tracking-tight">FAQs</h2>
          <div className="space-y-4">
            {page.faqs.map((faq) => (
              <article key={faq.question} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <h3 className="mb-2 font-black text-slate-900">{faq.question}</h3>
                <p className="text-sm font-medium leading-relaxed text-slate-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-10 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="mb-3 inline-flex items-center gap-2 text-xl font-black tracking-tight">
            <Info className="h-5 w-5 text-[#1b6d24]" />
            Official Support Reminder
          </h2>
          <p className="text-sm font-medium leading-relaxed text-slate-600">
            {isSecurity
              ? 'DataCost cannot block a SIM, stop a number port, freeze banking access or recover an account. Contact your bank and mobile provider directly through their verified official channels.'
              : isGlobalGuide
              ? 'This is an independent global troubleshooting guide. Router addresses, passwords and menus vary by model and carrier, so confirm device-specific details on the nameplate and through official Huawei or operator support.'
              : 'This is a general troubleshooting guide for South African consumers. Always confirm billing, payment, activation, meter, token, subscription and account-specific issues with the official provider.'}
          </p>
        </section>

        <AuthorReviewBlock
          lastReviewed={lastReviewed}
          trustSummary={isSecurity
            ? 'Independent consumer guidance based on official ICASA, bank, government and account-security sources. Only your provider, bank or account service can perform recovery actions.'
            : isGlobalGuide
            ? 'Written as independent router help using official Huawei global support guidance. Model-specific passwords, carrier customisation and account actions should be confirmed through the device label or official support.'
            : 'Written as independent consumer help for South African mobile, electricity, decoder and router problems. Provider-specific account actions should be confirmed through official support.'}
          className="mb-12"
        />

        <Link to="/fix/" className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#031636] px-5 text-sm font-black text-white hover:bg-[#1b6d24]">
          <CheckCircle2 className="h-4 w-4" />
          Back to DataCost Fixes
        </Link>
      </main>

      <Footer onScrollTo={onScrollTo} onNavigateTo={onNavigate} />
      <MobileNav onScrollTo={onScrollTo} activeSection="fix-problem" />
    </div>
  );
};
