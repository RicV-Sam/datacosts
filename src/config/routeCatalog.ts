import { bundles } from '../data';
import { networkPages } from '../data/networks';
import { guides } from '../data/guides';
import { fixPages, getFixPath } from '../data/fixes';
import { fibreRoutes, noindexFibreRoutes } from '../data/fibre';
import { Bundle } from '../types';
import { SITE_ORIGIN } from '../seo/siteConstants';
import { getRedirectAliasRoutes } from './redirectAliases';
import { getDataProblemRoutesByIndexingStatus } from './dataProblemPublishing';

export const BASE_URL = SITE_ORIGIN;

export type BundleTypeConfig = {
  label: string;
  filter: (bundle: Bundle) => boolean;
  guideSlug?: string;
};

const isDailyBundle = (bundle: Bundle) =>
  bundle.type === 'Daily' ||
  (bundle.validity.toLowerCase().includes('day') &&
    !bundle.validity.toLowerCase().includes('7 day') &&
    !bundle.validity.toLowerCase().includes('30 day'));
const isWeeklyBundle = (bundle: Bundle) =>
  bundle.type === 'Weekly' || bundle.validity.toLowerCase().includes('week') || bundle.validity.toLowerCase().includes('7 day');
const isMonthlyBundle = (bundle: Bundle) =>
  bundle.type === 'Monthly' || bundle.validity.toLowerCase().includes('30 day') || bundle.validity.toLowerCase().includes('month');
const isNightBundle = (bundle: Bundle) =>
  bundle.name.toLowerCase().includes('night') || (bundle.nightData !== undefined && bundle.nightData !== '');
const isSocialBundle = (bundle: Bundle) =>
  bundle.type === 'Social' ||
  bundle.name.toLowerCase().includes('whatsapp') ||
  bundle.name.toLowerCase().includes('social');

export const BUNDLE_TYPE_MAP: Record<string, BundleTypeConfig> = {
  'cheapest-1gb': {
    label: 'Cheapest 1GB',
    filter: (bundle) => bundle.volume === '1GB' && !isNightBundle(bundle) && !isSocialBundle(bundle),
    guideSlug: 'cheapest-1gb-data-south-africa'
  },
  '1gb': {
    label: 'Cheapest 1GB',
    filter: (bundle) => bundle.volume === '1GB' && !isNightBundle(bundle) && !isSocialBundle(bundle),
    guideSlug: 'cheapest-1gb-data-south-africa'
  },
  '2gb': {
    label: '2GB',
    filter: (bundle) => bundle.volume === '2GB'
  },
  '5gb': {
    label: '5GB',
    filter: (bundle) => bundle.volume === '5GB'
  },
  '10gb': {
    label: '10GB',
    filter: (bundle) => bundle.volume === '10GB'
  },
  'daily-data': {
    label: 'Daily',
    filter: (bundle) => isDailyBundle(bundle) && !isNightBundle(bundle) && !isSocialBundle(bundle)
  },
  'weekly-data': {
    label: 'Weekly',
    filter: (bundle) => isWeeklyBundle(bundle) && !isSocialBundle(bundle)
  },
  'monthly-data': {
    label: 'Monthly',
    filter: (bundle) => isMonthlyBundle(bundle) && !isNightBundle(bundle) && !isSocialBundle(bundle)
  },
  'night-data': {
    label: 'Night',
    filter: (bundle) => isNightBundle(bundle),
    guideSlug: 'cheap-night-data-south-africa'
  },
  'social-data': {
    label: 'Social',
    filter: (bundle) => isSocialBundle(bundle)
  }
};

