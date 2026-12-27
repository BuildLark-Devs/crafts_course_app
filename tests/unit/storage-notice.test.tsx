import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { completeStep, resetWriteFailureFlag, StorageNotice } from '../../src/ui/index';

/**
 * What a learner is told when this browser cannot save anything.
 *
 * Told once, plainly, and everything still works. "Once" means once per load of the application, and
 * research D7 says why it cannot honestly mean more: the conditions that stop storage working stop
 * every part of it working, so there is nowhere safe to remember having said it.
 */

function renderNotice() {
  return render(<StorageNotice message={ES_MESSAGES['storage.cannotSave']} />);
}

beforeEach(() => {
  globalThis.localStorage.clear();
  resetWriteFailureFlag();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('a browser that can save', () => {
  it('says nothing at all', () => {
    completeStep('fondant-conditioning', 1);
    renderNotice();

    expect(screen.queryByText(ES_MESSAGES['storage.cannotSave'])).toBeNull();
  });
});

describe('a browser that cannot', () => {
  beforeEach(() => {
    // The ordinary failure: the progress record will not fit, while sessionStorage — which has its
    // own quota and holds one character — still works. The case where both are gone has its own
    // test at the end, because the two behave differently and that difference is the point.
    const store = globalThis.Storage.prototype.setItem;
    vi.spyOn(globalThis.Storage.prototype, 'setItem').mockImplementation(function (
      this: Storage,
      key: string,
      value: string,
    ) {
      if (key.startsWith('crafts-course.progress.v2')) throw new Error('quota exceeded');
      store.call(this, key, value);
    });
  });

  it('tells the learner once', () => {
    completeStep('fondant-conditioning', 1);
    renderNotice();

    expect(screen.getAllByText(ES_MESSAGES['storage.cannotSave'])).toHaveLength(1);
  });

  it('does not tell them again on four more steps, across whole page loads', () => {
    // A real browser found that this course navigates with plain anchors, so every step is a whole
    // new page and a module-level flag dies with it. What must survive that is the fact that the
    // learner has already been told (FR-025), which is why it lives in sessionStorage.
    completeStep('fondant-conditioning', 1);
    renderNotice().unmount();

    for (const position of [2, 3, 4, 5]) {
      completeStep('fondant-conditioning', position);
      const view = renderNotice();
      expect(
        screen.queryByText(ES_MESSAGES['storage.cannotSave']),
        'the learner was told again on a later step',
      ).toBeNull();
      view.unmount();
    }
  });

  it('says a fact about the browser rather than blaming the learner', () => {
    completeStep('fondant-conditioning', 1);
    renderNotice();

    const text = screen.getByText(ES_MESSAGES['storage.cannotSave']).textContent ?? '';
    for (const word of ['error', 'fallo', 'no puedes', 'inválido', 'problema']) {
      expect(text.toLowerCase()).not.toContain(word);
    }
  });

  it('leaves every lesson and every step working', () => {
    // FR-026. Nothing throws, and a reader still answers.
    expect(() => {
      for (const position of [1, 2, 3, 4, 5, 6, 7, 8]) {
        completeStep('fondant-conditioning', position);
        renderNotice().unmount();
      }
    }).not.toThrow();
  });

  it('tells them again in a new visit, once the tab is closed and reopened', () => {
    // A visit lasts until the tab closes, which is what clearing the flag stands in for. Longer
    // and more honest than the page load research D7 promised. quickstart.md §6 states it.
    completeStep('fondant-conditioning', 1);
    renderNotice().unmount();

    resetWriteFailureFlag();
    completeStep('fondant-conditioning', 2);
    renderNotice();

    expect(screen.getByText(ES_MESSAGES['storage.cannotSave'])).toBeInTheDocument();
  });

  it('still speaks when all storage is blocked and it cannot remember having spoken', () => {
    // The limit that cannot be removed. With sessionStorage gone there is nowhere to remember
    // anything, so the learner is told once per page rather than once per visit. This test states
    // the behaviour rather than hiding it, so a reader is not surprised by it.
    vi.spyOn(globalThis.sessionStorage, 'getItem').mockImplementation(() => {
      throw new Error('storage disabled');
    });
    vi.spyOn(globalThis.sessionStorage, 'setItem').mockImplementation(() => {
      throw new Error('storage disabled');
    });

    completeStep('fondant-conditioning', 1);
    renderNotice();

    expect(screen.getByText(ES_MESSAGES['storage.cannotSave'])).toBeInTheDocument();
  });
});
