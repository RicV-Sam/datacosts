import { test, expect } from '@playwright/test';
import { priceCheck, travelRoute } from '../src/data/travelEsims';

test('readers can compare full-trip prices, local costs and independent scores on mobile', async ({ page }) => {
  await page.clock.setFixedTime(new Date(priceCheck + 'T12:00:00Z'));
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(travelRoute);
  const prices = page.locator('#esim-options');
  const summary = prices.getByRole('status');
  const local = page.locator('#local-sims');
  const ratings = page.locator('#ratings');
  await expect(prices.locator('tbody tr')).toHaveCount(7);
  await expect(summary).toContainText('Nomad');
  await expect(summary).toContainText('R247');
  await expect(summary).not.toContainText('Limited review history');
  const letsGo = prices.locator('tbody tr').filter({ hasText: 'LET’S GO eSIM' });
  await expect(letsGo).toContainText('R305');
  await expect(letsGo).toContainText('US$17.23');
  await expect(letsGo).toContainText('3G/4G');
  await expect(letsGo).not.toContainText('5G');
  await expect(letsGo).toContainText('Starts on installation');
  await expect(letsGo.getByRole('link', { name: /plan source/ })).toHaveAttribute('href', 'https://letsgosim.com/esim/south-africa/10gb-30-days');
  await expect(ratings.locator('tbody tr')).toHaveCount(10);
  await expect(ratings.getByText('Limited review history', { exact: true })).toHaveCount(2);
  const partners = prices.getByRole('complementary', { name: 'Affiliate links' });
  await expect(partners).toContainText('may earn a commission');
  await expect(partners).toContainText('at least 10 GB valid for 30 days or longer');
  await expect(partners.getByRole('link', { name: /Visit Nomad/ })).toHaveAttribute('href', 'https://lotusflareinc.pxf.io/VOGGVk');
  await expect(partners.getByRole('link', { name: /Visit Saily/ })).toHaveAttribute('href', 'https://go.saily.site/aff_c?offer_id=101&aff_id=18619');
  await expect(page.locator('main [rel~="sponsored"]')).toHaveCount(2);
  await expect(page.locator('main table [rel~="sponsored"], main [href*="partnero"], main [href*="impact.com"]')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText('no affiliate links');
  await expect(page.getByRole('link', { name: 'Ratings', exact: true })).toHaveAttribute('href', '#ratings');
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 875 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.locator('main table').evaluateAll(tables => tables.every(t => t.scrollWidth <= t.parentElement!.clientWidth + 1))).toBe(true);
    const dollarPrices = prices.locator('tbody td:last-child span').filter({ hasText: 'US$' });
    expect(await dollarPrices.evaluateAll(cells => cells.length > 0 && cells.every(cell =>
      cell.clientHeight <= parseFloat(getComputedStyle(cell).lineHeight) + 1
    ))).toBe(true);
  }
  await page.setViewportSize({ width: 360, height: 810 });
  await prices.getByRole('button', { name: '7 days' }).click();
  await expect(summary).toContainText('Nomad');
  await expect(summary).not.toContainText('Ubigi');
  await expect(local).toContainText('R99 for 10 GB');
  await prices.getByRole('button', { name: '20 GB' }).click();
  await expect(local).toContainText('No single top-up');
  await prices.getByRole('button', { name: '3 GB' }).click();
  await expect(partners).toContainText('at least 3 GB valid for 7 days or longer');
  await expect(summary).toContainText('LET’S GO eSIM');
  await expect(summary).toContainText('Limited review history');
  await expect(summary).toContainText('Install on your travel day');
  await expect(prices.locator('tbody tr')).toHaveCount(8);
  const roamfly = prices.locator('tbody tr').filter({ hasText: 'Roamfly' });
  await expect(roamfly).toContainText('Limited review history');
  await expect(roamfly).toContainText('US$15.50');
  await prices.getByRole('button', { name: '14 days' }).click();
  await expect(summary).toContainText('3 GB valid for 15 days');
  await expect(letsGo.getByRole('link', { name: /plan source/ })).toHaveAttribute('href', /3gb-15-days$/);
  await prices.getByRole('button', { name: '30 days' }).click();
  await expect(summary).toContainText('US$6.11');
  await expect(prices.locator('tbody tr').first()).toContainText('R108');
  await expect(prices.locator('tbody tr').nth(1)).toContainText('R124');
  await expect(local).toContainText('R90 for 3 GB');
  await letsGo.getByRole('link', { name: 'Limited review history' }).click();
  await expect(ratings.locator('select')).toBeInViewport();
  await ratings.locator('select').selectOption('name');
  await expect(ratings.locator('tbody tr').first()).toContainText('Airalo');
  for (const option of ['play', 'apple', 'trust']) {
    await ratings.locator('select').selectOption(option);
    await expect(ratings.locator('tbody tr').first()).toContainText('Holafly');
    await expect(ratings.locator('tbody tr').nth(8)).toContainText('LET’S GO eSIM');
    await expect(ratings.locator('tbody tr').last()).toContainText('Roamfly');
  }
  for (const name of ['Roamfly', 'LET’S GO eSIM']) {
    const row = ratings.locator('tbody tr').filter({ hasText: name });
    await expect(row).toContainText('Unverified');
    await expect(row).toContainText('Insufficient reviews');
    await expect(row).toContainText('No score');
    await expect(row).not.toContainText('0.0');
  }
});

test('an old snapshot no longer labels a lowest price', async ({ page }) => {
  await page.clock.setFixedTime(new Date(Date.parse(priceCheck) + 30 * 86_400_000));
  await page.goto(travelRoute);
  const result = page.locator('#esim-options [role=status]');
  await expect(result).toContainText('Historical examples');
  await expect(result).not.toContainText('Lowest');
  await page.locator('#esim-options').getByRole('button', { name: '3 GB' }).click();
  await expect(result).toContainText('Historical examples');
  await expect(result).not.toContainText('LET’S GO');
});
