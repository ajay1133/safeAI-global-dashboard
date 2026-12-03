import { describe, expect, test } from '@jest/globals';
import { filterUsage, aggregateUsage } from '../src/utils/usage.js';

const rows = [
  {date: '2026-10-01', service: 'auth-api', region: 'ap-south-1', requests: 100, errors: 2, p95_ms: 80, cost_usd: 1.2},
  {date: '2026-10-02', service: 'search', region: 'eu-west-1', requests: 200, errors: 5, p95_ms: null, cost_usd: 3.4}
];

describe('filterUsage', () => {
  test('filters by date, service, and case-insensitive search', () => {
    expect(filterUsage(rows, {from: '2026-10-02', services: ['search'], search: 'EU'})).toEqual([rows[1]]);
  });
  test('returns every row when no filters are selected', () => {
    expect(filterUsage(rows)).toEqual(rows);
  });
  test('returns no rows when the service filter is explicitly empty', () => {
    expect(filterUsage(rows, {services: []})).toEqual([]);
  });
});

test('aggregateUsage totals metrics and treats missing latency as zero', () => {
  expect(aggregateUsage(rows)).toEqual({requests: 300, errors: 7, cost: 4.6, latency: 80, count: 2});
});
