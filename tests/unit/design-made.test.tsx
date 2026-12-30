import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { cardsFor, filterOptions } from '../../src/app/designs';
import { catalogueFor } from '../../src/content/messages/index';
import { createMessages } from '../../src/core/index';
import { clearAllProgress, DesignLibrary, finishLesson } from '../../src/ui/index';

/**
 * What a learner has made, and what the library does not know.
 *
 * **The mark is read in the browser and written nowhere.** Spec 007 owns the key, the shape version,
 * the merging and the clearing; this feature adds no storage code, so there is nothing here that
 * could put a time in the record. `tests/unit/progress-store.test.ts` scans the stored bytes for
 * anything resembling a clock and must keep passing untouched — if it ever fails after this, the fix
 * is this derivation and never that test.
 *
 * FR-021a: any producing lesson finished means made. Each design has exactly one today, so the
 * reduction is not yet exercised by the real content; it is the same `some` the engine already uses
 * for the easiest difficulty, over the same identifiers.
 */

const messages = createMessages('en', catalogueFor('en'));
const cards = cardsFor('en', messages);
const MADE = messages.t('designs.made');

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

/** The design the given lesson produces, named here so a rename cannot make the test vacuous. */
const LESSON = 'fondant-conditioning';
const DESIGN = 'fondant-disc';

beforeEach(() => {
  globalThis.localStorage.clear();
});

describe('a learner with nothing recorded', () => {
  it('gets the whole library and no claim about what they have made', () => {
    renderLibrary();
    // Nothing stored is not a judgement and not an error: the library works and claims nothing.
    expect(screen.queryAllByText(MADE)).toEqual([]);
    for (const card of cards) expect(screen.getByText(card.name)).toBeDefined();
  });
});

describe('a finished lesson', () => {
  it('marks the design it produces and no other', () => {
    const target = cards.find((card) => card.id === DESIGN);
    expect(target, `"${DESIGN}" is not in the library`).toBeDefined();
    expect(
      target?.lessons.map((lesson) => lesson.id),
      `"${LESSON}" does not produce "${DESIGN}"`,
    ).toContain(LESSON);

    finishLesson(LESSON, 1);
    renderLibrary();

    // Exactly one mark, and it is on that design's card rather than merely on the page.
    const marks = screen.getAllByText(MADE);
    expect(marks.length).toBe(1);
    const card = marks[0]?.closest('li');
    expect(card?.textContent).toContain(target?.name ?? '');
    for (const other of cards.filter((candidate) => candidate.id !== DESIGN)) {
      expect(card?.textContent).not.toContain(other.name);
    }
  });

  it('is forgotten when the learner clears everything', () => {
    finishLesson(LESSON, 1);
    clearAllProgress();
    renderLibrary();
    expect(screen.queryAllByText(MADE)).toEqual([]);
  });

  it('leaves no time behind in what this feature caused to be stored', () => {
    /*
     * A narrow restatement of spec 007's guarantee at the one place this feature touches it. The
     * full scan lives in tests/unit/progress-store.test.ts and is not duplicated here; this fails
     * loudly if the library ever grows a write of its own.
     */
    finishLesson(LESSON, 1);
    renderLibrary();
    const stored = globalThis.localStorage.getItem('crafts-course.progress.v2') ?? '';
    expect(stored).not.toMatch(/\d{4}-\d{2}-\d{2}|\b1[6-9]\d{11}\b|at|time|date|when/i);
  });
});
