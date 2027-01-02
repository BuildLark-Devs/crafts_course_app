import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { content } from '../../src/app/content';
import { LOCALE_CODES, type LocaleCode } from '../../src/core/index';
import { resolveServedDir } from './built-output';

/**
 * No figure a learner has not earned reaches the pre-rendered bytes. Spec 016, FR-008.
 *
 * **Absent is not the same as empty**, and spec 014 proved that by building both: a counter
 * rendered at build time and a container rendered with nothing in it fail on DIFFERENT
 * assertions. Only one of the two is the requirement. An empty ring is a shape that visibly jumps
 * the moment the device answers.
 *
 * **Scoped to the rendered markup, by CSS-module class SUFFIX.** The first version of the unit
 * pages' equivalent assertion searched the whole file for the catalogue's own word and found it
 * in the SCRIPT PAYLOAD, where it sits as a prop handed to a client component. The payload is not
 * markup. Spec 012 recorded the same shape when an after-mount assertion named all 131 pages over
 * `serviceWorker.register`; spec 014 recorded it again; this was the third time. Next.js hashes
 * the class name, so the suffix is what can be matched.
 *
 * **A COUNTERPART ASSERTS THAT THE CLASS DOES APPEAR ONCE SOMETHING RENDERS IT**, for the reason
 * spec 012 gave: a suffix match that can never match anything proves nothing, and a change in the
 * hashing convention would silently turn this whole file green forever.
 */

const OUT = resolveServedDir();

function page(path: string): string {
  const full = join(OUT, path);
  if (!existsSync(full)) throw new Error(`no page was emitted at ${full}`);
  return readFileSync(full, 'utf8');
}

/** Only what a learner could see: the script payload is not markup. */
function body(markup: string): string {
  return markup.slice(markup.indexOf('<main'), markup.indexOf('</main>'));
}

function ringPages(): readonly string[] {
  const pages: string[] = [];
  for (const locale of LOCALE_CODES as readonly LocaleCode[]) {
    pages.push(`${locale}.html`);
    for (const unit of content.course.units) {
      pages.push(`${locale}/unit/${unit.id}.html`);
    }
  }
  return pages;
}

describe('no proportion is drawn before the device has answered', () => {
  it('examines the course page and every unit page, in both languages', () => {
    // 2 x (1 + 6) = 14. Derived, because a literal would have to be raised the day a seventh unit
    // arrives and a raise cannot be told apart from one that hides a page gone missing.
    expect(ringPages()).toHaveLength(2 * (1 + content.course.units.length));
  });

  it('draws no ring, naming any page that does', () => {
    const drawing = ringPages().filter((path) =>
      /class="[^"]*_ring\b/.test(body(page(path))),
    );
    expect(drawing, 'pages claiming a proportion nobody has earned').toEqual([]);
  });

  it('draws no filled bar, naming any page that does', () => {
    const drawing = ringPages().filter((path) =>
      body(page(path)).includes('surface-bar'),
    );
    expect(drawing, 'pages drawing a bar before any device answered').toEqual([]);
  });

  /*
    The counterpart. `surface-card` is a plain global class this specification added and it is
    rendered by the server on these very pages, so if the markup slice or the regexes above ever
    stop seeing anything at all, this fails and says so. Without it, a change in how Next.js
    emits markup would make the three assertions above pass by examining nothing.
  */
  it('is looking at real markup, which the surfaces themselves establish', () => {
    const carrying = ringPages().filter((path) =>
      body(page(path)).includes('surface-card'),
    );
    expect(carrying, 'pages whose markup this file can actually see').toEqual(
      ringPages(),
    );
  });
});
