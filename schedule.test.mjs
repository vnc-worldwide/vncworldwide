import test from 'node:test';
import assert from 'node:assert/strict';
import { gatherings, languages } from './content.mjs';
import { churchHours, formatTime, sitemap } from './build.mjs';
import { formatNight, gentToday, nextNight } from './static/schedule.js';

const night = (iso) => nextNight(5, gentToday(new Date(iso)));
const vigil = (iso) => night(iso).from.toISOString().slice(0, 10);

test('last Friday of the month', () => {
  assert.equal(vigil('2024-01-10T12:00:00+01:00'), '2024-01-26');
  assert.equal(vigil('2026-12-31T12:00:00+01:00'), '2027-01-29');
});
test('stays through the Saturday it runs into, winter and summer', () => {
  assert.equal(vigil('2027-01-30T00:01:00+01:00'), '2027-01-29');
  assert.equal(vigil('2027-01-30T23:59:00+01:00'), '2027-01-29');
  assert.equal(vigil('2027-01-31T00:01:00+01:00'), '2027-02-26');
  assert.equal(vigil('2027-07-31T23:59:00+02:00'), '2027-07-30');
  assert.equal(vigil('2027-08-01T00:01:00+02:00'), '2027-08-27');
});
test('a vigil that crosses into the next month', () => {
  assert.equal(vigil('2027-05-01T10:00:00+02:00'), '2027-04-30');
  assert.equal(vigil('2027-05-02T00:01:00+02:00'), '2027-05-28');
});
test('how the night is written', () => {
  const write = (iso) => Object.values(languages).map((l) => formatNight(night(iso), l.locale, l.night));
  assert.deepEqual(write('2027-01-10T12:00:00+01:00'), ['night of 29 to 30 January', 'nuit du 29 au 30 janvier', 'nacht van 29 op 30 januari']);
  assert.deepEqual(write('2027-04-10T12:00:00+02:00'), ['night of 30 April to 1 May', 'nuit du 30 avril au 1er mai', 'nacht van 30 april op 1 mei']);
});
test('time formats', () => {
  const [sunday, prayer, , , midnight] = gatherings;
  assert.deepEqual(['en', 'fr', 'nl'].map((l) => formatTime(sunday, l)), ['10:30 AM – 1 PM', '10h30 – 13h', '10u30 – 13u']);
  assert.equal(formatTime(prayer, 'en'), '8 – 9 PM');
  assert.equal(formatTime(midnight, 'fr'), 'Minuit');
});
test('what search engines read', () => {
  assert.deepEqual(churchHours.map((h) => [h.dayOfWeek, h.opens, h.closes]), [['https://schema.org/Sunday', '10:30', '13:00']]);
  assert.deepEqual(sitemap('https://x.test').match(/(?<=<loc>)[^<]+/g), ['https://x.test/', 'https://x.test/fr', 'https://x.test/nl']);
});
