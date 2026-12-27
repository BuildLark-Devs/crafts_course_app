import { ASSETS } from '../content/assets';
import type { AssetEntry } from '../core/index';

/**
 * Resolving an asset identifier.
 *
 * `src/app` is the only layer that may import `src/content`, so it is the only layer that can see
 * the manifest, which is why resolution lives here and not in `src/ui`. A component is handed the
 * resolved entry, so it gets the path and the dimensions together and cannot get one without the
 * other.
 *
 * **Nothing assumes a file extension** (FR-014). The previous version of this appended `.svg`.
 */
export function resolveAsset(id: string): AssetEntry {
  const entry = ASSETS.find((candidate) => candidate.id === id);
  if (entry === undefined) {
    // Loud, and at build time: every page is pre-rendered, so an unknown identifier stops the build
    // rather than reaching a learner as a broken picture (FR-015).
    throw new Error(
      `no asset is declared with the identifier "${id}". Declared: ${ASSETS.map((a) => a.id).join(', ')}`,
    );
  }
  return entry;
}

/** Where the resolved entry is served from. */
export function assetHref(entry: AssetEntry): string {
  return `/${entry.file}`;
}
