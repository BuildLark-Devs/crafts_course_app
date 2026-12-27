import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { createMessages } from '../../src/core/index';
import { StepAdvance, StepNavigation } from '../../src/ui/index';

/**
 * A control a learner cannot use is not rendered.
 *
 * Disabled would have been the easier choice and the worse one: a disabled control still occupies a
 * place a learner with fondant on their fingers may aim at, and still answers to a screen reader
 * (FR-003).
 */

const messages = createMessages('es', ES_MESSAGES);

function renderAt(position: number, total: number) {
  return render(
    <StepNavigation
      materialsHref="/es/lesson/l1"
      materialsLabel={ES_MESSAGES['lesson.materials']}
      messages={messages}
      advance={
        <StepAdvance
          finishLabel={ES_MESSAGES['progress.finishLesson']}
          finishedLabel={ES_MESSAGES['progress.lessonFinished']}
          lessonId="l1"
          nextHref={position < total ? `/es/lesson/l1/step/${position + 1}` : undefined}
          nextLabel={ES_MESSAGES['step.next']}
          position={position}
        />
      }
      position={position}
      previousHref={position > 1 ? `/es/lesson/l1/step/${position - 1}` : undefined}
      total={total}
    />,
  );
}

describe('the ends of a lesson', () => {
  it('renders no previous control on the first step', () => {
    renderAt(1, 3);
    expect(screen.queryByText(ES_MESSAGES['step.previous'])).toBeNull();
    expect(screen.getByText(ES_MESSAGES['step.next'])).toBeInTheDocument();
  });

  it('renders no next control on the last step', () => {
    renderAt(3, 3);
    expect(screen.queryByText(ES_MESSAGES['step.next'])).toBeNull();
    expect(screen.getByText(ES_MESSAGES['step.previous'])).toBeInTheDocument();
  });

  it('renders both in the middle', () => {
    renderAt(2, 3);
    expect(screen.getByText(ES_MESSAGES['step.previous'])).toBeInTheDocument();
    expect(screen.getByText(ES_MESSAGES['step.next'])).toBeInTheDocument();
  });
});

describe('where the learner is', () => {
  it.each([
    [1, 3],
    [3, 3],
  ])('states step %i of %i', (position, total) => {
    renderAt(position, total);
    expect(
      screen.getByText(`Paso ${position} de ${total}`, { exact: false }),
    ).toBeInTheDocument();
  });
});

describe('the way back to the materials', () => {
  it('is on every step, including the last', () => {
    renderAt(3, 3);
    const link = screen.getByText(ES_MESSAGES['lesson.materials']);
    expect(link).toHaveAttribute('href', '/es/lesson/l1');
  });
});
