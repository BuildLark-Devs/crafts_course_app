import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { LOCALE_CODES } from '../../src/core/index';
import { resolveServedDir } from './built-output';

/**
 * No figure is in the pre-rendered bytes. Spec 014, FR-017.
 *
 * **Spec 009 shipped exactly the defect this assertion exists to catch.** It put a derivation
 * needing the learner's record into `src/app`, which runs at build time before any learner exists;
 * the flag was `false` for everyone forever, and the label appeared only inside the script payload
 * where nobody looked. Specs 010 and 011 each recorded the same lesson, and this is the fourth.
 *
 * **Scoped by CSS-module class SUFFIX, because Next.js hashes the name**: the built page carries
 * something like `Koo-BG_count`, never `count`. Spec 012's first version of an after-mount
 * assertion looked for `serviceWorker.register`, which is in the script payload of EVERY page, so
 * it named all 131 pages and proved nothing. A payload is not markup.
 *
 * **And it carries a COUNTERPART**, for the failure mode that is harder to see: a class suffix
 * that matches nothing passes vacuously, so a change in the hashing convention would turn this
 * green while establishing nothing. `_bar` is rendered statically by the navigation on every page
 * that carries one, so if the convention changes the counterpart fails and says so.
 */

const OUT = resolveServedDir();

function workshopPages(): readonly string[] {
  return LOCALE_CODES.map((locale) => `${locale}/workshop.html`);
}

function markup(path: string): string {
  return readFileSync(join(OUT, path), 'utf8');
}

describe('a figure is never wrong, even briefly', () => {
  it('ships no counter in the markup of either workshop page', () => {
    const offenders = workshopPages().filter((path) => markup(path).includes('_count'));
    expect(
      offenders,
      'pages whose pre-rendered bytes already carry a figure no learner has earned',
    ).toEqual([]);
  });

  it('ships no figure container either, so the element is ABSENT and not empty', () => {
    // Absent and empty are different failures and only one of them is the requirement. An empty
    // element is a shape that will visibly jump when the device answers.
    const offenders = workshopPages().filter((path) => markup(path).includes('_figures'));
    expect(offenders, 'pages carrying an empty figure list waiting to be filled').toEqual(
      [],
    );
  });

  it('COUNTERPART: a statically rendered module class does appear, so the suffix convention holds', () => {
    // Without this, a change in how Next.js names module classes would make the two assertions
    // above match nothing and pass while establishing nothing at all.
    const carrying = workshopPages().filter((path) => markup(path).includes('_bar'));
    expect(
      carrying.length,
      'workshop pages carrying the navigation\u2019s own module class in their markup',
    ).toBe(workshopPages().length);
  });
});
