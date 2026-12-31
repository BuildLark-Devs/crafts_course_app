import type { ReactElement } from 'react';
import styles from './a11y.module.css';

/**
 * The first focusable element of every page, so a keyboard learner reaches the content in one key.
 *
 * Every page here puts a language switcher and navigation before `<main>`, on all 133 pages, so
 * without this a keyboard or screen-reader learner walks them every single time.
 *
 * NOT a client component, deliberately. It is an anchor with a resolved string; making it one would
 * put the first focusable element of every page in the course behind a script.
 *
 * Its target lives somewhere else, and that is the thing to be careful about. The link is rendered
 * by two layouts; `id="main-content"` sits on the `<main>` of the eight pages that render one — the
 * layouts render no `<main>` and none of the eight carried an `id` before this spec. That makes
 * them two decisions in two places, which is spec 008's margin-and-limits shape, and the failure is
 * worse than a mismatch: A SKIP LINK POINTING AT NOTHING FOCUSES NOTHING, so a learner presses a
 * key, is told nothing, and is worse off than with no link, because it looked like help.
 * `tests/built/accessibility.test.ts` asserts the pairing and names the page that breaks it.
 */
export function SkipLink({ label }: Readonly<{ label: string }>): ReactElement {
  return (
    <a className={styles.skipLink} href="#main-content">
      {label}
    </a>
  );
}
