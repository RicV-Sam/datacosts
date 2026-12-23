import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { getIndexableRoutes, getPrerenderRoutes, getSitemapRoutes } from '../src/config/routeCatalog';
import { getRedirectAlias, REDIRECT_ALIASES } from '../src/config/redirectAliases';
import { bundles } from '../src/data';
import { rainHomeWifi, rainHomeWifiSchema } from '../src/data/rainHomeWifi';
import { NetworkPage } from '../src/pages/NetworkPage';
import { NetworkCard } from '../src/components/NetworkCards';
import { getNetworkModifiedIso, getNetworkPageModifiedIso, getNetworkUssdModifiedIso } from '../src/seo/contentDates';

const LEGACY_RAIN_PATH = '/network/rain/rain-unlimited-4g-data-price/';
const CANONICAL_RAIN_PATH = '/network/rain/';

function renderNetwork(slug: string): string {
  return renderToStaticMarkup(React.createElement(MemoryRouter, {},
    React.createElement(HelmetProvider, {}, React.createElement(NetworkPage, {
      networkSlug: slug, onNavigate: () => {}, onScrollTo: () => {}
    }))));
}

test('legacy Rain route is a prerendered alias to the canonical network hub', () => {
  const alias = getRedirectAlias(LEGACY_RAIN_PATH);
  assert.equal(alias?.to, CANONICAL_RAIN_PATH);
  assert.equal(REDIRECT_ALIASES.filter((entry) => entry.from === LEGACY_RAIN_PATH).length, 1);

  assert.ok(getPrerenderRoutes().includes(LEGACY_RAIN_PATH));
  assert.ok(!getIndexableRoutes().includes(LEGACY_RAIN_PATH));
  assert.ok(!getSitemapRoutes().includes(LEGACY_RAIN_PATH));

  assert.ok(getIndexableRoutes().includes(CANONICAL_RAIN_PATH));
  assert.ok(getSitemapRoutes().includes(CANONICAL_RAIN_PATH));
});

test('historical Rain evidence identity remains stable while its product evidence is current', () => {
  const bundle = bundles.find((entry) => entry.id === 'rain-unlimited-4g');
  assert.ok(bundle, 'legacy Rain evidence record must remain available to the evidence registry');
  assert.equal(bundle.slug, 'rain-unlimited-4g-data-price');
  assert.equal(bundle.name, 'Rain unlimited home up to 30Mbps');
  assert.equal(bundle.sourceUrl, 'https://www.rain.co.za/5Ghomewifi');
  assert.equal(bundle.lastVerified, '2026-12-17');

  assert.ok(!getPrerenderRoutes().includes('/network/rain/rain-unlimited-5g-data-price/'));
});

test('Rain renders unlimited home plans and qualified account help without prepaid USSD promises', () => {
  const html = renderNetwork('rain');
  const table = html.match(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
  assert.ok(table, 'Rain price table must render without JavaScript');
  assert.equal((table.match(/<tr\b/g) ?? []).length, 3);
  assert.equal((html.match(/<table\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /\/GB|Best Value|Monthly Once-off|Rain prepaid bundle prices|Rain airtime advance codes|commonly used Rain USSD/);
  assert.match(html, /Rain 5G home WiFi prices/);
  assert.match(html, /month to month/);
  assert.match(html, /17 December 2026/);
  assert.match(html, /amount due today, the delivery charge and your next payment date/);
  assert.match(html, /return loaned equipment/);
  assert.match(html, /R995 a month/);
  assert.match(html, /Rain account and balance help/);
  assert.match(html, /legacy 4G Mobile Services terms/);
  assert.match(html, /href="https:\/\/www\.rain\.co\.za\/faqs"[^>]*>Rain&#x27;s official FAQ/);
  assert.match(html, /Official Rain account help/);
  assert.doesNotMatch(html, /href="\/fix\/rain-balance-check\/"/);
  const compact = table.replace(/\s/g, '');
  assert.match(compact, /Upto30Mbps.*R679.*R8148/);
  assert.match(compact, /Upto60Mbps.*R799.*R9588/);
  assert.match(compact, /Noplanspeedcap.*twoWiFiextenders.*R1199.*R14388/);
  for (const url of Object.values(rainHomeWifi.sources)) {
    assert.ok(html.includes(`href="${url}"`), `missing source link to ${url}`);
  }
});

test('Rain schema lists fixed home services, monthly costs and no implied stock status', () => {
  const schema = rainHomeWifiSchema('https://datacost.co.za/network/rain/');
  assert.deepEqual(schema.itemListElement.map(({ item }) => item.offers.priceSpecification.price), [679, 799, 1199]);
  for (const { item } of schema.itemListElement) {
    assert.equal(item.serviceType, '5G home WiFi');
    assert.equal(item.offers.priceSpecification.unitCode, 'MON');
    assert.equal(item.offers.priceSpecification.priceCurrency, 'ZAR');
    assert.ok(!('availability' in item.offers));
  }
});

test('each operator links to settings and Vodacom connects the two night data tools', () => {
  for (const slug of ['cell-c', 'mtn', 'rain', 'telkom', 'vodacom']) {
    const html = renderNetwork(slug);
    assert.ok(html.includes('href="/guides/internet-settings-south-africa/"'), slug);
    if (slug === 'vodacom') {
      assert.ok(html.includes('href="/network/vodacom/night-data/"'));
      assert.ok(html.includes('href="/guides/cheap-night-data-south-africa/"'));
    }
  }
});

test('finite MTN value formatting and other operator copy survive the scoped corrections', () => {
  const mtn = renderNetwork('mtn');
  assert.match(mtn, /R\d+\.\d{2}\/GB/);
  assert.match(mtn, /Monthly Once-off/);
  assert.match(mtn, /MTN USSD codes/);
  assert.match(mtn, /Personalised offers vary by SIM, tariff and campaign/);
  assert.doesNotMatch(mtn, /Personalised deals such as Just 4 You/);
  const vodacom = renderNetwork('vodacom');
  assert.match(vodacom, /Vodacom prepaid bundle prices/);
  assert.match(vodacom, /Personalised deals such as Just 4 You/);
  assert.doesNotMatch(vodacom, /Not applicable — unlimited plan/);
});

test('bundle, eSIM and USSD dates follow their separate source reviews', () => {
  for (const slug of ['rain', 'mtn', 'vodacom']) {
    assert.equal(getNetworkPageModifiedIso(slug), slug === 'mtn'
      ? '2026-12-23T00:00:00.000Z'
      : '2026-12-17T00:00:00.000Z');
    const network = slug === 'mtn' ? 'MTN' : slug === 'rain' ? 'Rain' : 'Vodacom';
    const card = renderToStaticMarkup(React.createElement(NetworkCard, { network, onViewDeals: () => {} }));
    assert.match(card, /Latest bundle check · 17 December 2026/);
    assert.doesNotMatch(card, /16 December 2026/);
    const html = renderNetwork(slug);
    assert.match(html, slug === 'vodacom'
      ? /eSIM guidance checked 17 December 2026/
      : /eSIM guidance checked 16 December 2026/);
    assert.ok(html.includes('href="/travel-sims-south-africa/"'));
    assert.equal(getNetworkModifiedIso(slug), '2026-12-17T00:00:00.000Z');
    if (slug !== 'rain') assert.match(html, /prepaid bundle prices \(17 December 2026\)/);
    assert.equal(getNetworkUssdModifiedIso(slug), '2026-09-01T00:00:00.000Z');
  }
});
