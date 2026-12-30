import { describe, expect, it } from 'vitest';
import type { Catalogue } from '../../src/core/index';
import { designEntries } from '../../src/engine/index';
import {
  catalogue as fixtureCatalogue,
  course as fixtureCourse,
} from '../fixtures/sample-course';

/**
 * Contract C5's refusal 7: an occasion nothing references gets no page and is offered nowhere.
 *
 * **This is tested against a fixture and not the real catalogue, and the reason is the whole point
 * of the test.** Every occasion the real catalogue declares is referenced by some decoration today —
 * `R-NO-OCCASION` already refuses a decoration with none, and with six decorations covering both
 * declared occasions there is no unreferenced one to find. A test over the real content would
 * therefore iterate an empty set, pass, and establish nothing at all. That is research D4, and it is
 * the same failure mode as spec 005's `out/ NOT SCANNED` and spec 008's coverage-before-order guard:
 * a green check that examined nothing is indistinguishable from a real pass.
 *
 * A fixture can exhibit the case, so the fixture is where the case is tested.
 */
describe('an occasion no design references', () => {
  const withOrphan = {
    ...fixtureCatalogue,
    occasions: [
      ...fixtureCatalogue.occasions,
      { id: 'coronation', name: { en: 'Coronation', es: 'Coronación' } },
    ],
  };

  /** The derivation under test, which is what the occasion route's generateStaticParams calls. */
  const referenced = (cat: Catalogue): readonly string[] => {
    const seen = new Set<string>();
    for (const entry of designEntries(fixtureCourse, cat)) {
      for (const occasion of entry.decoration.occasions) seen.add(occasion);
    }
    return cat.occasions.filter((occasion) => seen.has(occasion.id)).map((o) => o.id);
  };

  it('is declared in the catalogue it is tested against', () => {
    // Without this the test below would pass on a catalogue that never had the orphan at all.
    expect(withOrphan.occasions.map((occasion) => occasion.id)).toContain('coronation');
  });

  it('is not among the occasions any design declares', () => {
    expect(referenced(withOrphan)).not.toContain('coronation');
  });

  it('leaves the referenced occasions untouched', () => {
    // The refusal must not be achieved by returning nothing, which would also "not contain" it.
    const found = referenced(withOrphan);
    expect(found.length).toBeGreaterThan(0);
    expect(found).toEqual(referenced(fixtureCatalogue));
  });

  it('keeps catalogue order, so two readers cannot disagree', () => {
    const order = withOrphan.occasions.map((occasion) => occasion.id);
    const found = referenced(withOrphan);
    const positions = found.map((id) => order.indexOf(id));
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });
});
