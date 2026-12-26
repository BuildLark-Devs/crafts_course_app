import { expect, it } from 'vitest';
// Temporary: proves CI reports a failing gate on a pull request (T033, SC-004).
it('fails on purpose to prove CI blocks', () => {
  expect(2 + 2).toBe(5);
});
