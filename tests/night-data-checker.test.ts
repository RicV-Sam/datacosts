import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { NightDataChecker } from '../src/components/NightDataChecker';
import { NightDataRules } from '../src/components/NightDataRules';
import { nightDataWindows } from '../src/data/nightDataWindows';
import { formatNightTime, nightWindowStatus, southAfricanMinute } from '../src/utils/nightDataTime';

test('SAST changes day at 22:00 UTC year-round, independently of the device time zone', () => {
  for (const day of ['2026-01-31', '2026-07-31', '2026-12-31']) {
    assert.equal(formatNightTime(southAfricanMinute(Date.parse(day + 'T21:59:59Z'))), '23:59');
    assert.equal(formatNightTime(southAfricanMinute(Date.parse(day + 'T22:00:00Z'))), '00:00');
  }
});

test('each product has its own start, cautious stop and countdown through midnight', () => {
  const cases: [string, number, number][] = [
    ['Night Owl (standalone)', 0, 300], ['Prepaid LTE with Night Owl', 0, 300],
    ['Night Express (daily or monthly)', 1, 299], ['BozzaGigs LTE Night Express', 1, 299],
    ['Night Surfer (once-off)', 0, 420], ['Daily Nite', 60, 420],
    ['30-day bundle with Nite data', 0, 300], ['Day-by-Day with night data', 0, 300]
  ];
  for (const [name, start, stop] of cases) {
    const rule = nightDataWindows.find(item => item.name === name);
    assert.ok(rule, name);
    assert.deepEqual(nightWindowStatus(rule, 1439), { open: false, boundary: start, minutes: start + 1 });
    assert.deepEqual(nightWindowStatus(rule, (start + 1439) % 1440), { open: false, boundary: start, minutes: 1 });
    assert.deepEqual(nightWindowStatus(rule, start), { open: true, boundary: stop, minutes: stop - start });
    assert.deepEqual(nightWindowStatus(rule, stop - 1), { open: true, boundary: stop, minutes: 1 });
    assert.deepEqual(nightWindowStatus(rule, stop), { open: false, boundary: start, minutes: 1440 - stop + start });
  }
});

test('the static checker links to source-backed times without a build-time answer', () => {
  const html = renderToStaticMarkup(React.createElement(MemoryRouter, {},
    React.createElement(NightDataChecker), React.createElement(NightDataRules)));
  assert.match(html, /href="#night-data-hours"/);
  assert.match(html, /id="night-data-hours"/);
  assert.doesNotMatch(html, /Within night hours|Outside night hours|\d\d:\d\d SAST/);
  assert.match(html, /23:59–05:00/);
  assert.match(html, /00:01–04:59/);
  for (const rule of nightDataWindows) assert.ok(html.includes(`href="${rule.source}"`));
});
