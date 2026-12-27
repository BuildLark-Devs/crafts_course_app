import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { AssetKind } from '../../src/core/index';
import { buildManifest, writeManifest } from './manifest.ts';
import { optimise } from './optimise.ts';

/**
 * Re-running the optimisation step on an original that is still on disk.
 *
 * For when the first result was worse than the input — the edge case the specification names. It
 * spends nothing: the original has already been paid for, and this only re-encodes it.
 *
 * Once the maintainer accepts a result the original is theirs to discard, and after that this
 * command has nothing to work on. That is the cost of committing only what ships, and regenerating
 * is the remedy at about a cent.
 */
export async function main(argv: readonly string[]): Promise<number> {
  const index = argv.indexOf('--asset');
  const assetId = index >= 0 ? argv[index + 1] : undefined;
  const kind: AssetKind = argv.includes('--kind') && argv[argv.indexOf('--kind') + 1] === 'line-art'
    ? 'line-art'
    : 'photograph';

  if (assetId === undefined) {
    console.error('Usage:\n  npm run imagery:optimise -- --asset <id> [--kind photograph|line-art]');
    return 2;
  }

  const original = join('imagery/originals', `${assetId}.original`);
  if (!existsSync(original)) {
    console.error(
      `No original for "${assetId}" in imagery/originals. Only the optimised file is committed, ` +
        `so once an original is discarded the remedy is to generate again, which costs about a cent.`,
    );
    return 1;
  }

  const result = await optimise(original, assetId, kind);
  writeManifest(await buildManifest());
  console.log(
    `Optimised ${assetId}: ${result.originalBytes} bytes in, ${result.optimisedBytes} out ` +
      `(${Math.round((1 - result.optimisedBytes / result.originalBytes) * 100)}% smaller).`,
  );
  return 0;
}

if (process.argv[1]?.endsWith('optimise-cli.ts') === true) {
  main(process.argv.slice(2))
    .then((code) => process.exit(code))
    .catch((error: unknown) => {
      console.error(error);
      process.exit(1);
    });
}
