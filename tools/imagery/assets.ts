import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { AssetFormat, AssetKind } from '../../src/core/index';
import { REPOSITORY, type Workspace } from './workspace.ts';

/**
 * What is on disk under the asset convention.
 *
 * The tool reads the files rather than importing `src/content/assets.ts`, for two reasons. The tool
 * *generates* that module, so treating it as an authority would be circular. And research D1 allows
 * the tool to import `src/core` only — rule R8 now enforces that, which the first draft of this file
 * violated silently because no rule existed to catch it.
 *
 * The disk is the authority for what exists; the manifest is a declaration of it that the check
 * compares.
 */

const ASSET_ROOT = 'assets';

export const KINDS: readonly AssetKind[] = ['photograph', 'line-art'];

/** The format each kind ships as: photography is raster and lossy, line art is vector. */
export const FORMAT_FOR: Record<AssetKind, AssetFormat> = {
  photograph: 'webp',
  'line-art': 'svg',
};

export interface AssetFileOnDisk {
  readonly id: string;
  readonly kind: AssetKind;
  /** The extension as found, which may be one no kind ships: that is what the check refuses. */
  readonly extension: string;
  readonly file: string;
  readonly bytes: number;
}

/** Every file under `public/assets`, whatever its extension. */
export function assetFiles(workspace: Workspace = REPOSITORY): readonly AssetFileOnDisk[] {
  const found: AssetFileOnDisk[] = [];
  for (const kind of KINDS) {
    const directory = join(workspace.publicRoot, ASSET_ROOT, kind);
    if (!existsSync(directory)) continue;
    for (const entry of readdirSync(directory)) {
      const path = join(directory, entry);
      if (statSync(path).isDirectory()) continue;
      const dot = entry.lastIndexOf('.');
      found.push({
        id: dot > 0 ? entry.slice(0, dot) : entry,
        kind,
        extension: dot > 0 ? entry.slice(dot + 1) : '',
        file: `${ASSET_ROOT}/${kind}/${entry}`,
        bytes: statSync(path).size,
      });
    }
  }
  return found;
}

/** Where a new asset of this kind belongs. */
export function pathFor(id: string, kind: AssetKind, workspace: Workspace = REPOSITORY): string {
  return join(workspace.publicRoot, ASSET_ROOT, kind, `${id}.${FORMAT_FOR[kind]}`);
}
