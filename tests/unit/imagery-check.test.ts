import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { check } from '../../tools/imagery/check.ts';
import type { LedgerEntry } from '../../tools/imagery/ledger.ts';
import { buildManifest, writeManifest } from '../../tools/imagery/manifest.ts';
import { type Workspace, workspaceAt } from '../../tools/imagery/workspace.ts';

/**
 * Five disagreements that must fail, and one that must not.
 *
 * Each runs against a fabricated manifest, ledger and directory in a temporary workspace, so the
 * assertions are about the check's behaviour rather than about this repository happening to be
 * tidy — and so none of them can disturb the repository while another test file reads it.
 */

/**
 * The bytes these fixtures are made of.
 *
 * Written here rather than copied from `public/`, which is what this file used to do. Copying made
 * a shipped asset load-bearing for the test suite: when spec 006 removed placeholder-step.svg, as
 * research D9 always said it would, nine tests failed for a reason that had nothing to do with what
 * they assert. A fixture that depends on the repository being in a particular state is not hermetic,
 * which is the property the comment above claims for this file.
 */
const SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120" viewBox="0 0 160 120">' +
  '<rect width="160" height="120" fill="none" stroke="#999" stroke-width="2"/></svg>';
let root: string | undefined;

function entry(overrides: Partial<LedgerEntry> = {}): LedgerEntry {
  return {
    assetId: 'a-picture',
    spec: '005',
    model: 'muse-image',
    prompt: 'x',
    requestId: 'req-1',
    costUsd: 0.01,
    producedAt: '2026-01-01T00:00:00.000Z',
    status: 'delivered',
    ...overrides,
  };
}

/** A workspace holding one line-art asset, with the manifest regenerated to match. */
async function workspace(
  options: {
    files?: readonly { name: string; kind?: string }[];
    ledger?: readonly LedgerEntry[];
    /**
     * What `imagery/origins.json` declares. Omitted, every asset is declared to agree with the
     * ledger — paid for means generated, unpaid means fixture — which is the scenario most of
     * these tests want and was, until spec 008, the only one the tool could produce. Pass it to
     * build a workspace where the declaration and the ledger genuinely disagree.
     */
    origins?: Readonly<Record<string, string>>;
  } = {},
): Promise<Workspace> {
  root = mkdtempSync(join(tmpdir(), 'check-'));
  const space = workspaceAt(root);
  for (const kind of ['line-art', 'photograph']) {
    mkdirSync(join(space.publicRoot, 'assets', kind), { recursive: true });
  }
  writeFileSync(space.budgetsPath, JSON.stringify({ '005': { images: 10, usd: 0.1 } }));
  writeFileSync(
    space.ledgerPath,
    (options.ledger ?? []).map((line) => JSON.stringify(line)).join('\n'),
  );

  const files = options.files ?? [{ name: 'a-picture.svg' }];
  for (const file of files) {
    writeFileSync(
      join(space.publicRoot, 'assets', file.kind ?? 'line-art', file.name),
      SVG,
    );
  }

  const paid = new Set((options.ledger ?? []).map((entry) => entry.assetId));
  const declared: Record<string, string> =
    options.origins === undefined
      ? Object.fromEntries(
          files.map((file) => {
            const id = file.name.replace(/\.[^.]+$/, '');
            return [id, paid.has(id) ? 'generated' : 'fixture'];
          }),
        )
      : { ...options.origins };
  writeFileSync(space.originsPath, JSON.stringify(declared));

  writeManifest(await buildManifest(space), space.manifestPath);
  return space;
}

afterEach(() => {
  if (root !== undefined) rmSync(root, { recursive: true, force: true });
  root = undefined;
});

describe('a repository that agrees with itself', () => {
  it('passes, with nothing reported', async () => {
    const result = await check(await workspace());
    expect(result.failures).toEqual([]);
    expect(result.reports).toEqual([]);
  });
});

describe('a manifest entry whose file is missing', () => {
  it('fails, naming the asset and the path', async () => {
    const space = await workspace();
    rmSync(join(space.publicRoot, 'assets', 'line-art', 'a-picture.svg'));
    const result = await check(space);
    expect(result.failures.join('\n')).toContain('a-picture');
    expect(result.failures.some((failure) => failure.includes('no file'))).toBe(true);
  });
});

