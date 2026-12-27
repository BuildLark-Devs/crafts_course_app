import { check } from './check.ts';
import { buildManifest, writeManifest } from './manifest.ts';
import { REPOSITORY } from './workspace.ts';

/**
 * `npm run imagery:check`.
 *
 * Runs in `npm run check` and in CI. It needs no credential and no build, and it cannot spend: the
 * provider is not reachable from here.
 */
export async function main(argv: readonly string[]): Promise<number> {
  if (argv.includes('--write')) {
    writeManifest(await buildManifest());
    console.log(`Regenerated ${REPOSITORY.manifestPath} from the files on disk and the ledger.`);
    return 0;
  }

  const result = await check();

  for (const line of result.reports) {
    console.log(`imagery:check: ${line}`);
  }

  console.log('imagery:check: spending per specification\n');
  for (const line of result.summary) console.log(line);
  console.log('');

  if (result.failures.length > 0) {
    console.error(
      `imagery:check: the manifest, the ledger and the files disagree.\n\n` +
        result.failures.map((failure) => `  ${failure}`).join('\n\n') +
        `\n`,
    );
    return 1;
  }

  console.log('imagery:check: every asset is declared, present and accounted for.');
  return 0;
}

if (process.argv[1]?.endsWith('check-cli.ts') === true) {
  main(process.argv.slice(2))
    .then((code) => process.exit(code))
    .catch((error: unknown) => {
      console.error(error);
      process.exit(1);
    });
}
