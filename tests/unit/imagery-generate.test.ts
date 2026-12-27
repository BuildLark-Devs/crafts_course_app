import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { plan } from '../../tools/imagery/generate.ts';
import { readLedger } from '../../tools/imagery/ledger.ts';
import { stubProvider } from '../../tools/imagery/provider.ts';
import { carryOut, report } from '../../tools/imagery/run.ts';
import { type Workspace, workspaceAt } from '../../tools/imagery/workspace.ts';

/**
 * The pipeline end to end, against a provider that sends nothing.
 *
 * Every assertion is about real files: a real original the stub copied in, a real optimised file, real
 * lines appended to a real ledger. What is not real is the request.
 *
 * All of it happens in a temporary directory. The first version of this file wrote into the
 * repository's own manifest and asset directory and restored them afterwards, which failed — Vitest
 * runs test files in parallel, and another file reading the manifest mid-run saw it rewritten. The
 * fix was the design one: the tool now takes a workspace, so the test needs no cleanup to be correct.
 */

let root: string | undefined;

function workspace(): Workspace {
  root = mkdtempSync(join(tmpdir(), 'run-'));
  const space = workspaceAt(root);
  mkdirSync(join(space.publicRoot, 'assets', 'line-art'), { recursive: true });
  writeFileSync(space.ledgerPath, '');
  writeFileSync(space.budgetsPath, JSON.stringify({ '005': { images: 100, usd: 1 } }));
  return space;
}

function ask(count: number, assetId: string, space: Workspace) {
  return plan({
    spec: '005',
    assetId,
    prompt: 'a probe',
    count,
    env: { HIGGSFIELD_API_KEY: 'id:secret' },
    declaredIds: [],
    budgetsPath: space.budgetsPath,
    ledgerPath: space.ledgerPath,
  });
}

afterEach(() => {
  if (root !== undefined) rmSync(root, { recursive: true, force: true });
  root = undefined;
});

describe('a confirmed run', () => {
  it('writes the optimised file, one ledger line per output, and regenerates the manifest', async () => {
    const space = workspace();
    const provider = stubProvider();
    const outcome = await carryOut(
      ask(2, 'probe-run', space),
      provider,
      'line-art',
      space,
    );

    expect(provider.calls).toHaveLength(2);
    expect(outcome.delivered).toEqual(['probe-run-01', 'probe-run-02']);
    for (const id of outcome.delivered) {
      expect(existsSync(join(space.publicRoot, 'assets', 'line-art', `${id}.svg`))).toBe(
        true,
      );
    }

    const added = readLedger(space.ledgerPath);
    expect(added).toHaveLength(2);
    expect(added[0]?.status).toBe('delivered');
    expect(added[0]?.requestId).toBe('stub-1');
    expect(added[0]?.prompt).toBe('a probe');
    expect(added[0]?.spec).toBe('005');

    // Regenerated from the disk, so it now declares what the run produced, with real dimensions.
    const manifest = readFileSync(space.manifestPath, 'utf8');
    expect(manifest).toContain('probe-run-01');
    expect(manifest).toContain("origin: 'generated'");
    expect(manifest).toContain('width: 160');
  });

  it('names a single image by the identifier asked for, without a suffix', async () => {
    const space = workspace();
    const outcome = await carryOut(
      ask(1, 'probe-single', space),
      stubProvider(),
      'line-art',
      space,
    );
    expect(outcome.delivered).toEqual(['probe-single']);
  });
});

describe('a run that failed', () => {
  it('records the failure, charges for it, and writes no manifest', async () => {
    const space = workspace();
    const provider = stubProvider({
      outcome: { status: 'failed', requestId: 'req-9', reason: 'rejected' },
    });
    const outcome = await carryOut(
      ask(2, 'probe-fail', space),
      provider,
      'line-art',
      space,
    );

    expect(outcome.delivered).toEqual([]);
    expect(outcome.failed).toHaveLength(2);
    // Charged: the provider may bill for a request that produced nothing, and a ledger recording
    // zero would understate what this project spent.
    expect(outcome.incurredUsd).toBeCloseTo(0.02);
    expect(readLedger(space.ledgerPath).every((entry) => entry.status === 'failed')).toBe(
      true,
    );
    expect(existsSync(space.manifestPath)).toBe(false);
  });
});

describe('a request that was accepted and never answered', () => {
  it('is recorded as unresolved, so possible spending is visible', async () => {
    const space = workspace();
    const provider = stubProvider({
      outcome: {
        status: 'unresolved',
        requestId: 'req-7',
        lastSeen: '{"status":"queued"}',
      },
    });
    const outcome = await carryOut(
      ask(1, 'probe-unresolved', space),
      provider,
      'line-art',
      space,
    );

    expect(outcome.unresolved).toEqual([
      { assetId: 'probe-unresolved', reason: '{"status":"queued"}' },
    ]);
    const entry = readLedger(space.ledgerPath)[0];
    expect(entry?.status).toBe('unresolved');
    expect(entry?.requestId).toBe('req-7');
    // An entry costing nothing would hide exactly the case worth seeing.
    expect(entry?.costUsd).toBeCloseTo(0.01);
  });
});

describe('what the maintainer is told afterwards', () => {
  it('reports the incurred cost, which is not the quoted cost', () => {
    const text = report(
      {
        delivered: ['a'],
        failed: [{ assetId: 'b', reason: 'the provider reported a failure' }],
        unresolved: [],
        incurredUsd: 0.02,
      },
      0.05,
    );
    expect(text).toContain('Quoted     : $0.05');
    expect(text).toContain('Incurred   : $0.02');
    expect(text).toContain('Failed     : 1');
  });

  it('says plainly that an unresolved request may have cost money', () => {
    const text = report(
      {
        delivered: [],
        failed: [],
        unresolved: [{ assetId: 'a', reason: '{"status":"queued"}' }],
        incurredUsd: 0.01,
      },
      0.01,
    );
    expect(text).toContain('Money may have been spent');
    expect(text).toContain('request identifiers are in the');
  });
});
