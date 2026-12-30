import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import type { AssetOrigin } from '../../src/core/index';
import { REPOSITORY, type Workspace } from './workspace.ts';

/**
 * Where an asset's origin is **declared**.
 *
 * Until spec 008 the manifest generator inferred it from the ledger: an asset the ledger paid for
 * was `generated`, and one it did not was a `fixture`. That inference is not wrong so much as
 * uninformed — it cannot tell a drawing somebody made by hand and shipped to learners from a
 * placeholder that exists only for a test, because neither cost anything.
 *
 * So the origin is stated here, by whoever added the asset, and the ledger is checked *against* the
 * statement rather than consulted *for* it. This file sits beside `ledger.jsonl` and `budgets.json`
 * because it is the same kind of thing: a record a person maintains, which the tool reads and the
 * gate compares.
 *
 * It is deliberately **not** a convention over directory names. `src/core/content/asset.ts` has said
 * since spec 005 that an asset is exempt from the ledger "by declaration rather than by a name
 * hardcoded into a script", and a script that decided `public/assets/line-art/*` were drawings would
 * be exactly the hardcoded name that comment warns against — it would also silently reclassify every
 * line-art photograph the course might generate later.
 */

export type OriginDeclarations = Readonly<Record<string, AssetOrigin>>;

const ORIGINS: readonly AssetOrigin[] = ['generated', 'drawn', 'fixture'];

function isOrigin(value: unknown): value is AssetOrigin {
  return typeof value === 'string' && (ORIGINS as readonly string[]).includes(value);
}

/**
 * Reads the declarations.
 *
 * A missing file is an empty set rather than an error, so a workspace with no assets needs no
 * declaration file at all; `originFor` below is what refuses an asset nobody declared.
 */
export function readOrigins(path: string = REPOSITORY.originsPath): OriginDeclarations {
  if (!existsSync(path)) return {};

  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    throw new Error(`${path} is not valid JSON: ${(error as Error).message}`);
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error(`${path} must be an object mapping an asset id to its origin.`);
  }

  const declarations: Record<string, AssetOrigin> = {};
  for (const [id, origin] of Object.entries(parsed)) {
    if (!isOrigin(origin)) {
      throw new Error(
        `${path} declares asset "${id}" with origin ${JSON.stringify(origin)}, which is not one of ` +
          `${ORIGINS.join(', ')}.`,
      );
    }
    declarations[id] = origin;
  }
  return declarations;
}

/**
 * The declared origin of one asset, or a refusal.
 *
 * An undeclared asset throws rather than defaulting. A default is what inference was, and the whole
 * point of this module is that nothing guesses: an asset reaches learners or it does not, and the
 * person who added it is the only one who knows which.
 */
export function originFor(
  id: string,
  declarations: OriginDeclarations,
  workspace: Workspace = REPOSITORY,
): AssetOrigin {
  const declared = declarations[id];
  if (declared === undefined) {
    throw new Error(
      `asset "${id}" is on disk and its origin is not declared in ${workspace.originsPath}. ` +
        `Add it as "generated" if the imagery tool produced it and the ledger paid for it, ` +
        `"drawn" if somebody drew it by hand and it ships, or "fixture" if it exists only for ` +
        `tests. Nothing infers this: a drawing and a placeholder both cost nothing.`,
    );
  }
  return declared;
}

/**
 * Declares an asset the tool itself just produced.
 *
 * The generator is the one authority that genuinely knows an asset was generated, so it says so
 * rather than leaving a person to notice. Written before the manifest is rebuilt, because the
 * manifest refuses an asset whose origin nobody declared.
 */
export function declareGenerated(
  ids: readonly string[],
  path: string = REPOSITORY.originsPath,
): void {
  if (ids.length === 0) return;
  const declarations: Record<string, AssetOrigin> = { ...readOrigins(path) };
  for (const id of ids) declarations[id] = 'generated';

  const ordered = Object.keys(declarations).sort();
  const body = ordered.map((id) => `  "${id}": "${declarations[id]}"`).join(',\n');
  writeFileSync(path, `{\n${body}\n}\n`, 'utf8');
}
