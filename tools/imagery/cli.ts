import { CredentialError } from './credential.ts';
import { confirm, plan, quote, RefusedError } from './generate.ts';
import { httpProvider } from './http-provider.ts';
import { carryOut, report } from './run.ts';
import type { AssetKind } from '../../src/core/index';

/**
 * The command a person types.
 *
 * It is never run by a gate, by `npm run build` or by `npm run check`: generation is a deliberate
 * act, and a pipeline that could be triggered by a test is a pipeline that can surprise somebody
 * with a bill (contract C4).
 *
 * The order of what it does is the design: everything that can refuse runs first, the maintainer is
 * asked last, and anything other than an explicit yes spends nothing.
 */

interface Options {
  readonly spec?: string;
  readonly asset?: string;
  readonly prompt?: string;
  readonly count?: number;
  readonly model?: string;
  readonly kind?: string;
  readonly dryRun?: boolean;
}

function parse(argv: readonly string[]): Options {
  const options: Record<string, string> = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (token === undefined || !token.startsWith('--')) continue;
    const next = argv[index + 1];
    options[token.slice(2)] = next !== undefined && !next.startsWith('--') ? next : 'true';
  }
  const count = options.count === undefined ? undefined : Number(options.count);
  const dryRun = options['dry-run'] === 'true';
  return {
    spec: options.spec,
    asset: options.asset,
    prompt: options.prompt,
    model: options.model,
    kind: options.kind,
    count,
    dryRun,
  };
}

const USAGE = `Usage:
  npm run imagery:generate -- --spec <n> --asset <id> --prompt "<text>"
                            [--count <n>] [--model <m>] [--kind photograph|line-art] [--dry-run]

Quotes the cost and asks before spending anything. Nothing is sent without a yes.
--dry-run quotes and stops, which is how every refusal can be checked for free.`;

export async function main(argv: readonly string[]): Promise<number> {
  const options = parse(argv);

  if (options.spec === undefined || options.asset === undefined || options.prompt === undefined) {
    console.error(USAGE);
    return 2;
  }

  let generationPlan;
  try {
    generationPlan = plan({
      spec: options.spec,
      assetId: options.asset,
      prompt: options.prompt,
      ...(options.count === undefined ? {} : { count: options.count }),
      ...(options.model === undefined ? {} : { model: options.model }),
    });
  } catch (error) {
    if (error instanceof RefusedError || error instanceof CredentialError) {
      // Refused, not crashed. The message says what is wrong and, in the credential's case, says
      // nothing whatever about the value.
      console.error(`Refused: ${error.message}`);
      return 1;
    }
    throw error;
  }

  console.log('This run would request:\n');
  console.log(quote(generationPlan));
  console.log('');

  if (options.dryRun === true) {
    console.log('Dry run: nothing has been sent and nothing was written.');
    return 0;
  }

  if (!(await confirm('Spend this?'))) {
    // The default. Anything but an explicit yes declines, and declining writes nothing at all.
    console.log('Declined. Nothing has been sent and nothing was written.');
    return 0;
  }

  const kind: AssetKind = options.kind === 'line-art' ? 'line-art' : 'photograph';
  const outcome = await carryOut(generationPlan, httpProvider(), kind);

  console.log('\n' + report(outcome, generationPlan.quotedUsd));

  // Non-zero when anything went wrong, so a partly failed run cannot pass for a clean one in a
  // terminal somebody is only half watching (FR-006).
  return outcome.failed.length > 0 || outcome.unresolved.length > 0 ? 1 : 0;
}

if (process.argv[1]?.endsWith('cli.ts') === true) {
  main(process.argv.slice(2))
    .then((code) => process.exit(code))
    .catch((error: unknown) => {
      console.error(error);
      process.exit(1);
    });
}
