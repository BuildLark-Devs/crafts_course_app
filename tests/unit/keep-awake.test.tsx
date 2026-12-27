import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { KeepAwakeToggle } from '../../src/ui/index';

/**
 * Keeping the screen awake, and being honest when the device will not.
 *
 * The half of FR-017 that gets skipped is the second one, so it has the most tests here.
 */

const labels = {
  offLabel: ES_MESSAGES['keepAwake.off'],
  onLabel: ES_MESSAGES['keepAwake.on'],
  unavailableLabel: ES_MESSAGES['keepAwake.unavailable'],
};

function withWakeLock(request: () => Promise<{ release: () => Promise<void> }>) {
  Object.defineProperty(globalThis.navigator, 'wakeLock', {
    configurable: true,
    value: { request },
  });
}

afterEach(() => {
  Reflect.deleteProperty(globalThis.navigator, 'wakeLock');
  vi.restoreAllMocks();
});

describe('a device that supports it', () => {
  it('is off until the learner turns it on', async () => {
    const request = vi.fn(async () => ({ release: vi.fn(async () => undefined) }));
    withWakeLock(request);
    render(<KeepAwakeToggle {...labels} />);
    // Holding a device awake drains a battery; a learner who did not ask should not get it.
    expect(await screen.findByText(labels.onLabel)).toBeInTheDocument();
    expect(request).not.toHaveBeenCalled();
  });

  it('asks for the lock when the learner turns it on', async () => {
    const request = vi.fn(async () => ({ release: vi.fn(async () => undefined) }));
    withWakeLock(request);
    render(<KeepAwakeToggle {...labels} />);
    fireEvent.click(await screen.findByText(labels.onLabel));
    expect(request).toHaveBeenCalledWith('screen');
    expect(await screen.findByText(labels.offLabel)).toBeInTheDocument();
  });

  it('releases the lock when the lesson is left', async () => {
    const release = vi.fn(async () => undefined);
    withWakeLock(vi.fn(async () => ({ release })));
    const view = render(<KeepAwakeToggle {...labels} />);
    fireEvent.click(await screen.findByText(labels.onLabel));
    await Promise.resolve();
    view.unmount();
    expect(release).toHaveBeenCalled();
  });
});

describe('a device that will not honour it', () => {
  it('says so when the API is absent, rather than showing a control that does nothing', async () => {
    render(<KeepAwakeToggle {...labels} />);
    expect(await screen.findByText(labels.unavailableLabel)).toBeInTheDocument();
    expect(screen.queryByText(labels.onLabel)).toBeNull();
  });

  it('says so when the request is refused', async () => {
    withWakeLock(
      vi.fn(async () => {
        throw new Error('refused: battery is low');
      }),
    );
    render(<KeepAwakeToggle {...labels} />);
    fireEvent.click(await screen.findByText(labels.onLabel));
    // The learner is told. Guessing *why* a device refused is not the requirement and would often
    // be wrong: low battery, a policy and a missing permission all look the same from here.
    expect(await screen.findByText(labels.unavailableLabel)).toBeInTheDocument();
  });
});
