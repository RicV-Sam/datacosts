import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Clock, Tag, Info, ChevronRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { Guide, Bundle, GuideResourceLink, NavigateFunction } from '../types';
import { bundles } from '../data';
import { getBundleSourceSummary, MANUAL_PRICE_CHECK_NOTE } from '../utils/bundleSource';
import { useNavigate } from 'react-router-dom';
import { formatIsoForDisplay, getDefaultPublishedIso, getGuideModifiedIso } from '../seo/contentDates';
import {
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_URL,
  DEFAULT_OG_IMAGE_WIDTH,
  SITE_BRAND_NAME,
  SITE_EDITOR_BIO,
  SITE_EDITOR_NAME,
  SITE_EDITOR_ROLE,
  SITE_LOGO_URL,
  SITE_PRODUCT_NAME,
  SITE_URL,
  toCanonicalUrl
} from '../seo/siteConstants';
import { TrustPanel } from './TrustPanel';
import { AuthorReviewBlock } from './AuthorReviewBlock';
import { Footer } from './Footer';
import { isNoindexRoute } from '../config/routeCatalog';

interface GuidePageProps {
  guide: Guide;
  onBack: () => void;
  onNavigate: NavigateFunction;
  onScrollTo: (id: string) => void;
  onNavigateToGuide: (slug: string) => void;
  allGuides: Guide[];
}

interface RelatedLink extends GuideResourceLink {
  action: 'guide' | 'route';
}

