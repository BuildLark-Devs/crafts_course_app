import { describe, expect, it } from 'vitest';
import { ASSETS } from '../../src/content/assets';
import { course } from '../../src/content/index';

/**
 * The twelve pictures the six comparisons show.
 *
 * **Read the aspect-ratio test's comment before trusting this file.** What a gate can establish
 * about a photograph is very nearly nothing, and the point of these assertions is to be precise
 * about which nearly-nothing they cover.
 */

const LESSONS = course.units.flatMap((unit) => unit.lessons);

const comparisons = LESSONS.flatMap((lesson) =>
  lesson.checkpoint.questions
    .filter((question) => question.kind === 'comparison')
    .map((question) => ({ lesson: lesson.id, question })),
);

const pictures = comparisons.flatMap(({ lesson, question }) =>
  question.options.map((option) => ({
    lesson,
    question: question.id,
    option: option.id,
    asset: option.image.asset,
    entry: ASSETS.find((candidate) => candidate.id === option.image.asset),
  })),
);

describe('the coverage guard', () => {
  it('finds a comparison and two pictures per lesson to examine at all', () => {
    // Before any property is asserted over either list. A suite that walked an empty list would
    // look exactly like one that passed — which is the state three checks in this repository were
    // in for whole specifications.
    //
    // **The three figures were 6, 6 and 12 and are now derived.** Spec 013 took the course from six
    // lessons to nineteen in five commits, and a literal would have been bumped five times — each
    // bump indistinguishable from one that hid a lesson whose comparison had gone missing. The
    // floor is what the literal was really for; the two relations are what it was asserting.
    expect(LESSONS.length).toBeGreaterThanOrEqual(6);
    expect(comparisons).toHaveLength(LESSONS.length);
    expect(pictures).toHaveLength(2 * LESSONS.length);
  });

  it('gives every lesson exactly one comparison', () => {
    for (const lesson of LESSONS) {
      const found = lesson.checkpoint.questions.filter((q) => q.kind === 'comparison');
      expect(found, `lesson "${lesson.id}"`).toHaveLength(1);
    }
  });
});

describe('what is declared about each picture', () => {
  it('declares each one in the manifest, generated and paid for', () => {
    for (const { lesson, option, asset, entry } of pictures) {
      expect(
        entry,
        `option "${option}" of lesson "${lesson}" names asset "${asset}", which is in no manifest entry`,
      ).toBeDefined();
      expect(entry?.origin, `${asset} origin`).toBe('generated');
      expect(entry?.kind, `${asset} kind`).toBe('photograph');
    }
  });

  it('gives each one alternative text in both languages, neither blank', () => {
    for (const { lesson, question } of comparisons) {
      for (const option of question.options) {
        for (const locale of ['en', 'es'] as const) {
          expect(
            option.image.alt[locale].trim().length,
            `${lesson} › ${question.id} › ${option.id} alt in ${locale}`,
          ).toBeGreaterThan(0);
        }
      }
    }
  });

  it('uses no asset twice, so no half of a pair stands in for another', () => {
    const used = pictures.map((picture) => picture.asset);
    expect(new Set(used).size).toBe(used.length);
  });

  it('reuses no step photograph as a half of a pair (FR-037)', () => {
    // A picture framed to illustrate an instruction and one framed to be compared answer different
    // questions. The check is by identifier, which is as far as it goes: a *newly generated*
    // picture framed exactly like a step photograph would pass, and that is the next test's point.
    const stepAssets = new Set(
      LESSONS.flatMap((lesson) =>
        lesson.steps.flatMap((step) =>
          step.image === undefined ? [] : [step.image.asset],
        ),
      ),
    );
    for (const { asset } of pictures) expect(stepAssets.has(asset)).toBe(false);
    expect(stepAssets.size).toBeGreaterThan(0);
  });

  it('shares one aspect ratio across all twelve, which is necessary and nowhere near sufficient', () => {
    /*
     * **What this assertion is worth, in its own words.**
     *
     * It establishes that twelve files exist, are declared, and have the same proportions, so one
     * half of a pair cannot be a tall photograph beside a wide one — a difference a learner would
     * read as the answer. That is all.
     *
     * It does **not** establish that a picture shows the fault `faults.md` names. A photograph of
     * the wrong fault, of the right fault from across the room, or of nothing at all passes every
     * assertion in this file. So does a pair whose halves differ in the light, the surface or the
     * distance. Those are quickstart.md §8, checked by a person looking at twelve pictures beside
     * the sixty that already exist, and a row in the plan's honest table.
     *
     * Written out rather than left implied, because an assertion like this one is exactly what
     * makes a suite look thorough while examining less than it appears to.
     */
    const ratios = pictures.map(({ entry }) =>
      entry === undefined ? 0 : Math.round((entry.width / entry.height) * 100) / 100,
    );
    expect(new Set(ratios).size, `ratios found: ${[...new Set(ratios)].join(', ')}`).toBe(
      1,
    );
  });
});

describe('what each comparison asks', () => {
  it('names a step its own lesson has, and marks exactly one option', () => {
    for (const lesson of LESSONS) {
      const positions = new Set(lesson.steps.map((step) => step.position));
      for (const question of lesson.checkpoint.questions) {
        if (question.kind !== 'comparison') continue;
        expect(positions.has(question.step), `${lesson.id} step ${question.step}`).toBe(
          true,
        );
        expect(
          question.options.filter((option) => option.id === question.answer),
        ).toHaveLength(1);
      }
    }
  });

  it('gives both halves a reason, the right one included', () => {
    for (const { lesson, question } of comparisons) {
      for (const option of question.options) {
        for (const locale of ['en', 'es'] as const) {
          expect(
            option.reason[locale].trim().length,
            `${lesson} › ${option.id} reason in ${locale}`,
          ).toBeGreaterThan(0);
        }
      }
    }
  });
});
