import type { Bundle } from '../types';

// Editorial history only: do not import these rows into public comparisons or schema.
// Restore a row to src/data.ts only after its current terms can be verified.
export const withheldBundles: readonly (Bundle & {
  withheldAt: string;
  withholdingReason: string;
})[] = [
  {
    id: 'voda-night-owl-250mb',
    slug: 'vodacom-night-owl-250mb-price',
    network: 'Vodacom',
    name: 'Vodacom Night Owl 250MB',
    price: 14,
    volume: '250MB',
    validity: '24 Hours',
    type: 'Daily',
    anytimeData: '0MB',
    nightData: '250MB',
    costPerGb: 56,
    bestFor: 'Late-night updates and overnight downloads',
    watchOut: 'The recorded 250MB/R14 offer was not found in the current public catalogue. Confirm current availability and price with Vodacom; absence alone does not establish withdrawal.',
    sourceUrl: 'https://www.vodacom.co.za/vodacom/shopping/data/prepaid-data',
    sourceLabel: 'Vodacom prepaid data page',
    sourceConfidence: 'manual_required',
    lastVerified: '2026-09-01',
    productType: 'night_data',
    nightWindow: '00:00-05:00',
    withheldAt: '2026-10-02',
    withholdingReason: 'Current price and availability could not be confirmed. Withheld from the active catalogue following the October audit; not declared discontinued.'
  },
  {
    id: 'mtn-weekly-500mb',
    slug: 'mtn-weekly-500mb-data-price',
    network: 'MTN',
    name: 'MTN Weekly 500MB',
    price: 50,
    volume: '500MB',
    validity: '7 Days',
    type: 'Weekly',
    anytimeData: '500MB',
    costPerGb: 100,
    bestFor: 'Moderate weekly usage',
    watchOut: 'Retired for new purchases from 3 December 2026. An existing allocation could be used until used up or expired.',
    sourceUrl: 'https://www.mtn.co.za/home/terms-and-conditions/archives/content/mtn-internet-bundles-terms-and-conditions',
    sourceLabel: 'MTN Internet Bundles terms, section 3.5',
    sourceConfidence: 'verified',
    lastVerified: '2026-10-02',
    productType: 'smartphone_once_off_data',
    withheldAt: '2026-12-12',
    withholdingReason: 'MTN explicitly retired this exact seven-day offer from 3 December 2026 in section 3.5.3.'
  },
  {
    id: 'mtn-weekly-1-2gb',
    slug: 'mtn-weekly-1-2gb-data-price',
    network: 'MTN',
    name: 'MTN Weekly 1.2GB',
    price: 69,
    volume: '1.2GB',
    validity: '7 Days',
    type: 'Weekly',
    anytimeData: '1.2GB',
    costPerGb: 57.5,
    bestFor: 'Weekly top-up without monthly commitment',
    watchOut: 'Retired for new purchases from 3 December 2026. An existing allocation could be used until used up or expired.',
    sourceUrl: 'https://www.mtn.co.za/home/terms-and-conditions/archives/content/mtn-internet-bundles-terms-and-conditions',
    sourceLabel: 'MTN Internet Bundles terms, section 3.5',
    sourceConfidence: 'verified',
    lastVerified: '2026-10-02',
    productType: 'smartphone_once_off_data',
    withheldAt: '2026-12-12',
    withholdingReason: 'MTN explicitly retired this exact seven-day offer from 3 December 2026 in section 3.5.3.'
  }
];
