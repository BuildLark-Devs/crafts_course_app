import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  APPLE_TOUCH_ICON,
  DISPLAY_MODE,
  ICON_FILES,
  MANIFEST_ICONS,
  manifestId,
  SCOPE,
  SURFACE_COLOUR,
  startUrl,
} from '../../src/app/manifest-values';

/**
 * What the manifests declare, against what the rest of the repository says.
 *
 * A TEST AND NOT A SCRIPT, and spec 008 recorded why: Node's type stripping resolves specifiers
 * literally, so a script under `scripts/` cannot import anything in `src/`; a tool under `tools/`
 * may import `src/core` only, by rule R8. A test may do both, and this needs `src/app` and the
 * filesystem at once. Spec 008's template size check is the same shape for the same reason.
 *
 * WHAT THIS DOES NOT ESTABLISH: what the icons DEPICT. It reads their pixel dimensions, so a
 * 512 x 512 square of entirely the wrong drawing passes. Whether the blossom and the cutter both
 * read at 48 pixels is FR-012a, and it is a person looking at a phone.
 */

const GLOBAL_CSS = 'src/app/global.css';

/** One custom property's value, read out of the stylesheet. */
function token(name: string): string {
  const css = readFileSync(GLOBAL_CSS, 'utf8');
  const match = new RegExp(`${name}:\\s*(#[0-9a-fA-F]{3,8})`).exec(css);
  if (match?.[1] === undefined) {
    throw new Error(
      `${GLOBAL_CSS} declares no ${name}; this test cannot compare what is not there`,
    );
  }
  return match[1].toLowerCase();
}

describe('the manifest colours and the stylesheet are one decision', () => {
  it('declares the same surface colour the page is painted in', () => {
    const paper = token('--paper');
    // Named values on both sides and which one drifted, in ONE assertion. Spec 008 recorded that
    // "mismatch" leaves an author guessing which of the numbers to change, and spec 011 repeated
    // it for the gallery's three figures.
    expect(
      SURFACE_COLOUR.toLowerCase(),
      `the manifest declares theme_color and background_color "${SURFACE_COLOUR}" and ` +
        `${GLOBAL_CSS} declares --paper "${paper}". They are one decision in two places: a drift ` +
        `puts a colour this course never uses in the frame around every installed page.`,
    ).toBe(paper);
  });
});

describe('the two installed identities', () => {
  it('differ, so installing one language does not replace the other', () => {
    const en = manifestId('en');
    const es = manifestId('es');
    expect(
      es,
      `both manifests declare id "${en}". A browser recognises an installation by this value, so ` +
        `equal ids mean installing Spanish REPLACES English with no warning and no error anywhere.`,
    ).not.toBe(en);
  });

  it('is declared separately from where the application starts', () => {
    // They hold the same string today. The assertion is that both exist and answer for themselves,
    // so that a future change to start_url cannot silently change which installation this is.
    expect(manifestId('en')).toBe('/en');
    expect(startUrl('en')).toBe('/en');
    expect(manifestId('es')).toBe('/es');
    expect(startUrl('es')).toBe('/es');
  });

  it('keeps the scope wider than the start address', () => {
    // A scope narrowed to the locale would throw a learner out of the installed application the
    // moment they used the language switcher.
    expect(SCOPE).toBe('/');
    for (const locale of ['en', 'es'] as const) {
      expect(startUrl(locale).startsWith(SCOPE)).toBe(true);
      expect(startUrl(locale)).not.toBe(SCOPE);
    }
  });

  it('removes the browser chrome on both platforms', () => {
    expect(DISPLAY_MODE).toBe('standalone');
  });
});

describe('the icon files are the sizes the manifest claims', () => {
  it('examines every declared file before asserting anything about one', () => {
    // The guard specs 008 to 014 each added before asserting a property: a loop over an empty list
    // passes while establishing nothing.
    expect(ICON_FILES.length).toBeGreaterThanOrEqual(4);
    const declared = new Set(MANIFEST_ICONS.map((icon) => `public${icon.src}`));
    declared.add(`public${APPLE_TOUCH_ICON}`);
    expect(new Set(ICON_FILES.map((f) => f.path))).toEqual(declared);
  });

  it.each(ICON_FILES)('$path is $pixels x $pixels', async ({ path, pixels }) => {
    const { default: sharp } = await import('sharp');
    const { width, height } = await sharp(path).metadata();
    expect(
      { width, height },
      `${path} is declared ${pixels} x ${pixels} and the file is ${width} x ${height}. ` +
        `The declaration and the file are one decision in two places.`,
    ).toEqual({ width: pixels, height: pixels });
  });

  it('ships the maskable icon as its own file, not a second purpose on the plain one', () => {
    const maskable = MANIFEST_ICONS.filter((icon) => icon.purpose === 'maskable');
    expect(maskable).toHaveLength(1);
    const plain = MANIFEST_ICONS.filter((icon) => icon.purpose === undefined);
    // Inset artwork looks shrunken wherever nothing crops, and full-bleed artwork gets cut where
    // something does. One file cannot be both.
    for (const one of maskable) {
      expect(
        plain.map((icon) => icon.src),
        `${one.src} is declared maskable and also listed as a plain icon. Maskable artwork is ` +
          `inset and plain artwork is not, so they cannot be the same file.`,
      ).not.toContain(one.src);
    }
  });
});
