// Public South Africa offers only. Keep this evidence date separate from page edits.
export const priceCheck = '2026-12-17';
export const ratingCheck = '2026-12-16';
export const limitedReviewCheck = '2026-12-17';
const letsGo = 'LET’S GO eSIM';
const letsGoSouthAfrica = 'https://letsgosim.com/esim/south-africa';
export const euroRates = {
  date: '2026-12-16', usd: 1.0704, zar: 18.9176,
  url: 'https://www.ecb.europa.eu/stats/exchange/eurofxref/shared/pdf/2026/12/20261216.pdf',
};

export const travelRoute = '/travel-sims-south-africa/';
export const travelTitle = 'South Africa travel SIMs and eSIMs | Prices and ratings';
export const travelDescription = 'Compare South Africa travel eSIM prices in rand, networks, hotspot limits, Trustpilot and app ratings. Check local prepaid options, RICA and airport setup.';

export interface Rating {
  score: number | null;
  count: number | null;
  url: string;
}
export type Platform = 'trust' | 'apple' | 'play';
export interface ProviderRatings {
  name: string;
  trust: Rating | null;
  apple: Rating;
  play: Rating;
}

// Numeric TrustScore, ZA App Store and Google Play web listing with gl=ZA.
// A missing score has no ranking. Counts are those published by each platform.
export const ratings: ProviderRatings[] = [
  {
    name: 'Ubigi',
    trust: { score: 4.2, count: 55466, url: 'https://www.trustpilot.com/review/cellulardata.ubigi.com' },
    apple: { score: 4.7, count: 514, url: 'https://apps.apple.com/za/app/ubigi-travel-esim-data-plan/id1375857674' },
    play: { score: 4.3, count: 9192, url: 'https://play.google.com/store/apps/details?id=com.transatel.selfcare.ubigi&hl=en&gl=ZA' },
  },
  {
    name: 'Nomad',
    trust: { score: 4.2, count: 50325, url: 'https://www.trustpilot.com/review/www.nomadesim.com' },
    apple: { score: 4.8, count: 1523, url: 'https://apps.apple.com/za/app/nomad-esim-prepaid-data-plan/id1521602300' },
    play: { score: 4.7, count: 18520, url: 'https://play.google.com/store/apps/details?id=com.lotusflare.nomad.mobile.android&hl=en&gl=ZA' },
  },
  {
    name: 'Roamless',
    trust: { score: 4.5, count: 2072, url: 'https://www.trustpilot.com/review/roamless.com' },
    apple: { score: 4.8, count: 1560, url: 'https://apps.apple.com/za/app/roamless-esim-travel-internet/id6463200713' },
    play: { score: 4.8, count: 5479, url: 'https://play.google.com/store/apps/details?id=com.roamless.roamless&hl=en&gl=ZA' },
  },
  {
    name: 'Yesim',
    trust: { score: 4.3, count: 3546, url: 'https://www.trustpilot.com/review/yesim.app' },
    apple: { score: 4.7, count: 337, url: 'https://apps.apple.com/za/app/yesim-esim-mobile-internet/id1458505230' },
    play: { score: 4.7, count: 31343, url: 'https://play.google.com/store/apps/details?id=com.yesimmobile&hl=en&gl=ZA' },
  },
  {
    name: 'Jetpac',
    trust: { score: 4.7, count: 3717, url: 'https://www.trustpilot.com/review/jetpacglobal.com' },
    apple: { score: 4, count: 20, url: 'https://apps.apple.com/za/app/jetpac-esim-travel-app/id6464374463' },
    play: { score: 3.8, count: 1206, url: 'https://play.google.com/store/apps/details?id=com.jetpaclabs.jetpac&hl=en&gl=ZA' },
  },
  {
    name: 'Saily',
    trust: { score: 4.7, count: 35219, url: 'https://www.trustpilot.com/review/saily.com' },
    apple: { score: 4.8, count: 1741, url: 'https://apps.apple.com/za/app/saily-esim-data-for-travel/id6475045151' },
    play: { score: 4.8, count: 104833, url: 'https://play.google.com/store/apps/details?id=com.saily.android&hl=en&gl=ZA' },
  },
  {
    name: 'Airalo',
    trust: { score: 4.2, count: 54130, url: 'https://www.trustpilot.com/review/airalo.com' },
    apple: { score: 4.6, count: 11345, url: 'https://apps.apple.com/za/app/airalo-esim-for-travel-data/id1475911720' },
    play: { score: 4.7, count: 200952, url: 'https://play.google.com/store/apps/details?id=com.mobillium.airalo&hl=en&gl=ZA' },
  },
  {
    name: 'Holafly',
    trust: { score: 4.7, count: 123107, url: 'https://www.trustpilot.com/review/esim.holafly.com' },
    apple: { score: 4.8, count: 1868, url: 'https://apps.apple.com/za/app/holafly-esim-travel-data/id1629600786' },
    play: { score: 4.9, count: 105473, url: 'https://play.google.com/store/apps/details?id=com.holafly.holafly&hl=en&gl=ZA' },
  },
  {
    name: letsGo,
    trust: null,
    apple: { score: null, count: null, url: 'https://apps.apple.com/za/app/letsgo-esim-travel-data/id6786402540' },
    play: { score: null, count: null, url: 'https://play.google.com/store/apps/details?id=com.letsgoesim.app&hl=en&gl=ZA' },
  },
  {
    name: 'Roamfly',
    trust: null,
    apple: { score: null, count: null, url: 'https://apps.apple.com/za/app/roamfly-travel-esim-data/id6783998906' },
    play: { score: null, count: null, url: 'https://play.google.com/store/apps/details?id=co.roamfly.app&hl=en&gl=ZA' },
  },
];

