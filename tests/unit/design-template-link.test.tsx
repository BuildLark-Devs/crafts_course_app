import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { cardsFor } from '../../src/app/designs';
import { sheetFor } from '../../src/app/template-sheet';
import { course } from '../../src/content/index';
import { catalogueFor } from '../../src/content/messages/index';
import { createMessages } from '../../src/core/index';
import { findLesson } from '../../src/engine/index';
import { TemplateSheet } from '../../src/ui/index';

/**
 * The fragment a design links to, and the identifier a sheet answers to.
 *
 * **A template has no address.** Spec 008 renders a sheet on the materials page of the lesson that
 * teaches it, so the library can only reach one as a fragment of that page: `/en/lesson/x#y`. Two
 * strings therefore have to agree — the one the library puts after the hash and the one
 * `TemplateSheet` puts on its root element — and nothing about them is checked by a type.
 *
 * They agree because both are the template's own identifier out of the content, not because they
 * are kept in step. This test is what would notice if either side ever invented a prefix.
 */

const messages = createMessages('en', catalogueFor('en'));
const cards = cardsFor('en', messages);

describe('a sheet link lands on the sheet', () => {
  const withSheet = cards.filter((card) => card.templates.length > 0);

  it('has sheets to examine', () => {
    // The coverage guard: every assertion below loops over this list. It was `toBe(4)` until
    // spec 013 drew a fifth sheet; a floor is what the literal was really setting, and a floor
    // cannot be bumped by somebody who has just hidden a sheet that went missing.
    expect(withSheet.length).toBeGreaterThanOrEqual(4);
  });

  it('names a fragment that the rendered sheet answers to', () => {
    for (const card of withSheet) {
      for (const link of card.templates) {
        const [address, fragment] = link.href.split('#');
        expect(fragment, `"${link.id}" links to a page with no fragment`).toBe(link.id);

        const { container } = render(
          <TemplateSheet {...sheetFor(link.id, 'en', messages)} />,
        );
        const root = container.firstElementChild;
        expect(root?.tagName.toLowerCase()).toBe('section');
        expect(
          root?.getAttribute('id'),
          `the sheet's root answers to a different identifier than "${fragment}"`,
        ).toBe(fragment);
        expect(address).not.toBe('');
      }
    }
  });

  it('links to a page that actually renders that sheet', () => {
    /*
     * The fragment matching is only half of it: a page that renders no such sheet would still
     * accept the address and simply not scroll. The lesson named in the address must be one that
     * declares the template.
     *
     * Spec 008's `R-TEMPLATE-NOT-FOR-LESSON` ties a lesson's templates to the decoration it
     * produces, which is the other direction. This assertion is the only thing in the repository
     * that checks this one.
     */
    for (const card of withSheet) {
      for (const link of card.templates) {
        const lessonId = (link.href.split('#')[0] ?? '').split('/').pop() ?? '';
        const lesson = findLesson(course, lessonId);
        expect(lesson, `"${link.href}" names no lesson`).toBeDefined();
        expect(
          lesson?.templates.includes(link.id),
          `lesson "${lessonId}" does not declare template "${link.id}"`,
        ).toBe(true);
      }
    }
  });
});
