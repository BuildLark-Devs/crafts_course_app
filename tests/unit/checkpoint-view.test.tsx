import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { CheckpointQuestionCard } from '../../src/ui/index';
import { CheckpointView, clearAllProgress, recordCorrect } from '../../src/ui/index';

/**
 * What a learner meets, and what the course refuses to tell them.
 *
 * Rendered rather than reasoned about, because FR-017's "the answer's reason as well" and FR-018's
 * "nothing counts" are both claims about what is on the screen.
 */

const QUESTIONS: readonly CheckpointQuestionCard[] = [
  {
    id: 'ready-to-roll',
    stepLabel: 'About step 3',
    prompt: 'How do you know the paste is ready?',
    options: [
      {
        id: 'dent-stays',
        label: 'The dent stays put.',
        reason: 'It is a test you can feel.',
        isAnswer: true,
      },
      {
        id: 'looks-shiny',
        label: 'It looks shiny.',
        reason: 'The surface smooths over long before the inside gives way.',
        isAnswer: false,
      },
      {
        id: 'ten-minutes',
        label: 'Ten minutes have passed.',
        reason: 'A time is not a test.',
        isAnswer: false,
      },
    ],
  },
];

function view(questions: readonly CheckpointQuestionCard[] = QUESTIONS) {
  return render(
    <CheckpointView
      alreadyRightLabel="You chose this one before, on this device."
      answerIsTemplate="The one it would choose: {label}"
      cannotSaveLabel="This browser cannot save your place, so you will start each lesson from the beginning."
      correctLabel="That is the one this course would choose."
      incorrectLabel="This course would choose a different one."
      lessonId="fondant-conditioning"
      questions={questions}
      showAnswerLabel="Show the answer and the reasons"
    />,
  );
}

beforeEach(() => {
  globalThis.localStorage.clear();
});

afterEach(() => {
  cleanup();
});

describe('what is readable before any choice', () => {
  it('shows the prompt, the step it checks and every option', () => {
    view();
    expect(screen.getByText('How do you know the paste is ready?')).toBeTruthy();
    expect(screen.getByText('About step 3')).toBeTruthy();
    for (const option of QUESTIONS[0]?.options ?? []) {
      expect(screen.getByText(option.label)).toBeTruthy();
    }
  });

  it('puts the answer and every reason behind a disclosure that needs no scripts', () => {
    const { container } = view();
    const details = container.querySelector('details');
    expect(details).not.toBeNull();
    expect(details?.textContent).toContain(
      'The one it would choose: The dent stays put.',
    );
    for (const option of QUESTIONS[0]?.options ?? []) {
      expect(details?.textContent).toContain(option.reason);
    }
  });
});

describe('what a choice says', () => {
  it('names the answer and gives its reason when the learner chooses it', () => {
    view();
    fireEvent.click(screen.getByRole('button', { name: 'The dent stays put.' }));
    expect(screen.getByRole('status').textContent).toContain(
      'That is the one this course would choose.',
    );
    expect(screen.getByRole('status').textContent).toContain(
      'It is a test you can feel.',
    );
  });

  it('gives the chosen option reason AND the answer reason when the learner chooses otherwise', () => {
    view();
    fireEvent.click(screen.getByRole('button', { name: 'It looks shiny.' }));
    const status = screen.getByRole('status').textContent ?? '';
    expect(status).toContain('This course would choose a different one.');
    // The chosen option's own reason.
    expect(status).toContain(
      'The surface smooths over long before the inside gives way.',
    );
    // And the answer's, so a learner is never left to go and look for it (FR-017).
    expect(status).toContain('The one it would choose: The dent stays put.');
    expect(status).toContain('It is a test you can feel.');
  });

  it('counts nothing, however many times the learner changes their mind', () => {
    view();
    for (const label of [
      'It looks shiny.',
      'Ten minutes have passed.',
      'It looks shiny.',
      'The dent stays put.',
    ]) {
      fireEvent.click(screen.getByRole('button', { name: label }));
    }
    const status = screen.getByRole('status').textContent ?? '';
    // Exactly one feedback region, showing only the latest choice, with no digit anywhere in it.
    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(status).not.toMatch(/\d/);
    expect(status).toContain('That is the one this course would choose.');
  });
});

describe('a browser that cannot store anything (FR-021a)', () => {
  /*
   * **This case exists because the quickstart found FR-021a unsatisfied and nothing else did.**
   *
   * The checkpoint page renders spec 007's `StorageNotice`, which shows its sentence only when
   * `progressWriteFailed()` returns true — a module flag set by spec 007's own writes. Nothing on a
   * checkpoint page sets it, and every page here is a whole load, so the flag started false and the
   * sentence could never appear. Every gate was green; the page looked right and said nothing.
   *
   * Written as a test rather than left to the walkthrough, so the next person to touch this cannot
   * put it back.
   */
  function withBlockedStorage<T>(body: () => T): T {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('storage is blocked');
      },
    });
    try {
      return body();
    } finally {
      if (descriptor !== undefined)
        Object.defineProperty(globalThis, 'localStorage', descriptor);
    }
  }

  it('says so, in the sentence the course already has', () => {
    withBlockedStorage(() => {
      view();
      expect(
        screen.getByText(
          'This browser cannot save your place, so you will start each lesson from the beginning.',
        ),
      ).toBeTruthy();
    });
  });

  it('still lets the learner answer and read every reason', () => {
    withBlockedStorage(() => {
      const { container } = view();
      fireEvent.click(screen.getByRole('button', { name: 'It looks shiny.' }));
      const status = screen
        .getAllByRole('status')
        .map((s) => s.textContent)
        .join(' ');
      expect(status).toContain('This course would choose a different one.');
      expect(status).toContain('The one it would choose: The dent stays put.');
      expect(container.querySelector('details')?.textContent).toContain(
        'A time is not a test.',
      );
    });
  });

  it('says nothing to a browser that works', () => {
    view();
    expect(
      screen.queryByText(
        'This browser cannot save your place, so you will start each lesson from the beginning.',
      ),
    ).toBeNull();
  });
});

describe('what this device remembers', () => {
  it('shows nothing about a learner who has answered nothing', () => {
    view();
    expect(screen.queryByText('You chose this one before, on this device.')).toBeNull();
  });

  it('marks a question answered correctly on a previous visit', () => {
    recordCorrect('fondant-conditioning', 'ready-to-roll');
    view();
    expect(screen.getByText('You chose this one before, on this device.')).toBeTruthy();
  });

  it('does not mark a question answered incorrectly on a previous visit', () => {
    view();
    fireEvent.click(screen.getByRole('button', { name: 'Ten minutes have passed.' }));
    cleanup();
    view();
    expect(screen.queryByText('You chose this one before, on this device.')).toBeNull();
  });

  it('remembers a correct choice for the next visit, and forgets it on a reset', () => {
    view();
    fireEvent.click(screen.getByRole('button', { name: 'The dent stays put.' }));
    cleanup();
    view();
    expect(screen.getByText('You chose this one before, on this device.')).toBeTruthy();

    clearAllProgress();
    cleanup();
    view();
    expect(screen.queryByText('You chose this one before, on this device.')).toBeNull();
  });
});