export type Plan = readonly [gb: number, days: number, usd: number, promotion?: boolean];
export interface TravelProvider {
  name: string;
  source: string;
  networks: string | null;
  planDetails?: (gb: number, days: number) => { source: string; networks?: string } | undefined;
  activation: string;
  activationSource?: string;
  startsOnInstall?: boolean;
  plans: readonly Plan[];
}

const ubigiTen = 'https://cellulardata.ubigi.com/rates-and-coverage/south-africa-data-plans/south-africa-10gb-30-days/';

// Single-country fixed allowances only. Day passes, voice and local lines belong elsewhere.
export const providers: TravelProvider[] = [
  {
    name: 'Nomad', source: 'https://www.nomadesim.com/en/south-africa-eSIM',
    networks: 'Vodacom / Cell C',
    activation: 'Normally starts on connection in South Africa. Some plans require manual activation. Check the email for instructions and the 60-day deadline.',
    plans: [[1, 7, 4], [3, 30, 7], [5, 30, 10], [10, 30, 14], [20, 30, 24]],
  },
  {
    name: letsGo, source: letsGoSouthAfrica,
    // The separate Telkom-only 5G variants have different prices.
    networks: 'MTN / Telkom SA / Vodacom (3G/4G)',
    planDetails: (gb, days) => ({ source: `${letsGoSouthAfrica}/${gb}gb-${days}-days` }),
    startsOnInstall: true,
    activation: 'Install on your travel day. The clock starts when you install and activate the eSIM, even if you have yet to land. These plans allow hotspot sharing and top-ups. They include no local number, calls or SMS.',
    plans: [
      [1, 7, 2.32], [3, 7, 5.37], [5, 7, 8.16], [10, 7, 14.97], [20, 7, 27.95],
      [3, 15, 5.62], [5, 15, 8.55], [10, 15, 15.72], [20, 15, 29.38],
      [3, 30, 6.11], [5, 30, 9.34], [10, 30, 17.23], [20, 30, 32.25],
    ],
  },
  {
    name: 'Ubigi', source: 'https://cellulardata.ubigi.com/esim-south-africa/',
    networks: null,
    planDetails: (gb, days) => gb === 10 && days === 30 ? { source: ubigiTen, networks: 'MTN / Telkom' } : undefined,
    activation: 'The 10 GB, 30-day plan starts on arrival and expires if left unused for six months. Confirm the network on other plans.',
    plans: [[1, 30, 5], [3, 15, 9], [10, 7, 18], [10, 30, 20], [25, 30, 39], [50, 30, 55]],
  },
  {
    name: 'Roamless', source: 'https://roamless.com/esim/south-africa-esim',
    networks: 'Vodacom',
    activation: 'The 30-day data plan starts on connection to a South African network. The pay-as-you-go balance and daily unlimited plan work differently.',
    plans: [[1, 30, 3.95], [2, 30, 6.95], [3, 30, 8.95], [5, 30, 12.45], [10, 30, 21.95], [20, 30, 36.95], [50, 30, 79.45]],
  },
  {
    name: 'Roamfly', source: 'https://www.roamfly.co/esim-south-africa',
    networks: null,
    activationSource: 'https://www.roamfly.co/setup-guide',
    activation: 'Starts on first connection in South Africa. Install and connect within 180 days of purchase. Confirm the local network and hotspot terms before buying.',
    plans: [[1, 3, 6], [3, 30, 15.50]],
  },
  {
    name: 'Yesim', source: 'https://yesim.app/country/south-africa/',
    networks: null,
    activation: 'Validity starts on connection to a compatible network. Activate within 180 days of purchase.',
    plans: [[1, 30, 3.63], [10, 30, 22, true], [20, 30, 31.90, true], [30, 30, 39.60, true]],
  },
  {
    name: 'Jetpac', source: 'https://www.jetpacglobal.com/product-details/south-africa-esim',
    networks: null,
    activation: 'The pack normally connects on arrival. Unused packs remain available for three months. Only the 30-day list was checked.',
    plans: [[5, 30, 14], [10, 30, 22.50, true], [15, 30, 27, true], [20, 30, 40], [30, 30, 44.50, true]],
  },
  {
    name: 'Saily', source: 'https://saily.com/esim-south-africa/',
    networks: null,
    activation: 'Starts on arrival with the eSIM and its data roaming enabled. Unused plans start automatically after 180 days.',
    plans: [[1, 7, 3.99], [3, 30, 9.99], [5, 30, 12.99], [10, 30, 22.99], [20, 30, 36.99]],
  },
];

