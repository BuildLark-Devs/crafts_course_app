import { describe, expect, it } from 'vitest';
import { content } from '../../src/app/content';
import { sheetFor } from '../../src/app/template-sheet';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { createMessages } from '../../src/core/index';

/**
 * What `src/app` hands the interface for each real template.
 *
 * The composition root is the only layer that may read content, so it is also the only place these
 * facts can be checked against the real catalogue rather than a fixture. The interface's own half —
 * that two sentences render as two elements — is in `tests/unit/template-barrier.test.tsx`.
 */

const messages = createMessages('es', ES_MESSAGES);
const sheets = content.catalogue.templates.map((template) => ({
  template,
  sheet: sheetFor(template.id, 'es', messages),
}));

describe('the sentence saying what to do with a sheet', () => {
  it('comes from the kind and from nowhere else', () => {
    for (const { template, sheet } of sheets) {
      expect(sheet.use).toBe(
        template.kind === 'outline'
          ? ES_MESSAGES['template.outlineUse']
          : ES_MESSAGES['template.sizeGuideUse'],
      );
    }
  });

  it('never tells a learner to cut around a size guide', () => {
    // FR-003, and the reason the field does not exist: the five basic shapes are rolled between the
    // palms. There is nowhere in the content an author could have written this.
    for (const { template, sheet } of sheets) {
      if (template.kind !== 'size-guide') continue;
      expect(sheet.use.toLowerCase()).not.toMatch(/\bcorta\b|\brecorta\b|\bcut\b/);
    }
  });
});

describe('the ink-and-food statement', () => {
  it('is present for every template whose decoration is edible', () => {
    for (const { template, sheet } of sheets) {
      const decoration = content.catalogue.decorations.find(
        (candidate) => candidate.id === template.decoration,
      );
      expect(
        decoration,
        `template "${template.id}" names a decoration that exists`,
      ).toBeDefined();
      if (decoration?.edible === true) {
        expect(
          sheet.barrier,
          `template "${template.id}" is for something edible`,
        ).toBeDefined();
      } else {
        expect(
          sheet.barrier,
          `template "${template.id}" is for something inedible`,
        ).toBeUndefined();
      }
    }
  });

  it('covers at least one template each way, so neither branch passes over nothing', () => {
    const withBarrier = sheets.filter(({ sheet }) => sheet.barrier !== undefined);
    const without = sheets.filter(({ sheet }) => sheet.barrier === undefined);
    expect(withBarrier.length).toBeGreaterThan(0);
    expect(without.length).toBeGreaterThan(0);
  });
});

describe('every sheet', () => {
  it('points at the file the manifest declares, with a leading slash', () => {
    for (const { template, sheet } of sheets) {
      const entry = content.assets.find((asset) => asset.id === template.asset);
      expect(sheet.src).toBe(`/${entry?.file}`);
    }
  });

  it('carries the declared millimetres, unchanged', () => {
    for (const { template, sheet } of sheets) {
      expect(sheet.widthMm).toBe(template.widthMm);
      expect(sheet.heightMm).toBe(template.heightMm);
    }
  });

  it('lists a size guide figures and an outline none', () => {
    for (const { template, sheet } of sheets) {
      expect(sheet.figures.length > 0).toBe(template.kind === 'size-guide');
    }
  });
});

/**
 * Named templates, with the answer written out.
 *
 * The suite above derives what it expects from the same `edible` flag the code reads, so flipping
 * that flag flips both sides and nothing fails — confirmed by doing it. That suite is still worth
 * having: it catches code that ignores edibility altogether, in either direction. But it cannot
 * catch a *wrong* flag, so these name the four sheets and state the answer independently.
 *
 * If one of these fails, either the derivation broke or a decoration's edibility changed. Both are
 * worth a person looking.
 */
