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
