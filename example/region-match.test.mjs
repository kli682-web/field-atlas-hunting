import assert from 'node:assert/strict';
import test from 'node:test';
import { regionMatch } from './region-match.mjs';

test('a precise fix near the centre certifies the photo', () => {
  assert.equal(regionMatch({ distance: 120, accuracy: 15, radius: 1000 }), 'match');
});

test('a distant mainland fix can rule out an island even indoors', () => {
  assert.equal(regionMatch({ distance: 25000, accuracy: 3000, radius: 1000 }), 'outside');
});

test('a fix straddling a park boundary remains uncertain', () => {
  assert.equal(regionMatch({ distance: 1040, accuracy: 100, radius: 1000 }), 'uncertain');
});

test('the campus demo allows an approximate indoor fix up to its 3 km limit', () => {
  const indoor = { distance: 2700, accuracy: 3000, radius: 3000 };
  assert.equal(regionMatch(indoor), 'uncertain');
  assert.equal(regionMatch({ ...indoor, campusDemo: true }), 'match');
  assert.equal(regionMatch({ ...indoor, accuracy: 3001, campusDemo: true }), 'uncertain');
});

test('a missing accuracy reading leaves the location unverified', () => {
  assert.equal(regionMatch({ distance: 120, radius: 1000 }), 'unavailable');
});
