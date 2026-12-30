/**
 * Where the tool reads and writes.
 *
 * Introduced because hard-coded paths forced the end-to-end test to write into the repository's own
 * manifest and asset directory, and Vitest runs test files in parallel: another file reading the
 * manifest while that one had it momentarily rewritten failed, correctly. A test that has to
 * vandalise the repository to run is a test whose subject has no seam, so this is the seam.
 *
 * The defaults are the repository's own, so every command still works with no arguments.
 */

export interface Workspace {
  /** The directory served as `/`, under which `assets/<kind>/` lives. */
  readonly publicRoot: string;
  readonly originalsRoot: string;
  readonly ledgerPath: string;
  readonly manifestPath: string;
  readonly budgetsPath: string;
  /** Where each asset's origin is declared, since spec 008 stopped inferring it. */
  readonly originsPath: string;
}

export const REPOSITORY: Workspace = {
  publicRoot: 'public',
  originalsRoot: 'imagery/originals',
  ledgerPath: 'imagery/ledger.jsonl',
  manifestPath: 'src/content/assets.ts',
  budgetsPath: 'imagery/budgets.json',
  originsPath: 'imagery/origins.json',
};

/** A workspace rooted at a temporary directory, for a test that must not touch the repository. */
export function workspaceAt(root: string): Workspace {
  return {
    publicRoot: `${root}/public`,
    originalsRoot: `${root}/originals`,
    ledgerPath: `${root}/ledger.jsonl`,
    manifestPath: `${root}/assets.ts`,
    budgetsPath: `${root}/budgets.json`,
    originsPath: `${root}/origins.json`,
  };
}
