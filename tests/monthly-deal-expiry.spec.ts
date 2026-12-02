import { test, expect } from '@playwright/test';
import { currentMonthlyDealSnapshot as snapshot, getCurrentOffersForSize, getDealSizePath, LAUNCHED_DEAL_SIZES_GB } from '../src/data/monthlyDeals';
import { hasCurrentOfferEvidence } from '../src/utils/comparisonEvidence';
import { getDealAwards } from '../src/utils/monthlyDealRanking';

const reviewDate = new Date(snapshot.checkedAt);
const expiry = new Date(Math.max(...snapshot.offers.map(offer => Date.parse(offer.source.checkedAt))) + 30 * 86_400_000);
const hub = '/best-data-deals-south-africa/';

for (const size of [null, ...LAUNCHED_DEAL_SIZES_GB]) {
  const route = size === null ? hub : getDealSizePath(size);
  test(`monthly awards expire in an open browser on ${route}`, async ({ page }) => {
    await page.clock.setFixedTime(reviewDate);
    await page.route(/^https?:\/\//, route => {
      const host = new URL(route.request().url()).hostname;
      return ['localhost', '127.0.0.1'].includes(host) ? route.continue() : route.abort();
    });
    await page.goto(route);
    const listSizes = () => page.locator('script[type="application/ld+json"]').evaluateAll(nodes =>
      nodes.map(n => JSON.parse(n.textContent!)).filter(s => s['@type'] === 'ItemList').map(s => s.itemListElement.length));
    const offerCount = size === null
      ? LAUNCHED_DEAL_SIZES_GB.filter(gb => getDealAwards(gb, getCurrentOffersForSize(gb), reviewDate).bestOverall).length
      : getCurrentOffersForSize(size).filter(offer => hasCurrentOfferEvidence(offer, reviewDate)).length;
    await expect.poll(listSizes).toEqual(offerCount ? [offerCount] : []);

    // Returning to a suspended tab must expire awards without a navigation.
    await page.clock.setFixedTime(expiry);
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await expect.poll(listSizes).toEqual([]);
    if (size === null) {
      await expect(page.locator('#monthly-deal-results h3').filter({ hasText: /^No verified winner$/ })).toHaveCount(LAUNCHED_DEAL_SIZES_GB.length);
    } else {
      await expect(page.locator('#quick-verdict-title')).toHaveText('Prices await a fresh review');
      await expect(page.locator('#headline-price-title')).toHaveText('No eligible offer');
      await expect(page.locator('#deal-comparison [data-comparison-offer]').first()).toBeAttached();
    }
  });
}
