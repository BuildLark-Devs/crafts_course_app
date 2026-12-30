import { describe, expect, it } from 'vitest';
import { isComplete, stepPosition } from '../../src/engine/index';
import { course } from '../fixtures/sample-course';
import { at } from '../helpers/content-draft';

/**
 * Where a learner is, and where there is nowhere to go.
 *
 * `previous` and `next` are absent rather than clamped at the ends, so a component can omit a
 * control instead of rendering one that does nothing (FR-003).
 */

const lesson = at(at(course.units, 0, 'a first unit').lessons, 0, 'a first lesson');

describe('the ends of a lesson', () => {
  it('offers no previous on the first step', () => {
    const position = stepPosition(lesson, 1);
    expect(position?.previous).toBeUndefined();
    expect(position?.next).toBe(2);
  });

  it('offers no next on the last step', () => {
    const last = lesson.steps.length;
    const position = stepPosition(lesson, last);
    expect(position?.next).toBeUndefined();
    expect(position?.previous).toBe(last - 1);
  });

  it('offers neither in a lesson of one step', () => {
    const single = { ...lesson, steps: [at(lesson.steps, 0, 'a first step')] };
    const position = stepPosition(single, 1);
    expect(position?.previous).toBeUndefined();
    expect(position?.next).toBeUndefined();
    expect(position?.total).toBe(1);
  });

  it('reports the lesson’s own step count', () => {
    expect(stepPosition(lesson, 1)?.total).toBe(lesson.steps.length);
  });
});

describe('a position the lesson does not have', () => {
  it.each([0, -1, 99])('is nothing at %i', (position) => {
    expect(stepPosition(lesson, position)).toBeUndefined();
  });
});

describe('what reaching the end means', () => {
  it('is the last position and not before it', () => {
    expect(isComplete(2, 3)).toBe(false);
    expect(isComplete(3, 3)).toBe(true);
  });

  it('is never true for a lesson with no steps, which the validator refuses anyway', () => {
    expect(isComplete(1, 0)).toBe(false);
  });
});

describe('the fixture it reads', () => {
  it('has more than one step, or these tests would prove nothing', () => {
    // The ends of a lesson are only distinguishable when there is more than one step. If the
    // fixture ever shrinks to one, the tests above would still pass while checking nothing.
    expect(lesson.steps.length).toBeGreaterThan(1);
  });
});