const FILTER_ROUTES: Array<{ network: string; bundleType: string }> = [
  { network: 'vodacom', bundleType: 'cheapest-1gb' },
  { network: 'vodacom', bundleType: 'daily-data' },
  { network: 'vodacom', bundleType: 'weekly-data' },
  { network: 'vodacom', bundleType: 'monthly-data' },
  { network: 'vodacom', bundleType: 'night-data' },
  { network: 'vodacom', bundleType: 'social-data' },
  { network: 'mtn', bundleType: 'cheapest-1gb' },
  { network: 'mtn', bundleType: 'daily-data' },
  { network: 'mtn', bundleType: 'weekly-data' },
  { network: 'mtn', bundleType: 'monthly-data' },
  { network: 'mtn', bundleType: 'night-data' },
  { network: 'mtn', bundleType: 'social-data' },
  { network: 'telkom', bundleType: 'cheapest-1gb' },
  { network: 'telkom', bundleType: 'daily-data' },
  { network: 'telkom', bundleType: 'weekly-data' },
  { network: 'telkom', bundleType: 'monthly-data' },
  { network: 'telkom', bundleType: 'night-data' },
  { network: 'telkom', bundleType: 'social-data' },
  { network: 'cell-c', bundleType: 'cheapest-1gb' },
  { network: 'cell-c', bundleType: 'daily-data' },
  { network: 'cell-c', bundleType: 'weekly-data' },
  { network: 'cell-c', bundleType: 'monthly-data' },
  { network: 'cell-c', bundleType: 'night-data' },
  { network: 'cell-c', bundleType: 'social-data' },
  { network: 'rain', bundleType: 'monthly-data' }
];

const DEEMPHASIZED_SITEMAP_ROUTES = new Set([
  '/guides/how-to-stop-wasp-vas-charges-south-africa/',
  '/guides/how-to-stop-wasp-services-south-africa/'
]);

const SITEMAP_FIX_CLUSTERS = new Set(['mobile-data', 'ussd', 'lte-router', 'sim-security']);

// Keep existing noindex URLs accessible while all matching prices are withheld.
// This list only preserves routes. It does not grant indexing or sitemap inclusion.
const RETAINED_EMPTY_FACET_ROUTES = new Set([
  '/network/vodacom/weekly-data/',
  '/network/mtn/cheapest-1gb/',
  '/network/mtn/monthly-data/'
]);

const ORGANIC_PROTECTED_FACET_ROUTES = new Set([
  '/network/vodacom/cheapest-1gb/',
  '/network/vodacom/monthly-data/',
  '/network/vodacom/night-data/',
  '/network/telkom/monthly-data/'
]);

type NetworkFacetEvidenceGate = {
  network: Bundle['network'];
  bundleType: string;
  minimumVerifiedDatedRows: number;
};

const NETWORK_FACET_EVIDENCE_GATES = new Map<string, NetworkFacetEvidenceGate>([
  [
    '/network/vodacom/night-data/',
    {
      network: 'Vodacom' as const,
      bundleType: 'night-data',
      minimumVerifiedDatedRows: 4
    }
  ]
]);

const NOINDEX_DEAL_GUIDE_ROUTES = new Set<string>();
const NOINDEX_UTILITY_ROUTES = new Set([
  '/alerts/',
  '/promos/'
]);
const ORGANIC_PROTECTED_FIX_SECTION = true;

export function getIndexableFixRoutes(): string[] {
  if (!ORGANIC_PROTECTED_FIX_SECTION) {
    return [];
  }

  return fixPages.map((page) => getFixPath(page.slug));
}

export function getNoindexFixRoutes(): string[] {
  if (ORGANIC_PROTECTED_FIX_SECTION) {
    return [];
  }

  return ['/fix/', ...fixPages.map((page) => getFixPath(page.slug))];
}

function normalizeCanonicalPath(path: string): string {
  if (!path.startsWith('/')) {
    throw new Error(`Route must start with "/": ${path}`);
  }

  if (path === '/') {
    return path;
  }

  const trimmed = path.replace(/\/+$/, '');
  return `${trimmed}/`;
}

export function meetsNetworkFacetEvidenceGate(
  routeInput: string,
  bundleInventory: Bundle[] = bundles
): boolean {
  const route = normalizeCanonicalPath(routeInput);
  const gate = NETWORK_FACET_EVIDENCE_GATES.get(route);
  if (!gate) return true;

  const bundleTypeConfig = BUNDLE_TYPE_MAP[gate.bundleType];
  if (!bundleTypeConfig) return false;

  const verifiedDatedRows = bundleInventory.filter(
    (bundle) =>
      bundle.network === gate.network &&
      bundleTypeConfig.filter(bundle) &&
      bundle.sourceConfidence === 'verified' &&
      Boolean(bundle.lastVerified)
  );

  return verifiedDatedRows.length >= gate.minimumVerifiedDatedRows;
}

