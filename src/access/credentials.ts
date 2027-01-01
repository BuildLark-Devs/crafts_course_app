/**
 * The four Wompi credentials and the email sender's, and the only place that touches any of them.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * NOTHING HERE EVER REVEALS ANY PART OF A VALUE. Not the value, not its length, not a prefix, a
 * suffix, a hash or a character count. An error saying "expected 40 characters, got 12" narrows a
 * secret for anybody reading a log, and a log is the one place a secret ends up when nobody meant
 * it to. The same rule `tools/imagery/credential.ts` has followed since spec 005.
 *
 * ONE OF THE FIVE IS MEANT TO SHIP AND FOUR ARE NOT, and the asymmetry is the reason this file
 * exists rather than five `process.env` reads scattered about:
 *
 *   | Name                      | Where it goes                    | May a browser see it |
 *   | ------------------------- | -------------------------------- | -------------------- |
 *   | `WOMPI_PUBLIC_KEY`        | a hidden input in the buy form    | **yes, by design**  |
 *   | `WOMPI_INTEGRITY_SECRET`  | the signature, server-side only   | never               |
 *   | `WOMPI_EVENTS_SECRET`     | the event checksum, server-side   | never               |
 *   | `WOMPI_PRIVATE_KEY`       | nowhere — **this course never calls Wompi's API** | never |
 *   | `EMAIL_API_KEY`           | one request header, server-side   | never               |
 *
 * NONE IS `NEXT_PUBLIC_`, INCLUDING THE PUBLIC ONE. Next.js inlines a `NEXT_PUBLIC_` variable into
 * the BROWSER BUNDLE, where it would sit in the JavaScript of all 421 pages. The public key needs
 * to be in the markup of two of them, which a server component puts there by rendering it. A name
 * that publishes a value to every page is the wrong tool even for a value that may be published.
 *
 * `WOMPI_PRIVATE_KEY` IS DECLARED AND DELIBERATELY UNUSED. The constitution says the outcome is
 * learned only from the verified event, and Wompi's documentation says frontend transaction
 * queries are no longer supported, so there is nothing here for a private key to do. It is named
 * because a maintainer holding four credentials needs to be told which one this application does
 * not want, rather than guessing and pasting it somewhere.
 *
 * Read from the environment, which the host populates. No dotenv: the platform does this, and the
 * constitution prefers the platform to a package.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

/**
 * What this needs from the environment, and no more.
 *
 * Not `NodeJS.ProcessEnv`, for the reason `tools/imagery/credential.ts` gives: a variable lookup
 * has no business depending on the framework's augmentation of a global type.
 */
export type Environment = Readonly<Record<string, string | undefined>>;

/** The names, so that every message can say which one without saying anything about its value. */
export const CREDENTIAL_NAMES = {
  publicKey: 'WOMPI_PUBLIC_KEY',
  integritySecret: 'WOMPI_INTEGRITY_SECRET',
  eventsSecret: 'WOMPI_EVENTS_SECRET',
  emailKey: 'EMAIL_API_KEY',
} as const;

export class CredentialAbsent extends Error {
  readonly variable: string;

  constructor(variable: string) {
    super(
      `${variable} is not set. It belongs in the hosting provider's own store, or in a local .env ` +
        'that is not in the repository and must never be. Nothing about its value is shown here, ' +
        'deliberately.',
    );
    this.name = 'CredentialAbsent';
    this.variable = variable;
  }
}

function read(env: Environment, variable: string): string {
  const raw = env[variable];
  if (raw === undefined || raw.trim() === '') throw new CredentialAbsent(variable);
  return raw.trim();
}

/**
 * The public key, which the buy form renders into a hidden input.
 *
 * `pub_test_` and `pub_prod_` are the two prefixes Wompi's documentation states. The prefix is NOT
 * checked here: a check that rejected an unexpected prefix would, in its failure, tell a reader
 * what the value begins with — which is a part of the value, and this module reveals none.
 * `environmentRefusesGrant` in the event receiver is where test and production are told apart, on
 * the event's own `environment` field, where the provider says so itself.
 */
export function publicKey(env: Environment = process.env): string {
  return read(env, CREDENTIAL_NAMES.publicKey);
}

export function integritySecret(env: Environment = process.env): string {
  return read(env, CREDENTIAL_NAMES.integritySecret);
}

export function eventsSecret(env: Environment = process.env): string {
  return read(env, CREDENTIAL_NAMES.eventsSecret);
}

export function emailKey(env: Environment = process.env): string {
  return read(env, CREDENTIAL_NAMES.emailKey);
}

/**
 * Whether the purchase machinery can run at all, without saying which credential is missing.
 *
 * The landing page asks this so it can show the course without a buy control rather than failing
 * to render. Naming the missing one here would put a credential's NAME in front of a stranger;
 * the name is fine in a server log, via `CredentialAbsent`, and not on a page.
 */
export function purchaseConfigured(env: Environment = process.env): boolean {
  for (const variable of [CREDENTIAL_NAMES.publicKey, CREDENTIAL_NAMES.integritySecret]) {
    const raw = env[variable];
    if (raw === undefined || raw.trim() === '') return false;
  }
  return true;
}
