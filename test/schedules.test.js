'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { buildSchedule } = require('../src/schedule');

test('returns one row per month', () => {
  assert.equal(buildSchedule(500000, 24, 12).length, 12);
});

test('first month interest is opening balance times monthly rate', () => {
  const [first] = buildSchedule(500000, 24, 12);
  assert.equal(first.interest, 10000);
});

test('zero-interest loan is split into equal payments', () => {
  const rows = buildSchedule(120000, 0, 12);
  assert.ok(rows.every((row) => row.payment === 10000 && row.interest === 0));
});

test('rejects invalid input', () => {
  assert.throws(() => buildSchedule(0, 24, 12), RangeError);
  assert.throws(() => buildSchedule(500000, -1, 12), RangeError);
  assert.throws(() => buildSchedule(500000, 24, 0), RangeError);
  assert.throws(() => buildSchedule(500000, 24, 2.5), RangeError);
});
