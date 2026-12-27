import { describe, expect, it } from 'vitest';
import { validateContent } from '../../src/core/index';
import { at, mutate } from '../helpers/content-draft';

/**
 * Content may only name an asset the repository holds.
 *
 * The one check in this spec that a type cannot make: an asset reference is an identifier, and a type
 * cannot follow an identifier to a file.
 */

function diagnosticsFor(change: Parameters<typeof mutate>[0]) {
  return validateContent(mutate(change)).filter(
    (diagnostic) => diagnostic.rule === 'R-UNKNOWN-ASSET',
  );
}

describe('the valid fixture', () => {
  it('names no unknown asset', () => {
    expect(diagnosticsFor(() => {})).toEqual([]);
  });
});

describe('a step pointing at an asset that is not declared', () => {
  it('fails, naming the asset and the step that referred to it', () => {
    const found = diagnosticsFor((draft) => {
      const unit = at(draft.course.units, 0, 'the first unit');
      const lesson = at(unit.lessons, 0, 'its first lesson');
      const step = at(lesson.steps, 0, 'its first step');
      step.image = { asset: 'a-picture-nobody-made', alt: { en: 'nothing', es: 'nada' } };
    });

    expect(found).toHaveLength(1);
    const [diagnostic] = found;
    // Both halves: the asset, and where it was named. One without the other is a hunt.
    expect(diagnostic?.message).toContain('a-picture-nobody-made');
    expect(diagnostic?.path).toContain('step');
    expect(diagnostic?.path).toContain('lesson');
    expect(diagnostic?.severity).toBe('error');
  });

  it('lists what is declared, so the correction is in the message', () => {
    const found = diagnosticsFor((draft) => {
      const unit = at(draft.course.units, 0, 'the first unit');
      const lesson = at(unit.lessons, 0, 'its first lesson');
      at(lesson.steps, 0, 'its first step').image = {
        asset: 'typo-step',
        alt: { en: 'x', es: 'x' },
      };
    });
    expect(found[0]?.message).toContain('placeholder-step');
  });
});

describe('a template pointing at an asset that is not declared', () => {
  it('fails too, because a template a learner cannot print is the same defect', () => {
    const found = diagnosticsFor((draft) => {
      at(draft.catalogue.templates, 0, 'the first template').asset = 'no-such-outline';
    });
    expect(found).toHaveLength(1);
    expect(found[0]?.message).toContain('no-such-outline');
    expect(found[0]?.path).toContain('template');
  });
});

describe('an empty manifest', () => {
  it('fails every reference rather than passing by examining nothing', () => {
    // The vacuous pass this spec has already met once: a check that scans an empty collection and
    // reports success. With no assets declared, every reference in the fixture must fail.
    const found = diagnosticsFor((draft) => {
      draft.assets.length = 0;
    });
    expect(found.length).toBeGreaterThanOrEqual(2);
    expect(found.every((diagnostic) => diagnostic.message.includes('(none)'))).toBe(true);
  });
});