const GUIDE_RELATED_LINKS: Record<string, RelatedLink[]> = {
  'cheapest-1gb-data-south-africa': [
    { href: '/guides/cheapest-10gb-data-south-africa/', label: 'Cheapest 10GB Data', description: 'See the next-volume benchmark.', action: 'guide', slug: 'cheapest-10gb-data-south-africa' },
    { href: '/guides/cheapest-unlimited-data-south-africa/', label: 'Cheapest Unlimited Data', description: 'Compare heavy-usage options.', action: 'guide', slug: 'cheapest-unlimited-data-south-africa' },
    { href: '/guides/cheapest-whatsapp-bundles-south-africa/', label: 'Cheapest WhatsApp Bundles', description: 'Social-bundle comparison.', action: 'guide', slug: 'cheapest-whatsapp-bundles-south-africa' },
    { href: '/network/mtn/', label: 'MTN Network Hub', description: 'Operator-level pricing context.', action: 'route' },
    { href: '/network/vodacom/', label: 'Vodacom Network Hub', description: 'Coverage-first pricing context.', action: 'route' },
    { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Prevent expiry surprises.', action: 'guide', slug: 'how-to-check-data-balance' }
  ],
  'cheapest-10gb-data-south-africa': [
    { href: '/guides/cheapest-1gb-data-south-africa/', label: 'Cheapest 1GB Data', description: 'Low-volume benchmark.', action: 'guide', slug: 'cheapest-1gb-data-south-africa' },
    { href: '/guides/best-monthly-data-deals-south-africa/', label: 'Best Monthly Data Deals', description: '30-day value benchmark.', action: 'guide', slug: 'best-monthly-data-deals-south-africa' },
    { href: '/network/telkom/monthly-data/', label: 'Telkom Monthly Data', description: 'Budget-led monthly options.', action: 'route' },
    { href: '/network/mtn/monthly-data/', label: 'MTN Monthly Data', description: 'All-round monthly options.', action: 'route' },
    { href: '/network/vodacom/monthly-data/', label: 'Vodacom Monthly Data', description: 'Coverage-led monthly options.', action: 'route' },
    { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Track mid-cycle usage.', action: 'guide', slug: 'how-to-check-data-balance' }
  ],
  'cheapest-whatsapp-bundles-south-africa': [
    { href: '/guides/convert-airtime-to-data-south-africa/', label: 'Convert Airtime to Data', description: 'Buy bundles before OOB rates apply.', action: 'guide', slug: 'convert-airtime-to-data-south-africa' },
    { href: '/guides/why-is-my-data-finishing-so-fast/', label: 'Why Data Finishes Fast', description: 'Reduce background data drain.', action: 'guide', slug: 'why-is-my-data-finishing-so-fast' },
    { href: '/network/vodacom/', label: 'Vodacom Network Hub', description: 'Compare social vs anytime value.', action: 'route' },
    { href: '/network/mtn/', label: 'MTN Network Hub', description: 'Compare promos and social options.', action: 'route' },
    { href: '/network/cell-c/', label: 'Cell C Network Hub', description: 'Promo-led social alternatives.', action: 'route' },
    { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Avoid airtime leakage.', action: 'guide', slug: 'how-to-check-data-balance' }
  ],
  'why-is-my-data-finishing-so-fast': [
    { href: '/guides/why-does-my-data-finish-so-fast-south-africa/', label: 'Why Data Finishes Fast (Full Guide)', description: 'Comprehensive causes, checks, and fixes.', action: 'guide', slug: 'why-does-my-data-finish-so-fast-south-africa' },
    { href: '/guides/airtime-data-saving-tips-south-africa/', label: '15 Airtime & Data Saving Tips', description: 'Complete consumer checklist for lower spend.', action: 'guide', slug: 'airtime-data-saving-tips-south-africa' },
    { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Track usage before bundles run out.', action: 'guide', slug: 'how-to-check-data-balance' },
    { href: '/guides/convert-airtime-to-data-south-africa/', label: 'Convert Airtime to Data', description: 'Avoid expensive raw-airtime browsing.', action: 'guide', slug: 'convert-airtime-to-data-south-africa' },
    { href: '/guides/cheapest-data-south-africa/', label: 'Cheapest Data in South Africa', description: 'Compare better-value alternatives.', action: 'route' },
    { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'Save balance and buy shortcuts.', action: 'route' }
  ],
  'why-does-my-data-finish-so-fast-south-africa': [
    { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Airtime Disappears', description: 'Check related airtime and out-of-bundle issues.', action: 'guide', slug: 'why-is-my-airtime-disappearing-south-africa' },
    { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'How to Stop WASP / VAS Charges', description: 'Rule out recurring subscription deductions.', action: 'guide', slug: 'stop-wasp-subscriptions-south-africa' },
    { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Track where usage goes week by week.', action: 'guide', slug: 'how-to-check-data-balance' },
    { href: '/guides/cheapest-data-south-africa/', label: 'Cheapest Data in South Africa', description: 'Compare lower-cost bundle options.', action: 'route' },
    { href: '/best-data-deals-south-africa/', label: 'Best Data Deals', description: 'Find stronger promo and value options.', action: 'guide', slug: 'best-data-deals-south-africa' },
    { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'Fast balance and buy shortcuts.', action: 'route' }
  ],
  'why-is-my-airtime-disappearing-south-africa': [
    { href: '/guides/why-does-my-data-finish-so-fast-south-africa/', label: 'Why Data Finishes Fast', description: 'Diagnose the main mobile-data drain causes.', action: 'guide', slug: 'why-does-my-data-finish-so-fast-south-africa' },
    { href: '/guides/airtime-data-saving-tips-south-africa/', label: '15 Airtime & Data Saving Tips', description: 'Reduce repeat airtime loss with daily habits.', action: 'guide', slug: 'airtime-data-saving-tips-south-africa' },
    { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Verify balances before usage spikes.', action: 'guide', slug: 'how-to-check-data-balance' },
    { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'How to Stop WASP / VAS Charges', description: 'Understand and diagnose recurring subscription deductions.', action: 'guide', slug: 'stop-wasp-subscriptions-south-africa' },
    { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'Stop WASP Subscriptions', description: 'Check and stop unwanted premium deductions.', action: 'route' },
    { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'Find quick codes for balance and bundle actions.', action: 'route' },
    { href: '/guides/cheapest-data-south-africa/', label: 'Cheapest Data in South Africa', description: 'Switch to better-value bundle options.', action: 'route' }
  ],
  'how-to-stop-wasp-vas-charges-south-africa': [
    { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'Stop WASP Subscriptions (Step-by-Step)', description: 'Use the full network-by-network cancellation workflow.', action: 'route' },
    { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Airtime Disappears', description: 'Diagnose broader airtime drain patterns.', action: 'guide', slug: 'why-is-my-airtime-disappearing-south-africa' },
    { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'Quick access to balance and self-service codes.', action: 'route' },
    { href: '/save-ussd-codes/', label: 'Save USSD Codes', description: 'Keep key troubleshooting codes ready.', action: 'route' },
    { href: '/network/', label: 'Network Comparison Hub', description: 'View network context and support pages.', action: 'route' },
    { href: '/methodology/', label: 'Methodology', description: 'See how DataCost structures telecom guidance.', action: 'route' }
  ],
  'convert-airtime-to-data-south-africa': [
    { href: '/guides/airtime-or-data-south-africa/', label: 'Should I Buy Airtime or Data?', description: 'Choose the right starting balance or bundle for your usage.', action: 'route' },
    { href: '/guides/airtime-data-saving-tips-south-africa/', label: 'Airtime & Data Saving Tips', description: 'Reduce airtime waste with practical habits.', action: 'guide', slug: 'airtime-data-saving-tips-south-africa' },
    { href: '/guides/how-to-buy-data-vodacom/', label: 'How to Buy Vodacom Data', description: 'Operator-specific buy path.', action: 'guide', slug: 'how-to-buy-data-vodacom' },
    { href: '/guides/how-to-buy-data-mtn/', label: 'How to Buy MTN Data', description: 'Operator-specific buy path.', action: 'guide', slug: 'how-to-buy-data-mtn' },
    { href: '/guides/how-to-buy-data-telkom/', label: 'How to Buy Telkom Data', description: 'Operator-specific buy path.', action: 'guide', slug: 'how-to-buy-data-telkom' },
    { href: '/guides/how-to-buy-data-cell-c/', label: 'How to Buy Cell C Data', description: 'Operator-specific buy path.', action: 'guide', slug: 'how-to-buy-data-cell-c' },
    { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Confirm active balance before buying.', action: 'guide', slug: 'how-to-check-data-balance' }
  ],
  'out-of-bundle-data-costs-south-africa': [
    { href: '/guides/airtime-or-data-south-africa/', label: 'Should I Buy Airtime or Data?', description: 'Choose a safer default before topping up.', action: 'route' },
    { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Airtime Disappears', description: 'Diagnose unexpected deductions and usage.', action: 'guide', slug: 'why-is-my-airtime-disappearing-south-africa' },
    { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'Stop WASP Subscriptions', description: 'Check recurring services separately from data usage.', action: 'route' }
  ],
  'how-to-check-data-balance': [
    { href: '/guides/airtime-data-saving-tips-south-africa/', label: 'Airtime & Data Saving Tips', description: 'Full consumer playbook to reduce telecom spend.', action: 'guide', slug: 'airtime-data-saving-tips-south-africa' },
    { href: '/guides/how-to-check-mtn-data-balance/', label: 'How to Check MTN Data Balance', description: 'MTN-specific USSD and app workflow.', action: 'guide', slug: 'how-to-check-mtn-data-balance' },
    { href: '/data-problems/how-to-check-data-balance-vodacom-ussd/', label: 'How to Check Vodacom Data Balance', description: 'Vodacom-specific USSD workflow.', action: 'route' },
    { href: '/guides/how-to-buy-data-vodacom/', label: 'How to Buy Vodacom Data', description: 'Next action after balance checks.', action: 'guide', slug: 'how-to-buy-data-vodacom' },
    { href: '/guides/how-to-buy-data-mtn/', label: 'How to Buy MTN Data', description: 'Next action after balance checks.', action: 'guide', slug: 'how-to-buy-data-mtn' },
    { href: '/guides/why-is-my-data-finishing-so-fast/', label: 'Why Data Finishes Fast', description: 'Fix rapid usage drain.', action: 'guide', slug: 'why-is-my-data-finishing-so-fast' }
  ],
  'how-to-check-mtn-data-balance': [
    { href: '/guides/how-to-check-data-balance/', label: 'Check Data Balance on All Networks', description: 'Compare balance routes across SA networks.', action: 'guide', slug: 'how-to-check-data-balance' },
    { href: '/guides/how-to-check-mtn-airtime-balance/', label: 'How to Check MTN Airtime Balance', description: 'Confirm airtime before out-of-bundle use.', action: 'guide', slug: 'how-to-check-mtn-airtime-balance' },
    { href: '/mtn-ussd-codes/', label: 'MTN USSD Codes', description: 'Open all MTN USSD shortcuts.', action: 'route' },
    { href: '/network/mtn/', label: 'MTN Network Page', description: 'Review MTN bundle and network context.', action: 'route' },
    { href: '/network/mtn/monthly-data/', label: 'MTN Monthly Data', description: 'Compare longer-validity MTN bundles.', action: 'route' },
    { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Airtime Disappears', description: 'Diagnose balance drops after data runs out.', action: 'guide', slug: 'why-is-my-airtime-disappearing-south-africa' }
  ],
  'how-to-check-mtn-airtime-balance': [
    { href: '/guides/how-to-check-mtn-data-balance/', label: 'How to Check MTN Data Balance', description: 'Rule out out-of-bundle usage.', action: 'guide', slug: 'how-to-check-mtn-data-balance' },
    { href: '/mtn-ussd-codes/', label: 'MTN USSD Codes', description: 'Open all MTN balance and account shortcuts.', action: 'route' },
    { href: '/network/mtn/', label: 'MTN Network Page', description: 'Review MTN pricing and account context.', action: 'route' },
    { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Airtime Disappears', description: 'Find common airtime deduction causes.', action: 'guide', slug: 'why-is-my-airtime-disappearing-south-africa' },
    { href: '/guides/how-to-check-subscriptions-on-mtn/', label: 'How to Check Subscriptions on MTN', description: 'Check recurring services that may use airtime.', action: 'guide', slug: 'how-to-check-subscriptions-on-mtn' },
    { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'Compare balance shortcuts across networks.', action: 'route' }
  ],
  'how-to-check-vodacom-airtime-balance': [
    { href: '/data-problems/how-to-check-data-balance-vodacom-ussd/', label: 'How to Check Vodacom Data Balance', description: 'Rule out out-of-bundle usage.', action: 'route' },
    { href: '/vodacom-ussd-codes/', label: 'Vodacom USSD Codes', description: 'Open all Vodacom balance and account shortcuts.', action: 'route' },
    { href: '/network/vodacom/', label: 'Vodacom Network Page', description: 'Review Vodacom pricing and account context.', action: 'route' },
    { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Airtime Disappears', description: 'Find common airtime deduction causes.', action: 'guide', slug: 'why-is-my-airtime-disappearing-south-africa' },
    { href: '/guides/how-to-check-subscriptions-on-vodacom/', label: 'How to Check Subscriptions on Vodacom', description: 'Check recurring services that may use airtime.', action: 'guide', slug: 'how-to-check-subscriptions-on-vodacom' },
    { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'Compare balance shortcuts across networks.', action: 'route' }
  ],
  'airtime-data-saving-tips-south-africa': [
    { href: '/guides/cheapest-data-south-africa/', label: 'Cheapest Data in South Africa', description: 'Compare market-wide prepaid prices.', action: 'route' },
    { href: '/best-data-deals-south-africa/', label: 'Best Data Deals in South Africa', description: 'Find promo-led value bundles.', action: 'guide', slug: 'best-data-deals-south-africa' },
    { href: '/guides/prepaid-vs-contract-south-africa/', label: 'Prepaid vs Contract South Africa', description: 'Choose a lower-risk billing model.', action: 'guide', slug: 'prepaid-vs-contract-south-africa' },
    { href: '/guides/vodacom-vs-mtn-data-prices/', label: 'Vodacom vs MTN Data Prices', description: 'Compare pricing between major networks.', action: 'route' },
    { href: '/ussd-codes-south-africa/', label: 'South Africa USSD Codes', description: 'Save buy and balance short codes.', action: 'route' },
    { href: '/methodology/', label: 'Methodology', description: 'See how DataCost compares prices.', action: 'route' }
  ]
};

function toIndexableResourceLink(item: GuideResourceLink): GuideResourceLink {
  if (!item.href.startsWith('/')) return item;

  const networkFacetMatch = item.href.match(/^\/network\/([^/]+)\/[^/]+\/$/);
  if (networkFacetMatch && isNoindexRoute(item.href)) {
    return {
      ...item,
      href: `/network/${networkFacetMatch[1]}/`,
      label: item.label.replace(/monthly data|night data|cheapest 1gb/i, 'network page'),
      description: 'Use the full parent network page for broader bundle context.',
      action: 'route',
      slug: undefined
    };
  }

  if (isNoindexRoute(item.href)) {
    return {
      ...item,
      href: '/guides/cheapest-data-south-africa/',
      label: 'Cheapest Data in South Africa',
      description: 'Use the main comparison page for broader, indexable bundle context.',
      action: 'route',
      slug: undefined
    };
  }

  return item;
}

function dedupeResourceLinks(items: GuideResourceLink[]): GuideResourceLink[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.href)) return false;
    seen.add(item.href);
    return true;
  });
}

const CANONICAL_GUIDE_PATH_OVERRIDES: Record<string, string> = {
  'best-data-deals-south-africa': '/best-data-deals-south-africa/',
  'how-to-stop-wasp-vas-charges-south-africa': '/guides/stop-wasp-subscriptions-south-africa/'
};

export const GuidePage: React.FC<GuidePageProps> = ({
  guide,
  onBack,
  onNavigate,
  onScrollTo,
  onNavigateToGuide,
  allGuides
}) => {
  const navigate = useNavigate();
  const dateModifiedIso = getGuideModifiedIso(guide.slug);
  const datePublishedIso = guide.publishedAt ? `${guide.publishedAt}T00:00:00.000Z` : getDefaultPublishedIso();
  const lastUpdatedLabel = formatIsoForDisplay(dateModifiedIso);
  const reviewDueDateLabel = guide.reviewDueDate
    ? formatIsoForDisplay(`${guide.reviewDueDate}T00:00:00.000Z`)
    : undefined;
  const canonicalUrl = toCanonicalUrl(CANONICAL_GUIDE_PATH_OVERRIDES[guide.slug] || `/guides/${guide.slug}/`);
  const pageTitle = guide.title;
  const showPriorityInternalLinks = guide.slug === 'why-is-my-data-finishing-so-fast' || guide.slug === 'how-to-check-data-balance';
  const showNetworkDisappearingAdLayout =
    guide.slug === 'why-is-my-data-disappearing-vodacom' || guide.slug === 'why-is-my-data-disappearing-mtn';

  const rawRelatedLinks: RelatedLink[] = GUIDE_RELATED_LINKS[guide.slug] || allGuides
    .filter((g) => g.slug !== guide.slug)
    .slice(0, 6)
    .map((g) => ({
      href: CANONICAL_GUIDE_PATH_OVERRIDES[g.slug] || `/guides/${g.slug}/`,
      label: g.h1,
      description: 'Read the full guide.',
      action: 'guide' as const,
      slug: g.slug
    }));
  const relatedLinks = dedupeResourceLinks(rawRelatedLinks.map(toIndexableResourceLink));
  const nextStepLinks = dedupeResourceLinks((guide.nextSteps ?? []).map(toIndexableResourceLink));

  const navigateToResource = (item: GuideResourceLink) => {
    if (/^https?:\/\//i.test(item.href)) {
      window.location.assign(item.href);
      return;
    }

    if (item.action === 'guide' && item.slug) {
      onNavigateToGuide(item.slug);
      return;
    }
    navigate(item.href);
  };

  const filteredBundles = React.useMemo(() => {
    let result = [...bundles];
    if (guide.comparisonType === '1gb') {
      result = result.filter((b) => b.volume === '1GB' || b.name.includes('1GB'));
      result.sort((a, b) => a.price - b.price);
    } else if (guide.comparisonType === 'night') {
      result = result.filter((b) => b.nightData !== undefined || b.name.toLowerCase().includes('night'));
      result.sort((a, b) => (a.costPerGb || 0) - (b.costPerGb || 0));
    } else if (guide.comparisonType === 'best-value') {
      result.sort((a, b) => (a.costPerGb || 0) - (b.costPerGb || 0));
      result = result.slice(0, 5);
    }
    return result;
  }, [guide.comparisonType]);
  const hasManualRequiredRows = filteredBundles.some((bundle) => bundle.sourceConfidence === 'manual_required');

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: guide.h1,
    description: guide.metaDescription,
    url: canonicalUrl,
    datePublished: datePublishedIso,
    dateModified: dateModifiedIso,
    citation: guide.officialSources?.map((source) => source.href),
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_PRODUCT_NAME,
      url: SITE_URL
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: toCanonicalUrl('/guides/') },
      { '@type': 'ListItem', position: 3, name: guide.h1, item: canonicalUrl }
    ]
  };

  const jsonLd = {
    '@context': 'https://schema.org/',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.h1,
        description: guide.metaDescription,
        url: canonicalUrl,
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
        image: DEFAULT_OG_IMAGE_URL,
        datePublished: datePublishedIso,
        dateModified: dateModifiedIso,
        citation: guide.officialSources?.map((source) => source.href),
        publisher: {
          '@type': 'Organization',
          name: SITE_BRAND_NAME,
          url: SITE_URL,
          logo: {
            '@type': 'ImageObject',
            url: SITE_LOGO_URL
          }
        }
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer
          }
        }))
      }
    ]
  };

  return (
    <div className={`min-h-screen text-[#1a1c1c] font-sans pb-24 ${guide.slug === 'vodacom-prepaid-esim-setup' ? 'bg-[#f5f8f7] google-anno-skip' : 'bg-mesh'}`}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={guide.metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={SITE_PRODUCT_NAME} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={guide.metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE_URL} />
        <meta property="og:image:width" content={String(DEFAULT_OG_IMAGE_WIDTH)} />
        <meta property="og:image:height" content={String(DEFAULT_OG_IMAGE_HEIGHT)} />
        <meta property="og:image:alt" content={DEFAULT_OG_IMAGE_ALT} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={guide.metaDescription} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE_URL} />
        <meta name="twitter:image:alt" content={DEFAULT_OG_IMAGE_ALT} />
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="/" onClick={(e) => { e.preventDefault(); onBack(); }} className="flex min-h-[44px] items-center gap-2 text-sm font-black uppercase tracking-widest text-slate-600 hover:text-[#1b6d24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b6d24] transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </a>
          <div className="hidden max-w-[60%] truncate text-right text-[10px] font-black uppercase tracking-widest text-slate-400 sm:block">
            Guide / {guide.slug.replace(/-/g, ' ')}
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-10 [&>h1]:mb-8 [&>h1]:leading-[1] md:mb-12 md:[&>h1]:mb-6 md:[&>h1]:leading-[0.9]">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#a0f399]/20 text-[#217128] rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-[#a0f399]/30">
            <Clock className="w-3 h-3" />
            Updated {lastUpdatedLabel}
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-[0.9]">{guide.h1}</h1>          <p className="text-xl text-slate-600 font-medium leading-relaxed">{guide.intro}</p>
        </header>

        <TrustPanel
          lastReviewed={guide.lastReviewedAt ? formatIsoForDisplay(`${guide.lastReviewedAt}T00:00:00.000Z`) : lastUpdatedLabel}
          reviewDueDate={reviewDueDateLabel}
          sources={guide.sourceSummary}
          className="mb-10"
        />

        {guide.quickSummaryItems && guide.quickSummaryItems.length > 0 && (
          <section className="mb-10 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-black tracking-tighter mb-4">{guide.quickSummaryTitle || 'The Short Version'}</h2>
            <ul className="space-y-3">
              {guide.quickSummaryItems.map((item) => (
                <li key={item} className="text-slate-700 font-medium leading-relaxed flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1b6d24] flex-shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}        {guide.jumpLinks && guide.jumpLinks.length > 0 && (
          <section className="mb-12 bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm">
            <h2 className="text-lg font-black tracking-tight mb-4">{guide.jumpLinksTitle || 'On This Page'}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {guide.jumpLinks.map((jumpLink) => (
                <a
                  key={jumpLink.anchor}
                  href={`#${jumpLink.anchor}`}
                  className="min-h-[44px] rounded-2xl px-4 py-3 bg-slate-50 border border-slate-100 text-sm font-bold text-slate-700 hover:border-[#1b6d24] hover:text-[#1b6d24] transition-colors"
                >
                  {jumpLink.label}
                </a>
              ))}
            </div>
          </section>
        )}

        {guide.comparisonType !== 'all' && filteredBundles.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-black tracking-tighter mb-6 flex items-center gap-2">
              <Tag className="w-6 h-6 text-[#1b6d24]" />
              Latest Data Prices
            </h2>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Network</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Bundle</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Price</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredBundles.map((bundle: Bundle) => {
                      const sourceSummary = getBundleSourceSummary(bundle);

                      return (
                        <tr key={bundle.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4"><span className="font-black text-sm">{bundle.network}</span></td>
                          <td className="px-6 py-4">
                            <div className="text-sm font-bold text-slate-900">{bundle.name}</div>
                            <div className="text-[10px] text-slate-500 font-medium">{bundle.validity}</div>
                            {sourceSummary && <div className="text-[10px] text-slate-500 font-medium">{sourceSummary}</div>}
                          </td>
                          <td className="px-6 py-4"><span className="text-lg font-black">R{bundle.price}</span></td>
                          <td className="px-6 py-4"><span className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 rounded-lg text-[10px] font-black">R{bundle.costPerGb?.toFixed(2)}/GB</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100">
                <p className="text-[10px] text-slate-400 font-medium italic">
                  * Prices are subject to change. Check individual network channels for final offer terms.
                  {hasManualRequiredRows && ` ${MANUAL_PRICE_CHECK_NOTE}`}
                </p>
              </div>
            </div>
          </section>
        )}

        {guide.steps && (
          <section className="mb-16">
            <h2 className="text-2xl font-black tracking-tighter mb-8">{guide.stepsTitle || 'Step-by-Step Guide'}</h2>
            <div className="space-y-6">
              {guide.steps.map((step, index) => (
                <div key={step.id || index} id={step.id} className="flex gap-6 group scroll-mt-32">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#031636] text-white rounded-2xl flex items-center justify-center text-xl font-black shadow-lg group-hover:bg-[#1b6d24] transition-colors">{index + 1}</div>
                  <div className="pt-2">
                    <h3 className="text-xl font-black mb-2 tracking-tight">{step.title}</h3>
                    <p className="text-slate-600 leading-relaxed font-medium">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}        {guide.commonMistakes && guide.commonMistakes.length > 0 && (
          <section id="common-mistakes" className="mb-16 bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-sm scroll-mt-32">
            <h2 className="text-2xl md:text-3xl font-black tracking-tighter mb-8">{guide.commonMistakesTitle || 'Common Mistakes'}</h2>
            <div className="space-y-6">
              {guide.commonMistakes.map((mistake, index) => (
                <div key={mistake.id || index} className="border-b border-slate-100 pb-6 last:border-b-0 last:pb-0">
                  <h3 className="text-lg font-black mb-2 tracking-tight">{mistake.title}</h3>
                  <p className="text-slate-600 font-medium leading-relaxed">{mistake.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {nextStepLinks.length > 0 && (
          <section id="find-cheaper-options" className="mb-16 bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-sm scroll-mt-32">
            <h2 className="text-2xl md:text-3xl font-black tracking-tighter mb-4">{guide.nextStepsTitle || 'Find Cheaper Options'}</h2>
            <p className="text-slate-600 font-medium leading-relaxed mb-8">
              {guide.nextStepsIntro || 'Use these pages to compare current South Africa prices and choose bundles based on your actual usage pattern.'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {nextStepLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToResource(item);
                  }}
                  className="flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:border-[#1b6d24] transition-all group text-left"
                >
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-[#1b6d24] transition-colors">{item.label}</h3>
                    <p className="text-xs text-slate-500 font-medium">{item.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#1b6d24]" />
                </a>
              ))}
            </div>
          </section>
        )}

        {showPriorityInternalLinks && (
          <section className="mb-16 bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-black tracking-tighter mb-4">Useful Related Pages</h2>
            <p className="text-slate-600 font-medium leading-relaxed mb-6">
              For a complete decision path, pair this guide with the <a href="/network/" onClick={(e) => { e.preventDefault(); navigate('/network/'); }} className="text-[#1b6d24] font-bold hover:underline">network comparison hub</a>, our <a href="/ussd-codes-south-africa/" onClick={(e) => { e.preventDefault(); navigate('/ussd-codes-south-africa/'); }} className="text-[#1b6d24] font-bold hover:underline">USSD codes directory</a>, and the <a href="/methodology/" onClick={(e) => { e.preventDefault(); navigate('/methodology/'); }} className="text-[#1b6d24] font-bold hover:underline">methodology page</a>.
            </p>
          </section>
        )}

        {guide.officialSources && guide.officialSources.length > 0 && (
          <section id="review-sources" className="mb-16 border-y border-slate-200 bg-white py-8 md:py-10">
            <div className="mb-6 flex items-start gap-3">
              <ShieldCheck className="mt-1 h-6 w-6 flex-shrink-0 text-[#1b6d24]" />
              <div>
                <h2 className="text-2xl font-black tracking-tighter">How this guide was reviewed</h2>
                <p className="mt-2 max-w-2xl font-medium leading-relaxed text-slate-600">
                  We checked the claims that can change against the primary sources below. Phone menus and
                  operator settings can vary by device, price plan and customer profile, so confirm the final
                  option shown on your own line.
                </p>
              </div>
            </div>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {guide.officialSources.map((source) => (
                <a
                  key={source.href}
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid min-h-[72px] gap-2 py-5 transition-colors hover:text-[#1b6d24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b6d24] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto] md:items-start md:gap-6"
                >
                  <span className="font-black text-slate-900 group-hover:text-[#1b6d24]">{source.label}</span>
                  <span className="text-sm font-medium leading-relaxed text-slate-600">{source.note}</span>
                  <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-[#1b6d24]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        )}

        <section id="faq" className="mb-16 bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-sm scroll-mt-32">
          <h2 className="text-3xl font-black tracking-tighter mb-8">Frequently Asked Questions</h2>
          <div className="space-y-8">
            {guide.faq.map((item, index) => (
              <div key={index} className="border-b border-slate-50 pb-8 last:border-0 last:pb-0">
                <h3 className="text-lg font-black mb-3 flex items-start gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1b6d24] flex-shrink-0" />
                  {item.question}
                </h3>
                <p className="text-slate-600 leading-relaxed font-medium pl-[1.125rem]">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {guide.slug === 'airtime-data-saving-tips-south-africa' && (
          <aside className="mb-16 rounded-3xl border border-slate-100 bg-white p-6" aria-labelledby="everyday-value-story-title">
            <h2 id="everyday-value-story-title" className="text-lg font-bold text-slate-900">Put the bundle price into perspective</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">An example from our Everyday Value SA blog shows how unused night data and expiry can change the cost of the data you actually use.</p>
            <a className="mt-3 inline-block font-bold text-[#1b6d24] hover:underline" href="https://everyday-value-sa.blogspot.com/2026/10/the-cheap-looking-data-bundle-that.html">Read the worked bundle-cost example</a>
          </aside>
        )}

        <section className="mb-16">
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Related Guides / Related Pages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToResource(item);
                }}
                className="flex items-center justify-between p-6 bg-white border border-slate-100 rounded-3xl hover:border-[#1b6d24] transition-all group text-left"
              >
                <div>
                  <h4 className="font-bold text-slate-900 group-hover:text-[#1b6d24] transition-colors">{item.label}</h4>
                  <p className="text-xs text-slate-500 font-medium">{item.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#1b6d24]" />
              </a>
            ))}
          </div>
        </section>

        <AuthorReviewBlock
          lastReviewed={lastUpdatedLabel}
          reviewDueDate={reviewDueDateLabel}
          className="mb-16"
        />

        <section className="mb-16 bg-white border border-slate-100 rounded-2xl p-6 text-sm text-slate-500 flex items-start gap-3 shadow-sm">
          <Info className="w-5 h-5 text-slate-400 mt-0.5" />
          <p className="font-medium">
            <strong>Independent analysis:</strong> We compare publicly listed prepaid prices and bundle terms. Prices may change, so always verify with the operator. Read our{' '}
            <a href="/methodology/" onClick={(e) => { e.preventDefault(); navigate('/methodology/'); }} className="text-[#1b6d24] font-semibold hover:underline">methodology</a>{' '}
            and{' '}
            <a href="/editorial-policy/" onClick={(e) => { e.preventDefault(); navigate('/editorial-policy/'); }} className="text-[#1b6d24] font-semibold hover:underline">editorial policy</a>.
          </p>
        </section>        <section className="bg-[#031636] rounded-[2.5rem] p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#a0f399] blur-[120px] opacity-10 -mr-32 -mt-32"></div>
          <h2 className="text-3xl font-black tracking-tighter mb-4 relative z-10">Stop overpaying for data.</h2>
          <p className="text-slate-400 font-medium mb-8 max-w-xl mx-auto relative z-10">Compare all networks in one place and find the best deals for your needs today.</p>
          <a href="/" onClick={(e) => { e.preventDefault(); onBack(); }} className="inline-block px-8 py-4 bg-[#a0f399] text-[#031636] rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform relative z-10">Compare All Prices</a>
          <p className="mt-6 text-[10px] text-slate-500 font-bold uppercase tracking-widest relative z-10">You will be redirected to our official comparison tool</p>
        </section>
      </main>
      <Footer onScrollTo={onScrollTo} onNavigateTo={onNavigate} />
    </div>
  );
};
