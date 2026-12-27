import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { openingView } from '../../src/engine/index';
import { readProgress, StepAdvance } from '../../src/ui/index';

/**
 * A step is done when the learner leaves it, and never because it was shown (FR-002, research D5a).
 *
 * The distinction is not pedantry. An arrival-based rule credits a learner who opened step 5 by its
 * address with having done steps 1 to 4, and this course's whole claim about progress is that it
 * reports what somebody did.
 */

function renderAdvance(position: number, nextHref: string | undefined) {
  return render(
    <StepAdvance
      finishLabel={ES_MESSAGES['progress.finishLesson']}
      finishedLabel={ES_MESSAGES['progress.lessonFinished']}
      lessonId="fondant-conditioning"
      nextHref={nextHref}
      nextLabel={ES_MESSAGES['step.next']}
      position={position}
    />,
  );
}

beforeEach(() => {
  globalThis.localStorage.clear();
});

describe('moving on from a step', () => {
  it('records nothing merely by being rendered', () => {
    renderAdvance(3, '/es/lesson/fondant-conditioning/step/4');

    expect(readProgress('fondant-conditioning')).toBeUndefined();
  });

  it('records that step when the control is activated', () => {
    renderAdvance(3, '/es/lesson/fondant-conditioning/step/4');

    fireEvent.click(screen.getByText(ES_MESSAGES['step.next']));

    expect(readProgress('fondant-conditioning')?.completed).toEqual([3]);
  });

  it('completes only the step left, not the ones before it', () => {
    // Research D5a's edge: arriving at step 5 by its address and moving on says step 5 was done and
    // says nothing about 1 to 4, which is true rather than convenient.
    renderAdvance(5, '/es/lesson/fondant-conditioning/step/6');

    fireEvent.click(screen.getByText(ES_MESSAGES['step.next']));

    expect(readProgress('fondant-conditioning')?.completed).toEqual([5]);
  });
});

describe('finishing a lesson', () => {
  it('offers finishing in place of moving on, on the last step', () => {
    renderAdvance(8, undefined);

    expect(screen.getByText(ES_MESSAGES['progress.finishLesson'])).toBeInTheDocument();
    expect(screen.queryByText(ES_MESSAGES['step.next'])).toBeNull();
  });

  it('marks the lesson finished only when the learner says so', () => {
    renderAdvance(8, undefined);
    expect(readProgress('fondant-conditioning')?.finished).toBeUndefined();

    fireEvent.click(screen.getByText(ES_MESSAGES['progress.finishLesson']));

    expect(readProgress('fondant-conditioning')?.finished).toBe(true);
  });

  it('shows the finished state rather than removing the control', () => {
    // Removing it would make "did that register?" look exactly like a failure.
    renderAdvance(8, undefined);
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.finishLesson']));

    expect(screen.getByText(ES_MESSAGES['progress.lessonFinished'])).toBeInTheDocument();
  });

  it('shows the finished state on returning to the lesson', () => {
    const first = renderAdvance(8, undefined);
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.finishLesson']));
    first.unmount();

    renderAdvance(8, undefined);

    expect(
      screen.getAllByText(ES_MESSAGES['progress.lessonFinished']).length,
    ).toBeGreaterThan(0);
  });

  it('is unchanged by a second press', () => {
    renderAdvance(8, undefined);
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.finishLesson']));
    const first = globalThis.localStorage.getItem('crafts-course.progress.v2');

    renderAdvance(8, undefined);
    const control = screen.queryByText(ES_MESSAGES['progress.finishLesson']);
    if (control !== null) fireEvent.click(control);

    expect(globalThis.localStorage.getItem('crafts-course.progress.v2')).toBe(first);
  });
});

describe("spec 004's promise, after openingView changed which field it consults", () => {
  /**
   * MUST NOT BREAK. `openingView` now reads `finished` where it read `reachedEnd`, and the materials
   * page must still *offer* a way back in rather than redirecting. A redirect would make returning to
   * the materials impossible, which is the one thing spec 004's FR-013 protects — and FR-016 of this
   * spec carries it forward.
   */
  it('still offers the materials to a learner who finished', () => {
    expect(openingView({ completed: [1, 2], lastVisited: 8, finished: true }, 8)).toEqual(
      {
        kind: 'materials',
      },
    );
  });

  it('still offers the step to a learner who stopped part way', () => {
    expect(
      openingView({ completed: [1, 2], lastVisited: 3, finished: false }, 8),
    ).toEqual({
      kind: 'step',
      position: 3,
    });
  });

  it('offers where the learner last was, even behind the furthest they reached', () => {
    // FR-004. Somebody who went back to re-read step 2 was reading step 2 when they left, and the
    // record still shows five steps done.
    const progress = { completed: [1, 2, 3, 4, 5], lastVisited: 2, finished: false };

    expect(openingView(progress, 8)).toEqual({ kind: 'step', position: 2 });
    expect(progress.completed).toHaveLength(5);
  });

  it('falls back to a step that exists when the lesson got shorter', () => {
    expect(openingView({ completed: [], lastVisited: 9, finished: false }, 3)).toEqual({
      kind: 'step',
      position: 3,
    });
  });
});
