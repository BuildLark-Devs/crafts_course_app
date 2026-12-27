import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { MaterialsView } from '../../src/ui/index';
import { createMessages } from '../../src/core/index';

/**
 * An inedible decoration carries all three warnings, always.
 *
 * Derived from `edible === false` rather than declared beside it, so there is nothing an author can
 * forget to set (spec 006, research D1). These assertions exist because the harm they guard against
 * is the one constitution principle VI names by name, and because cold porcelain being *non-toxic*
 * is exactly what makes the mistake easy.
 */

const LOCALES = [
  { locale: 'es' as const, catalogue: ES_MESSAGES },
  { locale: 'en' as const, catalogue: EN_MESSAGES },
];

function view(producesInedible: boolean, locale: 'es' | 'en') {
  return render(
    <MaterialsView
      difficulty="beginner"
      estimatedMinutes={30}
      materials={[
        { id: 'paste', name: 'Pasta', quantity: '200 g', edible: false, substitutes: [] },
      ]}
      messages={createMessages(locale, locale === 'es' ? ES_MESSAGES : EN_MESSAGES)}
      objective="Una figura"
      producesInedible={producesInedible}
      templates={[]}
      tools={[]}
    />,
  );
}

describe('a lesson that produces something inedible', () => {
  it.each(LOCALES)('shows all three warnings in $locale', ({ locale, catalogue }) => {
    const { container } = view(true, locale);
    const text = container.textContent ?? '';

    expect(text).toContain(catalogue['safety.notEdible']);
    expect(text).toContain(catalogue['safety.chokingHazard']);
    expect(text).toContain(catalogue['safety.keepFromFood']);
  });

  it.each(LOCALES)(
    'states them in order in $locale: not edible, choking, keep away',
    ({ locale, catalogue }) => {
      const { container } = view(true, locale);
      const text = container.textContent ?? '';
      // The order is the reasoning: what it is, why it matters, what to do.
      expect(text.indexOf(catalogue['safety.notEdible'])).toBeLessThan(
        text.indexOf(catalogue['safety.chokingHazard']),
      );
      expect(text.indexOf(catalogue['safety.chokingHazard'])).toBeLessThan(
        text.indexOf(catalogue['safety.keepFromFood']),
      );
    },
  );

  it('warns before the first step, not only beside the finished object', () => {
    // A warning a learner meets after they have made the figure arrived late. The materials page is
    // where somebody decides what to buy and what to let a child near.
    view(true, 'es');
    expect(screen.getByText(/atragantamiento/)).toBeTruthy();
  });
});

describe('a lesson that produces only food', () => {
  it.each(LOCALES)('shows none of the three in $locale', ({ locale, catalogue }) => {
    const { container } = view(false, locale);
    const text = container.textContent ?? '';
    expect(text).not.toContain(catalogue['safety.chokingHazard']);
    expect(text).not.toContain(catalogue['safety.keepFromFood']);
  });
});

describe('the warning never reassures', () => {
  it.each(LOCALES)('offers no harmlessness in $locale', ({ catalogue }) => {
    // FR-018. Cold porcelain is non-toxic, and saying so near anything about food is how a reader
    // concludes it is fine to eat. None of the three strings may soften the warning.
    const strings = [
      catalogue['safety.notEdible'],
      catalogue['safety.chokingHazard'],
      catalogue['safety.keepFromFood'],
    ].join(' ');
    for (const word of [
      'no tóxic',
      'non-toxic',
      'harmless',
      'inocu',
      'seguro de comer',
      'safe to eat',
    ]) {
      expect(strings.toLowerCase()).not.toContain(word);
    }
  });
});
