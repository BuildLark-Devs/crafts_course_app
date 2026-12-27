import { describe, expect, it } from 'vitest';
import { openingView } from '../../src/engine/index';

/**
 * What a lesson opens at, which is the whole of FR-014 to FR-016 in one function.
 *
 * The third case is why progress records whether the end was reached at all: a player storing only
 * a position cannot tell a learner who finished from one who stopped on the last step. That gap was
 * found in the specification's own first validation pass.
 */

describe('what a lesson opens at', () => {
  it('opens at the materials when the learner has never opened it', () => {
    expect(openingView(undefined, 3)).toEqual({ kind: 'materials' });
  });

  it('opens at the step the learner stopped on', () => {
    expect(openingView({ completed: [], lastVisited: 2, finished: false }, 3)).toEqual({
      kind: 'step',
      position: 2,
    });
  });

  it('opens at the materials again once the learner has finished', () => {
    // Not at the last step: a learner returning to a finished lesson is making the thing again,
    // and needs to know what to gather before they start.
    expect(openingView({ completed: [], lastVisited: 3, finished: true }, 3)).toEqual({
      kind: 'materials',
    });
  });

  it('distinguishes finishing from stopping on the last step', () => {
    const stopped = openingView({ completed: [], lastVisited: 3, finished: false }, 3);
    const finished = openingView({ completed: [], lastVisited: 3, finished: true }, 3);
    expect(stopped).not.toEqual(finished);
  });
});

describe('progress that does not fit the lesson', () => {
  it('clamps a position past the end rather than opening nothing', () => {
    // A lesson can lose a step between one visit and the next, and a learner should not be shown
    // an empty page because the curriculum was edited.
    expect(openingView({ completed: [], lastVisited: 9, finished: false }, 3)).toEqual({
      kind: 'step',
      position: 3,
    });
  });

  it('clamps a position below the first', () => {
    expect(openingView({ completed: [], lastVisited: 0, finished: false }, 3)).toEqual({
      kind: 'step',
      position: 1,
    });
  });
});
