import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const config = require('../../.dependency-cruiser.cjs') as {
  forbidden: { name: string; comment?: string; severity?: string }[];
};

/**
 * The layer rules restate constitution principle I. This test exists so the
 * rule set cannot be quietly emptied: deleting a rule to make a build pass
 * fails here instead.
 */
describe('layer rules', () => {
  const required = [
    'R1-core-imports-nothing',
    'R2-engine-imports-core-only',
    'R3-content-imports-core-only',
    'R4-ui-never-imports-content',
    'R5-src-never-imports-tests',
  ];

  const names = config.forbidden.map((rule) => rule.name);

  it.each(required)('declares %s', (name) => {
    expect(names).toContain(name);
  });

  it('treats every layer rule as an error, never a warning', () => {
    for (const rule of config.forbidden) {
      expect(rule.severity).toBe('error');
    }
  });

  it('explains each rule in words, because that text is what a contributor reads', () => {
    for (const rule of config.forbidden) {
      expect(rule.comment, `rule ${rule.name} has no comment`).toBeTruthy();
      expect(rule.comment?.length).toBeGreaterThan(40);
    }
  });
});
