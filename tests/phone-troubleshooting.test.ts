import assert from 'node:assert/strict';
import test from 'node:test';
import { getFixPage, getFixPath, simSwapWarningFixSlugs } from '../src/data/fixes';
import { settingsRoute } from '../src/data/internetSettings';
import { ussdRepository } from '../src/data/ussd';
import { getSitemapRoutes } from '../src/config/routeCatalog';

const phoneTasks = {
  'phone-says-no-internet-south-africa': /same Wi-Fi/i,
  'mobile-data-on-but-not-working': /selected for data/i,
  'whatsapp-not-working-on-mobile-data': /background data/i,
  'mobile-hotspot-not-working-south-africa': /Allow Others to Join/i,
  'cannot-receive-otp-mobile-data': /ordinary SMS|normal SMS/i,
  'how-to-check-your-own-number-south-africa': /MSISDN/
};

test('phone tasks have their own quick answers, sourced steps, FAQs and linked destinations', () => {
  const routes = new Set(getSitemapRoutes());
  for (const [slug, check] of Object.entries(phoneTasks)) {
    const page = getFixPage(slug);
    assert.ok(page, slug);
    assert.ok(routes.has(getFixPath(slug)));
    assert.match([...page.sections.steps, ...Object.values(page.quickAnswer)].join(' '), check);
    assert.doesNotMatch(JSON.stringify([page.summary, page.quickAnswer, page.sections, page.faqs, page.metaDescription]), /router dashboard|router lights|reset my router|router provider|LTE router guide|router login|check likely causes/i);
    assert.ok(page.officialSources?.length && page.officialSources.every(source => source.href.startsWith('https://')));
    assert.ok(page.sourceSummary?.includes('12 December 2026'));
    for (const related of page.relatedFixSlugs) assert.ok(getFixPage(related));
  }
});

test('SMS approvals stay distinct from mobile data failure and keep the SIM warning', () => {
  const slug = 'cannot-receive-otp-mobile-data';
  const page = getFixPage(slug)!;
  assert.ok(simSwapWarningFixSlugs.includes(slug));
  assert.match(page.quickAnswer.meaning, /registered number.*app approval/i);
  assert.match(page.sections.whatNotToDo.join(' '), /never read an OTP/i);
  assert.ok(page.relatedFixSlugs.includes('sim-swap-fraud-south-africa'));
});

test('own-number guide uses the current documented codes and omits unverified shortcuts', () => {
  const page = getFixPage('how-to-check-your-own-number-south-africa')!;
  const codes = ussdRepository.filter(entry => entry.id.endsWith('.check_number') && entry.dialable && entry.status === 'verified');
  assert.deepEqual(codes.map(entry => entry.network).sort(), ['Telkom', 'Vodacom']);
  const shown = [...new Set(JSON.stringify(page).match(/\*[\d*]+#/g))].sort();
  assert.deepEqual(shown, codes.map(entry => entry.code).sort());
  assert.match(page.summary, /tablet SIM/);
});

test('all network APN pages link to the shared settings finder', () => {
  for (const network of ['mtn', 'vodacom', 'telkom', 'cell-c', 'rain']) {
    const page = getFixPage(network + '-apn-settings')!;
    assert.ok(page.relatedDataCostLinks.some(link => link.href === settingsRoute), network);
  }
});