function isOrganicProtectedFacetRoute(route: string): boolean {
  return ORGANIC_PROTECTED_FACET_ROUTES.has(route) && meetsNetworkFacetEvidenceGate(route);
}

export function getNetworkFacetRoutes(): string[] {
  const routes = new Set<string>();

  for (const filterRoute of FILTER_ROUTES) {
    const networkPage = networkPages[filterRoute.network];
    const bundleTypeConfig = BUNDLE_TYPE_MAP[filterRoute.bundleType];
    if (!networkPage || !bundleTypeConfig) {
      continue;
    }

    const networkBundles = bundles.filter((bundle) => bundle.network === networkPage.networkName);
    const hasMatchingBundle = networkBundles.some((bundle) => bundleTypeConfig.filter(bundle));
    const route = `/network/${networkPage.slug}/${filterRoute.bundleType}/`;

    // Keep established organic landing pages routable even when a freshness
    // review temporarily removes every exact price row. The page then renders
    // an evidence-safe empty state instead of returning a 404 for an indexed
    // canonical URL.
    if (!hasMatchingBundle && !ORGANIC_PROTECTED_FACET_ROUTES.has(route) && !RETAINED_EMPTY_FACET_ROUTES.has(route)) {
      continue;
    }

    routes.add(route);
  }

  return [...routes].map(normalizeCanonicalPath);
}

export function getNoindexRoutes(): string[] {
  const noindexFacetRoutes = getNetworkFacetRoutes().filter(
    (route) => !isOrganicProtectedFacetRoute(route)
  );

  return [
    ...noindexFacetRoutes,
    ...getDataProblemRoutesByIndexingStatus(['noindex']),
    ...getNoindexFixRoutes(),
    ...NOINDEX_DEAL_GUIDE_ROUTES,
    ...NOINDEX_UTILITY_ROUTES,
    ...noindexFibreRoutes
  ].map(normalizeCanonicalPath);
}

export function isNoindexRoute(path: string): boolean {
  return new Set(getNoindexRoutes()).has(normalizeCanonicalPath(path));
}