export const airalo = { source: 'https://www.airalo.com/south-africa-esim', gb: 10, days: 30, minutes: 100, usd: 24 };
export const holafly = { source: 'https://esim.holafly.com/esim-south-africa/', days: 7, hotspotGb: 7, usd: 39.50 };

// These are prices for existing lines. A new line may involve extra costs.
export const airMobile = {
  source: 'https://www.afrihost.com/airmobile/prepaid/',
  expiry: 'https://help.afrihost.com/entry/air-mobile-airtime-and-data-topup-rollover-explained/',
  rica: 'https://help.afrihost.com/entry/how-to-erica-your-sim-card/',
  topUps: [[1, 30], [5, 100], [10, 150]] as const,
};
export const nedbank = {
  source: 'https://personal.nedbank.co.za/nedbank-connect/prepaid-bundles.html',
  terms: 'https://personal.nedbank.co.za/nedbank-connect/frequently-asked-questions.html',
  bundles: [
    [1, 7, 25], [2, 7, 39], [5, 7, 79], [10, 7, 99], [20, 7, 149],
    [1, 30, 30], [2, 30, 60], [3, 30, 90], [5, 30, 100], [10, 30, 150], [15, 30, 220], [20, 30, 250],
  ] as const,
};
export const melon = { source: 'https://www.melonmobile.co.za/personal/plans', terms: 'https://www.melonmobile.co.za/personal/legal/terms-of-use', monthlyZar: 299 };
export const touristSim = { source: 'https://www.vodacom.co.za/vodacom/terms/vodacom-travel-sim', priceZar: 699 };
