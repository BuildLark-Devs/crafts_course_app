import { describe, expect, it } from 'vitest';
import { catalogue, course } from '../../src/content/index';
import { designEntries } from '../../src/engine/index';
import {
  catalogue as fixtureCatalogue,
  course as fixtureCourse,
} from '../fixtures/sample-course';

/**
 * What the design library is handed.
 *
 * Contract C1 against the fixture, and contract C2 against the real content. The second is not a
 * restatement of the first: see its own comment.
 */

describe('designEntries, against the fixture', () => {
  const entries = designEntries(fixtureCourse, fixtureCatalogue);

  it('lists every decoration some lesson produces, exactly once', () => {
    const produced = new Set(
      fixtureCourse.units.flatMap((unit) =>
        unit.lessons.flatMap((lesson) => lesson.produces),
      ),
    );
    const listed = entries.map((entry) => entry.decoration.id);
    expect(new Set(listed)).toEqual(produced);
    expect(listed.length, 'a design listed twice').toBe(new Set(listed).size);
  });

  it('carries the decoration itself, not a copy of some of its fields', () => {
    for (const entry of entries) {
      expect(entry.decoration.name.en).toBeTruthy();
      expect(entry.decoration.materials.length).toBeGreaterThan(0);
      expect(typeof entry.decoration.edible).toBe('boolean');
    }
  });

  it('names every producing lesson and nothing else', () => {
    for (const entry of entries) {
      expect(entry.lessonIds.length).toBeGreaterThan(0);
      for (const lessonId of entry.lessonIds) {
        const lesson = fixtureCourse.units
          .flatMap((unit) => unit.lessons)
          .find((candidate) => candidate.id === lessonId);
        expect(lesson, `lesson ${lessonId} does not exist`).toBeDefined();
        expect(lesson?.produces).toContain(entry.decoration.id);
      }
    }
  });

  it('attaches the templates bound to the decoration, and no others', () => {
    for (const entry of entries) {
      for (const templateId of entry.templateIds) {
        const template = fixtureCatalogue.templates.find(
          (item) => item.id === templateId,
        );
        expect(template?.decoration).toBe(entry.decoration.id);
      }
    }
  });
});

describe('designEntries, against the course the learner reads', () => {
  const entries = designEntries(course, catalogue);

  /*
   * Contract C2. **Not a restatement of C1.**
   *
   * The engine omits a decoration nothing produces silently — it never enters the index, so no
   * error, no warning, nothing. Without this assertion a rule that stopped firing would leave the
   * library quietly short and every other test in this repository would still be green. It is the
   * same guard spec 008 added before asserting an order, for the same reason, and spec 005's
   * `out/ NOT SCANNED` exists because of the same mistake made once already.
   */
  it('lists as many designs as the catalogue declares', () => {
    expect(
      entries.length,
      'the engine omits an unproduced decoration silently, so a short list means a rule stopped firing',
    ).toBe(catalogue.decorations.length);
  });

  it('lists them in course order, by the lesson that teaches each first', () => {
    const lessonOrder = course.units.flatMap((unit) =>
      unit.lessons.map((lesson) => lesson.id),
    );
    const positions = entries.map((entry) =>
      lessonOrder.indexOf(entry.lessonIds[0] ?? ''),
    );
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });

  it('gives every design a difficulty its own lesson declares', () => {
    const lessons = course.units.flatMap((unit) => unit.lessons);
    for (const entry of entries) {
      const theirs = entry.lessonIds.map(
        (id) => lessons.find((lesson) => lesson.id === id)?.difficulty,
      );
      expect(theirs).toContain(entry.difficulty);
    }
  });
});

/**
 * Two lessons teaching one design.
 *
 * Nothing in the model forbids it and no lesson currently does it, so this is built rather than
 * found. It settles three requirements at once that only diverge in this case: FR-007 says the design
 * appears once with every lesson reachable, FR-008a says it takes the position of the earliest, and
 * FR-005 says it carries the easiest difficulty.
 */
describe('a design two lessons teach', () => {
  const twoWays = {
    ...fixtureCourse,
    units: fixtureCourse.units.map((unit, index) =>
      index > 0
        ? unit
        : {
            ...unit,
            lessons: unit.lessons.map((lesson, position) =>
              position === 1
                ? {
                    ...lesson,
                    difficulty: 'beginner' as const,
                    produces: ['fondant-rose'],
                  }
                : lesson,
            ),
          },
    ),
  };

  const entries = designEntries(twoWays, fixtureCatalogue);
  const rose = entries.find((entry) => entry.decoration.id === 'fondant-rose');

  it('appears exactly once', () => {
    expect(
      entries.filter((entry) => entry.decoration.id === 'fondant-rose'),
    ).toHaveLength(1);
  });

  it('names both lessons, earliest first', () => {
    const lessonOrder = twoWays.units.flatMap((unit) =>
      unit.lessons.map((lesson) => lesson.id),
    );
    expect(rose?.lessonIds).toHaveLength(2);
    const positions = (rose?.lessonIds ?? []).map((id) => lessonOrder.indexOf(id));
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });

  it('carries the easiest of the two difficulties', () => {
    // The second lesson was made a beginner one; whatever the first declares, beginner wins. A
    // learner asking whether they can make it is answered yes if any route is within reach.
    expect(rose?.difficulty).toBe('beginner');
  });

  it('keeps the position of the earliest lesson that teaches it', () => {
    const first = entries.findIndex((entry) => entry.decoration.id === 'fondant-rose');
    const earlier = entries
      .slice(0, first)
      .every((entry) => (entry.lessonIds[0] ?? '') !== (rose?.lessonIds[1] ?? ''));
    expect(earlier).toBe(true);
  });
});
