import test from 'node:test';
import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { profiles, places } from '../src/data/catalog.js';
import { media } from '../src/data/media.js';
import { quiz, checklist, census } from '../src/data/learning.js';
import {
  searchProfiles,
  calculateQuiz,
  uniqueToggle,
  validateCustom,
  safeUrl,
  escapeHtml,
  read,
  write,
} from '../src/state.js';
import { catalogResponse } from '../server/catalog.js';
import * as v from '../src/view.js';

test('all original profiles and six destinations are retained with unique IDs', () => {
  assert.equal(profiles.length, 12);
  assert.equal(places.length, 6);
  assert.equal(new Set(profiles.map((p) => p.id)).size, 12);
  assert.equal(new Set(places.map((p) => p.id)).size, 6);
  for (const p of places) {
    assert.ok(p.related.every((id) => profiles.some((x) => x.id === id)));
    assert.ok(p.position.every((x) => x > 0 && x < 100));
  }
});
test('every catalogue and map photo has a licensed local asset', async () => {
  for (const photo of [...profiles.map((p) => p.image), ...places.flatMap((p) => p.images)]) {
    const m = media[photo];
    assert.ok(m, photo);
    assert.ok(m.author && m.license && m.source);
    await access(new URL('../' + m.path.slice(2), import.meta.url));
  }
});
test('catalogue filtering supports Sinhala and English names and empty results', () => {
  assert.ok(searchProfiles(profiles, 'රාජා').length > 0);
  assert.equal(searchProfiles(profiles, 'nadungamuwa')[0].id, 'nadungamuwa-raja');
  assert.equal(searchProfiles(profiles, 'no such profile').length, 0);
  assert.ok(searchProfiles(profiles, '', 'wild').every((p) => p.category === 'wild'));
  assert.equal(searchProfiles(profiles, '', 'all', 'name').length, 12);
});
test('favorite and itinerary toggles are reversible', () => {
  const selected = uniqueToggle([], 'raja');
  assert.deepEqual(selected, ['raja']);
  assert.deepEqual(uniqueToggle(selected, 'raja'), []);
});
test('quiz scoring, incomplete quizzes and answer bounds', () => {
  assert.equal(quiz.length, 6);
  assert.equal(
    calculateQuiz(
      quiz.map((q) => q.answer),
      quiz,
    ),
    6,
  );
  assert.equal(calculateQuiz([], quiz), 0);
  assert.equal(calculateQuiz([quiz[0].answer], quiz), 1);
  assert.ok(quiz.every((q) => q.answer >= 0 && q.answer < q.options.length));
  assert.equal(checklist.length, 5);
});
test('unsafe profile input is escaped and javascript/data URLs rejected', () => {
  assert.equal(
    escapeHtml('<img src=x onerror="alert(1)">'),
    '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;',
  );
  assert.equal(safeUrl('javascript:alert(1)'), '');
  assert.equal(safeUrl('data:text/html,x'), '');
  assert.equal(safeUrl('http://example.com/x'), '');
  assert.equal(validateCustom('Ab', 'A valid descriptive text', 'javascript:alert(1)'), false);
  assert.equal(
    validateCustom('Elephant', 'A valid descriptive text', 'https://example.com/photo.jpg'),
    true,
  );
  assert.equal(validateCustom('X', 'Too short', ''), false);
});
test('unavailable or corrupted storage safely falls back', () => {
  const old = globalThis.localStorage;
  const data = new Map();
  globalThis.localStorage = {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
  };
  try {
    assert.equal(write('test', ['raja']), true);
    assert.deepEqual(read('test', [], Array.isArray), ['raja']);
    data.set('gaja:v2:test', '{broken');
    assert.deepEqual(read('test', [], Array.isArray), []);
    data.set('gaja:v2:test', '"bad"');
    assert.deepEqual(read('test', [], Array.isArray), []);
  } finally {
    if (old === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = old;
  }
});
test('read-only catalogue API validates queries and returns relevant records', () => {
  let r = catalogResponse(new URLSearchParams('type=all'));
  assert.equal(r.status, 200);
  assert.equal(r.body.data.profiles.length, 12);
  assert.equal(r.body.data.places.length, 6);
  r = catalogResponse(new URLSearchParams('type=profiles&id=raja'));
  assert.equal(r.body.data.id, 'raja');
  assert.ok(r.body.data.attribution);
  r = catalogResponse(new URLSearchParams('type=places&id=not-found'));
  assert.equal(r.status, 404);
  r = catalogResponse(new URLSearchParams('category=wild'));
  assert.ok(r.body.data.every((p) => p.category === 'wild'));
  assert.equal(catalogResponse(new URLSearchParams('type=unknown')).status, 400);
  assert.equal(catalogResponse(new URLSearchParams('category=bad')).status, 400);
  assert.equal(catalogResponse(new URLSearchParams('q=' + 'a'.repeat(151))).status, 400);
});
const baseState = {
  heroSlide: 0,
  route: 'home',
  saved: [],
  plan: [],
  custom: [],
  checks: [],
  query: '',
  category: 'all',
  sort: 'featured',
  place: 'minneriya',
  placeImage: 0,
  quiz: { index: 0, answers: [] },
  best: 0,
  gallery: 'All',
  visitDate: '',
  visitNotes: '',
};
test('all page templates render with expected navigation and controls', () => {
  for (const fn of [
    v.home,
    v.heritage,
    v.mapView,
    v.conservation,
    v.learn,
    v.planner,
    v.gallery,
    v.about,
    v.credits,
  ]) {
    const html = fn(baseState);
    assert.match(html, /<h1>/);
    assert.ok(html.length > 800);
  }
  assert.match(v.collection(baseState, profiles), /No saved stories/);
  assert.match(v.mapView(baseState), /sri-lanka-map.svg/);
  assert.equal((v.mapView(baseState).match(/class="map-marker /g) || []).length, 6);
  assert.match(v.learn(baseState), /Question 1 of 6/);
  assert.match(
    v.learn({ ...baseState, quiz: { index: 6, answers: quiz.map((q) => q.answer) } }),
    /Elephant Guardian/,
  );
  assert.match(
    v.conservation({ ...baseState, checks: checklist.map((c) => c.id) }),
    /Download badge/,
  );
  assert.match(v.home({ ...baseState, heroSlide: 1 }), /Photo:/);
  assert.match(v.profileDialog(profiles[0], baseState), /Original photo|Source/);
});
test('user-created profiles cannot inject executable markup', () => {
  const p = {
    ...profiles[0],
    name: '<script>alert(1)</script>',
    short: '<img src=x onerror=alert(1)>',
    image: 'javascript:alert(1)',
    category: 'custom',
  };
  const html = v.card(p, []);
  assert.ok(!html.includes('<script>'));
  assert.ok(!html.includes('<img src=x'));
  assert.ok(!html.includes('javascript:'));
  assert.ok(html.includes('&lt;script&gt;'));
});
test('conservation estimates have clear source and year', () => {
  assert.deepEqual(
    census.map((x) => x.year),
    [2011, 2024],
  );
  assert.ok(census.every((x) => x.url.startsWith('https://') && x.source));
});
