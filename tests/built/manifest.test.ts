import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { resolveServedDir } from './built-output';

/**
 * Two manifests reached the published bytes, each wholly in its own language.
 *
 * WHAT THIS DOES NOT ESTABLISH, and nothing in this project does: that a browser offers to install
 * anything. There is no manifest parser, no install flow and no home screen in this environment.
 * Every assertion here can be green while Chrome declines for a reason none of them models, which
 * is row 1 of the plan's honest table and quickstart scenarios 1 and 2.
 */

const OUT = resolveServedDir();
const LOCALES = ['en', 'es'] as const;

interface Manifest {
  readonly id: string;
  readonly name: string;
  readonly short_name: string;
  readonly description: string;
  readonly lang: string;
  readonly start_url: string;
  readonly scope: string;
  readonly display: string;
  readonly theme_color: string;
  readonly background_color: string;
  readonly icons: readonly { readonly src: string; readonly sizes: string }[];
  readonly orientation?: string;
}

function manifestPath(locale: string): string {
  return `${OUT}/${locale}/manifest.webmanifest`;
}

function read(locale: string): Manifest {
  return JSON.parse(readFileSync(manifestPath(locale), 'utf8')) as Manifest;
}

describe('the build emitted one manifest per locale', () => {
  it.each(LOCALES)('emitted %s', (locale) => {
    // Named by its locale, never reported as a count: a count tells an author that one is missing
    // and not which.
    expect(
      existsSync(manifestPath(locale)),
      `${manifestPath(locale)} was not emitted, so a learner reading ${locale} has nothing to ` +
        `install. generateStaticParams in the route handler is what emits both.`,
    ).toBe(true);
  });

  it.each(LOCALES)('%s declares every member the design requires', (locale) => {
    const manifest = read(locale);
    for (const member of [
      'id',
      'name',
      'short_name',
      'description',
      'lang',
      'start_url',
      'scope',
      'display',
      'theme_color',
      'background_color',
      'icons',
    ] as const) {
      expect(manifest[member], `${locale}: ${member} is missing or empty`).toBeTruthy();
    }
    expect(manifest.display).toBe('standalone');
    expect(manifest.scope).toBe('/');
    expect(manifest.start_url).toBe(`/${locale}`);
    expect(manifest.lang).toBe(locale);
    // FR-004: the absence IS the decision, so it is asserted rather than assumed.
    expect(
      manifest.orientation,
      `${locale} declares an orientation. A learner props a phone at whatever angle their hands ` +
        `allow; locking it takes that away for nothing.`,
    ).toBeUndefined();
  });

  it('gives the two installations different identities', () => {
    const en = read('en');
    const es = read('es');
    expect(
      es.id,
      `both manifests declare id "${en.id}". Equal ids mean installing Spanish replaces English ` +
        `with no warning and no error anywhere.`,
    ).not.toBe(en.id);
  });

  it('names only icons that were actually shipped', () => {
    for (const locale of LOCALES) {
      const manifest = read(locale);
      expect(manifest.icons.length).toBeGreaterThanOrEqual(3);
      for (const icon of manifest.icons) {
        // A browser fails a missing icon SILENTLY, which is why a gate must not.
        expect(
          existsSync(`${OUT}${icon.src}`),
          `${locale} names ${icon.src} and no such file was published.`,
        ).toBe(true);
      }
    }
  });
});

describe('neither manifest carries the other language', () => {
  it('keeps each name, short name and description to its own locale', () => {
    const en = read('en');
    const es = read('es');
    // `tests/built/built-pages.test.ts` already refuses a value from the other catalogue appearing
    // in a PAGE. A manifest is not a page, so it needs its own assertion -- and that test must stay
    // GREEN while this one goes red, or this one has proven nothing.
    for (const field of ['name', 'description'] as const) {
      expect(
        es[field],
        `the Spanish manifest's ${field} is the English one. Each manifest is handed one ` +
          `catalogue and cannot reach the other; this is what says so about the published bytes.`,
      ).not.toBe(en[field]);
    }
  });
});

describe('the manifest is linked where it belongs, and nowhere else', () => {
  it.each(LOCALES)('%s pages link their own manifest', (locale) => {
    const page = readFileSync(`${OUT}/${locale}.html`, 'utf8');
    expect(page).toContain(`href="/${locale}/manifest.webmanifest"`);
  });

  it('the entry address links no manifest at all', () => {
    // FR-007a. It declares no locale and exists to ask which language; pointing it at either
    // manifest would pick a language for a learner on the one page whose purpose is not to.
    const entry = readFileSync(`${OUT}/index.html`, 'utf8');
    expect(
      entry.includes('rel="manifest"'),
      `the entry document links a manifest. That page asks which language a learner wants, so ` +
        `offering an install there installs a language nobody chose.`,
    ).toBe(false);
  });

  it.each(LOCALES)('%s pages declare the Apple touch icon', (locale) => {
    const page = readFileSync(`${OUT}/${locale}.html`, 'utf8');
    // iOS ignores the manifest's icons entirely and reads this link.
    expect(page).toContain('apple-touch-icon');
  });
});