export function getIndexableRoutes(): string[] {
  const routes = new Set<string>();

  routes.add('/');
  routes.add('/ussd-codes-south-africa/');
  routes.add('/mtn-ussd-codes/');
  routes.add('/vodacom-ussd-codes/');
  routes.add('/telkom-ussd-codes/');
  routes.add('/cell-c-ussd-codes/');
  routes.add('/save-ussd-codes/');
  routes.add('/airtime-advance-codes/');
  routes.add('/sitemap/');
  routes.add('/tools/daily-vs-monthly-data-calculator/');
  routes.add('/tools/usable-data-cost-calculator/');
  routes.add('/tools/contract-vs-prepaid-phone-calculator/');
  routes.add('/tools/data-bundle-selector/');
  routes.add('/fix/');
  for (const dataProblemRoute of getDataProblemRoutesByIndexingStatus(['index'])) {
    routes.add(dataProblemRoute);
  }
  routes.add('/guides/');
  routes.add('/videos/');
  routes.add('/network/');
  routes.add('/privacy-policy/');
  routes.add('/terms/');
  routes.add('/cookie-policy/');
  routes.add('/trust/');
  routes.add('/about/');
  routes.add('/africa-expansion/');
  routes.add('/methodology/');
  routes.add('/editorial-policy/');
  routes.add('/contact/');
  routes.add('/guides/cheapest-data-south-africa/');
  routes.add('/guides/cheapest-1gb-data-south-africa/');
  routes.add('/best-data-deals-south-africa/');
  routes.add('/best-10gb-data-deals-south-africa/');
  routes.add('/best-20gb-data-deals-south-africa/');
  routes.add('/best-30gb-data-deals-south-africa/');
  routes.add('/guides/best-prepaid-data-deals-south-africa/');
  routes.add('/guides/best-monthly-data-deals-south-africa/');
  routes.add('/guides/cheapest-2gb-data-south-africa/');
  routes.add('/guides/cheapest-5gb-data-south-africa/');
  routes.add('/guides/cheapest-10gb-data-south-africa/');
  routes.add('/guides/cheapest-15gb-data-south-africa/');
  routes.add('/guides/cheapest-20gb-data-south-africa/');
  routes.add('/guides/cheapest-50gb-data-south-africa/');
  routes.add('/guides/cheapest-unlimited-data-south-africa/');
  routes.add('/guides/best-sim-only-deals-south-africa/');
  routes.add('/guides/mvnos-south-africa/');
  routes.add('/guides/cheapest-whatsapp-bundles-south-africa/');
  routes.add('/guides/cheap-night-data-south-africa/');
  routes.add('/guides/vodacom-vs-mtn-data-prices/');
  routes.add('/guides/stop-wasp-subscriptions-south-africa/');
  routes.add('/guides/why-is-my-data-disappearing-south-africa/');
  routes.add('/guides/how-to-stop-airtime-being-used-automatically/');
  routes.add('/guides/how-to-cancel-subscriptions-mtn-vodacom-telkom/');
  routes.add('/guides/how-to-check-subscriptions-on-mtn/');
  routes.add('/guides/how-to-check-subscriptions-on-vodacom/');
  routes.add('/guides/how-to-stop-wasp-services-south-africa/');
  routes.add('/guides/why-is-my-data-finishing-so-fast/');
  routes.add('/guides/how-to-protect-airtime-from-being-used/');
  routes.add('/guides/airtime-data-problems-south-africa/');
  routes.add('/travel-sims-south-africa/');
  routes.add('/buy-data-airtime-south-africa/');
  routes.add('/guides/buy-data-with-bank-apps-south-africa/');
  routes.add('/guides/internet-settings-south-africa/');
  routes.add('/guides/check-router-sim-data-balance-and-recharge/');
  routes.add('/guides/stolen-phone-south-africa/');
  routes.add('/guides/airtime-or-data-south-africa/');
  routes.add('/guides/how-to-cancel-cellphone-contract-south-africa/');
  routes.add('/guides/what-to-do-when-cellphone-contract-ends-south-africa/');
  routes.add('/guides/cellphone-retention-offer-vs-switching-south-africa/');
  routes.add('/promos/');

  for (const fibreRoute of fibreRoutes) {
    routes.add(fibreRoute);
  }

  for (const guide of guides) {
    routes.add(guide.slug === 'best-data-deals-south-africa'
      ? '/best-data-deals-south-africa/'
      : `/guides/${guide.slug}/`);
  }

  for (const fixRoute of getIndexableFixRoutes()) {
    routes.add(fixRoute);
  }

  for (const networkPage of Object.values(networkPages)) {
    routes.add(`/network/${networkPage.slug}/`);
  }

  for (const route of getNetworkFacetRoutes()) {
    if (isOrganicProtectedFacetRoute(route)) {
      routes.add(route);
    }
  }

  const noindexRoutes = new Set(getNoindexRoutes());
  const redirectAliasRoutes = new Set(getRedirectAliasRoutes().map(normalizeCanonicalPath));
  return [...routes]
    .map(normalizeCanonicalPath)
    .filter((route) => !noindexRoutes.has(route) && !redirectAliasRoutes.has(route));
}

export function getPrerenderRoutes(): string[] {
  return [...getIndexableRoutes(), ...getNoindexRoutes(), ...getRedirectAliasRoutes()].map(normalizeCanonicalPath);
}

export function getSitemapRoutes(): string[] {
  const priorityFixRoutes = new Set(
    fixPages
      .filter((page) => SITEMAP_FIX_CLUSTERS.has(page.cluster))
      .map((page) => normalizeCanonicalPath(getFixPath(page.slug)))
  );

  return getIndexableRoutes().filter((route) => {
    if (DEEMPHASIZED_SITEMAP_ROUTES.has(route)) return false;
    if (route.startsWith('/fix/') && route !== '/fix/') return priorityFixRoutes.has(route);
    return true;
  });
}

export function validateIndexableRoutes(routes: string[]): void {
  const seen = new Set<string>();

  for (const route of routes) {
    if (route !== normalizeCanonicalPath(route)) {
      throw new Error(`Non-canonical route found: ${route}`);
    }

    if (route !== '/' && !route.endsWith('/')) {
      throw new Error(`Route must use trailing slash: ${route}`);
    }

    if (seen.has(route)) {
      throw new Error(`Duplicate route found: ${route}`);
    }

    seen.add(route);
  }
}
