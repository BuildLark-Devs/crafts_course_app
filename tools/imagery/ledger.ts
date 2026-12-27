import { appendFileSync, existsSync, readFileSync } from 'node:fs';


/**
 * What this project has produced and what it cost.
 *
 * One append-only file of one JSON object per line. Append-only is the shape of the thing being
 * recorded and also the shape that survives git: a new line at the end merges, while re-serialising
 * a JSON array rewrites lines that did not change (research D5).
 *
 * It answers the maintainer's question months later — what produced this picture, from what prompt,
 * under which request identifier, at what cost, and against which specification's budget. The
 * provider's request identifier is in it precisely so a charge can be disputed with something more
 * than a memory.
 */

export type LedgerStatus = 'delivered' | 'failed' | 'unresolved';

export interface LedgerEntry {
  readonly assetId: string;
  /** Stated by the run, never inferred from the branch, which would be wrong on main. */
  readonly spec: string;
  readonly model: string;
  readonly prompt: string;
  readonly requestId: string;
  readonly costUsd: number;
  readonly producedAt: string;
  readonly status: LedgerStatus;
}

import { REPOSITORY } from './workspace.ts';

const LEDGER_PATH = REPOSITORY.ledgerPath;

export function readLedger(path: string = LEDGER_PATH): readonly LedgerEntry[] {
  if (!existsSync(path)) return [];
  return readFileSync(path, 'utf8')
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line, index) => {
      try {
        return JSON.parse(line) as LedgerEntry;
      } catch {
        throw new Error(`${path} line ${index + 1} is not valid JSON`);
      }
    });
}

/**
 * Appends one entry.
 *
 * Every outcome is recorded, including `failed` and `unresolved`. A run that produced nothing still
 * writes, because FR-007 is about spending being visible rather than about images existing: a
 * request the provider accepted and never answered may have cost money, and an empty ledger would
 * hide exactly the case worth seeing.
 */
export function appendEntry(entry: LedgerEntry, path: string = LEDGER_PATH): void {
  appendFileSync(path, `${JSON.stringify(entry)}\n`, 'utf8');
}

/** What has already been charged to one specification, so a budget can be checked before spending. */
export function spentOn(spec: string, path?: string): number {
  return readLedger(path)
    .filter((entry) => entry.spec === spec)
    .reduce((total, entry) => total + entry.costUsd, 0);
}

/** Costs per specification, for the comparison FR-024 asks for. */
export function totalsBySpec(path?: string): Record<string, { images: number; usd: number }> {
  const totals: Record<string, { images: number; usd: number }> = {};
  for (const entry of readLedger(path)) {
    const running = totals[entry.spec] ?? { images: 0, usd: 0 };
    totals[entry.spec] = {
      images: running.images + (entry.status === 'delivered' ? 1 : 0),
      usd: running.usd + entry.costUsd,
    };
  }
  return totals;
}
