import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { load } from 'cheerio';
import { TravelEsimComparison } from '../src/components/TravelEsimComparison';
import { providers, ratings, priceCheck, ratingCheck, limitedReviewCheck, travelRoute } from '../src/data/travelEsims';
import { fixedOffers, hasLimitedReviews, isRecentPriceCheck, localBundles, sortRatings, zar } from '../src/utils/travelEsims';
import { getRouteModifiedIso } from '../src/seo/contentDates';
import { discoveryGuides } from '../src/data/discoveryGuides';

test('the travel sample covers the requested days and GB with one qualifying package per provider', () => {
  for (const days of [7, 14, 30]) for (const gb of [1, 3, 5, 10, 20]) {
    const rows = fixedOffers(gb, days);
    assert.equal(rows.length, gb <= 3 ? 8 : 7);
    assert.equal(rows.some(r => r.name === 'Roamfly'), gb <= 3);
    assert.equal(new Set(rows.map(r => r.name)).size, rows.length);
    rows.forEach((r, index) => {
      const eligible = providers.find(p => p.name === r.name)!.plans.filter(([size, duration]) => size >= gb && duration >= days);
      assert.equal(r.usd, Math.min(...eligible.map(p => p[2])));
      assert.ok(r.size >= gb && r.duration >= days);
      assert.ok(!index || rows[index-1].usd <= r.usd);
      assert.ok(r.source.startsWith('https://'));
      assert.doesNotMatch(r.source, /affiliate|utm_|partnero|impact\.com|pxf\.io|go\.saily\.site|aff_id/i);
    });
  }
  assert.deepEqual(fixedOffers(10, 31), []);
  assert.deepEqual(fixedOffers(0, 30), []);
  assert.deepEqual(fixedOffers(10, NaN), []);
  const month = fixedOffers(10, 30);
  assert.deepEqual(month.map(row => row.name), ['Nomad','LET’S GO eSIM','Ubigi','Roamless','Yesim','Jetpac','Saily']);
  assert.deepEqual(month.filter(row => row.promotion).map(row => row.name), ['Yesim', 'Jetpac']);
  assert.equal(month[0].usd, 14);
  assert.equal(zar(month[0].usd), 247);
  assert.equal(zar(fixedOffers(3, 30)[0].usd), 108);
  assert.equal(month[2].networks, 'MTN / Telkom');
  assert.match(month[2].source, /south-africa-10gb-30-days\/$/);
  assert.equal(fixedOffers(10, 7).find(row => row.name === 'Ubigi')!.networks, null);
  assert.deepEqual(fixedOffers(10, 7).slice(0, 3).map(r => [r.name, r.usd]), [['Nomad',14],['LET’S GO eSIM',14.97],['Ubigi',18]]);
  assert.equal(fixedOffers(3, 14).find(row => row.name === 'Ubigi')!.duration, 15);
  assert.equal(fixedOffers(3, 30).find(row => row.name === 'Ubigi')!.size, 10);
});

test('only the disclosed partner buttons use the approved tracking links', () => {
  const $ = load(renderToStaticMarkup(createElement(TravelEsimComparison)));
  const partners = $('#esim-options aside');
  assert.match(partners.text(), /Affiliate links.*may earn a commission/);
  assert.equal(partners.prevAll('table').length, 1);
  assert.deepEqual(partners.find('a').map((_, a) => $(a).attr('href')).get(), [
    'https://lotusflareinc.pxf.io/VOGGVk',
    'https://go.saily.site/aff_c?offer_id=101&aff_id=18619',
  ]);
  assert.equal(partners.find('a[rel~="sponsored"][rel~="nofollow"][rel~="noopener"]').length, 2);
  assert.equal($('a[rel~="sponsored"], [href*="pxf.io"], [href*="go.saily.site"]').length, 2);
  assert.equal($('a[aria-label="Nomad South Africa plan source"]').attr('href'), 'https://www.nomadesim.com/en/south-africa-eSIM');
  assert.equal($('a[aria-label="Saily South Africa plan source"]').attr('href'), 'https://saily.com/esim-south-africa/');
});

