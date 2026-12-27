import { createInterface } from 'node:readline/promises';
import { assetFiles } from './assets.ts';
import { budgetFor } from './budgets.ts';
import {
  type Credential,
  CredentialError,
  type Environment,
  readCredential,
} from './credential.ts';
import { spentOn } from './ledger.ts';
import { DEFAULT_MODEL, formatUsd, rateFor } from './rates.ts';

/**
 * Asking for images, and every reason not to.
 *
 * The order of the checks is the design. Each one that can refuse runs **before** anything is sent,
 * and the confirmation is last, so a maintainer is never asked to approve a run that was going to
 * fail anyway. Nothing in this module can spend money; `run` returns the plan and the caller sends
 * it (contract C1).
 */

export interface GenerationPlan {
  readonly spec: string;
  readonly assetId: string;
  readonly prompt: string;
  readonly model: string;
  readonly endpoint: string;
  readonly count: number;
  readonly quotedUsd: number;
  readonly credential: Credential;
}

export interface PlanRequest {
  readonly spec: string;
  readonly assetId: string;
  readonly prompt: string;
  readonly count?: number;
  readonly model?: string;
  readonly env?: Environment;
  readonly budgetsPath?: string;
  readonly ledgerPath?: string;
  readonly declaredIds?: readonly string[];
}

export class RefusedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RefusedError';
  }
}

/**
 * Everything that must be true before a single request is sent.
 *
 * Returns the plan, including the quoted cost. It sends nothing, writes nothing and creates nothing,
 * so the whole of FR-001 to FR-005 can be tested without a credential and without a bill.
 */
export function plan(request: PlanRequest): GenerationPlan {
  const count = request.count ?? 1;
  const model = request.model ?? DEFAULT_MODEL;

  if (!Number.isInteger(count) || count < 1) {
    throw new RefusedError(`a run must ask for at least one image; it asked for ${count}.`);
  }

  // 1. The rate. An unknown model is refused rather than priced at a guess (FR-002).
  const rate = rateFor(model);
  if (rate === undefined) {
    throw new RefusedError(
      `the rate for model "${model}" is unknown, so this run is refused rather than spending an ` +
        `unknown amount. Add it to tools/imagery/rates.ts if you know what it costs.`,
    );
  }

  // 2. The identifier. An existing asset is not silently replaced (contract C1).
  // From the disk, not from the generated manifest: the tool writes that module, so trusting it
  // here would be circular, and research D1 allows this layer to see src/core only.
  const declared = request.declaredIds ?? assetFiles().map((asset) => asset.id);
  if (declared.includes(request.assetId)) {
    throw new RefusedError(
      `asset "${request.assetId}" already exists. Choose another identifier, or delete the asset ` +
        `first: overwriting one silently would leave the ledger describing a picture that is gone.`,
    );
  }

  // 3. The credential. Checked before the budget so the cheapest failure comes first, and never
  //    disclosed (FR-004, FR-005).
  const credential = readCredential(request.env);

  // 4. The budget, against what the ledger has already charged to this specification (FR-003).
  const quotedUsd = rate.usdPerOutput * count;
  const budget = budgetFor(request.spec, request.budgetsPath);
  const spent = spentOn(request.spec, request.ledgerPath);
  if (spent + quotedUsd > budget.usd + 1e-9) {
    throw new RefusedError(
      `spec ${request.spec} declared ${formatUsd(budget.usd)} for ${budget.images} images. ` +
        `${formatUsd(spent)} has been charged to it already, and this run would add ` +
        `${formatUsd(quotedUsd)}, which is ${formatUsd(spent + quotedUsd - budget.usd)} over. ` +
        `Raise the budget in imagery/budgets.json and in docs/ROADMAP.md, in one commit, or ask ` +
        `for fewer images.`,
    );
  }

  return {
    spec: request.spec,
    assetId: request.assetId,
    prompt: request.prompt,
    model,
    endpoint: rate.endpoint,
    count,
    quotedUsd,
    credential,
  };
}

/** What the maintainer is shown before being asked. The credential appears nowhere in it. */
export function quote(generationPlan: GenerationPlan): string {
  return [
    `  Images     : ${generationPlan.count}`,
    `  Model      : ${generationPlan.model}`,
    `  Cost       : ${formatUsd(generationPlan.quotedUsd)}`,
    `  Charged to : spec ${generationPlan.spec}`,
    `  Asset      : ${generationPlan.assetId}`,
  ].join('\n');
}

/** Asks. Anything but an explicit yes declines, because the default must be to spend nothing. */
export async function confirm(question: string): Promise<boolean> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const answer = await rl.question(`${question} [y/N] `);
    return answer.trim().toLowerCase() === 'y';
  } finally {
    rl.close();
  }
}

export { CredentialError };
