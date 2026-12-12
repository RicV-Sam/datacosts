import { expect, test } from '@playwright/test';

test('Please Call Me uses the sending SIM and keeps the recipient off the page', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/ussd-codes-south-africa/');
  await page.locator('main header a[href="#please-call-me-codes"]').click();
  const guide = page.locator('#please-call-me-codes');
  await expect(guide).toBeInViewport();
  await expect(guide.locator('input:not([type="radio"]), textarea, a[href^="tel:"]')).toHaveCount(0);

  for (const [network, prefix] of Object.entries({ MTN: '121', Vodacom: '140', Telkom: '140', 'Cell C': '111' })) {
    const option = guide.getByRole('radio', { name: new RegExp(network) });
    await option.check();
    await expect(option).toBeChecked();
    const example = guide.locator('[aria-live]');
    await expect(example).toContainText(`${network} example`);
    await expect(example.locator('code')).toHaveText(`*${prefix}*082XXXXXXX#`);
    await expect(guide.locator('label').filter({ hasText: network }).locator('code')).toHaveText(`*${prefix}*number#`);
    expect(await guide.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
  }

  await expect(guide).toContainText('*121#');
  await expect(guide.locator('a[href^="https://"]')).toHaveCount(4);
  await guide.getByRole('link', { name: /copy or save/i }).click();
  await expect(page).toHaveURL(/\/save-ussd-codes\/$/);
});
