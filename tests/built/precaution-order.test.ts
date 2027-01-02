import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { content } from '../../src/app/content';
import { LOCALE_CODES, type LocaleCode, localise } from '../../src/core/index';
import { resolveServedDir } from './built-output';

/**
 * The decisive check for constitution principle VI.
 *
 * Every step of every lesson is pre-rendered in both languages, so there is no route into a step
 * that does not end in one of these files. That is what lets this settle FR-006's "by every route"
 * without enumerating routes: checking every built page *is* checking every route.
 *
 * The assertion is on byte offsets in the file a learner's browser receives. Not the component
 * tree, not the accessibility tree, not what the engine returned: those are each checked in their
 * own place, and each could be right while the delivered page was wrong. A precaution that arrives
 * after its instruction in the bytes is a precaution read after the cut.
 *
 * Needs `npm run build`. It fails rather than skips when the output is missing, because a safety
 * test that quietly does nothing is worse than no safety test at all.
 */

const OUT = resolveServedDir();

interface Expectation {
  readonly path: string;
  readonly lessonId: string;
  readonly position: number;
  readonly locale: LocaleCode;
  readonly precaution: string;
  readonly instruction: string;
}

/** Every built step page that carries a precaution, in both languages. */
function expectations(): readonly Expectation[] {
  const found: Expectation[] = [];
  for (const locale of LOCALE_CODES) {
    for (const unit of content.course.units) {
      for (const lesson of unit.lessons) {
        for (const step of lesson.steps) {
          if (step.precaution === undefined) continue;
          found.push({
            path: join(OUT, locale, 'lesson', lesson.id, 'step', `${step.position}.html`),
            lessonId: lesson.id,
            position: step.position,
            locale,
            precaution: localise(step.precaution, locale),
            instruction: localise(step.instruction, locale),
          });
        }
      }
    }
  }
  return found;
}

describe('a precaution is in the file before its instruction', () => {
  const pages = expectations();

  it('found step pages carrying a precaution', () => {
    // Without this the suite below could pass by iterating over nothing, which is the failure mode
    // the whole of research D2 exists to avoid. If this fails, either the content lost its
    // precautions or the pages are not where this test looks.
    expect(pages.length).toBeGreaterThan(0);
  });

  it.each(expectations())(
    'has the precaution first in $locale, lesson $lessonId, step $position',
    ({ path, precaution, instruction }) => {
      expect(
        existsSync(path),
        `${path} is missing. Run "npm run build" first, or use "npm run check:built".`,
      ).toBe(true);

      const html = readFileSync(path, 'utf8');
      const precautionAt = html.indexOf(precaution);
      const instructionAt = html.indexOf(instruction);

      expect(
        precautionAt,
        `the precaution is absent from ${path}`,
      ).toBeGreaterThanOrEqual(0);
      expect(
        instructionAt,
        `the instruction is absent from ${path}`,
      ).toBeGreaterThanOrEqual(0);
      expect(
        precautionAt,
        `${path} delivers the instruction before the precaution, so a learner meets the warning after the cut`,
      ).toBeLessThan(instructionAt);
    },
  );
});

describe('a precaution is delivered whole', () => {
  it.each(expectations())(
    'is not truncated or behind an action in $locale, lesson $lessonId, step $position',
    ({ path, precaution }) => {
      const html = readFileSync(path, 'utf8');
      // The whole sentence, not an opening fragment with the rest behind a control (FR-005).
      expect(html).toContain(precaution);
      // Nothing on a step page may need opening to be read.
      expect(html).not.toContain('<details');
    },
  );
});
