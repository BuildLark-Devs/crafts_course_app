import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from '../../src/app/page';

describe('placeholder page', () => {
  it('reports that the project is running', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', { name: /crafts course app/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/scaffold is running/i)).toBeInTheDocument();
  });

  it('names the spec that replaces it', () => {
    render(<HomePage />);
    expect(screen.getByText(/spec 004/i)).toBeInTheDocument();
  });
});