test('limited reviews do not change pricing, plan validity or source links', () => {
  const plans = new Set<string>();
  for (const days of [7, 14, 30]) for (const gb of [1, 3, 5, 10, 20]) {
    const rows = fixedOffers(gb, days);
    const offer = rows.find(r => r.name === 'LET’S GO eSIM')!;
    assert.equal(offer.networks, 'MTN / Telkom SA / Vodacom (3G/4G)');
    assert.equal(offer.startsOnInstall, true);
    assert.equal(offer.source, `https://letsgosim.com/esim/south-africa/${offer.size}gb-${offer.duration}-days`);
    plans.add(offer.source);
    const roamfly = rows.find(r => r.name === 'Roamfly');
    if (roamfly) {
      assert.deepEqual([roamfly.size, roamfly.duration, roamfly.usd, roamfly.networks], [3, 30, 15.50, null]);
      assert.equal(roamfly.source, 'https://www.roamfly.co/esim-south-africa');
    }
  }
  assert.equal(plans.size, 13);
  assert.equal(fixedOffers(1, 7)[0].usd, 2.32);
  assert.equal(fixedOffers(3, 14)[0].duration, 15);
  assert.equal(fixedOffers(3, 14)[0].usd, 5.62);
  assert.equal(fixedOffers(10, 30)[1].usd, 17.23);
  assert.equal(zar(fixedOffers(10, 30)[1].usd), 305);
  assert.ok(providers.every(p => ratings.some(r => r.name === p.name)));
});

test('local prepaid examples exclude promotional extras and honour duration', () => {
  assert.deepEqual(localBundles(10, 7), {air:[10,150], bank:[10,7,99]});
  assert.deepEqual(localBundles(10, 14).bank, [10,30,150]);
  assert.deepEqual(localBundles(20, 30), {air:undefined, bank:[20,30,250]});
  assert.deepEqual(localBundles(3, 30).air, [5,100]);
});

test('ratings keep unknown scores out of ties and link to each public listing', () => {
  assert.equal(ratings.length, 10);
  const limited = ['LET’S GO eSIM', 'Roamfly'];
  assert.deepEqual(ratings.filter(r => hasLimitedReviews(r.name)).map(r => r.name), limited);
  assert.equal(hasLimitedReviews('Unknown provider'), true);
  for (const row of ratings) {
    assert.ok(row.apple.url.startsWith('https://apps.apple.com/za/'));
    assert.equal(new URL(row.play.url).searchParams.get('gl'), 'ZA');
    if (row.trust) assert.equal(new URL(row.trust.url).hostname, 'www.trustpilot.com');
    for (const value of [row.apple, row.play, row.trust]) {
      if (value?.score == null) {
        assert.ok(limited.includes(row.name));
        assert.equal(value?.count ?? null, null);
      }
      else assert.ok(value.score > 0 && value.score <= 5 && Number(value.count) > 0);
    }
  }
  for (const key of ['trust', 'apple', 'play'] as const) {
    const sorted = sortRatings(key);
    assert.deepEqual(sorted.slice(-2).map(r => r.name), limited);
    assert.equal(sorted[0].name, 'Holafly');
  }
  assert.deepEqual(sortRatings('trust').slice(0,3).map(row => row.name), ['Holafly','Saily','Jetpac']);
  assert.equal(sortRatings('name')[0].name, 'Airalo');
});

test('pricing recency is independent of route metadata and falls back to historical examples', () => {
  assert.equal(priceCheck, '2026-12-17');
  assert.equal(ratingCheck, '2026-12-16');
  assert.equal(limitedReviewCheck, '2026-12-17');
  assert.equal(isRecentPriceCheck(new Date('2026-12-16T23:59:59Z')), false);
  assert.equal(isRecentPriceCheck(new Date('2027-01-15T23:59:59Z')), true);
  assert.equal(isRecentPriceCheck(new Date('2027-01-16T00:00:00Z')), false);
  const guide = discoveryGuides.find(g => g.slug === 'vodacom-prepaid-esim-setup')!;
  assert.equal(getRouteModifiedIso(travelRoute), '2026-12-18T00:00:00.000Z');
  assert.equal(getRouteModifiedIso('/guides/' + guide.slug + '/'), '2026-12-16T00:00:00.000Z');
  assert.equal(guide.lastReviewedAt, '2026-12-16');
  assert.match(guide.intro, /R15.*R20 airtime.*VodaPay.*R25/);
  assert.ok(guide.officialSources?.some(s => s.href.endsWith('/terms/esim-transfer')));
  assert.ok(guide.officialSources?.some(s => s.href.endsWith('/help/sim-cards-esim-and-puk')));
});
