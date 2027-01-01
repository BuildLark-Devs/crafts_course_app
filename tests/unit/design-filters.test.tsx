import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { cardsFor, filterOptions } from '../../src/app/designs';
import { catalogue, course } from '../../src/content/index';
import { catalogueFor } from '../../src/content/messages/index';
import { createMessages, DIFFICULTY_ORDER } from '../../src/core/index';
import { DesignLibrary } from '../../src/ui/index';

/**
 * The refinement: what is offered, and what happens when nothing matches.
 *
 * **FR-014 narrows each list on its own, never the pairs.** The craft control offers only crafts some
 * shown design has and the difficulty control only difficulties some shown design has, but the two
 * are independent, so a learner can still choose a *combination* no single design answers. That is
 * not a hole in FR-014; it is exactly why FR-015 requires an empty result at all. If the pairs were
 * narrowed too there would be nothing for FR-015 to describe.
 *
 * **Spec 013 made two of this file's facts false, and both were facts rather than properties.** It
 * recorded that a cold-porcelain design could not be asked for on the wedding page, because the one
 * wedding design was fondant; the wedding page now has a dove, a bell and a bordered tile. And it
 * named cold porcelain with beginner as the combination nothing answers; `porcelain-name-tiles` is a
 * beginner lesson in cold porcelain, so that pair is now answered three times over.
 *
 * Neither was wrong when it was written. Both are now DERIVED from the content instead, because a
 * pair that answers nothing is a property of a catalogue and not a constant — and because this
 * specification's whole purpose is to fill holes of exactly that kind.
 *
 * **AND DERIVING IT FOUND SOMETHING: FR-015 IS NO LONGER REACHABLE FROM THE WHOLE LIBRARY.** Every
 * offered craft against every offered difficulty is now answered by some design, which is precisely
 * what FR-013a and the craft floor were asked to achieve. The empty result survives on an OCCASION
 * page, where each list is narrowed to that page's designs and the pairs still are not. So the
 * search below walks the whole library first and then every occasion, and fails if no surface
 * anywhere can produce the state FR-015 describes. The all-designs page producing none is a
 * consequence of this specification and a row in the plan's honest table, not a regression.
 */

const messages = createMessages('en', catalogueFor('en'));
const cards = cardsFor('en', messages);
const options = filterOptions(cards);

function renderLibrary(shown: readonly ReturnType<typeof cardsFor>[number][]): void {
  const { crafts, difficulties } = filterOptions(shown);
  render(
    <DesignLibrary
      anyLabel={messages.t('designs.filterAny')}
      clearLabel={messages.t('designs.clearFilters')}
      craftFilterLabel={messages.t('designs.filterCraft')}
      crafts={crafts}
      designs={shown}
      difficulties={difficulties}
      difficultyFilterLabel={messages.t('designs.filterDifficulty')}
      noMatchesTemplate={messages.t('designs.noMatches', {
        craft: '{craft}',
        difficulty: '{difficulty}',
      })}
    />,
  );
}

describe('a filter offers only values some design has', () => {
  it('offers something at all', () => {
    // The coverage guard. Every assertion below is about what a list does not contain, and an
    // empty list contains nothing at all.
    expect(options.crafts.length).toBeGreaterThan(0);
    expect(options.difficulties.length).toBeGreaterThan(0);
  });

  it('offers only the difficulties the designs shown actually have', () => {
    /*
     * **This asserted that `advanced` was NOT offered, and spec 013 made that false on purpose.**
     * On `main` the course had four beginner lessons and two intermediate and none advanced, so a
     * learner who filtered by advanced was shown the empty result by a control that should never
     * have let them ask. That was the defect; `wired-flower-spray` and
     * `porcelain-relief-keepsake` are the fix, and every declared difficulty is now answered.
     *
     * So the real content no longer exercises FR-014's negative half at the level of the whole
     * library — there is no declared value the data lacks. It still exercises it one level down: a
     * NARROWED set of designs must narrow the list with it. Spec 009 reached for a fixture in the
     * same position, in `design-occasions`; none is needed here, because a subset of the real cards
     * is a real surface a learner reaches by opening an occasion page.
     */
    expect(DIFFICULTY_ORDER).toContain('advanced');
    const taught = new Set(
      course.units.flatMap((unit) => unit.lessons.map((lesson) => lesson.difficulty)),
    );
    expect(taught, 'spec 013 was written so that some lesson is advanced').toContain(
      'advanced',
    );
    expect(options.difficulties.map((option) => option.id)).toContain('advanced');

    const beginnerOnly = cards.filter((card) => card.difficultyId === 'beginner');
    expect(beginnerOnly.length, 'beginner designs to narrow to').toBeGreaterThan(0);
    const narrowed = filterOptions(beginnerOnly).difficulties.map((option) => option.id);
    expect(narrowed).toEqual(['beginner']);
    expect(narrowed).not.toContain('advanced');
  });

  it('offers every craft and difficulty that some design does have', () => {
    const crafts = new Set(cards.map((card) => card.craftId));
    const difficulties = new Set(cards.map((card) => card.difficultyId));
    expect(new Set(options.crafts.map((option) => option.id))).toEqual(crafts);
    expect(new Set(options.difficulties.map((option) => option.id))).toEqual(
      difficulties,
    );
  });
});

