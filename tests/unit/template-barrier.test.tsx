import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { TemplateSheet, type TemplateSheetProps } from '../../src/ui/index';

/**
 * Ink is not food, and the sheet says so because the decoration is edible.
 *
 * The derivation itself lives in `src/app/template-sheet.ts`, which may read content; this asserts
 * the half the interface is responsible for — that both sentences appear when they are given and
 * neither appears when they are not, as two elements rather than one joined string.
 *
 * `tests/unit/content-edibility.test.ts` is where the other half is checked: that every template
 * whose decoration is edible actually receives them.
 */

function sheet(overrides: Partial<TemplateSheetProps> = {}): TemplateSheetProps {
  return {
    id: 'fondant-cut-flower-template',
    name: 'Contorno de la flor recortada',
    use: ES_MESSAGES['template.outlineUse'],
    figures: [],
    widthMm: 124,
    heightMm: 136,
    src: '/assets/line-art/fondant-cut-flower-outline.svg',
    alt: 'Contorno de la flor recortada',
    labels: {
      print: ES_MESSAGES['template.print'],
      beforePrinting: ES_MESSAGES['template.beforePrinting'],
      checkSquare:
        'Mide el cuadrado de la hoja: debe medir 100 mm, que son 3.94 pulgadas.',
      doNotMeasureOnSheet: ES_MESSAGES['template.doNotMeasureOnSheet'],
      ifWrong: ES_MESSAGES['template.ifWrong'],
    },
    barrier: undefined,
    ...overrides,
  };
}

const BARRIER = {
  inkNotFood: ES_MESSAGES['safety.inkNotFood'],
  useBarrier: ES_MESSAGES['safety.useBarrier'],
};

describe('a sheet for something edible', () => {
  it('says that printed ink is not food', () => {
    render(<TemplateSheet {...sheet({ barrier: BARRIER })} />);
    expect(screen.getByText(ES_MESSAGES['safety.inkNotFood'])).toBeInTheDocument();
  });

  it('names what a barrier is, rather than leaving it to be deduced', () => {
    render(<TemplateSheet {...sheet({ barrier: BARRIER })} />);
    const said = screen.getByText(ES_MESSAGES['safety.useBarrier']);
    expect(said).toBeInTheDocument();
    // FR-030. "Use a barrier" alone would leave a learner guessing what counts as one.
    expect(said.textContent).toMatch(/papel de horno|funda de pl[áa]stico/);
  });

  it('says both as two elements, never as one joined string', () => {
    const { container } = render(<TemplateSheet {...sheet({ barrier: BARRIER })} />);
    const paragraphs = [...container.querySelectorAll('p')].map(
      (node) => node.textContent ?? '',
    );
    expect(paragraphs).toContain(ES_MESSAGES['safety.inkNotFood']);
    expect(paragraphs).toContain(ES_MESSAGES['safety.useBarrier']);
    // A sentence is one translatable unit. Joined, neither could be reordered in a language that
    // needs them the other way round.
    expect(
      paragraphs.some(
        (text) =>
          text.includes(ES_MESSAGES['safety.inkNotFood']) &&
          text.includes(ES_MESSAGES['safety.useBarrier']),
      ),
    ).toBe(false);
  });

  it('warns before the drawing, not after it', () => {
    const { container } = render(<TemplateSheet {...sheet({ barrier: BARRIER })} />);
    const html = container.innerHTML;
    // A learner reads downwards and then puts paste on the sheet. A warning about doing that,
    // placed below the thing they are about to do it to, is a warning that arrives late.
    expect(html.indexOf(ES_MESSAGES['safety.inkNotFood'])).toBeLessThan(
      html.indexOf('<img'),
    );
  });
});

describe('a sheet for something inedible', () => {
  it('says nothing about ink or barriers, because there is no food', () => {
    const { container } = render(<TemplateSheet {...sheet()} />);
    expect(container.textContent).not.toContain(ES_MESSAGES['safety.inkNotFood']);
    expect(container.textContent).not.toContain(ES_MESSAGES['safety.useBarrier']);
  });

  it('still shows the drawing and what to do with it', () => {
    // The absence must not take anything else with it.
    render(<TemplateSheet {...sheet()} />);
    expect(screen.getByText(ES_MESSAGES['template.outlineUse'])).toBeInTheDocument();
  });
});
