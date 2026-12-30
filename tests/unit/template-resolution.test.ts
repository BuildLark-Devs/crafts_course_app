import { describe, expect, it } from 'vitest';
import { content } from '../../src/app/content';
import { sheetFor } from '../../src/app/template-sheet';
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
