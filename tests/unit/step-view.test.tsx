import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { createMessages, type Step } from '../../src/core/index';
import { stepBlocks } from '../../src/engine/index';
import { StepView } from '../../src/ui/index';

/**
 * What a learner sees, in the order they see it.
 *
 * The ordering itself is proved in tests/unit/step-blocks.test.ts over the engine. What is proved
 * here is that the view does not undo it, and that a precaution is not hidden, collapsed or put
 * behind something a learner has to press.
 */

const messages = createMessages('es', ES_MESSAGES);
const text = (es: string) => ({ en: es, es });

const hazardous: Step = {
  position: 2,
  instruction: text('Corta los pétalos.'),
  hazards: ['blade'],
  precaution: text('El cuchillo está afilado.'),
  tip: text('Gira la tabla, no el cuchillo.'),
  image: { asset: 'placeholder-step', alt: text('Un cuchillo junto a una plantilla.') },
};

function renderStep(step: Step): HTMLElement {
  const { container } = render(
    <StepView
      resolveSheet={(template) => ({
        id: template,
        name: 'Contorno de la flor recortada',
        use: 'Corta siguiendo la línea.',
        figures: [],
        widthMm: 124,
        heightMm: 136,
        src: '/assets/line-art/fondant-cut-flower-outline.svg',
        alt: 'Contorno de la flor recortada',
        labels: {
          print: 'Imprime esta plantilla',
          download: 'Descarga el fichero',
          beforePrinting: 'Las impresoras suelen cambiar el tamaño de lo que imprimen.',
          checkSquare:
            'Mide el cuadrado de la hoja: debe medir 100 mm, que son 3.94 pulgadas.',
          doNotMeasureOnSheet:
            'Mídelo con una regla, nunca contra nada que esté impreso en la misma hoja.',
          ifWrong:
            'Si no mide bien, pon la impresora en tamaño real y vuelve a imprimirla.',
        },
        barrier: {
          inkNotFood: 'La tinta impresa no es comida.',
          useBarrier:
            'Pon papel de horno o una funda de plástico sobre la hoja antes de poner masa encima.',
        },
      })}
      resolveImage={(asset) => ({
        entry: {
          id: asset,
          file: `assets/line-art/${asset}.svg`,
          kind: 'line-art',
          format: 'svg',
          width: 160,
          height: 120,
          bytes: 886,
          origin: 'fixture',
        },
        href: `/assets/line-art/${asset}.svg`,
      })}
      blocks={stepBlocks(step)}
      locale="es"
      messages={messages}
    />,
  );
  return container;
}

describe('the view renders the order it was given', () => {
  it('shows the precaution above the instruction in the document', () => {
    const container = renderStep(hazardous);
    const body = container.textContent ?? '';
    expect(body.indexOf('El cuchillo está afilado.')).toBeLessThan(
      body.indexOf('Corta los pétalos.'),
    );
  });

  it('shows the precaution before the instruction in the accessibility tree', () => {
    // Not the same claim as the one above. A screen reader reads the accessibility tree, and an
    // element can be moved visually or taken out of that tree while staying put in the DOM
    // (FR-005, SC-009).
    const container = renderStep(hazardous);
    const readable = [...container.querySelectorAll('p, aside, img')].filter(
      (node) => node.getAttribute('aria-hidden') !== 'true',
    );
    const index = (needle: string) =>
      readable.findIndex((node) => (node.textContent ?? '').includes(needle));
    expect(index('El cuchillo está afilado.')).toBeLessThan(index('Corta los pétalos.'));
    expect(index('El cuchillo está afilado.')).toBeGreaterThanOrEqual(0);
  });
});

describe('a precaution is never behind an action', () => {
  it('is not inside a details element', () => {
    const container = renderStep(hazardous);
    expect(container.querySelector('details')).toBeNull();
  });

  it('is not hidden from assistive technology', () => {
    const container = renderStep(hazardous);
    const node = [...container.querySelectorAll('*')].find((candidate) =>
      (candidate.textContent ?? '').includes('El cuchillo está afilado.'),
    );
    expect(node?.getAttribute('aria-hidden')).not.toBe('true');
    expect(node?.hasAttribute('hidden')).toBe(false);
  });

  it('renders the same way on a step that declares no hazard', () => {
    // An author may be more cautious than the hazards require; only the reverse is forbidden.
    const cautious: Step = {
      position: 1,
      instruction: text('Amasa la pasta.'),
      hazards: [],
      precaution: text('Lávate las manos primero.'),
    };
    renderStep(cautious);
    expect(screen.getByText('Lávate las manos primero.')).toBeInTheDocument();
  });
});

