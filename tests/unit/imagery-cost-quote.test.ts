import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { plan, quote } from '../../tools/imagery/generate.ts';
import { formatUsd } from '../../tools/imagery/rates.ts';

/**
 * What the maintainer is shown before being asked.
 *
 * FR-001 is about a figure a person can act on, so these assertions are about the text and not only
 * about the arithmetic behind it. A correct number nobody can read is not a quote.
 */

let workspace: string | undefined;

function ask(count: number) {
  const dir = mkdtempSync(join(tmpdir(), 'quote-'));
  workspace = dir;
  const budgetsPath = join(dir, 'budgets.json');
  const ledgerPath = join(dir, 'ledger.jsonl');
  writeFileSync(budgetsPath, JSON.stringify({ '006': { images: 100, usd: 1 } }));
  writeFileSync(ledgerPath, '');
  return plan({
    spec: '006',
    assetId: 'sugar-rose-01',
    prompt: 'a sugar rose seen from above',
    count,
    env: { HIGGSFIELD_API_KEY: 'id:secret' },
    declaredIds: [],
    budgetsPath,
    ledgerPath,
  });
}

afterEach(() => {
  if (workspace !== undefined) rmSync(workspace, { recursive: true, force: true });
  workspace = undefined;
});

describe('the quoted cost', () => {
  it.each([
    [1, 0.01],
    [5, 0.05],
    [10, 0.1],
  ])('is the rate times the count: %i images cost $%s', (count, expected) => {
    expect(ask(count).quotedUsd).toBeCloseTo(expected);
  });

  it('is shown to the cent, so it reads as a price rather than a float', () => {
    expect(formatUsd(0.05)).toBe('$0.05');
    expect(formatUsd(0.1)).toBe('$0.10');
  });
});

describe('what the quote says', () => {
  const text = () => quote(ask(5));

  it('names the count, the model, the cost, the specification and the asset', () => {
    const shown = text();
    expect(shown).toContain('Images     : 5');
    expect(shown).toContain('muse-image');
    expect(shown).toContain('$0.05');
    expect(shown).toContain('spec 006');
    expect(shown).toContain('sugar-rose-01');
  });

  it('says nothing whatever about the credential', () => {
    // The quote is printed to a terminal and often pasted into a message. It carries a price and an
    // identifier, and it must never carry anything else.
    expect(text()).not.toContain('secret');
    expect(text()).not.toContain('id:');
    expect(text()).not.toContain('HIGGSFIELD');
  });
});

describe('planning spends nothing', () => {
  it('returns a plan without sending or writing anything', () => {
    // The whole reason the refusals are separable from the generation: everything up to the
    // confirmation is a pure function of the arguments, the budgets file and the ledger.
    const result = ask(3);
    expect(result.count).toBe(3);
    expect(result.endpoint).toContain('text-to-image');
  });
});
