import { describe, expect, it } from 'vitest';
import { course } from '../../src/content/index';
import { catalogueFor } from '../../src/content/messages/index';
import { MESSAGE_KEYS } from '../../src/core/index';
import { checkpointQuestions, findLesson } from '../../src/engine/index';

/**
 * Contract C2, and the count guard it opens with.
 *
 * **The counts are asserted before anything about order, contents or `isAnswer`.** Spec 008 added
 * such a guard before asserting an order and spec 009 before asserting a narrowing; both times the
 * alternative was an assertion that examined nothing. Here the risk is concrete: a mapping that
 * dropped a question would leave every order assertion below passing over what remained.
 */

const LESSON = 'fondant-conditioning';

function lesson() {
  const found = findLesson(course, LESSON);
  if (found === undefined) throw new Error(`the course must have the lesson "${LESSON}"`);
  return found;
}

describe('the count guard', () => {
  it('returns one view per declared question, for every lesson in the course', () => {
    const lessons = course.units.flatMap((unit) => unit.lessons);
    // A floor, not a count: spec 013 took this from six to nineteen, and the assertion below is
    // per lesson, so what this guards is that the loop has something to walk.
    expect(lessons.length).toBeGreaterThanOrEqual(6);
    for (const each of lessons) {
      expect(checkpointQuestions(each)).toHaveLength(each.checkpoint.questions.length);
    }
  });

  it('returns one option view per declared option, for every question in the course', () => {
    for (const each of course.units.flatMap((unit) => unit.lessons)) {
      const views = checkpointQuestions(each);
      each.checkpoint.questions.forEach((question, index) => {
        const view = views[index];
        expect(view, `a view for question ${index}`).toBeDefined();
        expect(view?.options).toHaveLength(question.options.length);
      });
    }
  });
});

describe('what the engine resolves', () => {
  it('keeps the questions in declared order', () => {
    const declared = lesson().checkpoint.questions.map((question) => question.id);
    expect(checkpointQuestions(lesson()).map((view) => view.id)).toEqual(declared);
  });

  it('keeps each question options in declared order', () => {
    for (const [index, view] of checkpointQuestions(lesson()).entries()) {
      const question = lesson().checkpoint.questions[index];
      expect(view.options.map((option) => option.id)).toEqual(
        question?.options.map((option) => option.id),
      );
    }
  });

  it('marks exactly one option of each question as the answer', () => {
    for (const view of checkpointQuestions(lesson())) {
      expect(view.options.filter((option) => option.isAnswer)).toHaveLength(1);
    }
  });

  it('marks the option the question names, and not another', () => {
    for (const [index, view] of checkpointQuestions(lesson()).entries()) {
      const declared = lesson().checkpoint.questions[index]?.answer;
      expect(view.options.find((option) => option.isAnswer)?.id).toBe(declared);
    }
  });

  it('carries the step each question checks, and every reason', () => {
    for (const [index, view] of checkpointQuestions(lesson()).entries()) {
      const question = lesson().checkpoint.questions[index];
      expect(view.step).toBe(question?.step);
      for (const option of view.options) {
        expect(option.reason.en.length).toBeGreaterThan(0);
        expect(option.reason.es.length).toBeGreaterThan(0);
      }
    }
  });

  it('gives a text question no picture', () => {
    for (const view of checkpointQuestions(lesson())) {
      if (view.kind !== 'text') continue;
      for (const option of view.options) expect(option.image).toBeUndefined();
    }
  });
});

