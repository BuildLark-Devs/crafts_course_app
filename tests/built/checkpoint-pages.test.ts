import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ASSETS } from '../../src/content/assets';
import { course } from '../../src/content/index';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import type { LocaleCode } from '../../src/core/index';
import { LOCALE_CODES, localise } from '../../src/core/index';
import { resolveServedDir } from './built-output';

/**
 * Contract C7, over the bytes a learner is actually sent.
 *
 * **The coverage guard comes first.** Spec 008 added such a guard before asserting an order and
 * spec 009 before asserting a narrowing; both times the alternative was an assertion that examined
 * nothing. Here a page that failed to generate would leave every assertion below reading an empty
 * list of files and passing.
 *
 * `<script>` and `<title>` are stripped from every assertion. Those are the false positives
 * `tests/built/built-pages.test.ts` documents: React's payload contains every string the page was
 * built from, so a "this is in the markup" assertion that did not strip it would be satisfied by
 * text no learner can see — which is exactly how spec 009 discovered that its made-mark derivation
 * had never run for any learner.
 */

const OUT = join(process.cwd(), resolveServedDir());
const CATALOGUES = { en: EN_MESSAGES, es: ES_MESSAGES } as const;

const LESSONS = course.units.flatMap((unit) => unit.lessons);

function markup(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<title>[\s\S]*?<\/title>/g, '');
}

function checkpointPage(locale: LocaleCode, lessonId: string): string {
  const path = join(OUT, locale, 'lesson', lessonId, 'checkpoint.html');
  expect(
    existsSync(path),
    `${path} is missing. Run "npm run build" first, or use "npm run check:built".`,
  ).toBe(true);
  return readFileSync(path, 'utf8');
}

/**
 * The checkpoint's own region of the page.
 *
 * **Scoped deliberately, and not out of timidity.** A page-wide "no `<button>`" would be hostage to
 * whatever the layout adds next — a lesson page already carries a keep-awake button and a control
 * that finishes the lesson — and would then be loosened by whoever hit it, which is how an
 * assertion stops meaning anything. The region is the element the component roots itself in.
 *
 * The class is matched by its suffix because Next.js hashes CSS-module names at build time — the
 * built page carries `Koo-BG_checkpoint`, not `checkpoint`. The suffix is the part the bundler
 * keeps, and a build that changed it would fail the guard below rather than pass vacuously.
 */
function checkpointRegion(html: string): string {
  const stripped = markup(html);
  const root = /class="[^"]*_checkpoint"/.exec(stripped);
  expect(root, 'the checkpoint region must be in the markup').not.toBeNull();
  const start = stripped.lastIndexOf('<div', root?.index ?? 0);
  const end = stripped.indexOf('</main>', start);
  expect(end, 'the region must close inside main').toBeGreaterThan(start);
  return stripped.slice(start, end);
}

describe('the coverage guard', () => {
  it('the course has lessons, each of eight steps', () => {
    // `toHaveLength(6)` until spec 013 took the course to nineteen lessons in five commits. The
    // floor is what the literal was really setting; eight steps a lesson is the pattern every
    // lesson in this course follows and is still asserted exactly.
    expect(LESSONS.length).toBeGreaterThanOrEqual(6);
    for (const lesson of LESSONS) expect(lesson.steps).toHaveLength(8);
  });

  it.each(LOCALE_CODES)(
    '%s has one step page per step and one checkpoint page per lesson',
    (locale) => {
      let steps = 0;
      let checkpoints = 0;
      for (const lesson of LESSONS) {
        for (const step of lesson.steps) {
          if (
            existsSync(
              join(OUT, locale, 'lesson', lesson.id, 'step', `${step.position}.html`),
            )
          ) {
            steps += 1;
          }
        }
        if (existsSync(join(OUT, locale, 'lesson', lesson.id, 'checkpoint.html'))) {
          checkpoints += 1;
        }
      }
      // Derived from the content: one page per step, one checkpoint page per lesson. The literals
      // were 48 and 6, which were those two figures at six lessons of eight steps.
      expect(steps).toBe(
        LESSONS.reduce((total, lesson) => total + lesson.steps.length, 0),
      );
      expect(checkpoints).toBe(LESSONS.length);
    },
  );

  it.each(LOCALE_CODES)('%s puts no checkpoint inside a step segment', (locale) => {
    for (const lesson of LESSONS) {
      for (const step of lesson.steps) {
        expect(
          existsSync(
            join(
              OUT,
              locale,
              'lesson',
              lesson.id,
              'step',
              `${step.position}`,
              'checkpoint.html',
            ),
          ),
        ).toBe(false);
      }
    }
  });
});

