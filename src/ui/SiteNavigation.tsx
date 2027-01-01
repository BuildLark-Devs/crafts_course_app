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
  /**
   * Which drawing goes above the label.
   *
   * A plain union declared HERE and not imported from `src/app`'s `NavigationSection`, because
   * `src/ui` may not import `src/app` -- the dependency rules are the design, not a
   * formality. The two unions name the same four things and the compiler checks that they
   * still line up at the one place they meet, in `navigationDestinations`.
   */
  readonly icon: 'course' | 'designs' | 'workshop' | 'project';
}

/**
 * The four icons. Spec 016, FR-036a to FR-036d.
 *
 * **ALREADY DRAWN AND ALREADY APPROVED.** These are the paths from
 * `specs/014-interface-and-momentum/mockups/_tabs.html`, which produced the pictures the
 * maintainer approved before spec 014 was written. They were copied, not invented.
 *
 * **INLINE, AND THE DECISION WAS MADE ON MEASURED BYTES** (research D2). All four together are
 * 807 bytes of markup; the navigation is on nineteen pages, so 15.0 KB of HTML across the whole
 * site -- and **ZERO against the 650 KB code budget**, because this file carries no
 * `'use client'` and is therefore pre-rendered and never enters a script payload. A sprite in
 * `public/` would ship the paths once but would need a third pin in `check-public-shipped.mjs`,
 * a new file in the one directory this project positively allow-lists, and a fetch.
 *
 * `stroke="currentColor"` satisfies FR-036c with no work at all: the icon and its label change
 * colour together and no colour is declared twice.
 *
 * `aria-hidden` on every one (FR-036d). Every destination already says its name in words, and
 * announcing both would say everything twice. **Whether four outlines at this size read as four
 * different things is quickstart scenario 8** -- the same question spec 015 asked of the
 * application icon, and one no gate here can answer.
 */
const ICON_PATHS: Readonly<Record<NavigationDestination['icon'], readonly string[]>> = {
  course: ['M4 5h11a3 3 0 013 3v11H7a3 3 0 01-3-3z', 'M4 5a2 2 0 012-2h9'],
  designs: [
    'M12 4.2v1.6M12 18.2v1.6M4.2 12h1.6M18.2 12h1.6M6.6 6.6l1.1 1.1M16.3 16.3l1.1 1.1M17.4 6.6l-1.1 1.1M7.7 16.3l-1.1 1.1',
  ],
  workshop: ['M4 19V8l8-4 8 4v11', 'M9 19v-5h6v5'],
  project: ['M12 3.5l2.4 5.2 5.6.7-4.1 3.9 1 5.6L12 16.2 7.1 18.9l1-5.6L4 9.4l5.6-.7z'],
};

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
              <svg
                aria-hidden="true"
                className={styles.mark}
                fill="none"
                height="22"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
                width="22"
              >
                {destination.icon === 'designs' ? (
                  <circle cx="12" cy="12" r="3.2" />
                ) : null}
                {ICON_PATHS[destination.icon].map((d) => (
                  <path d={d} key={d} />
                ))}
              </svg>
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
