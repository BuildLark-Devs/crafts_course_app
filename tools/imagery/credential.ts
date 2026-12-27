/**
 * The credential, which this module is the only place to touch.
 *
 * **Nothing here ever reveals any part of a value.** Not the value, not its length, not a prefix, a
 * suffix, a hash or a character count. An error message that said "expected 40 characters, got 12"
 * would narrow a secret for anyone reading a log, and a log is the one place a secret ends up when
 * nobody meant it to (FR-004, FR-005).
 *
 * Read from the environment, which Node populates itself from `--env-file=.env`. No dotenv package:
 * the platform does this, and the constitution prefers the platform to a package.
 *
 * The provider's credential is `key_id:secret`. That shape is checked, because a credential rejected
 * by the provider after a request has been sent is a worse way to find out.
 */

const VARIABLE = 'HIGGSFIELD_API_KEY';

/**
 * What this needs from the environment, and no more.
 *
 * Not `NodeJS.ProcessEnv`: Next.js augments that type with a required NODE_ENV, and the authoring
 * tool has no business depending on the application's framework to describe a variable lookup.
 */
export type Environment = Readonly<Record<string, string | undefined>>;

export type CredentialProblem = 'absent' | 'malformed';

export interface Credential {
  /** Opaque on purpose. Only the provider module reads it, and only into a request header. */
  readonly value: string;
}

export class CredentialError extends Error {
  readonly problem: CredentialProblem;

  constructor(problem: CredentialProblem) {
    super(
      problem === 'absent'
        ? `the credential is absent. Set ${VARIABLE} in .env, which is not in the repository and ` +
            `must never be.`
        : `the credential is not in the expected id:secret form. Check ${VARIABLE} in .env. ` +
            `Nothing about its value is shown here, deliberately.`,
    );
    this.name = 'CredentialError';
    this.problem = problem;
  }
}

/**
 * The credential, or an error naming which of the two things is wrong.
 *
 * Presence first, then shape: exactly one colon with a non-empty half on each side.
 */
export function readCredential(env: Environment = process.env): Credential {
  const raw = env[VARIABLE];
  if (raw === undefined || raw.trim() === '') {
    throw new CredentialError('absent');
  }

  const halves = raw.split(':');
  if (halves.length !== 2 || halves[0] === '' || halves[1] === '') {
    throw new CredentialError('malformed');
  }

  return { value: raw };
}
