import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { cardsFor, filterOptions } from '../../src/app/designs';
import { catalogue } from '../../src/content/index';
import { catalogueFor } from '../../src/content/messages/index';
import { createMessages } from '../../src/core/index';
import { DesignLibrary } from '../../src/ui/index';

const messages = createMessages('en', catalogueFor('en'));
const cards = cardsFor('en', messages);

function renderLibrary(): void {
  const { crafts, difficulties } = filterOptions(cards);
  render(
    <DesignLibrary
      anyLabel={messages.t('designs.filterAny')}
      clearLabel={messages.t('designs.clearFilters')}
      craftFilterLabel={messages.t('designs.filterCraft')}
      crafts={crafts}
      designs={cards}
      difficulties={difficulties}
      difficultyFilterLabel={messages.t('designs.filterDifficulty')}
      noMatchesTemplate={messages.t('designs.noMatches', {
        craft: '{craft}',
        difficulty: '{difficulty}',
      })}
    />,
  );
}

describe('every entry states all six facts', () => {
  it('has entries to examine', () => {
    // The coverage guard first: every assertion below loops, and a loop over nothing passes.
    expect(cards.length).toBe(catalogue.decorations.length);
    expect(cards.length).toBeGreaterThan(0);
  });

  it('names every design, with its picture described', () => {
    renderLibrary();
    for (const card of cards) {
      expect(screen.getByText(card.name)).toBeDefined();
      expect(screen.getByAltText(card.imageAlt)).toBeDefined();
    }
  });

  it('states the craft, the difficulty and the edibility of each', () => {
    renderLibrary();
    for (const card of cards) {
      expect(screen.getAllByText(card.craftLabel).length).toBeGreaterThan(0);
      expect(screen.getAllByText(card.difficultyLabel).length).toBeGreaterThan(0);
      expect(screen.getAllByText(card.edibilityLabel).length).toBeGreaterThan(0);
    }
  });

  /**
   * The materials, which is the constitutional fix the clarify found.
   *
   * FR-009 as first written named the craft where principle VI requires the material, and the model
   * keeps them apart on purpose: fondant is a craft, fondant paste is a material. A page naming only
   * the craft would read perfectly well to a learner and breach the principle anyway, which is why
   * this is a test and not a comment.
   */
  it('states what each design is made of, by material and not by craft', () => {
    renderLibrary();
    for (const card of cards) {
      expect(screen.getAllByText(card.materialsLabel).length).toBeGreaterThan(0);
    }
  });

  it('offers a way to every lesson that teaches each, not only the first', () => {
    renderLibrary();
    // One label per entry, and one link per producing lesson under it. FR-007: a design two
    // lessons teach keeps both reachable. All six have one today, so the count below is the
    // assertion that would change the day a second appears rather than quietly hiding it.
    expect(screen.getAllByText(messages.t('designs.openLesson')).length).toBe(
      cards.length,
    );
    for (const card of cards) {
      expect(card.lessons.length).toBeGreaterThan(0);
      for (const lesson of card.lessons) {
        // `getByText` until spec 013, which made a lesson teach three pieces: its name now appears
        // under three cards and the query found multiple elements. The guard is unchanged — the
        // name links to that lesson's address — and it no longer depends on one design per lesson.
        const hrefs = screen
          .getAllByText(lesson.name)
          .map((node) => node.closest('a')?.getAttribute('href'));
        expect(hrefs, `"${lesson.name}" under "${card.id}"`).toContain(lesson.href);
      }
    }
  });

  it('offers a printable sheet only where one exists', () => {
    renderLibrary();
    const withSheet = cards.filter((card) => card.templates.length > 0);
    const withoutSheet = cards.filter((card) => card.templates.length === 0);
    // Both groups must be non-empty or this assertion proves nothing. A dead control on a design
    // with no sheet is the failure this guards, and it is why whether the control appears is
    // derived from whether a sheet exists rather than authored (FR-020).
    //
    // **The list changed direction in spec 013.** It named the two designs WITHOUT a sheet, which
    // was the short list at six designs and is the long one at forty-five. The designs WITH a
    // sheet are the authored fact and stay few, so a design gaining or losing one fails here BY
    // NAME. The sum is what keeps the two groups together still every design.
    expect(withSheet.length).toBeGreaterThan(0);
    expect(withoutSheet.length).toBeGreaterThan(0);
    expect(withSheet.length + withoutSheet.length).toBe(cards.length);
    expect(withSheet.map((card) => card.id).sort()).toEqual([
      'fondant-cut-flower',
      'fondant-disc',
      'fondant-initial',
      'fondant-shape-set',
      'porcelain-disc',
    ]);
    expect(screen.getAllByText(messages.t('designs.openTemplate')).length).toBe(
      withSheet.length,
    );
  });
});

describe('the choking warning', () => {
  /**
   * **Both kinds first, then which one carries it.**
   *
   * Spec 005's lesson: a check that examined nothing looks exactly like a check that passed. If
   * every design were edible, "no edible design carries the warning" would pass over an empty set
   * and the day somebody added an inedible one it would still pass.
   */
  it('finds both an edible and an inedible design to compare', () => {
    expect(
      cards.filter((card) => card.chokingWarning === undefined).length,
    ).toBeGreaterThan(0);
    expect(
      cards.filter((card) => card.chokingWarning !== undefined).length,
    ).toBeGreaterThan(0);
  });

  it('travels with every inedible design and no edible one', () => {
    const warning = messages.t('safety.chokingHazard');
    const inedible = cards.filter((card) => card.chokingWarning !== undefined);
    for (const card of inedible) expect(card.chokingWarning).toBe(warning);
    renderLibrary();
    expect(screen.getAllByText(warning).length).toBe(inedible.length);
  });

  it('reuses spec 006 wording rather than writing a second one', () => {
    // FR-010b. A learner must not meet one sentence about small dried pieces before a lesson and a
    // different one in the library: two wordings of one caution is two cautions as far as trust goes.
    const catalogueEn = catalogueFor('en');
    const second = Object.entries(catalogueEn).filter(
      ([key, value]) => key !== 'safety.chokingHazard' && /chok/i.test(value),
    );
    expect(
      second,
      `a second wording of the choking caution exists: ${JSON.stringify(second)}`,
    ).toEqual([]);
  });
});
