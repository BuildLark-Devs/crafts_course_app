import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { lessonSummary, summariseLessons } from '../../src/engine/index';
import {
  completeStep,
  finishLesson,
  ProgressSummary,
  recordVisit,
} from '../../src/ui/index';

/**
 * What a learner is told about how far they have come, and what they are never told.
 *
 * FR-015 is the one worth stating: an indicator with nothing recorded reads *not started*, never
 * "0 of 8", and nothing in it suggests the learner is behind. A course for somebody making
 * decorations at their kitchen table has no deadline to be late for.
 */

const SIX_LESSONS = [
  { id: 'fondant-conditioning', totalSteps: 8 },
  { id: 'cold-porcelain-making', totalSteps: 8 },
  { id: 'colour-basics', totalSteps: 8 },
  { id: 'cutting-cleanly', totalSteps: 8 },
  { id: 'basic-shapes', totalSteps: 8 },
  { id: 'simple-figure', totalSteps: 8 },
] as const;

beforeEach(() => {
  globalThis.localStorage.clear();
});

describe('the engine counts and knows nothing about which lessons exist', () => {
  it('reports a lesson never opened as not started, with nothing done', () => {
    const summary = lessonSummary(undefined, 8);

    expect(summary).toEqual({ done: 0, total: 8, finished: false, started: false });
  });

  it('separates started from having anything done', () => {
    // A learner who opened a lesson and left on step 1 has started it and done nothing. FR-015
    // needs that distinction, which is why `started` is a field and not `done > 0`.
    recordVisit('fondant-conditioning', 1);

    const summary = lessonSummary({ completed: [], lastVisited: 1, finished: false }, 8);

    expect(summary.started).toBe(true);
    expect(summary.done).toBe(0);
  });

  it('counts only steps the lesson still has', () => {
    const summary = lessonSummary(
      { completed: [1, 2, 9], lastVisited: 2, finished: false },
      3,
    );

    expect(summary.done).toBe(2);
  });

  it('counts a unit and the whole course with the same function', () => {
    finishLesson('fondant-conditioning', 8);
    finishLesson('colour-basics', 8);
    completeStep('cutting-cleanly', 1);

    const record = {
      lessons: {
        'fondant-conditioning': { completed: [8], lastVisited: 8, finished: true },
        'colour-basics': { completed: [8], lastVisited: 8, finished: true },
        'cutting-cleanly': { completed: [1], lastVisited: 1, finished: false },
      },
    };

    expect(summariseLessons(SIX_LESSONS, record)).toEqual({
      finished: 2,
      total: 6,
      started: true,
    });
    expect(summariseLessons(SIX_LESSONS.slice(0, 2), record)).toEqual({
      finished: 1,
      total: 2,
      started: true,
    });
  });

  it('reports a set of lessons with nothing recorded as not started', () => {
    expect(summariseLessons(SIX_LESSONS, undefined)).toEqual({
      finished: 0,
      total: 6,
      started: false,
    });
  });

  it('ignores a stored lesson the course no longer has', () => {
    const record = {
      lessons: {
        'a-lesson-that-was-removed': { completed: [1], lastVisited: 1, finished: true },
      },
    };

    expect(summariseLessons(SIX_LESSONS, record)).toEqual({
      finished: 0,
      total: 6,
      started: false,
    });
  });
});

describe('what a learner reads', () => {
  function renderLesson(lessonId: string) {
    return render(
      <ProgressSummary
        locale="es"
        notStartedLabel={ES_MESSAGES['progress.notStarted']}
        one={ES_MESSAGES['progress.stepsDone.one']}
        other={ES_MESSAGES['progress.stepsDone.other']}
        scope={{ kind: 'lesson', lessonId, totalSteps: 8 }}
      />,
    );
  }

  it('reads as not started rather than as zero of something', () => {
    renderLesson('fondant-conditioning');

    expect(screen.getByText(ES_MESSAGES['progress.notStarted'])).toBeInTheDocument();
    expect(screen.queryByText(/0/)).toBeNull();
  });

  it('says nothing that suggests the learner is behind', () => {
    renderLesson('fondant-conditioning');

    const text = screen.getByText(ES_MESSAGES['progress.notStarted']).textContent ?? '';
    for (const word of [
      'falta',
      'pendiente',
      'atras',
      'atrás',
      'debes',
      'incompleto',
      '%',
    ]) {
      expect(text.toLowerCase()).not.toContain(word);
    }
  });

  it('reports what is done once something is', () => {
    completeStep('fondant-conditioning', 1);
    completeStep('fondant-conditioning', 2);
    completeStep('fondant-conditioning', 3);

    renderLesson('fondant-conditioning');

    expect(screen.getByText('3 de 8 pasos hechos')).toBeInTheDocument();
  });

  it('builds the sentence from one template, both numbers inside it', () => {
    // FR-017. "3", "de" and "8 pasos" are three pieces in English and do not divide the same way in
    // Spanish, where the plural agreement reaches the noun.
    expect(ES_MESSAGES['progress.stepsDone.other']).toContain('{done}');
    expect(ES_MESSAGES['progress.stepsDone.other']).toContain('{total}');
  });

  it('counts lessons for a unit in the same component', () => {
    finishLesson('fondant-conditioning', 8);

    render(
      <ProgressSummary
        locale="es"
        notStartedLabel={ES_MESSAGES['progress.notStarted']}
        one={ES_MESSAGES['progress.lessonsDone.one']}
        other={ES_MESSAGES['progress.lessonsDone.other']}
        scope={{ kind: 'lessons', lessons: [...SIX_LESSONS] }}
      />,
    );

    expect(screen.getByText('1 de 6 lecciones terminadas')).toBeInTheDocument();
  });
});