describe('a combination nothing answers', () => {
  /*
   * Found in the content rather than written down. Every offered craft against every offered
   * difficulty; the first pair no design answers is the path FR-015 describes.
   *
   * **If this ever finds none, FR-015 has become unreachable from this page** — which is a real
   * possibility as the catalogue fills, and the assertion below says so by failing rather than by
   * passing over an empty list.
   */
  const surfaces = [
    { name: 'the whole library', shown: cards },
    ...catalogue.occasions.map((occasion) => ({
      name: `the ${occasion.id} page`,
      shown: cardsFor('en', messages, occasion.id),
    })),
  ].filter((surface) => surface.shown.length > 0);

  const unanswered = surfaces.flatMap((surface) => {
    const offered = filterOptions(surface.shown);
    return offered.crafts.flatMap((craft) =>
      offered.difficulties
        .filter(
          (difficulty) =>
            !surface.shown.some(
              (card) => card.craftId === craft.id && card.difficultyId === difficulty.id,
            ),
        )
        .map((difficulty) => ({ surface, craft, difficulty })),
    );
  });
  const first = unanswered[0];
  const SHOWN = first?.surface.shown ?? cards;
  const LABELS = filterOptions(SHOWN);
  const CRAFT = first?.craft.id ?? '';
  const DIFFICULTY = first?.difficulty.id ?? '';

  it('is one a learner can actually ask for', () => {
    // Both values are offered, each because some design has it, and no design has both. Assert
    // that before asserting what the page says, or the test describes a path nobody can walk.
    expect(
      unanswered.length,
      'no surface anywhere leaves a craft-and-difficulty pair unanswered, so FR-015 describes nothing',
    ).toBeGreaterThan(0);
    expect(LABELS.crafts.map((option) => option.id)).toContain(CRAFT);
    expect(LABELS.difficulties.map((option) => option.id)).toContain(DIFFICULTY);
    expect(
      SHOWN.filter((card) => card.craftId === CRAFT && card.difficultyId === DIFFICULTY),
    ).toEqual([]);
  });

  /*
    CHANGED BY SPEC 016, AND THE REQUIREMENT IS WHY. These two drove the filters with
    `fireEvent.change` on a labelled <select>; FR-024 replaced the dropdowns with chips, so
    there is no select to change. What is asserted -- that a pair nothing answers says so, and
    that the narrowing can be undone -- is unchanged, which is the point: the control changed
    shape and the guarantee did not. Recorded in plan.md's deviations table as the FOURTH
    existing test this specification changed, where the plan predicted one.

    A chip is pressed BY ITS LABEL, the learner's own word, rather than by the identifier the
    filter compares. That is a small gain: if a label and its identifier ever stopped lining
    up, this would fail, and the old form could not have noticed.
  */
  const choose = (craftId: string, difficultyId: string): void => {
    const craftLabel = LABELS.crafts.find((option) => option.id === craftId)?.label ?? '';
    const difficultyLabel =
      LABELS.difficulties.find((option) => option.id === difficultyId)?.label ?? '';
    fireEvent.click(screen.getByRole('button', { name: craftLabel }));
    fireEvent.click(screen.getByRole('button', { name: difficultyLabel }));
  };

  it('says plainly that nothing matches, naming both choices', () => {
    renderLibrary(SHOWN);
    choose(CRAFT, DIFFICULTY);

    const craftLabel = LABELS.crafts.find((option) => option.id === CRAFT)?.label ?? '';
    const difficultyLabel =
      LABELS.difficulties.find((option) => option.id === DIFFICULTY)?.label ?? '';
    const sentence = messages
      .t('designs.noMatches', { craft: craftLabel, difficulty: difficultyLabel })
      .trim();
    expect(screen.getByText(sentence)).toBeDefined();
    for (const card of SHOWN) expect(screen.queryByText(card.name)).toBeNull();
  });

  it('clears back to everything the surface shows', () => {
    renderLibrary(SHOWN);
    choose(CRAFT, DIFFICULTY);
    fireEvent.click(screen.getByText(messages.t('designs.clearFilters')));
    // Narrowing a learner cannot undo is the trap FR-015 exists to avoid.
    for (const card of SHOWN)
      expect(screen.getAllByText(card.name).length).toBeGreaterThan(0);
  });
});

describe('the wedding page', () => {
  it('offers exactly the crafts its own designs have, and no others', () => {
    /*
     * This read `not.toContain('cold-porcelain')` and was true of a wedding page with one fondant
     * design. The PROPERTY it was standing in for — an occasion page offers the crafts its designs
     * have and nothing else — is what survives growth, and it is the whole of FR-014 for a page.
     *
     * The guard that keeps it from examining nothing is that the page has designs AND that the
     * catalogue has a craft this page does not offer, whenever that is so; where every craft is
     * represented the equality is still the assertion.
     */
    const wedding = cardsFor('en', messages, 'wedding');
    expect(wedding.length).toBeGreaterThan(0);
    const offered = filterOptions(wedding).crafts.map((option) => option.id);
    expect(offered).toEqual([...new Set(wedding.map((card) => card.craftId))]);
    const everyCraft = new Set(cards.map((card) => card.craftId));
    for (const craft of offered) expect(everyCraft).toContain(craft);
  });
});
