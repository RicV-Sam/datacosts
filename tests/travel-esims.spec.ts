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
  await expect(prices.locator('tbody tr')).toHaveCount(6);
  await expect(summary).toContainText('Nomad');
  await expect(summary).toContainText('R247');
  await expect(ratings.locator('tbody tr')).toHaveCount(9);
  await expect(page.locator('main [href*="partnero"], main [href*="affiliate"], main [href*="impact.com"], main [rel~="sponsored"]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Ratings', exact: true })).toHaveAttribute('href', '#ratings');
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 875 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.locator('main table').evaluateAll(tables => tables.every(t => t.scrollWidth <= t.parentElement!.clientWidth + 1))).toBe(true);
  }
  await page.setViewportSize({ width: 360, height: 810 });
  await prices.getByRole('button', { name: '7 days' }).click();
  await expect(summary).toContainText('Nomad');
  await expect(summary).not.toContainText('Ubigi');
  await expect(local).toContainText('R99 for 10 GB');
  await prices.getByRole('button', { name: '20 GB' }).click();
  await expect(local).toContainText('No single top-up');
  await prices.getByRole('button', { name: '3 GB' }).click();
  await prices.getByRole('button', { name: '30 days' }).click();
  await expect(summary).toContainText('US$7.00');
  await expect(prices.locator('tbody tr').first()).toContainText('R124');
  await expect(local).toContainText('R90 for 3 GB');
  await page.getByRole('link', { name: 'Ratings', exact: true }).click();
  await expect(ratings.locator('select')).toBeInViewport();
  await ratings.locator('select').selectOption('name');
  await expect(ratings.locator('tbody tr').first()).toContainText('Airalo');
  for (const option of ['play', 'apple', 'trust']) {
    await ratings.locator('select').selectOption(option);
    await expect(ratings.locator('tbody tr').first()).toContainText('Holafly');
    await expect(ratings.locator('tbody tr').last()).toContainText('Roamfly');
  }
  await expect(ratings.locator('tbody tr').last()).toContainText('Unverified');
});

test('an old snapshot no longer labels a lowest price', async ({ page }) => {
  await page.clock.setFixedTime(new Date(Date.parse(priceCheck) + 30 * 86_400_000));
  await page.goto(travelRoute);
  const result = page.locator('#esim-options [role=status]');
  await expect(result).toContainText('Historical examples');
  await expect(result).not.toContainText('Lowest');
});
