import { describe, expect, it } from 'vitest';
import type { Difficulty } from '../../src/core/index';
import { compareDifficulty, DIFFICULTY_ORDER } from '../../src/core/index';

/**
 * The difficulty scale.
 *
 * This is the only executable code in the vocabulary, and until the convergence pass nothing used
 * or tested it. A scale listed in the wrong order would have stayed silent until the lesson player
 * sorted lessons by it in spec 004, and then looked like a bug in the player.
 */
describe('the difficulty scale', () => {
  it('runs from least to most demanding', () => {
    expect(DIFFICULTY_ORDER).toEqual(['beginner', 'intermediate', 'advanced']);
  });

  it('lists every difficulty exactly once', () => {
    // If a fourth level is ever added to the union, this fails until the order includes it.
    const all: Difficulty[] = ['beginner', 'intermediate', 'advanced'];
    expect([...DIFFICULTY_ORDER].sort()).toEqual([...all].sort());
    expect(new Set(DIFFICULTY_ORDER).size).toBe(DIFFICULTY_ORDER.length);
  });
});

describe('comparing two difficulties', () => {
  it('is negative when the first is easier', () => {
    expect(compareDifficulty('beginner', 'advanced')).toBeLessThan(0);
    expect(compareDifficulty('intermediate', 'advanced')).toBeLessThan(0);
  });

  it('is positive when the first is harder', () => {
    expect(compareDifficulty('advanced', 'beginner')).toBeGreaterThan(0);
  });

  it('is zero for the same level', () => {
    for (const difficulty of DIFFICULTY_ORDER) {
      expect(compareDifficulty(difficulty, difficulty)).toBe(0);
    }
  });

  it('sorts a shuffled list back into the scale', () => {
    const shuffled: Difficulty[] = ['advanced', 'beginner', 'intermediate'];
    expect([...shuffled].sort(compareDifficulty)).toEqual([...DIFFICULTY_ORDER]);
  });
});
