import type { ReactElement } from 'react';
import { catalogue, course } from '../../../../content/index';
import { catalogueFor } from '../../../../content/messages/index';
import { createMessages, isLocaleCode, LOCALE_CODES } from '../../../../core/index';
import { ProjectChecklist, SiteNavigation } from '../../../../ui/index';
import { content } from '../../../content';
import { projectView } from '../../../final-project';
import styles from '../../../../ui/project.module.css';
import { navigationDestinations } from '../../../navigation';

/**
 * What a learner is invited to make once the lessons are behind them.
 *
 * Importing `../../../content` is what puts validation into the build graph (spec 003, T032).
 *
 * **`generateStaticParams` enumerates the locales and nothing else, because the address takes no
 * other parameter.** Every other localised route here has a second segment to enumerate — a lesson, a
 * step, an occasion — and each needed a decision about which values get a page: spec 009's occasion
 * route needed `occasionsWithDesigns()` so that an occasion nothing references gets none. There is
 * exactly one final project per course, so there is no such decision and no such filtering.
 */
export function generateStaticParams(): Array<{ locale: string }> {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

export default async function ProjectPage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>): Promise<ReactElement> {
  const { locale } = await params;
  if (!isLocaleCode(locale)) {
    throw new Error(
      `unreachable: dynamicParams is false, so "${locale}" cannot be requested`,
    );
  }
  void content;
  const messages = createMessages(locale, catalogueFor(locale));
  const view = projectView(course, catalogue, locale, messages);

  return (
    <>
      <main id="main-content">
        <h1>{view.heading}</h1>
        <h2>{view.title}</h2>
        {/*
        The brief, the picture, what it produces and every worked example render here with no scripts
        at all (FR-027). Only the checklist's marks and the gallery's controls wait for the browser.
      */}
        <p>{view.brief}</p>
        <img
          alt={view.image.alt}
          className={styles.projectImage}
          height={view.image.height}
          src={view.image.src}
          width={view.image.width}
        />
        {/* The project's own edibility, in the words spec 002 already had (FR-038). */}
        <p>{view.edibility}</p>

        <section aria-labelledby="project-produces">
          <h2 id="project-produces">{view.producesHeading}</h2>
          <ul className={styles.produces}>
            {view.produces.map((produced) => (
              <li key={produced.id}>
                <img
                  alt={produced.image.alt}
                  height={produced.image.height}
                  loading="lazy"
                  src={produced.image.src}
                  width={produced.image.width}
                />
                <p>{produced.name}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="project-examples">
          <h2 id="project-examples">{view.examplesHeading}</h2>
          <ul className={styles.produces}>
            {view.examples.map((example) => (
              <li key={example.id}>
                <img
                  alt={example.image.alt}
                  height={example.image.height}
                  loading="lazy"
                  src={example.image.src}
                  width={example.image.width}
                />
                <p>{example.name}</p>
              </li>
            ))}
          </ul>
        </section>

        <ProjectChecklist
          completeLabel={view.completeLabel}
          doneLabel={view.doneLabel}
          heading={view.checklistHeading}
          items={view.checklist}
        />

        {/*
          Spec 014 moved the gallery to the workshop, where it is a destination rather than a
          section one scroll below content about a different thing. THE RECORD DID NOT MOVE:
          crafts-course.gallery.v1 is spec 011's and its tests pass untouched. This address
          still exists and still works, so no bookmark broke.
        */}
      </main>
      {/*
        Rendered here and not in the layout: layouts nest and cannot be removed by a child, so a
        navigation in the localised layout would reach all 304 step pages FR-008 excludes.
      */}
      <SiteNavigation
        currentLabel={messages.t('nav.current')}
        destinations={navigationDestinations(locale, messages, 'project')}
        label={messages.t('nav.label')}
      />
    </>
  );
}
