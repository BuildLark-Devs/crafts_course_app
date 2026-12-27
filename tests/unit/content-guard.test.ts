import { describe, expect, it } from 'vitest';
import { assertContentValid } from '../../src/core/index';
import { assets, catalogue, course } from '../fixtures/sample-course';
import { at, firstUnit, lessonAt, mutate } from '../helpers/content-draft';

/**
 * The guard the build depends on.
 *
 * `src/app/content.ts` calls this at module scope, so whatever it does is what `next build` does.
 * Until the convergence pass, the same logic sat inline in the composition root where no test
 * could reach it, and it was verified only by breaking the repository by hand.
 */
describe('the content guard', () => {
  it('passes valid content without complaint', () => {
    expect(() => assertContentValid({ course, catalogue, assets })).not.toThrow();
  });

  it('throws on an error, and the message carries the whole report', () => {
    const bundle = mutate((draft) => {
      at(lessonAt(draft, 0).steps, 2, 'a third step').position = 4;
    });
    expect(() => assertContentValid(bundle)).toThrow(/Content validation failed/);
    expect(() => assertContentValid(bundle)).toThrow(/R-STEP-ORDER/);
  });

  it('reports every error at once, not the first', () => {
    const bundle = mutate((draft) => {
      firstUnit(draft).title = { en: '', es: '' };
      lessonAt(draft, 0).estimatedMinutes = 0;
    });
    try {
      assertContentValid(bundle);
      expect.unreachable('the guard should have thrown');
    } catch (error) {
      const message = (error as Error).message;
      expect(message).toContain('R-EMPTY-TEXT');
      expect(message).toContain('R-NONPOSITIVE-TIME');
    }
  });

  it('does not throw on a warning, because a warning never stops a build', () => {
    const bundle = mutate((draft) => {
      draft.catalogue.tools.push({
        id: 'unused-cutter',
        name: { en: 'Unused cutter', es: 'Cortador sin usar' },
      });
    });
    expect(() => assertContentValid(bundle)).not.toThrow();
  });

  it('keeps warnings out of the thrown report, which is about what must be fixed', () => {
    const bundle = mutate((draft) => {
      draft.catalogue.tools.push({
        id: 'unused-cutter',
        name: { en: 'Unused cutter', es: 'Cortador sin usar' },
      });
      lessonAt(draft, 0).estimatedMinutes = 0;
    });
    try {
      assertContentValid(bundle);
      expect.unreachable('the guard should have thrown');
    } catch (error) {
      expect((error as Error).message).not.toContain('unused-cutter');
    }
  });
});
