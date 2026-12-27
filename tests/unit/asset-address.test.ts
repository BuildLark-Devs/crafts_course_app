import { describe, expect, it } from 'vitest';
import { assetHref, resolveAsset } from '../../src/app/assets';
import { ASSETS } from '../../src/content/assets';

/**
 * Resolution, and the loudness of its failure.
 *
 * Spec 004 turned an identifier into a path by appending `.svg`, so an unknown identifier produced a
 * plausible path to nothing and a learner met a broken picture. The replacement throws, and that is
 * the behaviour under test here.
 */

const first = ASSETS[0];
if (first === undefined)
  throw new Error('the manifest is empty, so this suite proves nothing');

describe('a declared identifier', () => {
  it('resolves to the declared file and its dimensions', () => {
    const entry = resolveAsset(first.id);
    expect(entry.file).toBe(first.file);
    expect(entry.width).toBe(first.width);
    expect(entry.height).toBe(first.height);
  });

  it('is served from the public root', () => {
    expect(assetHref(resolveAsset(first.id))).toBe(`/${first.file}`);
  });
});

describe('an identifier nobody declared', () => {
  it('throws naming it, rather than returning a guessed path', () => {
    expect(() => resolveAsset('a-rose-that-was-never-generated')).toThrow(
      /a-rose-that-was-never-generated/,
    );
  });

  it('lists what is declared, so the mistake is obvious', () => {
    expect(() => resolveAsset('nope')).toThrow(new RegExp(first.id));
  });

  it('assumes no file extension anywhere', () => {
    // The point of FR-014. If resolution ever goes back to appending an extension, an unknown
    // identifier will stop throwing and this fails.
    expect(() => resolveAsset('nope.svg')).toThrow();
    expect(() => resolveAsset('nope.webp')).toThrow();
  });
});