describe('the four sheets, by name', () => {
  const sheetOf = (id: string) => sheetFor(id, 'es', messages);

  it('warns on the fondant sheets, which are all for something edible', () => {
    for (const id of [
      'fondant-disc-template',
      'fondant-cut-flower-template',
      'fondant-shape-set-template',
    ]) {
      expect(sheetOf(id).barrier, `${id} is for something edible`).toBeDefined();
    }
  });

  it('says nothing about ink on the cold porcelain sheet, which is not food', () => {
    // Cold porcelain is declared inedible: it is cornstarch and white glue, and the glue is the
    // reason. There is no food to keep off the ink.
    expect(sheetOf('porcelain-disc-template').barrier).toBeUndefined();
  });

  it('calls the shape set a size guide and the rest outlines', () => {
    expect(sheetOf('fondant-shape-set-template').use).toBe(
      ES_MESSAGES['template.sizeGuideUse'],
    );
    expect(sheetOf('fondant-disc-template').use).toBe(ES_MESSAGES['template.outlineUse']);
  });
});

/**
 * User story 5, the half that is not about ink.
 *
 * FR-032: no distinction a template makes may depend on colour alone. The file test asserts that
 * nothing but black and `none` is declared, which settles it for the drawing. This settles it for the
 * *kind*: an outline and a size guide must be told apart by what the sheet and the page say, never
 * by a colour, a stroke style or anything else a monochrome printer flattens.
 */
describe('telling an outline from a size guide', () => {
  it('is done with words, which survive a black-and-white printer', () => {
    const outline = sheetFor('fondant-disc-template', 'es', messages);
    const guide = sheetFor('fondant-shape-set-template', 'es', messages);
    expect(outline.use).not.toBe(guide.use);
    // Both are sentences from the catalogue. Neither is a colour, an icon or a border.
    expect(outline.use.length).toBeGreaterThan(0);
    expect(guide.use.length).toBeGreaterThan(0);
  });

  it('is also visible in the figure list, which an outline does not have', () => {
    // A second, independent signal, and also words: a size guide names its silhouettes.
    expect(sheetFor('fondant-shape-set-template', 'es', messages).figures).not.toEqual(
      [],
    );
    expect(sheetFor('fondant-disc-template', 'es', messages).figures).toEqual([]);
  });

  it('never depends on the drawing alone', () => {
    // The two outlines are near-identical circles and the guide is five shapes, so a learner who
    // could only see the drawing might guess right — but they are never asked to. Every sheet says
    // in words what it is for.
    for (const id of [
      'fondant-disc-template',
      'porcelain-disc-template',
      'fondant-cut-flower-template',
      'fondant-shape-set-template',
    ]) {
      expect(sheetFor(id, 'es', messages).use).toMatch(/\S/);
    }
  });
});

/**
 * The inches, written the way each language writes them.
 *
 * Found by reading both halves side by side rather than by a gate: `SQUARE_INCHES` was a string, so
 * Spanish readers were shown an English decimal point. The i18n layer already formats numbers with
 * `Intl.NumberFormat` for the locale, so the fix was to pass a number — which is why the layer
 * formats numbers at all.
 */
describe('the measuring square in words', () => {
  it('writes the inches with the separator the locale uses', () => {
    const spanish = sheetFor('fondant-disc-template', 'es', messages).labels.checkSquare;
    expect(spanish).toContain('3,94');
    expect(spanish).not.toContain('3.94');
  });

  it('writes them the English way in English', () => {
    const english = sheetFor(
      'fondant-disc-template',
      'en',
      createMessages('en', EN_MESSAGES),
    ).labels.checkSquare;
    expect(english).toContain('3.94');
    expect(english).not.toContain('3,94');
  });

  it('states one hundred millimetres in both, which is the number on the sheet', () => {
    for (const [locale, catalogue] of [
      ['es', ES_MESSAGES],
      ['en', EN_MESSAGES],
    ] as const) {
      const said = sheetFor(
        'fondant-disc-template',
        locale,
        createMessages(locale, catalogue),
      ).labels.checkSquare;
      expect(said).toContain('100');
    }
  });
});
