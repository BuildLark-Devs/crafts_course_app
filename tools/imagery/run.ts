import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import type { AssetKind } from '../../src/core/index';
import { appendEntry, type LedgerEntry } from './ledger.ts';
import { buildManifest, writeManifest } from './manifest.ts';
import { optimise } from './optimise.ts';
import type { GenerationPlan } from './generate.ts';
import type { Provider } from './provider.ts';
import { formatUsd } from './rates.ts';
import { REPOSITORY, type Workspace } from './workspace.ts';

/**
 * Carrying out a plan the maintainer confirmed.
 *
 * Separate from `plan` so the refusals can be tested without this, and from the provider so this can
 * be tested without a credential. The provider is injected, which is the whole reason no test in
 * this repository has ever sent a request.
 */

export interface RunOutcome {
  readonly delivered: readonly string[];
  readonly failed: readonly string[];
  readonly unresolved: readonly string[];
  /** What was actually charged, which is not what was quoted when anything went wrong (FR-006). */
  readonly incurredUsd: number;
}

export async function carryOut(
  generationPlan: GenerationPlan,
  provider: Provider,
  kind: AssetKind = 'photograph',
  workspace: Workspace = REPOSITORY,
): Promise<RunOutcome> {
  mkdirSync(workspace.originalsRoot, { recursive: true });

  const delivered: string[] = [];
  const failed: string[] = [];
  const unresolved: string[] = [];
  let incurredUsd = 0;
  const perOutput = generationPlan.quotedUsd / generationPlan.count;

  for (let index = 0; index < generationPlan.count; index += 1) {
    const assetId =
      generationPlan.count === 1
        ? generationPlan.assetId
        : `${generationPlan.assetId}-${String(index + 1).padStart(2, '0')}`;

    const outcome = await provider.generate(
      {
        endpoint: generationPlan.endpoint,
        prompt: generationPlan.prompt,
        resolution: '1080p',
        aspectRatio: '1:1',
      },
      generationPlan.credential,
    );

    const entry: LedgerEntry = {
      assetId,
      spec: generationPlan.spec,
      model: generationPlan.model,
      prompt: generationPlan.prompt,
      requestId: outcome.requestId,
      // Every outcome is charged. The provider may bill for a request that produced nothing, and a
      // ledger that recorded zero for those would understate what this project actually spent.
      costUsd: perOutput,
      producedAt: new Date().toISOString(),
      status: outcome.status,
    };

    if (outcome.status === 'delivered') {
      const original = join(workspace.originalsRoot, `${assetId}.original`);
      await provider.download(outcome.url, original);
      await optimise(original, assetId, kind, workspace);
      delivered.push(assetId);
    } else if (outcome.status === 'failed') {
      failed.push(assetId);
    } else {
      unresolved.push(assetId);
    }

    appendEntry(entry, workspace.ledgerPath);
    incurredUsd += perOutput;
  }

  if (delivered.length > 0) {
    writeManifest(await buildManifest(workspace), workspace.manifestPath);
  }

  return { delivered, failed, unresolved, incurredUsd };
}

/** What the maintainer is told afterwards, which is the truth and not the quote. */
export function report(outcome: RunOutcome, quotedUsd: number): string {
  const lines = [
    `  Produced   : ${outcome.delivered.length}${
      outcome.delivered.length > 0 ? ` (${outcome.delivered.join(', ')})` : ''
    }`,
  ];
  if (outcome.failed.length > 0) {
    lines.push(`  Failed     : ${outcome.failed.length} (${outcome.failed.join(', ')})`);
  }
  if (outcome.unresolved.length > 0) {
    lines.push(
      `  Unresolved : ${outcome.unresolved.length} (${outcome.unresolved.join(', ')})`,
      `               The provider accepted these and returned nothing before the tool stopped`,
      `               waiting. Money may have been spent. Their request identifiers are in the`,
      `               ledger so the charges can be checked against the provider's own record.`,
    );
  }
  lines.push(`  Quoted     : ${formatUsd(quotedUsd)}`);
  lines.push(`  Incurred   : ${formatUsd(outcome.incurredUsd)}`);
  return lines.join('\n');
}
