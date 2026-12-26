import { describe, expect, it } from 'vitest';

describe('toolchain', () => {
  it('runs tests in a jsdom environment', () => {
    expect(typeof document).toBe('object');
  });

  it('runs on a supported Node version', () => {
    const [major = 0, minor = 0, patch = 0] = process.versions.node
      .split('.')
      .map(Number);
    const supported =
      major > 22 || (major === 22 && (minor > 22 || (minor === 22 && patch >= 2)));
    expect(supported).toBe(true);
  });
});
