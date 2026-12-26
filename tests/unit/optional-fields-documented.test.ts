import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * FR-021: every optional field states what its absence means.
 *
 * The requirement exists so that the lesson player in spec 004 never has to guess what an omission
 * intends. Until the convergence pass nothing enforced it, and the specification read as though
 * something did.
 *
 * This is enforced rather than left to review because a build can check it: the optional fields are
 * discoverable from the vocabulary, and their meanings live in one document. The check is shallow
 * by nature — it cannot judge whether the sentence is any good — but it does catch the failure that
 * actually happens, which is adding a field and never writing down what its absence means.
 */

const VOCABULARY = 'src/core/content';
const DATA_MODEL = 'specs/002-content-model/data-model.md';

/** Every `readonly name?:` in the vocabulary. */
function optionalFields(): readonly string[] {
  const names = new Set<string>();
  for (const file of readdirSync(VOCABULARY)) {
    if (!file.endsWith('.ts')) continue;
    const source = readFileSync(join(VOCABULARY, file), 'utf8');
    for (const match of source.matchAll(/readonly\s+([A-Za-z][A-Za-z0-9]*)\?\s*:/g)) {
      const name = match[1];
      if (name !== undefined) names.add(name);
    }
  }
  return [...names].sort();
}

describe('every optional field says what its absence means', () => {
  const fields = optionalFields();
  const dataModel = readFileSync(DATA_MODEL, 'utf8');

  it('finds the optional fields to check', () => {
    // If this drops to zero the regex has stopped matching and the suite would pass vacuously.
    expect(fields.length).toBeGreaterThan(0);
  });

  for (const field of fields) {
    it(`${field} is documented`, () => {
      const rows = dataModel
        .split('\n')
        .filter((line) => line.includes(`\`${field}\``) && line.trim().startsWith('|'));
      expect(rows, `data-model.md has no row for ${field}`).not.toHaveLength(0);
      expect(
        rows.some((row) => /absent/i.test(row)),
        `the row for ${field} in data-model.md does not say what its absence means`,
      ).toBe(true);
    });
  }
});
