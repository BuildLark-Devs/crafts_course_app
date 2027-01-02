import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ASSETS } from '../../src/content/assets';
import { course } from '../../src/content/index';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import type { LocaleCode } from '../../src/core/index';
import { LOCALE_CODES, localise } from '../../src/core/index';
import { resolveServedDir } from './built-output';

const OUT = join(process.cwd(), resolveServedDir());
const CATALOGUES = { en: EN_MESSAGES, es: ES_MESSAGES } as const;
const PROJECT = course.finalProject;

function projectPath(locale: LocaleCode): string {
  return join(OUT, locale, 'project.html');
}

/**
 * The workshop, where spec 014 moved the gallery.
 *
 * **The gallery assertions below moved page and nothing else about them changed.** Spec 014 took
 * the gallery out of the final project and gave it a destination of its own, because a section one
 * scroll below content about a different thing is a section nobody finds. Every guarantee spec 011
 * wrote here still holds and is still checked, at a different address.
 *
 * The STORED RECORD did not move: crafts-course.gallery.v1, its reader, its writer, its clearer and
 * tests/unit/gallery-store.test.ts are untouched, and /{locale}/project still exists. This file is
 * a FOURTH test that spec 014 legitimately changes, where its plan predicted three.
 */
function workshopPage(locale: LocaleCode): string {
  return readFileSync(join(OUT, locale, 'workshop.html'), 'utf8');
}

function projectPage(locale: LocaleCode): string {
  return readFileSync(projectPath(locale), 'utf8');
}

function markup(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<title>[\s\S]*?<\/title>/g, '');
}

/**
 * The gallery's own region of the page.
 *
 * **Scoped deliberately, and not out of timidity**, exactly as spec 010 scoped the checkpoint's. A
 * page-wide "no `<input`" would be hostage to whatever the layout adds next and would then be
 * loosened by whoever hit it, which is how an assertion stops meaning anything. The region is the
 * element the component roots itself in.
 *
 * The class is matched by its SUFFIX because Next.js hashes CSS-module names at build time: the built
 * page carries something like `Koo-BG_gallery`, not `gallery`. A build that changed the suffix would
 * fail the guard here rather than let the assertion pass while examining nothing.
 */
function galleryRegion(html: string): string {
  const stripped = markup(html);
  const root = /class="[^"]*_gallery"/.exec(stripped);
  expect(root, 'the gallery region must be in the markup').not.toBeNull();
  const start = stripped.lastIndexOf('<section', root?.index ?? 0);
  const end = stripped.indexOf('</section>', start);
  expect(end, 'the region must close').toBeGreaterThan(start);
  return stripped.slice(start, end);
}

/**
 * The count guard, before a byte of either page is read.
 *
 * Specs 008, 009 and 010 each added a guard like this before asserting a property, because an
 * assertion over a page that does not exist is the one failure the assertions themselves cannot see.
 */
describe('the coverage guard', () => {
  it('a project page exists in BOTH locales', () => {
    for (const locale of LOCALE_CODES) {
      expect(
        existsSync(projectPath(locale)),
        `${projectPath(locale)} is missing. Run "npm run build", or use "npm run check:built".`,
      ).toBe(true);
    }
  });

  it('the project declares four worked examples and three produced decorations', () => {
    expect(PROJECT.examples).toHaveLength(4);
    expect(PROJECT.produces).toHaveLength(3);
    expect(PROJECT.checklist).toHaveLength(6);
  });
});

describe('what a learner with no scripts at all is given (FR-027)', () => {
  it.each(LOCALE_CODES)(
    '%s carries the brief, the picture and the project heading',
    (locale) => {
      const page = markup(projectPage(locale));

      expect(page).toContain(CATALOGUES[locale]['project.heading']);
      expect(page).toContain(localise(PROJECT.title, locale));
      expect(page).toContain(localise(PROJECT.brief, locale));
      expect(page).toContain(localise(PROJECT.image.alt, locale));
    },
  );

  it.each(LOCALE_CODES)(
    '%s carries every worked example and every checklist item',
    (locale) => {
      const page = markup(projectPage(locale));

      for (const example of PROJECT.examples) {
        expect(page, `example "${example.id}" must be in the markup`).toContain(
          localise(example.stage, locale),
        );
      }
      for (const item of PROJECT.checklist) {
        expect(page, `checklist item "${item.lesson}" must be in the markup`).toContain(
          localise(item.contribution, locale),
        );
      }
    },
  );

  it.each(LOCALE_CODES)(
    '%s restates no safety caution in words of its own (FR-038)',
    (locale) => {
      // The project's edibility comes from the keys spec 002 already had. If this feature ever wrote
      // its own sentence, this would be the assertion that noticed.
      const page = markup(projectPage(locale));
      const key = PROJECT.edible ? 'safety.edible' : 'safety.notEdible';
      expect(page).toContain(CATALOGUES[locale][key]);
    },
  );

  it.each(LOCALE_CODES)(
    '%s tells a learner plainly that adding needs scripts (FR-029)',
    (locale) => {
      expect(markup(workshopPage(locale))).toContain(
        CATALOGUES[locale]['gallery.needsScripts'],
      );
    },
  );
});

describe('what the built bytes must NOT contain (FR-028)', () => {
  it.each(LOCALE_CODES)(
    '%s has no control to choose, caption or remove a photograph',
    (locale) => {
      const region = galleryRegion(workshopPage(locale));

      // A file input, a caption field and a remove button are controls a learner without scripts could
      // click to no effect, which specs 009 and 010 both established is worse than no control.
      expect(region, 'no file or text input may reach the built page').not.toContain(
        '<input',
      );
      expect(region, 'no remove control may reach the built page').not.toContain(
        '<button',
      );
    },
  );

  it.each(LOCALE_CODES)('%s shows no sentence that only a refusal reveals', (locale) => {
    const region = galleryRegion(workshopPage(locale));

    // These are resolved in src/app and handed over as plain values, so they are in the script
    // payload; none of them should be shown to a learner who has done nothing to deserve them.
    for (const key of ['gallery.refused.full', 'gallery.refused.storage'] as const) {
      expect(region, `${key} must not be rendered unprompted`).not.toContain(
        CATALOGUES[locale][key],
      );
    }
  });
});

describe('the five pictures are served from where the manifest says', () => {
  it.each(LOCALE_CODES)('%s serves all five from their declared paths', (locale) => {
    const page = markup(projectPage(locale));
    const pictures = [PROJECT.image, ...PROJECT.examples.map((example) => example.image)];

    // The count first, as everywhere else in this spec: a loop over a list that lost an entry
    // passes while examining less than it claims.
    expect(pictures).toHaveLength(5);

    for (const picture of pictures) {
      const entry = ASSETS.find((asset) => asset.id === picture.asset);
      expect(entry, `${picture.asset} must be in the manifest`).toBeDefined();
      const served = `/${entry?.file}`;

      expect(page, `${picture.asset} must be served from ${served}`).toContain(served);
      expect(
        existsSync(join(OUT, entry?.file ?? '')),
        `${served} must exist in ${OUT}`,
      ).toBe(true);
      // And its own alternative text, in this locale, beside it.
      expect(page).toContain(localise(picture.alt, locale));
    }
  });
});

describe('the project has its own address and took nobody else’s', () => {
  it('sits outside out/{locale}/lesson, which is what keeps built-pages.test.ts unchanged', () => {
    for (const locale of LOCALE_CODES) {
      expect(existsSync(join(OUT, locale, 'lesson', 'project.html'))).toBe(false);
      expect(existsSync(projectPath(locale))).toBe(true);
    }
  });
});
