import { CredentialError } from './credential.ts';
import { plan, quote, RefusedError } from './generate.ts';

/**
 * The command a person types.
 *
 * It is never run by a gate, by `npm run build` or by `npm run check`: generation is a deliberate
 * act, and a pipeline that could be triggered by a test is a pipeline that can surprise somebody
 * with a bill (contract C4).
 *
 * In this phase it quotes and stops. The confirm-and-generate path arrives with the next one, which
 * is the order the plan asks for: every refusal exists before any code that could succeed in
 * spending.
 */

interface Options {
  readonly spec?: string;
  readonly asset?: string;
  readonly prompt?: string;
  readonly count?: number;
  readonly model?: string;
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
  return {
    spec: options.spec,
    asset: options.asset,
    prompt: options.prompt,
    model: options.model,
    count,
  };
}

const USAGE = `Usage:
  npm run imagery:generate -- --spec <n> --asset <id> --prompt "<text>" [--count <n>] [--model <m>]

Quotes the cost and asks before spending anything. Nothing is sent without a yes.`;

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
  console.log('\nNothing has been sent. Generation arrives with the next phase of spec 005.');
  return 0;
}

if (process.argv[1]?.endsWith('cli.ts') === true) {
  main(process.argv.slice(2))
    .then((code) => process.exit(code))
    .catch((error: unknown) => {
      console.error(error);
      process.exit(1);
    });
}