describe('hazards are told in words', () => {
  it('names the hazard rather than relying on a colour or an icon', () => {
    renderStep(hazardous);
    expect(screen.getByText(ES_MESSAGES['hazard.blade'])).toBeInTheDocument();
  });
});

describe('a tip cannot be confused with a precaution', () => {
  it('is a different element', () => {
    const container = renderStep(hazardous);
    const tip = [...container.querySelectorAll('aside')].find((node) =>
      (node.textContent ?? '').includes('Gira la tabla'),
    );
    expect(tip).toBeDefined();
  });

  it('comes after the instruction', () => {
    const body = renderStep(hazardous).textContent ?? '';
    expect(body.indexOf('Gira la tabla')).toBeGreaterThan(
      body.indexOf('Corta los pétalos.'),
    );
  });
});

describe('the image slot', () => {
  it('reads its alternative text in the page’s language', () => {
    renderStep(hazardous);
    expect(screen.getByAltText('Un cuchillo junto a una plantilla.')).toBeInTheDocument();
  });

  it('carries the declared width and height, so the instruction does not move as it loads', () => {
    // The whole reason the view receives a resolved entry rather than a path. A browser that knows
    // the dimensions reserves the space before the bytes arrive; one that does not pushes the
    // instruction down the page while the learner is reading it.
    renderStep(hazardous);
    const image = screen.getByAltText('Un cuchillo junto a una plantilla.');
    expect(image).toHaveAttribute('width', '160');
    expect(image).toHaveAttribute('height', '120');
  });

  it('renders no image element at all when the step has none', () => {
    // Not an empty box and not a placeholder: nothing, so no gap is left where one would be
    // (FR-021).
    const container = renderStep({
      position: 1,
      instruction: text('Amasa la pasta.'),
      hazards: [],
    });
    expect(container.querySelector('img')).toBeNull();
  });
});

/**
 * Spec 008's block in the rendered view and in the accessibility tree.
 *
 * The second and third of the four places the order is checked. The engine's own assertion is in
 * tests/unit/step-blocks.test.ts; the fourth reads byte offsets in every built page.
 */
describe('a printable sheet inside a step', () => {
  const withTemplate: Step = { ...hazardous, template: 'fondant-cut-flower-template' };

  it('renders the sheet, with what to do with it', () => {
    const container = renderStep(withTemplate);
    expect(container.textContent).toContain('Corta siguiendo la línea.');
    expect(
      screen.getByRole('heading', { name: 'Contorno de la flor recortada' }),
    ).toBeInTheDocument();
  });

  it('places it after the image and before the instruction in the rendered order', () => {
    const container = renderStep(withTemplate);
    const html = container.innerHTML;
    const image = html.indexOf('placeholder-step');
    const sheet = html.indexOf('fondant-cut-flower-outline');
    const instruction = html.indexOf('Corta los pétalos.');
    expect(image).toBeLessThan(sheet);
    expect(sheet).toBeLessThan(instruction);
  });

  it('places it after the precaution, which is the ordering that matters', () => {
    const container = renderStep(withTemplate);
    const html = container.innerHTML;
    expect(html.indexOf('El cuchillo está afilado.')).toBeLessThan(
      html.indexOf('fondant-cut-flower-outline'),
    );
  });

  it('reaches the accessibility tree in that order too', () => {
    renderStep(withTemplate);
    // The precaution is a paragraph and the sheet is a labelled region; what matters is which the
    // tree presents first, because a screen reader follows the tree and not the stylesheet.
    const texts = screen
      .getAllByText(
        /El cuchillo está afilado\.|Contorno de la flor recortada|Corta los pétalos\./,
      )
      .map((node) => node.textContent ?? '');
    expect(texts[0]).toContain('El cuchillo está afilado.');
    expect(texts.at(-1)).toContain('Corta los pétalos.');
  });

  it('renders no sheet for a step that names none', () => {
    const container = renderStep(hazardous);
    expect(container.innerHTML).not.toContain('fondant-cut-flower-outline');
  });
});
