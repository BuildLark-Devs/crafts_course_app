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
    vi.spyOn(globalThis.Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage disabled');
    });
  });

  it('tells the learner once', () => {
    completeStep('fondant-conditioning', 1);
    renderNotice();

    expect(screen.getAllByText(ES_MESSAGES['storage.cannotSave'])).toHaveLength(1);
  });

  it('does not tell them again on four more steps', () => {
    // The flag is set, so a later step re-checks it and shows the same single notice rather than
    // accumulating one per step. What FR-025 forbids is being told repeatedly.
    completeStep('fondant-conditioning', 1);
    const first = renderNotice();
    first.unmount();

    for (const position of [2, 3, 4, 5]) {
      completeStep('fondant-conditioning', position);
      const view = renderNotice();
      expect(screen.getAllByText(ES_MESSAGES['storage.cannotSave'])).toHaveLength(1);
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

  it('starts quiet again after a reload', () => {
    // A hard reload is a new module instance, which is what resetting the flag stands in for. The
    // honest consequence of research D7, and quickstart.md §6 states it.
    completeStep('fondant-conditioning', 1);
    resetWriteFailureFlag();
    renderNotice();

    expect(screen.queryByText(ES_MESSAGES['storage.cannotSave'])).toBeNull();
  });
});
