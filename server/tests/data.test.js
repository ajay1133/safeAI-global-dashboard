import { describe, expect, test } from '@jest/globals';
import { loadUsers, loadUsage } from '../src/utils/data.js';

describe('JSON tables', () => {
  test('loads active and inactive users from the users table', async () => {
    const users = await loadUsers();
    expect(users).toHaveLength(4);
    expect(users.find((user) => user.status === 0).email).toBe('testUser4@test.com');
  });
  test('loads usage records from the usage table', async () => {
    const rows = await loadUsage();
    expect(rows.length).toBeGreaterThan(100);
    expect(rows[0]).toHaveProperty('cost_usd');
  });
});
