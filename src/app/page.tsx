import type { ReactElement } from 'react';

/**
 * Placeholder page. It exists to prove the project runs, nothing more: a blank
 * page would prove nothing.
 *
 * Its text is not localised, which is a deliberate and time-boxed deviation
 * from constitution principle II, recorded in
 * specs/001-app-scaffold-ci/plan.md under Complexity Tracking. Spec 003 brings
 * internationalisation and spec 004 replaces this page with the lesson player.
 */
export default function HomePage(): ReactElement {
  return (
    <main>
      <h1>Crafts Course App</h1>
      <p>The scaffold is running. There is no course content here yet.</p>
      <p>The lesson player replaces this page in spec 004.</p>
    </main>
  );
}
