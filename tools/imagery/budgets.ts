import { readFileSync } from 'node:fs';

/**
 * What each specification declared it would spend, before implementation.
 *
 * The constitution requires every specification to state its image count and cost up front, and
 * docs/ROADMAP.md carries those figures for a person to read. This file is the machine-readable
 * authority, and scripts/check-imagery-budgets.mjs fails when the two disagree, so neither can be
 * edited alone (research D6).
 *
 * A budget is refused rather than warned about. A warning that can be ignored is not a budget.
 */

export interface Budget {
  readonly images: number;
  readonly usd: number;
}

const BUDGETS_PATH = 'imagery/budgets.json';

export function readBudgets(path: string = BUDGETS_PATH): Record<string, Budget> {
  const parsed: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (typeof parsed !== 'object' || parsed === null) {
    throw new Error(`${path} does not contain an object`);
  }
  return parsed as Record<string, Budget>;
}

/**
 * The budget for one specification.
 *
 * An unknown specification is an error and not an unlimited budget: a run charged to a
 * specification nobody declared is a run nobody agreed to.
 */
export function budgetFor(spec: string, path?: string): Budget {
  const budget = readBudgets(path)[spec];
  if (budget === undefined) {
    throw new Error(
      `no budget is declared for spec ${spec} in ${path ?? BUDGETS_PATH}. ` +
        `Declare one there and in the budget table in docs/ROADMAP.md, which is checked against it.`,
    );
  }
  return budget;
}
