import { NetworkName } from '../types';
import { networkMetadata } from '../data';
import { normaliseCanonicalPath } from '../seo/wp1Measurement';
import { SITE_ORIGIN } from '../seo/siteConstants';
import {
  assertRegisteredQuickAnswerId,
  assertRegisteredQuickAnswerRelationship,
  assertRegisteredUssdCodeId,
  assertRegisteredUssdEventRelationship,
  type RegisteredQuickAnswerId,
  type RegisteredUssdCodeId
} from '../seo/wp1AnalyticsRegistry';
import { refreshAnalyticsConsent } from './analyticsConsent';
import { DEAL_PROVIDER_IDS, type DealProviderId, type TrackedDataSizeGb } from '../data/monthlyDeals';

export { DEAL_PROVIDER_IDS };

const UTM_PARAMS = '?utm_source=datacost&utm_medium=referral&utm_campaign=datacost_tool';

type TrackingParams = Record<string, string | number | boolean | undefined>;

export const ANALYTICS_OPERATORS = ['mtn', 'vodacom', 'telkom', 'cell_c', 'rain'] as const;
export const USSD_CODE_TYPES = ['balance', 'airtime', 'data', 'recharge', 'transfer', 'account', 'support', 'promotion', 'other'] as const;
export const USSD_COPY_PLACEMENTS = ['homepage_finder', 'ussd_hub', 'network_ussd_page', 'save_ussd_tool'] as const;
export const QUICK_ANSWER_ACTION_TYPES = ['copy', 'dial', 'open_guide', 'open_operator'] as const;
export const QUICK_ANSWER_PLACEMENTS = ['quick_answer_primary', 'quick_answer_secondary'] as const;
export const DESTINATION_TYPES = ['internal_guide', 'operator_site', 'tel'] as const;
export const DEAL_SOURCE_CLICK_PLACEMENTS = ['comparison_table', 'comparison_card', 'source_register'] as const;
export const DEAL_SIZE_NAVIGATION_PLACEMENTS = ['hub_summary', 'size_switcher', 'related_deals'] as const;
export const TRACKED_DEAL_SIZE_VALUES = [5, 10, 15, 20, 30, 50] as const;

export type AnalyticsOperator = (typeof ANALYTICS_OPERATORS)[number];
export type UssdCodeType = (typeof USSD_CODE_TYPES)[number];
export type UssdCopyPlacement = (typeof USSD_COPY_PLACEMENTS)[number];
export type QuickAnswerActionType = (typeof QUICK_ANSWER_ACTION_TYPES)[number];
export type QuickAnswerPlacement = (typeof QUICK_ANSWER_PLACEMENTS)[number];
export type DestinationType = (typeof DESTINATION_TYPES)[number];
export type DealSourceClickPlacement = (typeof DEAL_SOURCE_CLICK_PLACEMENTS)[number];
export type DealSizeNavigationPlacement = (typeof DEAL_SIZE_NAVIGATION_PLACEMENTS)[number];

export interface CopyUssdCodeEvent {
  operator: AnalyticsOperator;
  codeType: UssdCodeType;
  codeId: RegisteredUssdCodeId;
  placement: UssdCopyPlacement;
  canonicalPath?: never;
}

export interface QuickAnswerActionEvent {
  answerId: RegisteredQuickAnswerId;
  operator: AnalyticsOperator;
  actionType: QuickAnswerActionType;
  placement: QuickAnswerPlacement;
  destinationType?: DestinationType;
  canonicalPath?: never;
}

export interface DealOfferSourceClickEvent {
  providerId: DealProviderId;
  offerId: string;
  targetGb: 2 | TrackedDataSizeGb;
  placement: DealSourceClickPlacement;
  canonicalPath?: never;
}

export interface DealSizeNavigationEvent {
  targetGb: TrackedDataSizeGb;
  placement: DealSizeNavigationPlacement;
  sourceGb?: TrackedDataSizeGb;
  canonicalPath?: never;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: 'event', eventName: string, params?: TrackingParams) => void;
    __PRERENDER_INJECTED?: boolean;
    __DATACOST_ANALYTICS_CONSENT?: 'granted' | 'denied' | 'unknown';
  }
}

function isPrerenderSnapshot(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return true;

  return (
    /HeadlessChrome|Prerender/i.test(navigator.userAgent || '') ||
    window.__PRERENDER_INJECTED === true ||
    navigator.webdriver === true
  );
}

export function canSendAnalytics(): boolean {
  return !isPrerenderSnapshot() && refreshAnalyticsConsent() !== 'denied';
}

export function trackEvent(eventName: string, params: TrackingParams = {}): void {
  if (!canSendAnalytics()) return;
  window.gtag?.('event', eventName, params);
}

function approvedValue<T extends readonly string[]>(values: T, value: unknown, field: string): T[number] {
  if (typeof value !== 'string' || !values.includes(value)) throw new Error(`Invalid ${field}`);
  return value;
}

function approvedDealSize(value: unknown): TrackedDataSizeGb {
  if (typeof value !== 'number' || !TRACKED_DEAL_SIZE_VALUES.includes(value as TrackedDataSizeGb)) {
    throw new Error('Invalid target_gb');
  }
  return value as TrackedDataSizeGb;
}

function approvedOfferId(value: unknown): string {
  if (typeof value !== 'string' || !/^[a-z0-9-]+$/.test(value)) throw new Error('Invalid offer_id');
  return value;
}

