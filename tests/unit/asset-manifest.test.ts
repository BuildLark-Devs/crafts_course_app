import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { AssetManifest } from '../../src/core/index';
import { ASSETS } from '../../src/content/assets';

/*
  Widened to the manifest's own type on purpose. ASSETS is `as const`, so today every entry is
  literally line-art and TypeScript rightly calls a comparison with 'photograph' unreachable. The
  invariants below are about any entry this manifest may ever hold, not about the one it holds now.
*/
const entries: AssetManifest = ASSETS;

/**
 * The manifest against the files it claims exist.
 *
 * This is the half of the correspondence that does not need the ledger, so it lives in the default
 * suite rather than in the imagery check: a manifest that disagrees with the repository is wrong
 * whether or not anybody has run the authoring tool.
 */

describe('every declared asset is where it says it is', () => {
  it('has at least one entry, or the suite below proves nothing', () => {
    expect(entries.length).toBeGreaterThan(0);
  });

  it.each(entries)('$id exists at its declared path', (entry) => {
    const path = join('public', entry.file);
    expect(
      existsSync(path),
      `${path} is declared in the manifest and is not on disk`,
    ).toBe(true);
  });

  it.each(entries)('$id declares the byte count it actually has', (entry) => {
    // Not pedantry: the byte count is how the check notices a file was replaced without the manifest
    // being regenerated.
    expect(statSync(join('public', entry.file)).size).toBe(entry.bytes);
  });
});

describe('the naming convention holds', () => {
  it.each(entries)('$id lives under its kind with its format', (entry) => {
    // Contract C5: public/assets/<kind>/<id>.<format>
    expect(entry.file).toBe(`assets/${entry.kind}/${entry.id}.${entry.format}`);
  });

  it.each(entries)('$id pairs a photograph with webp and line art with svg', (entry) => {
    expect(entry.format).toBe(entry.kind === 'photograph' ? 'webp' : 'svg');
  });

  it('uses each identifier once across every kind', () => {
    // Content refers to an identifier, not to a path, so two kinds cannot share one.
    const ids = entries.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('declares positive dimensions for every asset', () => {
    for (const entry of entries) {
      expect(entry.width, `${entry.id} has no usable width`).toBeGreaterThan(0);
      expect(entry.height, `${entry.id} has no usable height`).toBeGreaterThan(0);
    }
  });
});
