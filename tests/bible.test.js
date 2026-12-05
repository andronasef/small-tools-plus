import { test, expect } from 'bun:test';
import { BOOKS, OT, schedule, dayIndex } from '../public/bible.js';

const all = BOOKS.map((_, i) => i);
const verses = (b, c) => BOOKS[b].v[c - 1];

test('canon totals match Van Dyck / KJV', () => {
  expect(BOOKS.length).toBe(66);
  expect(BOOKS.reduce((s, b) => s + b.v.length, 0)).toBe(1189);
  expect(BOOKS.reduce((s, b) => s + b.v.reduce((a, x) => a + x, 0), 0)).toBe(31102);
  expect(BOOKS.slice(0, OT).reduce((s, b) => s + b.v.length, 0)).toBe(929);
  expect(BOOKS[18].v.length).toBe(150);
});

test('fewer chapters than days: no split, order kept', () => {
  const s = schedule([31], 7); // يونان
  expect(s.length).toBe(7);
  expect(s.flat().map(x => x.c)).toEqual([1, 2, 3, 4]);
});

test('whole Bible in 30 days: each chapter once, days balanced', () => {
  const s = schedule(all, 30), flat = s.flat();
  expect(flat.length).toBe(1189);
  expect(new Set(flat.map(x => x.b + ':' + x.c)).size).toBe(1189);
  const w = s.map(d => d.reduce((a, x) => a + verses(x.b, x.c), 0));
  expect(Math.max(...w) / Math.min(...w)).toBeLessThan(1.6);
});

test('dayIndex ignores DST', () => {
  expect(dayIndex('2026-03-28', '2026-03-30')).toBe(2);
  expect(dayIndex('2026-12-05', '2026-12-05')).toBe(0);
});
