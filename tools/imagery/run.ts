import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import type { AssetKind } from '../../src/core/index';
import { appendEntry, type LedgerEntry } from './ledger.ts';
import { buildManifest, writeManifest } from './manifest.ts';
import { declareGenerated } from './origins.ts';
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

/**
 * What this model's endpoint accepts.
 *
 * Named rather than inline so that the next person to change one has to read why it is what it is.
 */
const RESOLUTION = '1k';
const ASPECT_RATIO = '1:1';

/** What failed, and the reason the provider gave for it. */
export interface Failure {
  readonly assetId: string;
  readonly reason: string;
}

export interface RunOutcome {
  readonly delivered: readonly string[];
  /**
   * The reason used to be dropped here while the provider was already returning one, so a run that
   * spent money and produced nothing would say only that it had. Found by spending two cents on
   * spec 006 and having nothing to diagnose it with.
   */
  readonly failed: readonly Failure[];
  readonly unresolved: readonly Failure[];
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
  const failed: Failure[] = [];
  const unresolved: Failure[] = [];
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
        // '1k', not '1080p'. This model's endpoint takes the first and rejects the second with a
        // bare 400 and no message body. That is what spec 005 shipped: http-provider.ts is the only
        // networked code, no test exercises it, and nothing caught that the tool as delivered could
        // not have produced a single image. '1k' is the value the prototype used successfully
        // against this exact endpoint, which is the only evidence available that any value works.
        resolution: RESOLUTION,
        aspectRatio: ASPECT_RATIO,
      },
      generationPlan.credential,
    );

    // A request the provider refused outright was never billed: http-provider.ts returns no request
    // identifier for one, and says so. Charging for it anyway made the ledger claim money that was
    // never spent, which is the opposite of what the ledger is for — found when three rejected
    // requests on spec 006 showed up as three cents charged.
    //
    // A failure the provider *accepted* and then could not deliver is still charged, because that
    // one is real and FR-006's quoted-versus-incurred distinction exists for it.
    const accepted = outcome.requestId !== 'none';
    const charged = accepted ? perOutput : 0;

    const entry: LedgerEntry = {
      assetId,
      spec: generationPlan.spec,
      model: generationPlan.model,
      prompt: generationPlan.prompt,
      requestId: outcome.requestId,
      // Every outcome is charged. The provider may bill for a request that produced nothing, and a
      // ledger that recorded zero for those would understate what this project actually spent.
      costUsd: charged,
      producedAt: new Date().toISOString(),
      status: outcome.status,
    };

    if (outcome.status === 'delivered') {
      const original = join(workspace.originalsRoot, `${assetId}.original`);
      await provider.download(outcome.url, original);
      await optimise(original, assetId, kind, workspace);
      delivered.push(assetId);
    } else if (outcome.status === 'failed') {
      failed.push({ assetId, reason: outcome.reason });
    } else {
      unresolved.push({ assetId, reason: outcome.lastSeen });
    }

    appendEntry(entry, workspace.ledgerPath);
    incurredUsd += charged;
  }

  if (delivered.length > 0) {
    // Declared before the manifest is rebuilt, and not after: the generator refuses an asset whose
    // origin nobody declared, and the tool is the one authority that genuinely knows this one was
    // generated. Leaving it to a person to notice would make the next gate fail for a reason that
    // has nothing to do with what they did.
    declareGenerated(delivered, workspace.originsPath);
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
    lines.push(`  Failed     : ${outcome.failed.length}`);
    for (const { assetId, reason } of outcome.failed) {
      lines.push(`    ${assetId}: ${reason}`);
    }
  }
  if (outcome.unresolved.length > 0) {
    lines.push(
      `  Unresolved : ${outcome.unresolved.length}`,
      ...outcome.unresolved.map(({ assetId, reason }) => `    ${assetId}, last seen: ${reason}`),
      `               The provider accepted these and returned nothing before the tool stopped`,
      `               waiting. Money may have been spent. Their request identifiers are in the`,
      `               ledger so the charges can be checked against the provider's own record.`,
    );
  }
  lines.push(`  Quoted     : ${formatUsd(quotedUsd)}`);
  lines.push(`  Incurred   : ${formatUsd(outcome.incurredUsd)}`);
  return lines.join('\n');
}
