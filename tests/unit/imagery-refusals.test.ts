import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { CredentialError } from '../../tools/imagery/credential';
import { plan, RefusedError } from '../../tools/imagery/generate';

/**
 * Every reason not to spend.
 *
 * `plan` sends nothing, writes nothing and creates nothing, which is why all of FR-001 to FR-005 can
 * be tested without a credential and without a bill. If any test in this file needed a real request,
 * the design would be wrong.
 */

const GOOD_KEY = { HIGGSFIELD_API_KEY: 'key-id:secret-half' };
let workspace: string | undefined;

function fixtures(
  budgets: Record<string, { images: number; usd: number }>,
  ledger = '',
): {
  budgetsPath: string;
  ledgerPath: string;
} {
  const dir = mkdtempSync(join(tmpdir(), 'imagery-'));
  workspace = dir;
  const budgetsPath = join(dir, 'budgets.json');
  const ledgerPath = join(dir, 'ledger.jsonl');
  writeFileSync(budgetsPath, JSON.stringify(budgets));
  writeFileSync(ledgerPath, ledger);
  return { budgetsPath, ledgerPath };
}

function ask(overrides: Record<string, unknown> = {}) {
  const paths = fixtures({ '005': { images: 10, usd: 0.1 } });
  return {
    spec: '005',
    assetId: 'a-new-rose',
    prompt: 'a sugar rose',
    count: 1,
    env: GOOD_KEY,
    declaredIds: [],
    ...paths,
    ...overrides,
  };
}

afterEach(() => {
  if (workspace !== undefined) rmSync(workspace, { recursive: true, force: true });
  workspace = undefined;
});

describe('a run that is allowed', () => {
  it('quotes the rate times the count', () => {
    expect(plan(ask({ count: 5 })).quotedUsd).toBeCloseTo(0.05);
  });

  it('names the model and the endpoint it would use', () => {
    const result = plan(ask());
    expect(result.model).toBe('muse-image');
    expect(result.endpoint).toContain('text-to-image');
  });
});

describe('an unknown rate', () => {
  it('is refused rather than priced at a guess', () => {
    expect(() => plan(ask({ model: 'some-model-nobody-priced' }))).toThrow(RefusedError);
    expect(() => plan(ask({ model: 'some-model-nobody-priced' }))).toThrow(
      /rate for model "some-model-nobody-priced" is unknown/,
    );
  });
});

describe('a budget', () => {
  it('refuses a run that would exceed it, naming the overrun', () => {
    const paths = fixtures({ '005': { images: 2, usd: 0.02 } });
    expect(() => plan(ask({ ...paths, count: 5 }))).toThrow(/over/);
  });

  it('counts what the ledger has already charged to that specification', () => {
    const spent = JSON.stringify({
      assetId: 'earlier',
      spec: '005',
      model: 'muse-image',
      prompt: 'x',
      requestId: 'r1',
      costUsd: 0.09,
      producedAt: '2026-01-01T00:00:00.000Z',
      status: 'delivered',
    });
    const paths = fixtures({ '005': { images: 10, usd: 0.1 } }, `${spent}\n`);
    // $0.09 is already spent of $0.10, so two more cents is one cent too many.
    expect(() => plan(ask({ ...paths, count: 2 }))).toThrow(/over/);
    // And one cent is still allowed, so the check is a budget and not a blanket refusal.
    expect(plan(ask({ ...paths, count: 1 })).quotedUsd).toBeCloseTo(0.01);
  });

  it('refuses a specification nobody declared a budget for', () => {
    // Not an unlimited budget: a run charged to a spec nobody declared is a run nobody agreed to.
    expect(() => plan(ask({ spec: '999' }))).toThrow(
      /no budget is declared for spec 999/,
    );
  });
});

describe('the credential', () => {
  it('refuses when it is absent', () => {
    expect(() => plan(ask({ env: {} }))).toThrow(CredentialError);
    expect(() => plan(ask({ env: {} }))).toThrow(/absent/);
  });

  it('refuses when it is not in the id:secret form', () => {
    expect(() => plan(ask({ env: { HIGGSFIELD_API_KEY: 'nocolon' } }))).toThrow(
      /id:secret/,
    );
  });

  it('refuses an empty half', () => {
    expect(() => plan(ask({ env: { HIGGSFIELD_API_KEY: 'key-id:' } }))).toThrow(
      /id:secret/,
    );
    expect(() => plan(ask({ env: { HIGGSFIELD_API_KEY: ':secret' } }))).toThrow(
      /id:secret/,
    );
  });

  it('discloses no part of the value in either message', () => {
    // The companion to the manual read in quickstart §5. A test can prove a *known* value is absent;
    // it cannot prove the absence of a value it was never given, which is why T043 exists as well.
    const secret = 'abcdefgh:ijklmnop';
    for (const env of [
      { HIGGSFIELD_API_KEY: secret },
      { HIGGSFIELD_API_KEY: 'nocolon-but-long' },
    ]) {
      try {
        plan(ask({ env, model: 'some-model-nobody-priced' }));
      } catch (error) {
        const message = (error as Error).message;
        expect(message).not.toContain(secret);
        expect(message).not.toContain('abcdefgh');
        expect(message).not.toContain('nocolon-but-long');
        expect(message).not.toMatch(/\b\d+ characters?\b/);
      }
    }
  });
});

describe('an identifier that already exists', () => {
  it('is refused rather than silently replaced', () => {
    expect(() => plan(ask({ declaredIds: ['a-new-rose'] }))).toThrow(/already exists/);
  });
});

describe('a nonsensical count', () => {
  it.each([0, -1, 1.5])('is refused at %s', (count) => {
    expect(() => plan(ask({ count }))).toThrow(RefusedError);
  });
});
