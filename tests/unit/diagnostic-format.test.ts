import { describe, expect, it } from 'vitest';
import type { Diagnostic } from '../../src/core/index';
import { path, renderDiagnostic, renderReport, segment } from '../../src/core/index';

/**
 * The shape of a diagnostic, asserted.
 *
 * The rule tests check that a message contains the right identifiers, which a regression in the
 * renderer would survive: drop the `at` line, or collapse the three lines into one, and every one
 * of them still passes. SC-002 is about what a reviewer can act on, and that is the format as much
 * as the words.
 */

const example: Diagnostic = {
  rule: 'R-DANGLING-REF',
  path: path(segment('course', 'crafts'), segment('unit', 'sugar-flowers')),
  message:
    'lesson "fondant-rose" requires material "gum-tragacanth", which no material defines.',
  severity: 'error',
  order: 3,
};

describe('a rendered diagnostic', () => {
  const lines = renderDiagnostic(example).split('\n');

  it('is exactly three lines', () => {
    expect(lines).toHaveLength(3);
  });

  it('opens with the rule identifier, so a reader can look it up', () => {
    expect(lines[0]).toBe('content: R-DANGLING-REF');
  });

  it('says where, indented, under "at"', () => {
    expect(lines[1]).toBe('  at  course "crafts" › unit "sugar-flowers"');
  });

  it('says why, indented, under "why"', () => {
    expect(lines[2]).toBe(
      '  why lesson "fondant-rose" requires material "gum-tragacanth", which no material defines.',
    );
  });

  it('carries no array index, because an author searches for an identifier', () => {
    expect(renderDiagnostic(example)).not.toMatch(/\[\d+\]/);
  });
});

describe('a path', () => {
  it('names each item by kind and identifier', () => {
    expect(segment('lesson', 'fondant-rose')).toBe('lesson "fondant-rose"');
  });

  it('joins segments so the nesting reads left to right', () => {
    expect(path('a', 'b', 'c')).toBe('a › b › c');
  });
});

describe('a report', () => {
  it('separates diagnostics with a blank line, so they do not run together', () => {
    const report = renderReport([example, { ...example, rule: 'R-DUP-ID' }]);
    expect(report).toContain('\n\ncontent: R-DUP-ID');
  });

  it('is empty when there is nothing wrong', () => {
    expect(renderReport([])).toBe('');
  });
});
