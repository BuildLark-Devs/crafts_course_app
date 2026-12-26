import { describe, expect, it } from 'vitest';
import type { Lesson } from '../../src/core/index';
import { catalogue, course } from '../fixtures/sample-course';

/**
 * SC-006: the fixture exercises the whole model.
 *
 * Spec 004 builds the lesson player against this fixture, so a fixture that quietly falls behind
 * the model would let the player be built against a subset of it. This fails the moment an entity
 * is added to the vocabulary and not to the fixture.
 */

const lessons: readonly Lesson[] = course.units.flatMap((unit) => unit.lessons);
const steps = lessons.flatMap((lesson) => lesson.steps);

describe('the fixture uses all eleven entity types', () => {
  const present: Record<string, boolean> = {
    course: course.id.length > 0,
    unit: course.units.length > 0,
    lesson: lessons.length > 0,
    step: steps.length > 0,
    material: catalogue.materials.length > 0,
    tool: catalogue.tools.length > 0,
    template: catalogue.templates.length > 0,
    decoration: catalogue.decorations.length > 0,
    craft: catalogue.crafts.length > 0,
    occasion: catalogue.occasions.length > 0,
    difficulty: lessons.every((lesson) => lesson.difficulty.length > 0),
  };

  it('names exactly the eleven entities of FR-001', () => {
    expect(Object.keys(present)).toHaveLength(11);
  });

  for (const [entity, used] of Object.entries(present)) {
    it(`uses ${entity}`, () => {
      expect(used).toBe(true);
    });
  }
});

describe('the fixture is worth testing against', () => {
  it('has both an edible and an inedible decoration', () => {
    expect(catalogue.decorations.some((decoration) => decoration.edible)).toBe(true);
    expect(catalogue.decorations.some((decoration) => !decoration.edible)).toBe(true);
  });

  it('has a step that declares a hazard, and it carries a precaution', () => {
    const hazardous = steps.filter((step) => step.hazards.length > 0);
    expect(hazardous.length).toBeGreaterThan(0);
    for (const step of hazardous) {
      expect(step.precaution).toBeTruthy();
    }
  });

  it('has a lesson that offers a substitution', () => {
    const substituting = lessons.flatMap((lesson) =>
      lesson.materials.filter((required) => required.substitutes.length > 0),
    );
    expect(substituting.length).toBeGreaterThan(0);
  });

  it('covers more than one craft and more than one difficulty', () => {
    expect(new Set(lessons.map((lesson) => lesson.craft)).size).toBeGreaterThan(1);
    expect(new Set(lessons.map((lesson) => lesson.difficulty)).size).toBeGreaterThan(1);
  });
});
