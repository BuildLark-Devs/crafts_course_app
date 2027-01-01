import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import StepPage, {
  generateMetadata,
  generateStaticParams,
} from '../../src/app/(localised)/[locale]/lesson/[lessonId]/step/[position]/page';
import LocalisedHomePage from '../../src/app/(localised)/[locale]/page';
import { content } from '../../src/app/content';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { type LocaleCode, localise } from '../../src/core/index';
import { lessonOutlines } from '../../src/engine/index';

/**
 * The player as a learner meets it: real pages, real content, both languages.
 */

const CATALOGUES = { en: EN_MESSAGES, es: ES_MESSAGES } as const;
const outlines = lessonOutlines(content.course);
const first = outlines[0];
if (first === undefined)
  throw new Error('the course has no lesson, so this suite proves nothing');

async function renderStep(
  locale: LocaleCode,
  lessonId: string,
  position: number,
): Promise<string> {
  const element = await StepPage({
    params: Promise.resolve({ locale, lessonId, position: String(position) }),
  });
  const { container } = render(element);
  return container.textContent ?? '';
}

describe('a step page in each language', () => {
  it.each(['en', 'es'] as const)('renders the first step in %s', async (locale) => {
    const text = await renderStep(locale, first.lessonId, 1);
    const lesson = content.course.units
      .flatMap((unit) => unit.lessons)
      .find((candidate) => candidate.id === first.lessonId);
    if (lesson === undefined)
      throw new Error('unreachable: the outline named this lesson');
    const step = lesson.steps[0];
    if (step === undefined) throw new Error('unreachable: stepCount said there was one');

    expect(text).toContain(localise(lesson.title, locale));
    expect(text).toContain(localise(step.instruction, locale));
    // Interface text from this locale's catalogue, content text in this locale's half.
    expect(text).toContain(CATALOGUES[locale]['lesson.materials']);
  });

  it.each(['en', 'es'] as const)(
    'shows no string from the other locale in %s',
    async (locale) => {
      const text = await renderStep(locale, first.lessonId, 1);
      const other = locale === 'en' ? 'es' : 'en';
      const lesson = content.course.units
        .flatMap((unit) => unit.lessons)
        .find((candidate) => candidate.id === first.lessonId);
      if (lesson === undefined) throw new Error('unreachable');
      const otherTitle = localise(lesson.title, other);
      if (otherTitle !== localise(lesson.title, locale)) {
        expect(text).not.toContain(otherTitle);
      }
    },
  );
});

describe('the step’s announcement', () => {
  it('carries the position in the page title, which is what a new page announces', async () => {
    // Each step is its own page, so navigation is a document change rather than a mutation inside
    // one. A live region announces changes *after* load and would say nothing here; the title is
    // what a screen reader reads on arrival (FR-020).
    const metadata = await generateMetadata({
      params: Promise.resolve({ locale: 'es', lessonId: first.lessonId, position: '2' }),
    });
    expect(metadata.title).toContain('Paso 2 de');
  });
});

describe('every step of every lesson is a page', () => {
  it('enumerates both locales times every step', () => {
    const steps = outlines.reduce((total, outline) => total + outline.stepCount, 0);
    expect(generateStaticParams()).toHaveLength(2 * steps);
  });

  it('names no unit in any of them', () => {
    // The address shape is a promise to every bookmark: see src/app/addresses.ts.
    for (const params of generateStaticParams()) {
      expect(Object.keys(params).sort()).toEqual(['lessonId', 'locale', 'position']);
    }
  });
});

/*
  CHANGED BY SPEC 016, AND THE GUARANTEE IS UNCHANGED.

  This assertion read "links every lesson by name" and was spec 004's FR-025: a player nothing
  links to is a player a learner never finds. Spec 016's clarification session chose a page per
  unit -- against the recommendation -- so the nineteen lessons left this page and are now one
  step further on. The promise is still that every lesson is reachable from here, and it is now
  kept in TWO halves that are asserted in two places:

    this file          the course page links every unit, by name, to that unit's own address
    unit-pages.test.ts every unit page links every lesson it holds, and no lesson it does not

  Neither half alone is the guarantee, and splitting it is the cost of the amendment. Recorded
  in plan.md's deviations table as the THIRD existing test this specification changed, where
  the plan predicted one.
*/
describe('the course page leads to the player, now by way of the units', () => {
  it.each(['en', 'es'] as const)('links every unit by name in %s', async (locale) => {
    const element = await LocalisedHomePage({ params: Promise.resolve({ locale }) });
    render(element);
    for (const unit of content.course.units) {
      const link = screen.getByRole('link', { name: localise(unit.title, locale) });
      expect(link).toHaveAttribute('href', `/${locale}/unit/${unit.id}`);
    }
  });

  it.each(['en', 'es'] as const)(
    'links no lesson directly any more, in %s',
    async (locale) => {
      // Not tidiness: if the nineteen links were still here, the assertion above could pass while
      // the page had simply grown rather than changed, and the unit pages would be unreachable
      // scenery nothing led to -- the dead-destination defect FR-045 exists to prevent.
      const element = await LocalisedHomePage({ params: Promise.resolve({ locale }) });
      render(element);
      for (const unit of content.course.units) {
        for (const lesson of unit.lessons) {
          expect(
            screen.queryByRole('link', { name: localise(lesson.title, locale) }),
          ).toBeNull();
        }
      }
    },
  );
});
