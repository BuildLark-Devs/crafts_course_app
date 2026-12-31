import type { ReactElement } from 'react';
import styles from './navigation.module.css';

/**
 * The course's own navigation. Spec 014, FR-004 to FR-008.
 *
 * **This is rendered by each page that carries it and never by a layout, and that is forced rather
 * than preferred.** Next.js layouts nest and cannot be removed by a child, so a navigation in the
 * localised layout would appear on every page beneath it — including the 304 step pages FR-008
 * excludes, which is 304 of the 403 pages this course builds. Research D1 settles it; T001 verified
 * it by reading `src/app/(localised)/[locale]/layout.tsx` rather than by building it the other way
 * and discovering it.
 *
 * **Every label arrives already resolved for this page's locale, and that is not a style choice.**
 * `tests/built/built-pages.test.ts` asserts that no value from the other locale's catalogue appears
 * in a page, and for multi-word values it checks the whole file INCLUDING SCRIPTS. A component
 * handed both halves would ship the other language inside the page data and fail that test.
 *
 * **The current destination is marked by a drawn mark and a hidden word, never by colour alone**
 * (FR-023). `aria-current` carries it to a screen reader; the mark carries it to an eye that cannot
 * tell clay from ink.
 */
export interface NavigationDestination {
  /** Where it goes. Already localised by `src/app`. */
  readonly href: string;
  /** What it is called, in this page's language and only this page's language. */
  readonly label: string;
  /** Whether the learner is inside it now. */
  readonly current: boolean;
}

export interface SiteNavigationProps {
  readonly label: string;
  readonly currentLabel: string;
  readonly destinations: readonly NavigationDestination[];
}

export function SiteNavigation({
  label,
  currentLabel,
  destinations,
}: SiteNavigationProps): ReactElement {
  return (
    <nav aria-label={label} className={styles.bar}>
      {/*
        Capped at the reading measure and centred rather than stretched, so a 1,600-pixel window
        shows a centred row instead of four destinations a hand's width apart (research D9). One
        behaviour at every width is one behaviour to get right.
      */}
      <ul className={styles.row}>
        {destinations.map((destination) => (
          <li className={styles.item} key={destination.href}>
            <a
              aria-current={destination.current ? 'page' : undefined}
              className={destination.current ? styles.currentLink : styles.link}
              href={destination.href}
            >
              <span aria-hidden="true" className={styles.mark} />
              {destination.label}
              {destination.current ? (
                <span className={styles.spoken}>{currentLabel}</span>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
