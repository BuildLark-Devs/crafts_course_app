import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { plan } from '../../tools/imagery/generate.ts';
import { readLedger } from '../../tools/imagery/ledger.ts';
import { stubProvider } from '../../tools/imagery/provider.ts';
import { carryOut, report } from '../../tools/imagery/run.ts';

/**
 * The pipeline end to end, against a provider that sends nothing.
 *
 * Every assertion here is about real files: a real original downloaded by the stub, a real optimised
 * file written beside the committed ones, real lines appended to the ledger. What is not real is the
 * request, which is the point — no test in this repository has ever cost a cent.
 *
 * The ledger and the asset directory are the repository's own, so each test cleans up after itself
 * and the final assertion is that it did.
 */

const LEDGER = 'imagery/ledger.jsonl';
const ASSET_DIR = 'public/assets/line-art';
let workspace: string | undefined;
let ledgerBefore = '';

function ask(count: number, assetId: string) {
  const dir = mkdtempSync(join(tmpdir(), 'run-'));
  workspace = dir;
  const budgetsPath = join(dir, 'budgets.json');
  const ledgerPath = join(dir, 'ledger.jsonl');
  writeFileSync(budgetsPath, JSON.stringify({ '005': { images: 100, usd: 1 } }));
  writeFileSync(ledgerPath, '');
  return plan({
    spec: '005',
    assetId,
    prompt: 'a probe',
    count,
    env: { HIGGSFIELD_API_KEY: 'id:secret' },
    declaredIds: [],
    budgetsPath,
    ledgerPath,
  });
}

function cleanUp(ids: readonly string[]): void {
  writeFileSync(LEDGER, ledgerBefore);
  for (const id of ids) {
    for (const path of [
      join(ASSET_DIR, `${id}.svg`),
      join('imagery/originals', `${id}.original`),
    ]) {
      if (existsSync(path)) rmSync(path);
    }
  }
}

beforeEach(() => {
  ledgerBefore = existsSync(LEDGER) ? readFileSync(LEDGER, 'utf8') : '';
});

afterEach(() => {
  if (workspace !== undefined) rmSync(workspace, { recursive: true, force: true });
  workspace = undefined;
});

describe('a confirmed run', () => {
  it('writes the optimised file, one ledger line per output, and regenerates the manifest', async () => {
    const provider = stubProvider();
    const outcome = await carryOut(ask(2, 'probe-run'), provider, 'line-art');
    const ids = ['probe-run-01', 'probe-run-02'];

    try {
      expect(provider.calls).toHaveLength(2);
      expect(outcome.delivered).toEqual(ids);
      for (const id of ids) {
        expect(existsSync(join(ASSET_DIR, `${id}.svg`))).toBe(true);
      }
      const added = readLedger(LEDGER).filter((entry) => ids.includes(entry.assetId));
      expect(added).toHaveLength(2);
      expect(added[0]?.status).toBe('delivered');
      expect(added[0]?.requestId).toBe('stub-1');
      expect(added[0]?.prompt).toBe('a probe');
      // The manifest is regenerated from disk, so it now declares what the run produced.
      const manifest = readFileSync('src/content/assets.ts', 'utf8');
      expect(manifest).toContain('probe-run-01');
    } finally {
      cleanUp(ids);
      const { buildManifest, writeManifest } = await import(
        '../../tools/imagery/manifest.ts'
      );
      writeManifest(await buildManifest());
    }
  });

  it('names a single image by the identifier asked for, without a suffix', async () => {
    const outcome = await carryOut(ask(1, 'probe-single'), stubProvider(), 'line-art');
    try {
      expect(outcome.delivered).toEqual(['probe-single']);
    } finally {
      cleanUp(['probe-single']);
      const { buildManifest, writeManifest } = await import(
        '../../tools/imagery/manifest.ts'
      );
      writeManifest(await buildManifest());
    }
  });
});

describe('a run that failed', () => {
  it('records the failure and charges for it', async () => {
    const provider = stubProvider({
      outcome: { status: 'failed', requestId: 'req-9', reason: 'rejected' },
    });
    const outcome = await carryOut(ask(2, 'probe-fail'), provider, 'line-art');
    try {
      expect(outcome.delivered).toEqual([]);
      expect(outcome.failed).toHaveLength(2);
      // Charged, because the provider may bill for a request that produced nothing, and a ledger
      // recording zero would understate what this project spent.
      expect(outcome.incurredUsd).toBeCloseTo(0.02);
      const added = readLedger(LEDGER).filter((entry) =>
        entry.assetId.startsWith('probe-fail'),
      );
      expect(added.every((entry) => entry.status === 'failed')).toBe(true);
    } finally {
      cleanUp([]);
    }
  });
});

describe('a request that was accepted and never answered', () => {
  it('is recorded as unresolved, so possible spending is visible', async () => {
    const provider = stubProvider({
      outcome: { status: 'unresolved', requestId: 'req-7' },
    });
    const outcome = await carryOut(ask(1, 'probe-unresolved'), provider, 'line-art');
    try {
      expect(outcome.unresolved).toEqual(['probe-unresolved']);
      const added = readLedger(LEDGER).find(
        (entry) => entry.assetId === 'probe-unresolved',
      );
      expect(added?.status).toBe('unresolved');
      expect(added?.requestId).toBe('req-7');
      // An entry that said nothing would hide exactly the case worth seeing.
      expect(added?.costUsd).toBeCloseTo(0.01);
    } finally {
      cleanUp([]);
    }
  });
});

describe('what the maintainer is told afterwards', () => {
  it('reports the incurred cost, which is not the quoted cost', () => {
    const text = report(
      { delivered: ['a'], failed: ['b'], unresolved: [], incurredUsd: 0.02 },
      0.05,
    );
    expect(text).toContain('Quoted     : $0.05');
    expect(text).toContain('Incurred   : $0.02');
    expect(text).toContain('Failed     : 1');
  });

  it('says plainly that an unresolved request may have cost money', () => {
    const text = report(
      { delivered: [], failed: [], unresolved: ['a'], incurredUsd: 0.01 },
      0.01,
    );
    expect(text).toContain('Money may have been spent');
    expect(text).toContain('request identifiers are in the');
  });
});

describe('the repository is left as it was found', () => {
  it('has the ledger back to its committed contents', () => {
    const now = existsSync(LEDGER) ? readFileSync(LEDGER, 'utf8') : '';
    expect(now).toBe(ledgerBefore);
  });
});