function approvedCanonicalPath(value: string | undefined): string | null {
  if (!value) return null;
  if (value.trim().startsWith('//')) return null;
  try {
    const parsed = new URL(value, SITE_ORIGIN);
    if (parsed.origin !== SITE_ORIGIN) return null;
    return normaliseCanonicalPath(parsed.pathname);
  } catch {
    return null;
  }
}

function canonicalPath(): string {
  if (typeof window === 'undefined' || typeof document === 'undefined') return '/';
  const canonicalElement = typeof document.querySelector === 'function'
    ? document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    : null;
  const renderedCanonical = approvedCanonicalPath(canonicalElement?.getAttribute('href') ?? canonicalElement?.href ?? undefined);
  if (renderedCanonical) return renderedCanonical;
  const locationValue = window.location.href ?? `${SITE_ORIGIN}${window.location.pathname ?? '/'}`;
  return approvedCanonicalPath(locationValue) ?? '/';
}

export function toAnalyticsOperator(network: NetworkName): AnalyticsOperator {
  return network === 'Cell C' ? 'cell_c' : network.toLowerCase() as AnalyticsOperator;
}

export function toUssdCodeType(value: string): UssdCodeType {
  const normalized = value.toLowerCase();
  if (normalized.includes('balance')) return 'balance';
  if (normalized.includes('recharge') || normalized.includes('airtime / recharge')) return 'recharge';
  if (normalized.includes('transfer')) return 'transfer';
  if (normalized.includes('data') || normalized.includes('bundle')) return 'data';
  if (normalized.includes('account') || normalized.includes('number') || normalized.includes('sim')) return 'account';
  if (normalized.includes('support') || normalized.includes('customer')) return 'support';
  if (normalized.includes('promotion') || normalized.includes('deal')) return 'promotion';
  if (normalized.includes('airtime')) return 'airtime';
  return 'other';
}

const ROUTER_HELP_ACTIONS = ['open_router', 'page_wont_open', 'password_rejected', 'change_wifi_password'] as const;

export function trackRouterHelpAction(action: typeof ROUTER_HELP_ACTIONS[number]): void {
  if (refreshAnalyticsConsent() !== 'granted') return;
  trackEvent('router_help_action', { action_id: approvedValue(ROUTER_HELP_ACTIONS, action, 'action_id') });
}

export function trackCopyUssdCode(event: CopyUssdCodeEvent): void {
  assertRegisteredUssdCodeId(event.codeId);
  const operator = approvedValue(ANALYTICS_OPERATORS, event.operator, 'operator');
  const codeType = approvedValue(USSD_CODE_TYPES, event.codeType, 'code_type');
  assertRegisteredUssdEventRelationship(event.codeId, operator, codeType);
  trackEvent('copy_ussd_code', {
    canonical_path: canonicalPath(),
    operator,
    code_type: codeType,
    code_id: event.codeId,
    placement: approvedValue(USSD_COPY_PLACEMENTS, event.placement, 'placement')
  });
}

export function trackQuickAnswerAction(event: QuickAnswerActionEvent): void {
  assertRegisteredQuickAnswerId(event.answerId);
  const operator = approvedValue(ANALYTICS_OPERATORS, event.operator, 'operator');
  assertRegisteredQuickAnswerRelationship(event.answerId, operator);
  trackEvent('quick_answer_action', {
    canonical_path: canonicalPath(),
    answer_id: event.answerId,
    operator,
    action_type: approvedValue(QUICK_ANSWER_ACTION_TYPES, event.actionType, 'action_type'),
    placement: approvedValue(QUICK_ANSWER_PLACEMENTS, event.placement, 'placement'),
    destination_type: event.destinationType
      ? approvedValue(DESTINATION_TYPES, event.destinationType, 'destination_type')
      : undefined
  });
}

export function trackDealOfferSourceClick(event: DealOfferSourceClickEvent): void {
  trackEvent('deal_offer_source_click', {
    canonical_path: canonicalPath(),
    provider_id: approvedValue(DEAL_PROVIDER_IDS, event.providerId, 'provider_id'),
    offer_id: approvedOfferId(event.offerId),
    target_gb: event.targetGb === 2 ? 2 : approvedDealSize(event.targetGb),
    placement: approvedValue(DEAL_SOURCE_CLICK_PLACEMENTS, event.placement, 'placement')
  });
}

export function trackDealSizeNavigation(event: DealSizeNavigationEvent): void {
  trackEvent('deal_size_navigation', {
    canonical_path: canonicalPath(),
    target_gb: approvedDealSize(event.targetGb),
    source_gb: event.sourceGb === undefined ? undefined : approvedDealSize(event.sourceGb),
    placement: approvedValue(DEAL_SIZE_NAVIGATION_PLACEMENTS, event.placement, 'placement')
  });
}

export async function copyUssdCodeToClipboard(value: string, event: CopyUssdCodeEvent): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return false;
  try {
    await navigator.clipboard.writeText(value);
    trackCopyUssdCode(event);
    return true;
  } catch {
    return false;
  }
}

export const trackAndRedirect = (network: NetworkName, source: 'calculator' | 'modal', bundleName?: string) => {
  const meta = networkMetadata[network];
  const url = `${meta.externalUrl}${UTM_PARAMS}`;

  // Lightweight tracking
  const message = bundleName
    ? `User clicked ${network} (${bundleName}) from ${source}`
    : `User clicked ${network} from ${source}`;

  console.log(message);

  trackEvent('outbound_click', { network, source, bundle_name: bundleName });

  window.open(url, '_blank', 'noopener,noreferrer');
};
