import { describe, expect, it } from 'vitest';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { MESSAGE_KEYS } from '../../src/core/index';

/**
 * Neither catalogue is checked against the other.
 *
 * Both answer to `MESSAGE_KEYS`, because checking Spanish against English would make English
 * authoritative: a key present only in English would be the definition of correct, against FR-001.
 *
 * The type gate catches a *missing* key, since the catalogue type is total, and it also catches an
 * *extra* one: excess property checking rejects an unknown key on an object literal. Research D3
 * predicted otherwise and was corrected during implementation.
 *
 * These tests are kept for what the type gate does not reach: a key introduced by a spread rather
 * than written as a literal, a key declared twice in `MESSAGE_KEYS`, and a translation that is
 * present but blank, which no type can see.
 */

const CATALOGUES = [
  ['en', EN_MESSAGES],
  ['es', ES_MESSAGES],
] as const;

describe('the two catalogues hold exactly the declared keys', () => {
  it('declares no key twice in MESSAGE_KEYS', () => {
    expect(new Set(MESSAGE_KEYS).size).toBe(MESSAGE_KEYS.length);
  });

  it.each(CATALOGUES)('%s has every declared key', (_locale, catalogue) => {
    const present = new Set(Object.keys(catalogue));
    const missing = MESSAGE_KEYS.filter((key) => !present.has(key));
    expect(missing, `keys MESSAGE_KEYS declares and this catalogue lacks`).toEqual([]);
  });

  it.each(CATALOGUES)(
    '%s declares no key MESSAGE_KEYS does not list',
    (_locale, catalogue) => {
      const declared = new Set<string>(MESSAGE_KEYS);
      const extra = Object.keys(catalogue).filter((key) => !declared.has(key));
      expect(extra, `keys this catalogue has and MESSAGE_KEYS does not`).toEqual([]);
    },
  );
});

describe('no translation is present but empty', () => {
  it.each(CATALOGUES)('%s has no blank value', (locale, catalogue) => {
    const blank = Object.entries(catalogue)
      .filter(([, value]) => value.trim().length === 0)
      .map(([key]) => key);
    // An empty translation is a forgotten one (FR-004). The key being there makes it look done.
    expect(blank, `blank translations in "${locale}"`).toEqual([]);
  });
});

describe('the safety keys are the ones FR-008 puts beyond substitution', () => {
  const SAFETY_KEYS = [
    'safety.edible',
    'safety.notEdible',
    'safety.keepFromFood',
    'safety.precautionHeading',
    'hazard.heat',
    'hazard.blade',
    'hazard.wire',
  ] as const;

  it.each(CATALOGUES)('%s states every safety fact', (locale, catalogue) => {
    for (const key of SAFETY_KEYS) {
      const value: string = catalogue[key];
      expect(value.trim(), `"${key}" in "${locale}"`).not.toBe('');
    }
  });
});