describe('a file with no manifest entry', () => {
  it('fails, naming the file', async () => {
    const space = await workspace();
    // Its origin IS declared, so the run gets past the origins check and reaches the one being
    // tested: a file on disk that the committed manifest does not mention. Without the declaration
    // the earlier refusal fires first and this one is never exercised, which is how spec 008 nearly
    // left it unreachable.
    writeFileSync(join(space.publicRoot, 'assets', 'line-art', 'undeclared.svg'), SVG);
    writeFileSync(
      space.originsPath,
      JSON.stringify({ 'a-picture': 'fixture', undeclared: 'fixture' }),
    );
    const result = await check(space);
    expect(result.failures.join('\n')).toContain('undeclared.svg');
  });
});

describe('a file whose origin nobody declared', () => {
  it('fails, naming the asset and what to declare it as', async () => {
    const space = await workspace();
    writeFileSync(join(space.publicRoot, 'assets', 'line-art', 'nobody-said.svg'), SVG);
    const result = await check(space);
    const said = result.failures.join('\n');
    expect(said).toContain('nobody-said');
    expect(said).toContain('drawn');
    expect(said).toContain('fixture');
  });

  it('fails rather than throwing, as an unreadable manifest does', async () => {
    const space = await workspace();
    writeFileSync(join(space.publicRoot, 'assets', 'line-art', 'nobody-said.svg'), SVG);
    await expect(check(space)).resolves.toBeDefined();
  });
});

describe('a drawn asset the ledger paid for', () => {
  it('fails, because a drawing costs nothing by definition', async () => {
    const space = await workspace({
      ledger: [entry({ assetId: 'a-picture' })],
      origins: { 'a-picture': 'drawn' },
    });
    const result = await check(space);
    const said = result.failures.join('\n');
    expect(said).toContain('a-picture');
    expect(said).toContain('drawn');
  });
});

describe('a generated asset with no ledger entry', () => {
  it('fails, because what it cost is then unknown', async () => {
    const space = await workspace();
    // Declared generated while the ledger is empty: either it was not generated, or a line is gone.
    const manifest = await buildManifest(space);
    writeManifest(
      manifest.map((asset) => ({ ...asset, origin: 'generated' as const })),
      space.manifestPath,
    );
    const result = await check(space);
    expect(result.failures.some((failure) => failure.includes('no ledger entry'))).toBe(
      true,
    );
  });
});

describe('a fixture that has a ledger entry', () => {
  it('fails, because a fixture costs nothing by definition', async () => {
    const space = await workspace({ ledger: [entry()] });
    // buildManifest infers generated from the ledger, so the manifest must be forced back.
    const manifest = await buildManifest(space);
    writeManifest(
      manifest.map((asset) => ({ ...asset, origin: 'fixture' as const })),
      space.manifestPath,
    );
    const result = await check(space);
    expect(result.failures.some((failure) => failure.includes('paid for'))).toBe(true);
  });
});

describe('a file whose format no kind ships', () => {
  it('fails, naming the extension and the one expected', async () => {
    const space = await workspace({ files: [{ name: 'a-picture.svg' }] });
    writeFileSync(join(space.publicRoot, 'assets', 'photograph', 'photo.png'), SVG);
    const result = await check(space);
    const message = result.failures.join('\n');
    expect(message).toContain('.png');
    expect(message).toContain('webp');
  });
});

describe('a stale manifest', () => {
  it('fails, because a generated file cannot go stale silently', async () => {
    const space = await workspace();
    writeFileSync(space.manifestPath, '// not what the disk would generate\n');
    const result = await check(space);
    expect(result.failures.some((failure) => failure.includes('would generate'))).toBe(
      true,
    );
  });
});

describe('a ledger entry whose asset is gone', () => {
  it('is REPORTED and does not fail', async () => {
    // FR-023, and the asymmetry is the design. Deleting an image that turned out wrong is expected
    // and must stay cheap; the entry stays because what was paid for was paid for. Failing here
    // would demand the maintainer keep every image they ever generated to keep the build green,
    // which turns an honest record into a reason not to record.
    const space = await workspace({ ledger: [entry({ assetId: 'deleted-picture' })] });
    const result = await check(space);

    expect(result.failures).toEqual([]);
    expect(result.reports).toHaveLength(1);
    expect(result.reports[0]).toContain('deleted-picture');
    expect(result.reports[0]).toContain('$0.01');
    expect(result.reports[0]).toContain('not a failure');
  });
});

describe('the spending summary', () => {
  it('prints what was spent per specification beside what it declared', async () => {
    const space = await workspace({
      files: [{ name: 'a-picture.svg' }],
      ledger: [entry({ assetId: 'a-picture' })],
    });
    const result = await check(space);
    const summary = result.summary.join('\n');
    expect(summary).toContain('005');
    expect(summary).toContain('$0.01');
    expect(summary).toContain('$0.10 for 10');
  });
});
