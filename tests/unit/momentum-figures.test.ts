import { afterEach, describe, expect, it, vi } from 'vitest';
import type { MomentumLesson } from '../../src/ui/index';
import { momentumFigures } from '../../src/ui/index';

/**
 * Nothing here ever goes down. Spec 014, FR-009 and FR-012.
 *
 * **This is the assertion behind a promise the interface makes in words**, in both languages, on
 * the workshop page. A figure that fell would make the course a liar, and it is the one property
 * of these figures that cannot be observed by rendering a component: it is a statement about two
 * records and two answers.
 *
 * **It is also where a streak would be caught.** Principle VI forbids manufactured urgency in those
 * words, and a streak is the first thing anybody will propose adding later: a broken one punishes
 * and a live one pressures. A streak is a figure that falls through inactivity, so a streak cannot
 * pass this file. No clock is read here and none is stored, which is what makes that structural
 * rather than remembered.
 */

const LESSONS: readonly MomentumLesson[] = [
  {
    id: 'one',
    stepCount: 4,
    produces: [
      { id: 'rose', name: 'Rose', src: '/a.webp', alt: 'a rose', width: 10, height: 10 },
    ],
  },
  {
    id: 'two',
    stepCount: 3,
    produces: [
      { id: 'bow', name: 'Bow', src: '/b.webp', alt: 'a bow', width: 10, height: 10 },
    ],
  },
];

function record(lessons: Record<string, { completed: number[]; finished: boolean }>) {
  return { lessons };
}

afterEach(() => {
  vi.useRealTimers();
});

describe('every figure only ever rises', () => {
  it('reads nothing at all as a beginning, with no figure below zero', () => {
    const figures = momentumFigures(LESSONS, undefined, 0);
    expect(figures.stepsTaken).toBe(0);
    expect(figures.lessonsFinished).toBe(0);
    expect(figures.pieces).toEqual([]);
    expect(figures.photographs).toBe(0);
  });

  it('never falls when the record only grows', () => {
    const earlier = momentumFigures(
      LESSONS,
      record({ one: { completed: [1, 2], finished: false } }),
      1,
    );
    const later = momentumFigures(
      LESSONS,
      record({
        one: { completed: [1, 2, 3, 4], finished: true },
        two: { completed: [1], finished: false },
      }),
      2,
    );
    expect(later.stepsTaken, 'steps taken').toBeGreaterThanOrEqual(earlier.stepsTaken);
    expect(later.lessonsFinished, 'lessons finished').toBeGreaterThanOrEqual(
      earlier.lessonsFinished,
    );
    expect(later.pieces.length, 'pieces you can make').toBeGreaterThanOrEqual(
      earlier.pieces.length,
    );
    expect(later.photographs, 'your photographs').toBeGreaterThanOrEqual(
      earlier.photographs,
    );
  });

  it('does not fall when the learner does nothing at all', () => {
    // Called twice with the same record. A figure that differs is a figure reading something other
    // than the record -- a clock, most likely -- which is exactly what FR-009 rules out.
    const stored = record({ one: { completed: [1, 2, 3, 4], finished: true } });
    const first = momentumFigures(LESSONS, stored, 3);
    const second = momentumFigures(LESSONS, stored, 3);
    expect(second).toEqual(first);
  });

  it('gives the same answer a year later, with the record untouched', () => {
    // **THE ASSERTION A STREAK CANNOT PASS.** Calling twice in the same millisecond cannot tell a
    // clock-reading figure from an honest one, so this MOVES THE CLOCK a year and demands the same
    // answer. A streak, a decay, a "last seen" and a countdown are all figures that change when
    // only the date does; principle VI forbids manufactured urgency in those words, and a streak
    // is the first thing anybody will propose adding later.
    const stored = record({ one: { completed: [1, 2, 3, 4], finished: true } });
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2027-01-01T00:00:00Z'));
    const today = momentumFigures(LESSONS, stored, 3);
    vi.setSystemTime(new Date('2028-01-01T00:00:00Z'));
    const muchLater = momentumFigures(LESSONS, stored, 3);
    expect(muchLater, 'a year of doing nothing must cost a learner nothing').toEqual(
      today,
    );
  });

  it('counts a step completed twice once, because completed is a set', () => {
    const figures = momentumFigures(
      LESSONS,
      record({ one: { completed: [1, 1, 2, 2, 2], finished: false } }),
      0,
    );
    expect(figures.stepsTaken).toBe(2);
  });

  it('offers a piece only once its lesson is finished', () => {
    const working = momentumFigures(
      LESSONS,
      record({ one: { completed: [1, 2, 3], finished: false } }),
      0,
    );
    expect(working.pieces, 'a lesson in progress teaches nothing yet').toEqual([]);
    const done = momentumFigures(
      LESSONS,
      record({ one: { completed: [1, 2, 3, 4], finished: true } }),
      0,
    );
    expect(done.pieces.map((piece) => piece.id)).toEqual(['rose']);
  });
});
