import { writeFileSync } from 'node:fs';
import type { AssetEntry, AssetFormat } from '../../src/core/index';
import { assetFiles, FORMAT_FOR } from './assets.ts';
import { REPOSITORY, type Workspace } from './workspace.ts';
import { readOrigins, originFor } from './origins.ts';
import { svgDimensions } from './optimise.ts';

/**
 * Writing `src/content/assets.ts` from what is actually on disk.
 *
 * The manifest is a declaration of the repository, so it is generated from the repository rather
 * than maintained beside it. `imagery:check` regenerates it and compares, which is how a stale
 * declaration fails a gate instead of quietly describing a file that changed.
 *
 * `origin` is **read from `imagery/origins.json`**, not derived. It used to come from the ledger —
 * paid for meant `generated`, unpaid meant `fixture` — and spec 008 removed that, because the
 * inference had no information with which to tell a drawing that ships from a placeholder that
 * exists only for a test. Both cost nothing. An asset nobody declared is refused by name.
 */

const HEADER = `import type { AssetManifest } from '../core/index';

/**
 * GENERATED FILE — regenerate with \`npm run imagery:check -- --write\`.
 *
 * Every asset that ships, with the file actually served. Hand-editing this works and is not the
 * intent: \`npm run imagery:check\` regenerates it from the files on disk and the ledger and fails
 * when the two disagree, so an edit that is not also true on disk does not survive the gate.
 *
 * It lives in \`src/content\` because declaring what exists is what the content layer is for.
 */
export const ASSETS = [
`;

/** Every asset the repository actually holds, in a stable order. */
export async function buildManifest(
  workspace: Workspace = REPOSITORY,
): Promise<readonly AssetEntry[]> {
  const origins = readOrigins(workspace.originsPath);
  const entries: AssetEntry[] = [];

  for (const file of [...assetFiles(workspace)].sort((a, b) => a.id.localeCompare(b.id))) {
    const expected: AssetFormat = FORMAT_FOR[file.kind];
    if (file.extension !== expected) {
      // Left out on purpose rather than guessed at. imagery:check reports it as a file with no
      // manifest entry, which is what an unoptimised original looks like from here.
      continue;
    }

    let width = 0;
    let height = 0;
    if (file.extension === 'svg') {
      const { readFileSync } = await import('node:fs');
      ({ width, height } = svgDimensions(readFileSync(`${workspace.publicRoot}/${file.file}`, 'utf8')));
    } else {
      const { default: sharp } = await import('sharp');
      const metadata = await sharp(`${workspace.publicRoot}/${file.file}`).metadata();
      width = metadata.width ?? 0;
      height = metadata.height ?? 0;
    }

    entries.push({
      id: file.id,
      file: file.file,
      kind: file.kind,
      format: expected,
      width,
      height,
      bytes: file.bytes,
      origin: originFor(file.id, origins, workspace),
    });
  }

  return entries;
}

export function renderManifest(entries: readonly AssetEntry[]): string {
  const body = entries
    .map(
      (entry) => `  {
    id: '${entry.id}',
    file: '${entry.file}',
    kind: '${entry.kind}',
    format: '${entry.format}',
    width: ${entry.width},
    height: ${entry.height},
    bytes: ${entry.bytes},
    origin: '${entry.origin}',
  },`,
    )
    .join('\n');
  return `${HEADER}${body}\n] as const satisfies AssetManifest;\n`;
}

export function writeManifest(
  entries: readonly AssetEntry[],
  path: string = REPOSITORY.manifestPath,
): void {
  writeFileSync(path, renderManifest(entries), 'utf8');
}

/**
 * Reads the committed manifest back.
 *
 * The check needs what the manifest *says*, not what the disk would say: comparing a disk-derived
 * manifest against the disk is a tautology, and the first version of the check did exactly that, so
 * a declared file that had been deleted could not be detected. The tests found it.
 *
 * Parsed with a focused reader rather than imported, because the committed module imports `src/core`
 * and a copy of it in a temporary directory cannot resolve that. The shape is fixed because
 * `renderManifest` above writes it, so this parses one known format and fails loudly on anything
 * else rather than guessing.
 */
export function parseManifest(text: string): readonly AssetEntry[] {
  // Only the array body. Parsing the whole file matched the import's own braces first, which is
  // what the suite reported as "a manifest entry is missing a field".
  const opening = text.indexOf('export const ASSETS = [');
  const closing = text.lastIndexOf('] as const');
  if (opening < 0 || closing < 0) {
    throw new Error(
      'the committed manifest does not declare ASSETS in the generated shape. ' +
        'Regenerate it with "npm run imagery:check -- --write".',
    );
  }
  const body = text.slice(opening, closing);

  const entries: AssetEntry[] = [];
  for (const block of body.matchAll(/\{([^{}]*)\}/g)) {
    const fields = block[1] ?? '';
    const field = (name: string): string | undefined =>
      new RegExp(`\\b${name}:\\s*'([^']*)'`).exec(fields)?.[1];
    const count = (name: string): number | undefined => {
      const found = new RegExp(`\\b${name}:\\s*(\\d+)`).exec(fields)?.[1];
      return found === undefined ? undefined : Number(found);
    };

    const id = field('id');
    const file = field('file');
    const kind = field('kind');
    const format = field('format');
    const origin = field('origin');
    const width = count('width');
    const height = count('height');
    const bytes = count('bytes');

    if (
      id === undefined ||
      file === undefined ||
      kind === undefined ||
      format === undefined ||
      origin === undefined ||
      width === undefined ||
      height === undefined ||
      bytes === undefined
    ) {
      throw new Error(
        'a manifest entry is missing a field, so the committed manifest is not in the generated ' +
          'shape. Regenerate it with "npm run imagery:check -- --write".',
      );
    }

    entries.push({
      id,
      file,
      kind: kind as AssetEntry['kind'],
      format: format as AssetEntry['format'],
      width,
      height,
      bytes,
      origin: origin as AssetEntry['origin'],
    });
  }
  return entries;
}
