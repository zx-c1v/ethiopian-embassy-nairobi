import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUDIT_MAPPING,
  buildSearchCorpus,
  CONSULAR_SERVICES,
  DISPATCHES,
} from '../data/embassyData';
import { getSiteStrings } from '../i18n/strings';
import {
  filterConsularServices,
  filterDispatches,
  searchEmbassyContent,
  summarizeAuditStatus,
} from './embassySearch';

test('searchEmbassyContent finds Yellow Card and prioritizes title matches', () => {
  const corpus = buildSearchCorpus();
  const results = searchEmbassyContent(corpus, 'Yellow Card');
  assert.ok(results.length >= 1);
  assert.equal(results[0].route, 'consular');
  assert.match(results[0].title, /Yellow Card/i);
});

test('searchEmbassyContent requires all multi-word query terms to match', () => {
  const corpus = buildSearchCorpus();
  const results = searchEmbassyContent(corpus, 'State House Avenue');
  assert.ok(results.length >= 1);
  assert.equal(results[0].route, 'contact');

  const noMatch = searchEmbassyContent(corpus, 'Yellow Card zzzzzzz');
  assert.equal(noMatch.length, 0);
});

test('filterConsularServices filters accurately by category', () => {
  const all = filterConsularServices(CONSULAR_SERVICES, 'all');
  assert.equal(all.length, CONSULAR_SERVICES.length);

  const visas = filterConsularServices(CONSULAR_SERVICES, 'visa');
  assert.equal(visas.length, 1);
  assert.equal(visas[0].id, 'visa-services');
});

test('filterDispatches returns exact subset for selected category', () => {
  const bilateral = filterDispatches(DISPATCHES, 'Bilateral & Security');
  assert.ok(bilateral.length >= 2);
  for (const item of bilateral) {
    assert.equal(item.category, 'Bilateral & Security');
  }
});

test('summarizeAuditStatus accurately totals migration statuses', () => {
  const summary = summarizeAuditStatus(AUDIT_MAPPING);
  assert.equal(summary.total, AUDIT_MAPPING.length);
  assert.equal(
    summary.migrated + summary.linkedExternally + summary.flaggedForReview + summary.unreachableLive,
    summary.total
  );
});

test('getSiteStrings returns English strings and unofficial prototype disclaimer', () => {
  const strings = getSiteStrings('en');
  assert.equal(strings.locale, 'en');
  assert.match(strings.footer.disclaimer, /Independent portfolio concept\./);
});
