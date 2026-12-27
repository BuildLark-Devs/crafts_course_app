import type { ReactElement } from 'react';
import { catalogueFor } from '../../../content/messages/index';
import { createMessages, isLocaleCode, localise } from '../../../core/index';
import { content } from '../../content';

/**
 * The placeholder page, now in whichever language its address states.
 *
 * Importing `../../content` is what puts validation into the build graph, so `next build` runs it
 * while generating this page. A validation step nothing imports validates nothing (T032).
 *
 * Spec 004 replaces this with the lesson player.
 */
export default async function LocalisedHomePage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>): Promise<ReactElement> {
  const { locale } = await params;
  if (!isLocaleCode(locale)) {
    throw new Error(
      `unreachable: dynamicParams is false, so "${locale}" cannot be requested`,
    );
  }

  // One catalogue, chosen once, for this page's language. Nothing downstream holds the pair, which
  // is what keeps a fallback unrepresentable rather than merely discouraged (research D2).
  const messages = createMessages(locale, catalogueFor(locale));
  const { course } = content;
  const lessons = course.units.reduce((total, unit) => total + unit.lessons.length, 0);

  return (
    <main>
      <h1>{localise(course.title, locale)}</h1>
      <p>{localise(course.description, locale)}</p>
      <h2>{messages.t('home.unitsHeading')}</h2>
      {/*
        Two whole sentences in two elements, not one sentence assembled from two translated pieces
        joined by a literal comma. The first draft of this page did exactly that, and it is the
        mistake FR-009 exists to prevent: the join reads naturally in English and the comma lands in
        the wrong place in another language.
      */}
      <ul>
        <li>{messages.count('home.unitCount', course.units.length)}</li>
        <li>{messages.count('home.lessonCount', lessons)}</li>
      </ul>
    </main>
  );
}
