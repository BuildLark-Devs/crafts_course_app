import { describe, expect, it } from 'vitest';
import { ASSETS as assets } from '../../src/content/assets';
import { catalogue, course } from '../../src/content/index';
import { renderReport, validateContent } from '../../src/core/index';

/**
 * The same validator the build runs, over the real content.
 *
 * The build is what nobody can skip, so it is the check that matters most. This exists because a
 * Next.js build failure is a poor place to read a diagnostic: when content is wrong, a developer
 * should see it here, in the gate they run before asking for review (research D4).
 */
describe('the published content', () => {
  const diagnostics = validateContent({ course, catalogue, assets });

  it('has no errors', () => {
    const errors = diagnostics.filter((diagnostic) => diagnostic.severity === 'error');
    expect(errors, renderReport(errors)).toEqual([]);
  });

  it('has no warnings either, so the catalogue has not drifted from the course', () => {
    const warnings = diagnostics.filter(
      (diagnostic) => diagnostic.severity === 'warning',
    );
    expect(warnings, renderReport(warnings)).toEqual([]);
  });
});