describe('what the built bytes contain', () => {
  it.each(LOCALE_CODES)('%s carries every prompt, option label and reason', (locale) => {
    for (const lesson of LESSONS) {
      const html = markup(checkpointPage(locale, lesson.id));
      for (const question of lesson.checkpoint.questions) {
        expect(html, `${lesson.id} ${question.id} prompt`).toContain(
          localise(question.prompt, locale),
        );
        for (const option of question.options) {
          expect(html, `${lesson.id} ${option.id} label`).toContain(
            localise(option.label, locale),
          );
          expect(html, `${lesson.id} ${option.id} reason`).toContain(
            localise(option.reason, locale),
          );
        }
      }
    }
  });

  it.each(LOCALE_CODES)('%s carries a disclosure per question', (locale) => {
    for (const lesson of LESSONS) {
      const html = markup(checkpointPage(locale, lesson.id));
      const disclosures = html.match(/<details/g) ?? [];
      expect(disclosures, `${lesson.id} in ${locale}`).toHaveLength(
        lesson.checkpoint.questions.length,
      );
      expect(html).toContain(CATALOGUES[locale]['checkpoint.showAnswer']);
    }
  });

  it.each(LOCALE_CODES)('%s serves both halves of every comparison', (locale) => {
    // The pictures reach the page at the manifest's paths, with their alternative text. Six pairs,
    // one per lesson; the count guard above already established that six comparisons exist.
    let served = 0;
    for (const lesson of LESSONS) {
      const html = markup(checkpointPage(locale, lesson.id));
      for (const question of lesson.checkpoint.questions) {
        if (question.kind !== 'comparison') continue;
        for (const option of question.options) {
          const entry = ASSETS.find((asset) => asset.id === option.image.asset);
          expect(entry, `${option.image.asset} must be in the manifest`).toBeDefined();
          expect(html, `${lesson.id} serves ${option.image.asset}`).toContain(
            `/${entry?.file}`,
          );
          expect(html, `${lesson.id} describes ${option.image.asset}`).toContain(
            localise(option.image.alt, locale),
          );
          expect(
            existsSync(join(OUT, entry?.file ?? '')),
            `${entry?.file} must exist in ${OUT}`,
          ).toBe(true);
          served += 1;
        }
      }
    }
    // Two per lesson, because every checkpoint carries exactly one comparison and every comparison
    // exactly two options. The literal was 12, which is this figure at six lessons.
    expect(served).toBe(2 * LESSONS.length);
  });

  it.each(LOCALE_CODES)('%s says in its own words what is remembered', (locale) => {
    const html = markup(checkpointPage(locale, 'fondant-conditioning'));
    expect(html).toContain(CATALOGUES[locale]['checkpoint.remembered']);
  });

  it.each(LOCALE_CODES)('%s offers the way back to the lesson', (locale) => {
    const html = markup(checkpointPage(locale, 'fondant-conditioning'));
    expect(html).toContain(CATALOGUES[locale]['checkpoint.backToLesson']);
    expect(html).toContain(`/${locale}/lesson/fondant-conditioning"`);
  });

  it.each(LOCALE_CODES)('%s is offered from the lesson page', (locale) => {
    const path = join(OUT, locale, 'lesson', 'fondant-conditioning.html');
    expect(existsSync(path)).toBe(true);
    const html = markup(readFileSync(path, 'utf8'));
    expect(html).toContain(`/${locale}/lesson/fondant-conditioning/checkpoint`);
    expect(html).toContain(CATALOGUES[locale]['checkpoint.open']);
  });

  it.each(LOCALE_CODES)(
    '%s is offered on the last step, beside the finish control',
    (locale) => {
      const path = join(OUT, locale, 'lesson', 'fondant-conditioning', 'step', '8.html');
      const html = markup(readFileSync(path, 'utf8'));
      expect(html).toContain(`/${locale}/lesson/fondant-conditioning/checkpoint`);
      // Beside, not instead of: the control that finishes the lesson is still there.
      expect(html).toContain(CATALOGUES[locale]['progress.finishLesson']);
    },
  );

  it.each(LOCALE_CODES)('%s offers no checkpoint from a middle step', (locale) => {
    const path = join(OUT, locale, 'lesson', 'fondant-conditioning', 'step', '4.html');
    const html = markup(readFileSync(path, 'utf8'));
    expect(html).not.toContain(`/${locale}/lesson/fondant-conditioning/checkpoint`);
  });
});

describe('what the built bytes must not contain', () => {
  it.each(LOCALE_CODES)(
    '%s has no way to choose an option in the checkpoint region',
    (locale) => {
      for (const lesson of LESSONS) {
        const region = checkpointRegion(checkpointPage(locale, lesson.id));
        expect(region, `${lesson.id} in ${locale}`).not.toContain('<input');
        expect(region, `${lesson.id} in ${locale}`).not.toContain('<button');
        expect(region, `${lesson.id} in ${locale}`).not.toContain('disabled');
      }
    },
  );

  it.each(LOCALE_CODES)('%s says nothing about any learner', (locale) => {
    // The mark that a question was answered before is read in the browser. A built page that
    // carried it would be claiming something about a learner who does not exist yet — which is
    // what spec 009 found by building the derivation in src/app and looking at the bytes.
    for (const lesson of LESSONS) {
      const html = markup(checkpointPage(locale, lesson.id));
      expect(html).not.toContain(CATALOGUES[locale]['checkpoint.alreadyRight']);
      expect(html).not.toContain(CATALOGUES[locale]['checkpoint.correct']);
      expect(html).not.toContain(CATALOGUES[locale]['checkpoint.incorrect']);
    }
  });
});
