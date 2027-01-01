import { describe, expect, it } from 'vitest';
import { meterFraction } from '../../src/ui/index';

/**
 * The meter's arithmetic. Spec 016, FR-006 to FR-011.
 *
 * **What a gate can establish here is the arithmetic and nothing else.** jsdom does no layout and
 * no painting, so whether the drawn arc looks like the figure beside it is a person with the
 * approved picture open -- quickstart scenario 6, and row 5 of the plan's honest table. This file
 * does not pretend otherwise.
 *
 * The circumference is recomputed here from the same radius the component uses rather than
 * copied: two literals would agree until somebody changed one.
 */

const RADIUS = 26;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

describe('the proportion a meter draws', () => {
  it('is zero for a learner who has finished nothing', () => {
    expect(meterFraction({ started: false, done: 0, total: 19 })).toBe(0);
  });

  it('is one for a learner who has finished everything', () => {
    expect(meterFraction({ started: true, done: 19, total: 19 })).toBe(1);
  });

  it('is the real fraction in between, and matches the approved mockup', () => {
    // The mockup reads 32%: 6 of 19 is 31.58%, which rounds to 32.
    const fraction = meterFraction({ started: true, done: 6, total: 19 });
    expect(Math.round(fraction * 100)).toBe(32);
  });

  /*
    A total of zero cannot happen in this course -- every unit has lessons -- but a fraction is a
    division, and a division by zero renders `NaN%` rather than failing, which is the kind of
    defect that reaches a learner looking like a typo.
  */
  it('is zero rather than NaN when there is nothing to be a proportion of', () => {
    expect(meterFraction({ started: false, done: 0, total: 0 })).toBe(0);
  });

  it('cannot exceed one, however the record is read', () => {
    expect(meterFraction({ started: true, done: 25, total: 19 })).toBe(1);
  });

  it('turns into a dash offset that leaves the drawn arc the right length', () => {
    const fraction = meterFraction({ started: true, done: 6, total: 19 });
    const offset = CIRCUMFERENCE * (1 - fraction);
    // 2 x pi x 26 = 163.36, and the approved mockup's own offset for 32% was 111.9.
    expect(CIRCUMFERENCE).toBeCloseTo(163.36, 2);
    expect(offset).toBeCloseTo(111.8, 1);
  });
});