describe('what the new message keys say', () => {
  it('no value of a checkpoint key contains a digit, in either language', () => {
    // There is no "n of m", no "you got k right", and no count anywhere. What this cannot see is a
    // wording that implies a verdict without a digit — *you got most of these* has none — and the
    // plan's honest table carries that row. A person reads the strings; this only refuses arithmetic.
    for (const locale of ['en', 'es'] as const) {
      const texts = catalogueFor(locale);
      for (const key of MESSAGE_KEYS) {
        if (!key.startsWith('checkpoint.')) continue;
        expect(texts[key], `${key} in ${locale}`).not.toMatch(/\d/);
      }
    }
  });

  it('adds no second wording for a browser that cannot store', () => {
    // FR-021a reuses the sentence the course already has. A key of this feature's own saying the
    // same thing is what this refuses.
    const checkpointKeys = MESSAGE_KEYS.filter((key) => key.startsWith('checkpoint.'));
    // A FLOOR, where spec 010 wrote toHaveLength(11). Spec 014 added checkpoint.noGrade -- the
    // sentence saying this is not graded and mistakes are not kept, true of the stored record
    // since spec 010 and never once said to a learner -- and a literal count would have had to be
    // raised to 12. Spec 013 found six guards in exactly this position and recorded why: a raise
    // is indistinguishable from one that hides a key going missing. The guard that matters was
    // always the loop below, which refuses a key of this feature's own that re-words the
    // storage sentence; the count only ever pinned the floor.
    expect(checkpointKeys.length).toBeGreaterThanOrEqual(11);
    for (const key of checkpointKeys) {
      expect(key).not.toMatch(/storage|cannotSave|hazard|safety/i);
    }
  });
});

describe('FR-022: no safety caution re-worded, and what that check can see today', () => {
  it('adds no safety key of its own', () => {
    // Spec 009's FR-010b is the precedent: a learner must not meet one sentence about a blade in a
    // lesson and a different one in a check. The structural half is that this feature declares no
    // 'hazard.*' or 'safety.*' key, so there is nothing to diverge from.
    const added = MESSAGE_KEYS.filter((key) => key.startsWith('checkpoint.'));
    expect(added.filter((key) => /hazard|safety|choking|edible/i.test(key))).toEqual([]);
  });

  it('never lets a question that names a hazardous step reproduce its precaution', () => {
    /*
     * **This assertion was vacuous BY DESIGN until spec 013, and said so in its own body.** It read
     * `expect(hazardous).toEqual([])`, and its comment promised that the count would fail "the day a
     * question names a hazardous step, which is when somebody must look at FR-022 properly".
     *
     * That day is spec 013. Five of its thirteen lessons declare a blade or wire, and questions in
     * cut-letters-and-numbers and bows-and-bands name steps that carry one. So the obligation is
     * checked instead of deferred: a precaution is not a quiz, and a learner must meet ONE sentence
     * about a blade — in the step, before the instruction — and never a second version of it in a
     * check.
     *
     * **What this can establish and what it cannot.** It can see whether an option REPRODUCES the
     * precaution's words, which is the failure a careless author actually commits: copying the
     * sentence across so the question "covers safety". It cannot see a paraphrase, and nothing in
     * this repository can. That limitation is a row in the plan's honest table and is not dressed
     * up here as coverage.
     */
    const hazardous = course.units
      .flatMap((unit) => unit.lessons)
      .flatMap((lesson) => {
        const dangerous = lesson.steps.filter((step) => step.hazards.length > 0);
        const positions = new Set(dangerous.map((step) => step.position));
        const precautions = dangerous.flatMap((step) =>
          step.precaution === undefined ? [] : [step.precaution.en, step.precaution.es],
        );
        return lesson.checkpoint.questions
          .filter((question) => positions.has(question.step))
          .map((question) => ({ lesson: lesson.id, question, precautions }));
      });

    // Non-empty, or this proves nothing — which is the state it was honestly in until now.
    expect(hazardous.length).toBeGreaterThan(0);

    for (const { lesson, question, precautions } of hazardous) {
      for (const option of question.options) {
        const texts = [
          option.label.en,
          option.label.es,
          option.reason.en,
          option.reason.es,
        ];
        for (const text of texts) {
          for (const precaution of precautions) {
            expect(text, `"${question.id}" in lesson "${lesson}"`).not.toContain(
              precaution,
            );
          }
        }
      }
    }
  });
});
