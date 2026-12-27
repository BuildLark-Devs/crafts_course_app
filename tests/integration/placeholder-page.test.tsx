import { DEFAULT_LOCALE, localise } from '../../src/core/index';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from '../../src/app/page';
import { content } from '../../src/app/content';

/**
 * The placeholder page.
 *
 * Spec 001 asserted fixed text here. Spec 002 made the page read the composed course instead, so
 * these assert against the content rather than against a string: the page's job now is to prove
 * that content reaches the build at all.
 */
describe('placeholder page', () => {
  it('shows the title of the composed course', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', {
        name: localise(content.course.title, DEFAULT_LOCALE),
      }),
    ).toBeInTheDocument();
  });

  it('counts the units and lessons it was given', () => {
    render(<HomePage />);
    const lessons = content.course.units.reduce(
      (total, unit) => total + unit.lessons.length,
      0,
    );
    expect(
      screen.getByText(new RegExp(`${content.course.units.length} unit`)),
    ).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`${lessons} lesson`))).toBeInTheDocument();
  });

  it('names the spec that replaces it', () => {
    render(<HomePage />);
    expect(screen.getByText(/spec 004/i)).toBeInTheDocument();
  });
});
