import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ES_MESSAGES } from '../../src/content/messages/es';
import {
  ClearProgress,
  completeStep,
  readProgress,
  readRecord,
} from '../../src/ui/index';

/**
 * How a learner forgets, and what forgetting must not take with it.
 *
 * The constitution's sixth principle and FR-021 are the ones with teeth here: a learner may be told
 * plainly that something cannot be undone, and may not be hurried into it.
 */

const LOCALE_KEY = 'crafts-course.locale';

function renderClear(
  scope: { kind: 'lesson'; lessonId: string } | { kind: 'everything' },
) {
  return render(
    <ClearProgress
      confirmLabel={ES_MESSAGES['progress.confirmClear']}
      keepLabel={ES_MESSAGES['progress.keepIt']}
      label={
        scope.kind === 'lesson'
          ? ES_MESSAGES['progress.clearLesson']
          : ES_MESSAGES['progress.clearAll']
      }
      scope={scope}
      warning={ES_MESSAGES['progress.cannotBeUndone']}
    />,
  );
}

beforeEach(() => {
  globalThis.localStorage.clear();
});

describe('nothing happens without a second, deliberate action', () => {
  it('deletes nothing when the control is first pressed', () => {
    completeStep('fondant-conditioning', 1);
    renderClear({ kind: 'lesson', lessonId: 'fondant-conditioning' });

    fireEvent.click(screen.getByText(ES_MESSAGES['progress.clearLesson']));

    expect(readProgress('fondant-conditioning')).toBeDefined();
  });

  it('states plainly that it cannot be undone, before it happens', () => {
    renderClear({ kind: 'everything' });

    fireEvent.click(screen.getByText(ES_MESSAGES['progress.clearAll']));

    expect(screen.getByText(ES_MESSAGES['progress.cannotBeUndone'])).toBeInTheDocument();
  });

  it('offers keeping it as an equal choice', () => {
    completeStep('fondant-conditioning', 1);
    renderClear({ kind: 'lesson', lessonId: 'fondant-conditioning' });
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.clearLesson']));

    fireEvent.click(screen.getByText(ES_MESSAGES['progress.keepIt']));

    expect(readProgress('fondant-conditioning')).toBeDefined();
    expect(screen.queryByText(ES_MESSAGES['progress.cannotBeUndone'])).toBeNull();
  });

  it('hurries nobody', () => {
    // FR-021 and constitution principle VI. No countdown, no deadline, nothing implying that
    // waiting costs the learner something.
    renderClear({ kind: 'everything' });
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.clearAll']));

    const text = (document.body.textContent ?? '').toLowerCase();
    for (const word of [
      'ahora',
      'pronto',
      'rápido',
      'último',
      'caduca',
      'quedan',
      'segundos',
    ]) {
      expect(text, `the confirmation says "${word}"`).not.toContain(word);
    }
  });
});

describe('clearing one lesson', () => {
  beforeEach(() => {
    completeStep('fondant-conditioning', 1);
    completeStep('colour-basics', 1);
    globalThis.localStorage.setItem(LOCALE_KEY, 'es');
  });

  it('removes that lesson and keeps the others', () => {
    renderClear({ kind: 'lesson', lessonId: 'fondant-conditioning' });
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.clearLesson']));
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.confirmClear']));

    expect(readProgress('fondant-conditioning')).toBeUndefined();
    expect(readProgress('colour-basics')).toBeDefined();
  });

  it('leaves the language choice where it was', () => {
    // MUST NOT BREAK. Read back from storage, never assumed (FR-022).
    renderClear({ kind: 'lesson', lessonId: 'fondant-conditioning' });
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.clearLesson']));
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.confirmClear']));

    expect(globalThis.localStorage.getItem(LOCALE_KEY)).toBe('es');
  });
});

describe('clearing everything', () => {
  it('leaves no progress and keeps the language choice', () => {
    completeStep('fondant-conditioning', 1);
    completeStep('colour-basics', 1);
    globalThis.localStorage.setItem(LOCALE_KEY, 'en');

    renderClear({ kind: 'everything' });
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.clearAll']));
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.confirmClear']));

    expect(readRecord()).toBeUndefined();
    expect(globalThis.localStorage.getItem(LOCALE_KEY)).toBe('en');
  });

  it('does not resurrect a spec 004 record the learner cleared', () => {
    // The reason the legacy keys are removed. If they survived, the next read would migrate them
    // again and give back exactly what the learner asked to destroy (research D2).
    globalThis.localStorage.setItem(
      'crafts-course.progress.fondant-conditioning',
      '{"position":6,"reachedEnd":true}',
    );
    readRecord();

    renderClear({ kind: 'everything' });
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.clearAll']));
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.confirmClear']));

    expect(readRecord()).toBeUndefined();
    expect(readProgress('fondant-conditioning')).toBeUndefined();
  });

  it('leaves a key belonging to another version alone', () => {
    globalThis.localStorage.setItem('crafts-course.progress.v3', '{"from":"the future"}');
    completeStep('one', 1);

    renderClear({ kind: 'everything' });
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.clearAll']));
    fireEvent.click(screen.getByText(ES_MESSAGES['progress.confirmClear']));

    expect(globalThis.localStorage.getItem('crafts-course.progress.v3')).toBe(
      '{"from":"the future"}',
    );
  });
});
