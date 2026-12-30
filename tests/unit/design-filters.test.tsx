import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { cardsFor, filterOptions } from '../../src/app/designs';
import { course } from '../../src/content/index';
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
 * One consequence worth writing down, because the task list expected otherwise: **a cold-porcelain
 * design cannot be asked for on the wedding page.** The one wedding design is fondant, so on that
 * page cold porcelain is not among the offered crafts and a learner cannot select it. The empty
 * result is reachable on the whole library instead — cold porcelain and beginner, below — and that
 * is a real path, not a hypothetical.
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

  it('does not offer advanced, which is declared and which nothing teaches', () => {
    /*
     * **This is the live half of FR-014 and the only half the real content exercises.** `advanced`
     * is in the difficulty union, so an implementation that offered the union rather than the data
     * would offer it — and a learner who chose it would be told that nothing matches, by a control
     * that should never have let them ask.
     */
    expect(DIFFICULTY_ORDER).toContain('advanced');
    const taught = new Set(
      course.units.flatMap((unit) => unit.lessons.map((lesson) => lesson.difficulty)),
    );
    expect(taught, 'no lesson is advanced, so no design can be').not.toContain(
      'advanced',
    );
    expect(options.difficulties.map((option) => option.id)).not.toContain('advanced');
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
  const CRAFT = 'cold-porcelain';
  const DIFFICULTY = 'beginner';

  it('is one a learner can actually ask for', () => {
    // Both values are offered, each because some design has it, and no design has both. Assert
    // that before asserting what the page says, or the test describes a path nobody can walk.
    expect(options.crafts.map((option) => option.id)).toContain(CRAFT);
    expect(options.difficulties.map((option) => option.id)).toContain(DIFFICULTY);
    expect(
      cards.filter((card) => card.craftId === CRAFT && card.difficultyId === DIFFICULTY),
    ).toEqual([]);
  });

  it('says plainly that nothing matches, naming both choices', () => {
    renderLibrary(cards);
    fireEvent.change(screen.getByLabelText(messages.t('designs.filterCraft')), {
      target: { value: CRAFT },
    });
    fireEvent.change(screen.getByLabelText(messages.t('designs.filterDifficulty')), {
      target: { value: DIFFICULTY },
    });

    const craftLabel = options.crafts.find((option) => option.id === CRAFT)?.label ?? '';
    const difficultyLabel =
      options.difficulties.find((option) => option.id === DIFFICULTY)?.label ?? '';
    const sentence = messages
      .t('designs.noMatches', { craft: craftLabel, difficulty: difficultyLabel })
      .trim();
    expect(screen.getByText(sentence)).toBeDefined();
    for (const card of cards) expect(screen.queryByText(card.name)).toBeNull();
  });

  it('clears back to the whole library', () => {
    renderLibrary(cards);
    fireEvent.change(screen.getByLabelText(messages.t('designs.filterCraft')), {
      target: { value: CRAFT },
    });
    fireEvent.change(screen.getByLabelText(messages.t('designs.filterDifficulty')), {
      target: { value: DIFFICULTY },
    });
    fireEvent.click(screen.getByText(messages.t('designs.clearFilters')));
    // Narrowing a learner cannot undo is the trap FR-015 exists to avoid.
    for (const card of cards) expect(screen.getByText(card.name)).toBeDefined();
  });
});

describe('the wedding page', () => {
  it('offers no craft its one design does not have', () => {
    const wedding = cardsFor('en', messages, 'wedding');
    expect(wedding.length).toBeGreaterThan(0);
    const offered = filterOptions(wedding).crafts.map((option) => option.id);
    expect(offered).not.toContain('cold-porcelain');
    expect(offered).toEqual([...new Set(wedding.map((card) => card.craftId))]);
  });
});
