import { test, expect } from '@playwright/test';
import { providers, devices, settingsRoute, type Device } from '../src/data/internetSettings';

test('the settings finder pairs all five SIMs with the selected device on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(settingsRoute);
  const finder = page.getByRole('region', { name: 'Internet settings finder' });
  await expect(finder).toHaveClass(/\bgoogle-anno-skip\b/);
  const result = finder.locator('[aria-live]');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://datacost.co.za' + settingsRoute);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(finder.locator('input:not([type="radio"]),textarea')).toHaveCount(0);
  for (const provider of providers) {
    await finder.locator('label').filter({ hasText: provider.name }).click();
    for (const device of Object.keys(devices) as Device[]) {
      await finder.locator('label').filter({ hasText: devices[device].label }).click();
      const method = device === 'router' ? provider.router : provider.phone;
      await expect(result).toContainText(method.heading);
      await expect(result).toContainText(method.detail);
      await expect(result.getByRole('link', { name: provider.name + ' support' })).toHaveAttribute('href', method.source);
      const path = provider.slug === 'rain' && device === 'router'
        ? '/fix/rain-5g-not-working/' : '/fix/' + provider.slug + '-apn-settings/';
      await expect(result.locator('.google-anno')).toHaveCount(0);
      await expect(result.locator('a').first()).toHaveAttribute('href', path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
  }
});

test('night checker switches products without carrying forward another network’s result', async ({ page }) => {
  await page.goto('/guides/cheap-night-data-south-africa/');
  const checker = page.locator('#night-data-checker');
  await expect(checker).toHaveClass(/\bgoogle-anno-skip\b/);
  const bundle = checker.locator('#night-bundle');
  const network = checker.locator('#night-network');
  await expect(bundle).toBeDisabled();
  await network.selectOption('MTN');
  await bundle.selectOption({ label: 'Night Express (daily or monthly)' });
  await expect(checker.getByRole('status')).toContainText('04:59');
  await network.selectOption('Cell C');
  await expect(bundle).toHaveValue('');
  await expect(checker.getByRole('status')).not.toContainText('04:59');
  await bundle.selectOption('other');
  await expect(checker.getByRole('status')).toContainText('Hours unconfirmed');
});

test('callback and Rain price answers exclude inline ad links', async ({ page }) => {
  for (const [path, selector] of [
    ['/ussd-codes-south-africa/', '#please-call-me-codes'],
    ['/network/rain/', 'section[aria-labelledby="rain-wifi-prices"]'],
  ]) {
    await page.goto(path);
    const section = page.locator(selector);
    await expect(section).toHaveClass(/\bgoogle-anno-skip\b/);
    await expect(section.locator('.google-anno')).toHaveCount(0);
  }
});
