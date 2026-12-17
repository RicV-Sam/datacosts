import {
  airMobile, euroRates, nedbank, priceCheck, providers, ratings,
  type Plan, type Platform, type ProviderRatings, type TravelProvider,
} from '../data/travelEsims';

export const zar = (usd: number) => Math.round(usd * euroRates.zar / euroRates.usd);

export function isRecentPriceCheck(now = new Date()) {
  const age = now.getTime() - Date.parse(priceCheck + 'T00:00:00Z');
  return age >= 0 && age < 30 * 86400000;
}

export function fixedOffers(gb: number, days: number, sample: TravelProvider[] = providers) {
  if (![gb, days].every(n => Number.isInteger(n) && n > 0)) return [];
  return sample.flatMap(provider => {
    const plan = provider.plans.filter(([size, duration, usd]) =>
      size >= gb && duration >= days && Number.isFinite(usd) && usd > 0
    ).sort((a: Plan, b: Plan) => a[2] - b[2] || b[1] - a[1] || b[0] - a[0])[0];
    if (!plan) return [];
    const [size, duration, usd, promotion] = plan;
    const details = provider.planDetails?.(size, duration);
    return [{
      name: provider.name, size, duration, usd, promotion,
      source: details?.source ?? provider.source,
      networks: details?.networks ?? provider.networks,
      startsOnInstall: provider.startsOnInstall,
    }];
  }).sort((a, b) => a.usd - b.usd || a.name.localeCompare(b.name));
}

// Keep the review evidence independent of price eligibility and ordering.
export function hasLimitedReviews(name: string) {
  const row = ratings.find(r => r.name === name);
  return row?.trust?.score == null && row?.apple.score == null && row?.play.score == null;
}

export function localBundles(gb: number, days: number) {
  return {
    air: airMobile.topUps.find(([size]) => size >= gb),
    bank: nedbank.bundles.filter(([size, duration]) => size >= gb && duration >= days)
      .sort((a, b) => a[2] - b[2])[0],
  };
}

export function sortRatings(by: Platform | 'name', rows: ProviderRatings[] = ratings) {
  return [...rows].sort((a, b) => {
    const alpha = a.name.localeCompare(b.name);
    if (by === 'name') return alpha;
    return (b[by]?.score ?? -1) - (a[by]?.score ?? -1)
      || (b[by]?.count ?? -1) - (a[by]?.count ?? -1) || alpha;
  });
}
