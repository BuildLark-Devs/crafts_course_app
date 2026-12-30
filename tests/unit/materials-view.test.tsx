import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { createMessages } from '../../src/core/index';
import {
  type MaterialRow,
  MaterialsView,
  type TemplateSheetProps,
} from '../../src/ui/index';

/**
 * What a learner gathers before they start.
 *
 * The three assertions that matter are about how things are *presented*, not whether they appear: a
 * substitute shown as its own requirement is a shopping list that is wrong, and an inedible
 * material shown without saying so is a safety defect rather than a formatting one.
 */

const messages = createMessages('es', ES_MESSAGES);

const rows: readonly MaterialRow[] = [
  {
    id: 'fondant',
    name: 'Fondant',
    quantity: '250 g',
    edible: true,
    substitutes: ['Pasta de goma'],
  },
  {
    id: 'cold-porcelain',
    name: 'Porcelanicrón',
    quantity: '200 g',
    edible: false,
    substitutes: [],
  },
];

function renderView(overrides: Partial<Parameters<typeof MaterialsView>[0]> = {}) {
  return render(
    <MaterialsView
      difficulty="beginner"
      estimatedMinutes={45}
      materials={rows}
      messages={messages}
      objective="Hacer una rosa."
      producesInedible={false}
      templates={[]}
      tools={['Rodillo']}
      {...overrides}
    />,
  );
}

describe('everything the lesson needs is there', () => {
  it('lists every material with its quantity', () => {
    renderView();
    expect(screen.getByText(/250 g Fondant/)).toBeInTheDocument();
    expect(screen.getByText(/200 g Porcelanicrón/)).toBeInTheDocument();
  });

  it('states the time and the difficulty', () => {
    renderView();
    expect(screen.getByText(ES_MESSAGES['difficulty.beginner'])).toBeInTheDocument();
    expect(screen.getByText(/45 minutos/)).toBeInTheDocument();
  });

  it('lists the tools', () => {
    renderView();
    expect(screen.getByText('Rodillo')).toBeInTheDocument();
  });
});

describe('a substitute belongs to its material', () => {
  it('appears inside the material’s own entry, not as a requirement of its own', () => {
    const { container } = renderView();
    const entries = [...container.querySelectorAll('li')];
    const fondant = entries.find((entry) =>
      (entry.textContent ?? '').includes('Fondant'),
    );
    expect(fondant?.textContent).toContain('Pasta de goma');
    // And it is not a sibling entry: a list item of its own would read as one more thing to buy.
    const own = entries.find(
      (entry) => (entry.textContent ?? '').trim() === 'Pasta de goma',
    );
    expect(own).toBeUndefined();
  });
});

describe('a material that cannot be eaten says so', () => {
  it('states it on the material rather than leaving it to a colour', () => {
    const { container } = renderView();
    const entry = [...container.querySelectorAll('li')].find((candidate) =>
      (candidate.textContent ?? '').includes('Porcelanicrón'),
    );
    expect(entry?.textContent).toContain(ES_MESSAGES['safety.notEdible']);
  });

  it('says nothing of the sort on a material that can be', () => {
    const { container } = renderView();
    const entry = [...container.querySelectorAll('li')].find((candidate) =>
      (candidate.textContent ?? '').includes('Fondant'),
    );
    expect(entry?.textContent).not.toContain(ES_MESSAGES['safety.notEdible']);
  });
});

describe('an empty list is absent, not empty', () => {
  /** One sheet, shaped as src/app resolves it. Overridable so a test can vary one field. */
  function sheet(overrides: Partial<TemplateSheetProps> = {}): TemplateSheetProps {
    return {
      id: 'petal-template',
      name: 'Contorno de pétalo',
      use: 'Corta siguiendo la línea.',
      figures: [],
      widthMm: 120,
      heightMm: 90,
      src: '/assets/line-art/petal-outlines-a4.svg',
      alt: 'Contorno de pétalo',
      labels: {
        print: ES_MESSAGES['template.print'],
        download: ES_MESSAGES['template.download'],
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

  it('omits the templates heading when there are none', () => {
    renderView();
    expect(screen.queryByText(ES_MESSAGES['lesson.templates'])).toBeNull();
  });

  it('omits the tools heading when there are none', () => {
    renderView({ tools: [] });
    expect(screen.queryByText(ES_MESSAGES['lesson.tools'])).toBeNull();
  });

  it('shows the heading when there is something under it', () => {
    renderView({ templates: [sheet()] });
    expect(screen.getByText(ES_MESSAGES['lesson.templates'])).toBeInTheDocument();
  });

  it('renders the sheet itself, not just its name', () => {
    // Spec 008 turned this prop from a list of names into the sheets themselves. A name alone told a
    // learner a template existed and nothing about how to get it or what to do with it.
    renderView({ templates: [sheet()] });
    expect(
      screen.getByRole('heading', { name: 'Contorno de pétalo' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Corta siguiendo la línea.')).toBeInTheDocument();
  });

  it('shows a size guide figure list', () => {
    renderView({ templates: [sheet({ figures: ['Bola', 'Lágrima'] })] });
    expect(screen.getByText('Bola')).toBeInTheDocument();
    expect(screen.getByText('Lágrima')).toBeInTheDocument();
  });
});
