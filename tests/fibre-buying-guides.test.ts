import assert from 'node:assert/strict';
import test from 'node:test';
import { fibrePageBySlug, fibrePages, fibreSourceById } from '../src/data/fibre';

const budget = fibrePageBySlug['cheapest-fibre-packages-south-africa'];
const frogfoot = fibrePageBySlug['frogfoot-fibre-south-africa'];

test('prepaid totals cover two vouchers at the same speed, with monthly billing separate', () => {
  const example = budget.blocks.find(block => block.id === 'first-payment');
  assert.ok(example?.type === 'table');
  assert.match(example.intro!, /standard installation and connection at R0/);
  assert.match(budget.quickAnswer, /monthly billing.*prepaid voucher/);
  assert.equal(example.rows.length, 3);
  for (const row of example.rows) {
    const firstPayment = Number(row.value.match(/R(\d+)/)?.[1]);
    const costs = Array.from(row.note.matchAll(/R([\d,]+)/g), m => Number(m[1].replaceAll(',', '')));
    assert.ok(firstPayment > 0);
    assert.deepEqual(costs, [firstPayment, firstPayment * 2]);
  }
  const shortlist = budget.blocks.find(block => block.id === 'cheap-prices');
  assert.ok(shortlist?.type === 'price-table' && shortlist.currentOnly);
  assert.equal(shortlist.filter?.maxMonthlyPrice, 550);
});

test('Frogfoot maps the address before comparing distinct Air and standard packages', () => {
  const [address, packages] = frogfoot.blocks;
  assert.ok(address.type === 'bullets' && address.sourceIds?.includes('frogfoot-coverage'));
  assert.ok(packages.type === 'table');
  assert.match(packages.rows[0].label, /Air/);
  assert.match(packages.rows[1].label, /Standard/);
  assert.match(frogfoot.quickAnswer, /Wi-Fi only/);
  assert.deepEqual(packages.sourceIds, ['axxess-frogfoot-air', 'axxess-frogfoot']);
});

test('both buying guides have provider evidence and links from related fibre pages', () => {
  for (const guide of [budget, frogfoot]) {
    const ids = [...guide.sourceIds, ...guide.blocks.flatMap(block => 'sourceIds' in block ? block.sourceIds ?? [] : [])];
    for (const id of ids) assert.match(fibreSourceById[id].url, /^https:\/\//);
    const sources = fibrePages.filter(page =>
      page.relatedLinks.some(link => link.href === guide.path) ||
      page.blocks.some(block => 'links' in block && block.links?.some(link => link.href === guide.path))
    );
    assert.ok(sources.some(page => page.slug === 'how-to-check-fibre-coverage-south-africa'));
    assert.ok(sources.length >= 4, guide.slug);
  }
});
